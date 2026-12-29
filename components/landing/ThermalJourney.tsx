"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { ROLES } from "./content";
import { buildLandmark, landmarkFor, landmarkName } from "./landmarks";

// Where I've worked, as a low flight over thermal terrain. Each role is a
// peak along one ridge line, oldest first. Scrolling flies a drone camera from
// peak to peak; the terrain is read through a thermal palette with contour
// lines, and every peak warms once the flight has reached it. The copy for the
// role in focus sits on the left in a light grotesk.

const BG = "#07060a";
const EASE = [0.16, 0.84, 0.24, 1] as const;
const STEPS = [...ROLES].reverse();
const N = STEPS.length;
const GAP = 11; // distance between peaks along the ridge

// Peaks: along x by time, meandering in z, with a little variety in height.
const PEAKS = STEPS.map((_, i) => ({
  x: i * GAP,
  z: Math.sin(i * 1.7) * 3.2,
  h: 3.1 + ((i * 37) % 5) * 0.22,
  s: 2.7,
}));

/** Deterministic value noise and fbm, so the terrain is the same every visit. */
function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x: number, y: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x: number, y: number) {
  let f = 0;
  let amp = 0.5;
  let fr = 1;
  for (let o = 0; o < 5; o++) {
    f += amp * noise(x * fr, y * fr);
    fr *= 2.03;
    amp *= 0.5;
  }
  return f;
}

/** Ridged fbm: sharp crests and eroded valleys instead of soft hills. */
function ridged(x: number, y: number) {
  let f = 0;
  let amp = 0.5;
  let fr = 1;
  let prev = 1;
  for (let o = 0; o < 6; o++) {
    const r = 1 - Math.abs(noise(x * fr, y * fr) * 2 - 1);
    f += r * r * amp * prev;
    prev = r;
    fr *= 2.1;
    amp *= 0.5;
  }
  return f;
}

/** Terrain height: a ridged mountain range, a spine that joins the summits, the summits themselves. */
function height(x: number, z: number) {
  let h = ridged(x * 0.075 + 3, z * 0.075) * 3.4 - 0.9 + (fbm(x * 0.4 + 9, z * 0.4) - 0.5) * 0.35;
  const t = Math.max(0, Math.min(N - 1, x / GAP));
  const spineZ = Math.sin(t * 1.7) * 3.2;
  h += 1.1 * Math.exp(-((z - spineZ) ** 2) / 18) * (0.6 + 0.4 * fbm(x * 0.2, 3));
  for (const p of PEAKS) {
    const d2 = (x - p.x) ** 2 + ((z - p.z) * 1.2) ** 2;
    const rough = 0.55 + 0.75 * ridged(x * 0.22 + p.x, z * 0.22);
    h += p.h * Math.exp(-d2 / (2 * p.s * p.s)) * rough;
  }
  return h;
}

const THERMAL = /* glsl */ `
vec3 thermal(float t) {
  t = clamp(t, 0.0, 1.0);
  vec3 c0 = vec3(0.020, 0.016, 0.040);
  vec3 c1 = vec3(0.140, 0.050, 0.260);
  vec3 c2 = vec3(0.470, 0.090, 0.420);
  vec3 c3 = vec3(0.850, 0.230, 0.250);
  vec3 c4 = vec3(1.000, 0.520, 0.120);
  vec3 c5 = vec3(1.000, 0.860, 0.520);
  vec3 c6 = vec3(1.000, 0.980, 0.920);
  if (t < 0.18) return mix(c0, c1, t / 0.18);
  if (t < 0.36) return mix(c1, c2, (t - 0.18) / 0.18);
  if (t < 0.54) return mix(c2, c3, (t - 0.36) / 0.18);
  if (t < 0.72) return mix(c3, c4, (t - 0.54) / 0.18);
  if (t < 0.88) return mix(c4, c5, (t - 0.72) / 0.16);
  return mix(c5, c6, (t - 0.88) / 0.12);
}`;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const TRAVEL = 0.5; // share of each step spent flying; the rest is a hover

function Terrain({
  progress,
  reduce,
  labels,
}: {
  progress: React.MutableRefObject<number>;
  reduce: boolean;
  labels: React.MutableRefObject<(HTMLDivElement | null)[]>;
}) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(BG, 1);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 260);

    // Ground: one dense plane, heights baked on the CPU once.
    const W = (N - 1) * GAP + 40;
    const D = 80;
    const geo = new THREE.PlaneGeometry(W, D, 520, 380);
    geo.rotateX(-Math.PI / 2);
    geo.translate(((N - 1) * GAP) / 2, 0, 0);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    let maxH = 0;
    // Each summit is levelled into a small plateau for its landmark.
    const tops = PEAKS.map((p) => height(p.x, p.z) * 0.96);
    const level = (x: number, z: number, y: number) => {
      for (let k = 0; k < N; k++) {
        const d = Math.hypot(x - PEAKS[k].x, z - PEAKS[k].z);
        if (d < 2.2) {
          const t = Math.min(1, Math.max(0, (d - 1.3) / 0.9));
          const f = t * t * (3 - 2 * t);
          y = tops[k] * (1 - f) + Math.min(y, tops[k] + 0.4) * f;
        }
      }
      return y;
    };
    for (let i = 0; i < pos.count; i++) {
      const y = level(pos.getX(i), pos.getZ(i), height(pos.getX(i), pos.getZ(i)));
      pos.setY(i, y);
      maxH = Math.max(maxH, y);
    }
    geo.computeVertexNormals();

    const warmth = new Float32Array(N);
    const uniforms = {
      uMaxH: { value: maxH },
      uPeaks: { value: PEAKS.map((p) => new THREE.Vector3(p.x, p.h, p.z)) },
      uWarm: { value: warmth },
      uTime: { value: 0 },
      uFog: { value: new THREE.Color(BG) },
      uCam: { value: new THREE.Vector3() },
    };

    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: /* glsl */ `
        varying vec3 vW; varying vec3 vN;
        void main(){
          vec4 w = modelMatrix * vec4(position, 1.0);
          vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: /* glsl */ `
        ${THERMAL}
        uniform float uMaxH; uniform vec3 uPeaks[${N}]; uniform float uWarm[${N}];
        uniform float uTime; uniform vec3 uFog; uniform vec3 uCam;
        varying vec3 vW; varying vec3 vN;
        float grain(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
        void main(){
          float h = max(vW.y, 0.0) / uMaxH;
          // Heat: a cold base by height, warmed around every peak the flight has reached.
          float heat = h * 0.46;
          for (int i = 0; i < ${N}; i++) {
            vec2 d = vW.xz - uPeaks[i].xz;
            heat += uWarm[i] * exp(-dot(d,d) / 16.0) * (0.12 + h * 0.62) * 0.8;
          }
          // Slopes facing away from the light read a touch cooler, so the relief shows.
          float lit = 0.6 + 0.4 * clamp(dot(vN, normalize(vec3(-0.4, 0.8, 0.45))), 0.0, 1.0);
          vec3 col = thermal(min(heat, 0.86) * lit);
          // Contour lines: fine every 0.3 units, a stronger one every 1.5.
          float c = vW.y / 0.3;
          float fw = fwidth(c);
          float line = 1.0 - smoothstep(0.0, fw * 1.3, abs(fract(c - 0.5) - 0.5));
          float cm = vW.y / 1.5;
          float fm = fwidth(cm);
          float major = 1.0 - smoothstep(0.0, fm * 1.6, abs(fract(cm - 0.5) - 0.5));
          vec3 ink = mix(vec3(0.75,0.72,0.95), vec3(1.0,0.95,0.85), clamp(heat*1.4,0.0,1.0));
          // No contours on the levelled summits: a flat face would only shimmer.
          float plateau = smoothstep(0.985, 0.998, vN.y);
          col += ink * (line * 0.10 + major * 0.22) * (0.4 + heat) * (1.0 - plateau);
          // Sensor grain and distance fog.
          col += (grain(gl_FragCoord.xy + uTime) - 0.5) * 0.025;
          float dist = length(vW - uCam);
          float fog = 1.0 - exp(-pow(dist * 0.024, 2.0));
          gl_FragColor = vec4(mix(col, uFog, fog), 1.0);
        }`,
    });
    scene.add(new THREE.Mesh(geo, mat));

    // A model of each place stands on its summit, lit as the flight reaches it.
    const crests = PEAKS.map((p, k) => new THREE.Vector3(p.x, tops[k], p.z));
    const marks = STEPS.map((r, k) => {
      const m = buildLandmark(landmarkFor(r.place, r.org), "#12081c", "#ffd9a0");
      const c = crests[k];
      m.group.userData.base = /San Francisco/.test(r.place) ? 1.25 : 1.6;
      m.group.scale.setScalar(m.group.userData.base);
      m.group.position.set(c.x, c.y - 0.02, c.z);
      m.group.rotation.y = -0.65;
      scene.add(m.group);
      return m;
    });

    // The flight: viewpoints off to the side of each summit, joined by a smooth path.
    const view = (i: number) => {
      const c = crests[i];
      return new THREE.Vector3(c.x - 10.5, c.y + 5.2, c.z + 12.5);
    };
    const look = (i: number) => new THREE.Vector3(crests[i].x + 2, crests[i].y * 0.55, crests[i].z - 1);
    const camPath = new THREE.CatmullRomCurve3(crests.map((_, i) => view(i)), false, "centripetal");
    const lookPath = new THREE.CatmullRomCurve3(crests.map((_, i) => look(i)), false, "centripetal");

    const fit = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // On wide screens the copy sits left, so frame the summit right of centre.
      camera.clearViewOffset();
      if (w >= 1024) camera.setViewOffset(w, h, -w * 0.16, 0, w, h);
      else camera.setViewOffset(w, h, 0, h * 0.1, w, h);
      camera.updateProjectionMatrix();
      // Phones frame the summits tighter, so the models come down a size.
      const k = w < 1024 ? 0.78 : 1;
      marks.forEach((m) => m.group.scale.setScalar(m.group.userData.base * k));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);

    const sway = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      sway.tx = (e.clientX / window.innerWidth - 0.5) * 1.2;
      sway.ty = (e.clientY / window.innerHeight - 0.5) * 0.6;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "120px" });
    io.observe(el);

    const clock = new THREE.Clock();
    const camPos = new THREE.Vector3().copy(view(0));
    const camLook = new THREE.Vector3().copy(look(0));
    const tmp = new THREE.Vector3();
    const proj = new THREE.Vector3();
    let raf = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = clock.getElapsedTime();
      uniforms.uTime.value = reduce ? 0 : t;

      const s = Math.min(N - 1, Math.max(0, progress.current * N - (1 - TRAVEL)));
      const leg = Math.floor(s);
      const within = s - leg;
      const u = (leg + ease(Math.min(1, within / TRAVEL))) / Math.max(1, N - 1);

      camPath.getPoint(Math.min(1, u), tmp);
      // A slow drone drift on the hover, and a little parallax from the pointer.
      sway.x += (sway.tx - sway.x) * 0.04;
      sway.y += (sway.ty - sway.y) * 0.04;
      tmp.x += sway.x + (reduce ? 0 : Math.sin(t * 0.35) * 0.35);
      tmp.y += -sway.y + (reduce ? 0 : Math.sin(t * 0.5) * 0.12);
      camPos.lerp(tmp, 0.08);
      lookPath.getPoint(Math.min(1, u), tmp);
      camLook.lerp(tmp, 0.08);
      camera.position.copy(camPos);
      camera.lookAt(camLook);
      uniforms.uCam.value.copy(camPos);

      const here = Math.min(N - 1, Math.round(u * (N - 1)));
      for (let i = 0; i < N; i++) {
        const target = i < here ? 0.55 : i === here ? 1 : 0;
        warmth[i] += (target - warmth[i]) * 0.05;
        marks[i].solid.opacity = Math.min(1, warmth[i] * 1.6) * 0.92;
        marks[i].edge.opacity = Math.min(1, 0.15 + warmth[i] * 1.2);
        marks[i].group.position.y = crests[i].y - 0.02 - (1 - Math.min(1, warmth[i] * 1.5)) * 0.25;
        // Summit labels follow their peaks on screen.
        const lab = labels.current[i];
        if (lab) {
          proj.copy(crests[i]).setY(crests[i].y + 2.75).project(camera);
          const on = proj.z < 1 && warmth[i] > 0.05 && (-proj.y * 0.5 + 0.5) * el.clientHeight > 110;
          const x = (proj.x * 0.5 + 0.5) * el.clientWidth;
          const y = (-proj.y * 0.5 + 0.5) * el.clientHeight;
          lab.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
          lab.style.opacity = on ? String(Math.min(1, warmth[i] * 1.4)) : "0";
        }
      }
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
        (m.material as THREE.Material | undefined)?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress, reduce, labels]);

  return <div ref={host} className="absolute inset-0" aria-hidden="true" />;
}

export default function ThermalJourney() {
  const reduce = !!useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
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
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + span * ((i + 0.75) / N), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section
      id="journey"
      ref={section}
      data-header="dark"
      data-askbar-hide
      aria-label="Where I've worked"
      className="relative text-white"
      style={{ background: BG, height: `${(N + 1) * 100}vh` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Terrain progress={progress} reduce={reduce} labels={labels} />

        {/* Summit labels, positioned by the scene each frame. */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          {STEPS.map((r, i) => (
            <div
              key={r.org + r.years}
              ref={(el) => {
                labels.current[i] = el;
              }}
              className="absolute left-0 top-0 whitespace-nowrap text-[12px] tracking-[0.01em] text-white/80 opacity-0 transition-opacity duration-500"
            >
              <span className="mr-1.5 inline-block h-1 w-1 translate-y-[-2px] rounded-full bg-[#ffd9a0]" />
              {r.place.split(",")[0]} &middot; {r.years}
              <span className="block pl-3 text-white/45">{landmarkName(r.place, r.org)}</span>
            </div>
          ))}
        </div>

        {/* Readability: darken the copy side and the top edge, softly. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(7,6,10,0.85)_0%,rgba(7,6,10,0.35)_38%,transparent_60%)] max-lg:bg-[linear-gradient(0deg,rgba(7,6,10,0.92)_0%,rgba(7,6,10,0.6)_45%,transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#07060a] to-transparent" />

        <div className="relative mx-auto flex h-full w-full max-w-[1320px] flex-col px-5 pb-8 pt-24 sm:px-8 lg:pt-28">
          <div className="flex items-baseline justify-between gap-6 text-[14px] text-white/50">
            <p>Where I&rsquo;ve worked</p>
            <p className="hidden tabular-nums sm:block">Six teams, five cities, 2022 to now</p>
          </div>

          <div className="mt-auto max-w-[520px] lg:mb-auto lg:mt-[14vh]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 22, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? undefined : { opacity: 0, y: -14, filter: "blur(8px)" }}
                transition={{ duration: 0.75, ease: EASE }}
              >
                <p className="text-[clamp(4rem,9vw,8rem)] font-light leading-[0.9] tracking-[-0.04em] tabular-nums text-white/95">{role.years.slice(0, 4)}</p>
                <h3 className="mt-6 text-[clamp(1.5rem,2.3vw,2.1rem)] font-normal leading-[1.1] tracking-[-0.02em]">{role.org}</h3>
                <p className="mt-2 text-[15px] font-light text-white/55">
                  {role.role} &middot; {role.place}
                </p>
                <p className="mt-6 max-w-[46ch] text-[17px] font-light leading-[1.65] text-white/85">{role.outcome}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10">
            <div className="relative h-px bg-white/12">
              <div className="absolute inset-y-0 left-0" style={{ width: `${p * 100}%`, background: "linear-gradient(90deg, #3a1a6a, #c33a5a, #ff7a2a, #ffd9a0)" }} />
            </div>
            <ol className="mt-4 grid" style={{ gridTemplateColumns: `repeat(${N}, minmax(0, 1fr))` }}>
              {STEPS.map((r, i) => (
                <li key={r.org + r.years}>
                  <button
                    onClick={() => jump(i)}
                    className={`flex w-full flex-col items-start gap-0.5 text-left text-[13px] font-light transition-colors duration-500 hover:text-white ${i === active ? "text-white" : i < active ? "text-white/55" : "text-white/30"}`}
                  >
                    <span className={`tabular-nums ${i === active ? "" : "max-sm:invisible"}`}>{r.years}</span>
                    <span className="hidden leading-tight sm:block">{r.place.split(",")[0]}</span>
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
