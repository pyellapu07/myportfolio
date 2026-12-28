"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { LAND_GRID } from "@/components/map/landGrid";
import { ROLES } from "./content";

// Where I've worked, as a flight across a thermal globe. The section pins for
// one screen per role. Scrolling flies the camera from city to city in the
// order it happened; each city heats up when the path reaches it and stays
// warm, so by the end the globe is a heat map of the career. The copy for the
// role in focus sits on the left, and a thermal timeline runs underneath.

const INK = "#08080a";
const EASE = [0.16, 0.84, 0.24, 1] as const;
const D2R = Math.PI / 180;

// Oldest first, with home before the first role: the path runs the way life did.
const HOME = { lon: 83.22, lat: 17.69, city: "Visakhapatnam" };
const STEPS = [...ROLES].reverse();
const STOPS = [HOME, ...STEPS.map((r) => ({ lon: r.lon, lat: r.lat, city: r.place.split(",")[0] }))];
const N = STEPS.length;

/** The thermal ramp, cold to hot, used in CSS and in the shaders. */
const RAMP = ["#1b1240", "#5a1a7a", "#c22f5a", "#ff6a1f", "#ffc35a", "#fff4dc"];
const rampCss = `linear-gradient(90deg, ${RAMP.join(", ")})`;
/** A colour per role, warming as the career goes on. */
const stepColor = (i: number) => RAMP[Math.min(RAMP.length - 1, 1 + Math.round((i / Math.max(1, N - 1)) * (RAMP.length - 2)))];

const vec = (lon: number, lat: number) =>
  new THREE.Vector3(Math.cos(lat * D2R) * Math.sin(lon * D2R), Math.sin(lat * D2R), Math.cos(lat * D2R) * Math.cos(lon * D2R));

/** Land as dots: four jittered points per 2.5° land cell, thinned at the poles. */
function landPoints() {
  const raw = atob(LAND_GRID.bits);
  const { step, cols, rows, lat0 } = LAND_GRID;
  const pos: number[] = [];
  const seed: number[] = [];
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      if (((raw.charCodeAt(i >> 3) >> (i & 7)) & 1) !== 1) continue;
      for (let k = 0; k < 4; k++) {
        const lat = lat0 - (r + 0.25 + (k >> 1) * 0.5 + (rnd() - 0.5) * 0.3) * step;
        if (rnd() > Math.max(0.25, Math.cos(lat * D2R))) continue;
        const lon = -180 + (c + 0.25 + (k & 1) * 0.5 + (rnd() - 0.5) * 0.3) * step;
        const v = vec(lon, lat);
        pos.push(v.x, v.y, v.z);
        seed.push(rnd());
      }
    }
  }
  return { pos: new Float32Array(pos), seed: new Float32Array(seed) };
}

/** A faint even lattice over the whole sphere, so the ocean has a surface. */
function lattice(n: number) {
  const out = new Float32Array(n * 3);
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    out.set([Math.cos(g * i) * r, y, Math.sin(g * i) * r], i * 3);
  }
  return out;
}

/** A raised great-circle arc between two points on the unit sphere. */
function arcCurve(a: THREE.Vector3, b: THREE.Vector3) {
  const angle = a.angleTo(b);
  const lift = 0.035 + angle * 0.075;
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 64; i++) {
    const t = i / 64;
    const p = new THREE.Vector3().copy(a).lerp(b, t);
    if (angle > 1e-4) {
      const sa = Math.sin((1 - t) * angle) / Math.sin(angle);
      const sb = Math.sin(t * angle) / Math.sin(angle);
      p.copy(a).multiplyScalar(sa).addScaledVector(b, sb);
    }
    pts.push(p.normalize().multiplyScalar(1 + lift * Math.sin(Math.PI * t)));
  }
  return new THREE.CatmullRomCurve3(pts);
}

const THERMAL_GLSL = /* glsl */ `
vec3 thermal(float t) {
  t = clamp(t, 0.0, 1.0);
  vec3 c0 = vec3(0.106, 0.071, 0.251);
  vec3 c1 = vec3(0.353, 0.102, 0.478);
  vec3 c2 = vec3(0.761, 0.184, 0.353);
  vec3 c3 = vec3(1.000, 0.416, 0.122);
  vec3 c4 = vec3(1.000, 0.765, 0.353);
  vec3 c5 = vec3(1.000, 0.957, 0.863);
  if (t < 0.2) return mix(c0, c1, t / 0.2);
  if (t < 0.4) return mix(c1, c2, (t - 0.2) / 0.2);
  if (t < 0.6) return mix(c2, c3, (t - 0.4) / 0.2);
  if (t < 0.8) return mix(c3, c4, (t - 0.6) / 0.2);
  return mix(c4, c5, (t - 0.8) / 0.2);
}`;

/** Travel takes the first part of each step; the rest is a dwell on the city. */
const TRAVEL = 0.45;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function Globe({ progress, reduce }: { progress: React.MutableRefObject<number>; reduce: boolean }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    const world = new THREE.Group();
    const globe = new THREE.Group();
    world.add(globe);
    scene.add(world);

    const cities = STOPS.map((s) => vec(s.lon, s.lat));
    const heat = new Float32Array(STOPS.length);
    const uniforms = {
      uCities: { value: cities },
      uHeat: { value: heat },
      uTime: { value: 0 },
      uPx: { value: 3.0 * renderer.getPixelRatio() },
    };

    // The body: a dark sphere with a lit rim, so the dots sit on something.
    globe.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(0.985, 96, 64),
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: true,
          vertexShader: /* glsl */ `
            varying vec3 vN; varying vec3 vP;
            void main(){ vN = normalize(normalMatrix*normal); vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
          fragmentShader: /* glsl */ `
            varying vec3 vN; varying vec3 vP;
            void main(){
              float f = pow(1.0 - max(dot(vN, vec3(0.0,0.0,1.0)), 0.0), 2.5);
              vec3 base = mix(vec3(0.035,0.033,0.05), vec3(0.09,0.06,0.14), f);
              gl_FragColor = vec4(base, 0.96);
            }`,
        }),
      ),
    );

    // The ocean lattice: barely there.
    const ocean = new THREE.BufferGeometry();
    ocean.setAttribute("position", new THREE.BufferAttribute(lattice(9000), 3));
    globe.add(
      new THREE.Points(
        ocean,
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: { uPx: uniforms.uPx },
          vertexShader: /* glsl */ `
            uniform float uPx; varying float vF;
            void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vF = normalize(normalMatrix*position).z; gl_PointSize = uPx*0.55; gl_Position = projectionMatrix*mv; }`,
          fragmentShader: /* glsl */ `
            varying float vF;
            void main(){ if (vF < 0.0) discard; vec2 c = gl_PointCoord-0.5; if (dot(c,c) > 0.25) discard; gl_FragColor = vec4(vec3(0.55,0.55,0.75), 0.07*vF); }`,
        }),
      ),
    );

    // Land: each dot takes its colour from the heat field of the cities reached so far.
    const land = landPoints();
    const lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.BufferAttribute(land.pos, 3));
    lg.setAttribute("aSeed", new THREE.BufferAttribute(land.seed, 1));
    globe.add(
      new THREE.Points(
        lg,
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          depthTest: true,
          blending: THREE.AdditiveBlending,
          uniforms,
          vertexShader: /* glsl */ `
            uniform vec3 uCities[${STOPS.length}];
            uniform float uHeat[${STOPS.length}];
            uniform float uTime; uniform float uPx;
            attribute float aSeed;
            varying float vH; varying float vF; varying float vS;
            void main(){
              float h = 0.0;
              for (int i = 0; i < ${STOPS.length}; i++) {
                float d = distance(position, uCities[i]);
                h += uHeat[i] * (exp(-d*d/0.003) * 0.6 + exp(-d*d/0.045) * 0.42);
              }
              h = clamp(h, 0.0, 1.0);
              float shimmer = 0.5 + 0.5*sin(uTime*1.6 + aSeed*30.0);
              vH = h; vS = shimmer;
              vec3 p = position * (1.0 + h*0.035*(0.6+0.4*shimmer));
              vec4 mv = modelViewMatrix*vec4(p,1.0);
              vF = normalize(normalMatrix*position).z;
              gl_PointSize = uPx * (0.85 + h*1.6) * (0.55 + 0.45*smoothstep(-0.1,0.9,vF));
              gl_Position = projectionMatrix*mv;
            }`,
          fragmentShader: /* glsl */ `
            ${THERMAL_GLSL}
            varying float vH; varying float vF; varying float vS;
            void main(){
              vec2 c = gl_PointCoord-0.5; float r = dot(c,c); if (r > 0.25) discard;
              float soft = smoothstep(0.25, 0.0, r);
              vec3 cold = vec3(0.62,0.64,0.78);
              vec3 col = mix(cold, thermal(0.12 + vH*0.72), smoothstep(0.03, 0.3, vH));
              float a = mix(0.55, 1.0, smoothstep(0.0, 0.4, vH)) * mix(0.0, 1.0, smoothstep(-0.05, 0.3, vF));
              a *= 0.75 + 0.25*vS*step(0.05, vH);
              gl_FragColor = vec4(col, a*soft);
            }`,
        }),
      ),
    );

    // Flight arcs, one per leg, drawn by scroll with a hot head.
    const arcs = STOPS.slice(1).map((_, i) => {
      const curve = arcCurve(cities[i], cities[i + 1]);
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uProg: { value: 0 }, uHue: { value: i / Math.max(1, N - 1) } },
        vertexShader: /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
        fragmentShader: /* glsl */ `
          ${THERMAL_GLSL}
          uniform float uProg; uniform float uHue; varying vec2 vUv;
          void main(){
            if (vUv.x > uProg) discard;
            float head = smoothstep(uProg-0.12, uProg, vUv.x) * step(uProg, 0.999);
            float body = 0.35 + 0.65*smoothstep(0.0, 0.5, vUv.x);
            vec3 col = thermal(0.3 + uHue*0.5 + head*0.3);
            gl_FragColor = vec4(col, body*0.75 + head*0.9);
          }`,
      });
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 96, 0.0045, 6, false), mat);
      globe.add(mesh);
      return { curve, mat };
    });

    // The traveller: one hot glowing point that rides the current arc.
    const headGeo = new THREE.BufferGeometry();
    headGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3), 3));
    const head = new THREE.Points(
      headGeo,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uPx: uniforms.uPx, uOn: { value: 0 } },
        vertexShader: /* glsl */ `uniform float uPx; void main(){ gl_PointSize = uPx*16.0; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
        fragmentShader: /* glsl */ `
          uniform float uOn;
          void main(){ vec2 c = gl_PointCoord-0.5; float r = length(c); float g = exp(-r*r*40.0) + exp(-r*r*400.0);
            gl_FragColor = vec4(mix(vec3(1.0,0.45,0.15), vec3(1.0,0.97,0.9), exp(-r*r*400.0)), g*uOn); }`,
      }),
    );
    globe.add(head);

    // City beacons: a ring that breathes on every city reached.
    const beaconGeo = new THREE.BufferGeometry();
    beaconGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(cities.flatMap((c) => [c.x * 1.004, c.y * 1.004, c.z * 1.004])), 3));
    beaconGeo.setAttribute("aI", new THREE.BufferAttribute(new Float32Array(cities.map((_, i) => i)), 1));
    globe.add(
      new THREE.Points(
        beaconGeo,
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: { ...uniforms },
          vertexShader: /* glsl */ `
            uniform float uHeat[${STOPS.length}]; uniform float uPx; uniform float uTime;
            attribute float aI; varying float vOn; varying float vF; varying float vT;
            void main(){
              float on = 0.0;
              for (int i = 0; i < ${STOPS.length}; i++) if (float(i) == aI) on = uHeat[i];
              vOn = on; vT = fract(uTime*0.45 + aI*0.17);
              vF = normalize(normalMatrix*position).z;
              gl_PointSize = uPx*26.0; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);
            }`,
          fragmentShader: /* glsl */ `
            varying float vOn; varying float vF; varying float vT;
            void main(){
              if (vF < 0.05) discard;
              float r = length(gl_PointCoord-0.5)*2.0;
              float ring = smoothstep(0.06, 0.0, abs(r - vT)) * (1.0 - vT);
              float core = smoothstep(0.12, 0.0, r);
              gl_FragColor = vec4(vec3(1.0,0.82,0.6), (ring*0.8 + core) * vOn * smoothstep(0.05,0.3,vF));
            }`,
        }),
      ),
    );

    // Atmosphere: a back-face shell that glows at the limb, tinted by the role in focus.
    const atmo = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uColor: { value: new THREE.Color(RAMP[2]) } },
      vertexShader: /* glsl */ `varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: /* glsl */ `uniform vec3 uColor; varying vec3 vN; void main(){ float f = pow(clamp(0.62 - dot(vN, vec3(0.0,0.0,1.0)), 0.0, 1.0), 4.0); gl_FragColor = vec4(uColor, f*0.55); }`,
    });
    world.add(new THREE.Mesh(new THREE.SphereGeometry(1.12, 64, 48), atmo));

    // Layout: globe right of the copy on wide screens, above it on narrow ones.
    let wide = true;
    const fit = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      wide = w >= 1024;
      camera.updateProjectionMatrix();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);

    // Pointer tilt, damped.
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      tilt.tx = (e.clientX / window.innerWidth - 0.5) * 0.25;
      tilt.ty = (e.clientY / window.innerHeight - 0.5) * 0.18;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);

    let lon = HOME.lon;
    let lat = HOME.lat;
    let zoom = 0;
    const clock = new THREE.Clock();
    const atmoTarget = new THREE.Color();
    const focus = new THREE.Vector3();
    let raf = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = clock.getElapsedTime();
      uniforms.uTime.value = reduce ? 0 : t;

      // Scroll → which leg we are on and how far along it.
      const s = Math.min(N - 1e-4, Math.max(0, progress.current * N));
      const leg = Math.floor(s);
      const within = s - leg;
      const travel = ease(Math.min(1, within / TRAVEL));

      arcs.forEach((a, i) => (a.mat.uniforms.uProg.value = i < leg ? 1 : i === leg ? travel : 0));
      for (let i = 0; i < heat.length; i++) {
        const target = i <= leg ? 1 : i === leg + 1 ? Math.max(0, (travel - 0.7) / 0.3) : 0;
        heat[i] += (target - heat[i]) * 0.08;
      }

      a: {
        const p = arcs[leg].curve.getPointAt(travel);
        head.geometry.attributes.position.setXYZ(0, p.x, p.y, p.z);
        head.geometry.attributes.position.needsUpdate = true;
        (head.material as THREE.ShaderMaterial).uniforms.uOn.value = travel > 0.001 && travel < 0.999 ? 1 : 0;
        focus.copy(p).normalize();
        break a;
      }

      // Turn the globe so the traveller faces us, a little below centre.
      const tLon = Math.atan2(focus.x, focus.z) / D2R;
      const tLat = Math.asin(Math.max(-1, Math.min(1, focus.y))) / D2R;
      let dLon = tLon - lon;
      dLon = ((dLon + 540) % 360) - 180;
      lon += dLon * 0.06;
      lat += (tLat - lat) * 0.06;
      tilt.x += (tilt.tx - tilt.x) * 0.05;
      tilt.y += (tilt.ty - tilt.y) * 0.05;
      globe.rotation.set((lat - 3) * D2R + tilt.y, -lon * D2R + tilt.x, 0, "XYZ");

      // Pull back while flying, lean in on arrival.
      const flying = travel > 0 && travel < 1 ? Math.sin(Math.PI * travel) : 0;
      zoom += (flying - zoom) * 0.06;
      camera.position.set(0, 0, (wide ? 4.7 : 7.2) + zoom * 0.6);
      world.position.set(wide ? 0.95 : 0, wide ? 0 : 0.95, 0);
      if (!reduce) world.rotation.z = Math.sin(t * 0.15) * 0.03;

      atmoTarget.set(stepColor(leg));
      atmo.uniforms.uColor.value.lerp(atmoTarget, 0.04);
      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | undefined;
        mat?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress, reduce]);

  return <div ref={host} className="absolute inset-0" aria-hidden="true" />;
}

export default function ThermalJourney() {
  const reduce = !!useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [active, setActive] = useState(0);
  const [p, setP] = useState(0);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const v = Math.min(1, Math.max(0, -r.top / Math.max(1, span)));
      progress.current = v;
      setP(v);
      setActive(Math.min(N - 1, Math.floor(v * N)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const role = STEPS[active];
  const jump = (i: number) => {
    const el = section.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + span * ((i + TRAVEL + 0.05) / N), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section
      id="journey"
      ref={section}
      data-header="dark"
      data-askbar-hide
      aria-label="Where I've worked"
      className="relative text-white"
      style={{ background: INK, height: `${(N + 1) * 100}vh` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* A slow thermal aura behind the globe that warms with the career. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-[background] duration-[1400ms]"
          style={{
            background: `radial-gradient(60% 70% at 72% 50%, ${stepColor(active)}33 0%, transparent 60%), radial-gradient(40% 50% at 20% 90%, ${RAMP[1]}22 0%, transparent 70%)`,
          }}
        />
        <Globe progress={progress} reduce={reduce} />
        {/* Grain, so the gradients never band. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")" }} />

        <div className="relative mx-auto flex h-full w-full max-w-[1320px] flex-col px-5 pb-8 pt-24 sm:px-8 lg:pt-28">
          <div className="flex items-baseline justify-between gap-6">
            <p className="text-[14px] text-white/55">Where I&rsquo;ve worked</p>
            <p className="hidden text-[14px] tabular-nums text-white/55 sm:block">Six teams, five cities, 2022 to now</p>
          </div>

          <div className="mt-auto max-w-[560px] lg:mb-auto lg:mt-[12vh]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? undefined : { opacity: 0, y: -18, filter: "blur(10px)" }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <p
                  className="bg-clip-text text-[clamp(4.5rem,11vw,9.5rem)] font-extrabold leading-[0.85] tracking-[-0.06em] text-transparent"
                  style={{ backgroundImage: `linear-gradient(100deg, #fff 10%, ${stepColor(active)} 70%)` }}
                >
                  {role.years.slice(0, 4)}
                </p>
                <h3 className="mt-5 text-[clamp(1.6rem,2.6vw,2.4rem)] font-bold leading-[1.05] tracking-[-0.035em]">{role.org}</h3>
                <p className="mt-2 text-[15px] text-white/60">
                  {role.role} &middot; {role.place} &middot; {role.years.endsWith("–") ? `${role.years}now` : role.years}
                </p>
                <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.6] text-white/85">{role.outcome}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* The thermal timeline: tap a stop to fly there. */}
          <div className="mt-10">
            <div className="relative h-[3px] rounded-full bg-white/10">
              <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${p * 100}%`, backgroundImage: rampCss, backgroundSize: `${100 / Math.max(p, 0.001)}% 100%` }} />
            </div>
            <ol className="mt-4 grid" style={{ gridTemplateColumns: `repeat(${N}, minmax(0, 1fr))` }}>
              {STEPS.map((r, i) => (
                <li key={r.org + r.years}>
                  <button
                    onClick={() => jump(i)}
                    className={`group flex w-full flex-col items-start gap-1 text-left transition-colors duration-500 ${i === active ? "text-white" : i < active ? "text-white/60" : "text-white/30"} hover:text-white`}
                  >
                    <span className={`text-[13px] tabular-nums ${i === active ? "" : "max-sm:invisible"}`}>{r.years}</span>
                    <span className="hidden text-[13px] leading-tight sm:block">{r.place.split(",")[0]}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
