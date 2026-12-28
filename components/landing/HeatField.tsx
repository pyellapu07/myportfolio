"use client";

import { useEffect, useRef } from "react";

// A live heat field: a small grid where heat is deposited, spreads to its
// neighbours and cools, drawn through the same thermal palette as the terrain.
// Sources come from the caller each frame (normalised 0..1 positions); the
// pointer adds its own warmth. The grid is tiny and the browser scales it up,
// which is what makes it read as soft infrared rather than pixels.

export type HeatSource = { x: number; y: number; r?: number; a?: number };

const STOPS: [number, [number, number, number]][] = [
  [0, [7, 6, 10]],
  [0.18, [36, 13, 66]],
  [0.36, [120, 23, 107]],
  [0.54, [217, 59, 64]],
  [0.72, [255, 133, 31]],
  [0.88, [255, 219, 133]],
  [1, [255, 250, 235]],
];

// On paper the scale runs the other way round: cool is the page itself, heat
// deepens through peach and coral to a plum core, like a printed heat map.
const STOPS_LIGHT: [number, [number, number, number]][] = [
  [0, [244, 241, 236]],
  [0.2, [251, 224, 200]],
  [0.4, [255, 178, 120]],
  [0.6, [240, 106, 72]],
  [0.8, [196, 50, 104]],
  [1, [96, 28, 122]],
];

const makeLut = (STOPS: [number, [number, number, number]][]) => {
  const t = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const v = i / 255;
    let k = 0;
    while (k < STOPS.length - 2 && v > STOPS[k + 1][0]) k++;
    const [a, ca] = STOPS[k];
    const [b, cb] = STOPS[k + 1];
    const f = Math.min(1, Math.max(0, (v - a) / (b - a)));
    for (let c = 0; c < 3; c++) t[i * 3 + c] = ca[c] + (cb[c] - ca[c]) * f;
  }
  return t;
};
const LUT_DARK = makeLut(STOPS);
const LUT_LIGHT = makeLut(STOPS_LIGHT);

export default function HeatField({
  sources,
  pointer = true,
  cool = 0.972,
  gain = 1,
  ceiling = 0.92,
  cell = 7,
  className = "",
  reduce = false,
  tone = "dark",
}: {
  /** Called every frame; return where heat is entering the field. */
  sources?: () => HeatSource[];
  pointer?: boolean;
  /** Share of heat kept each frame. */
  cool?: number;
  gain?: number;
  /** Brightest value drawn, so the field never washes out to white. */
  ceiling?: number;
  /** Grid cell size in CSS pixels; smaller is finer and costs more. */
  cell?: number;
  className?: string;
  reduce?: boolean;
  tone?: "dark" | "light";
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const src = useRef(sources);
  src.current = sources;

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let W = 160;
    let H = 90;
    let a = new Float32Array(0);
    let b = new Float32Array(0);
    let img: ImageData;
    const size = () => {
      const r = cv.getBoundingClientRect();
      W = Math.min(240, Math.max(48, Math.round(r.width / cell)));
      H = Math.max(24, Math.round((W * r.height) / Math.max(1, r.width)));
      cv.width = W;
      cv.height = H;
      a = new Float32Array(W * H);
      b = new Float32Array(W * H);
      img = ctx.createImageData(W, H);
      for (let i = 3; i < img.data.length; i += 4) img.data[i] = 255;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);

    const ptr = { x: -1, y: -1, on: false, v: 0 };
    let last = { x: -1, y: -1 };
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      ptr.on = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      if (last.x >= 0) ptr.v = Math.min(1, ptr.v + Math.hypot(x - last.x, y - last.y) * 6);
      ptr.x = x;
      ptr.y = y;
      last = { x, y };
    };
    if (pointer) window.addEventListener("pointermove", onMove, { passive: true });

    const splat = (sx: number, sy: number, rad: number, amt: number) => {
      const cx = sx * W;
      const cy = sy * H;
      const R = Math.max(1.5, rad * W);
      const x0 = Math.max(0, Math.floor(cx - R * 2));
      const x1 = Math.min(W - 1, Math.ceil(cx + R * 2));
      const y0 = Math.max(0, Math.floor(cy - R * 2));
      const y1 = Math.min(H - 1, Math.ceil(cy + R * 2));
      const inv = 1 / (2 * R * R);
      for (let y = y0; y <= y1; y++)
        for (let x = x0; x <= x1; x++) {
          const d = (x - cx) ** 2 + (y - cy) ** 2;
          a[y * W + x] += amt * Math.exp(-d * inv);
        }
    };

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "80px" });
    io.observe(cv);

    let raf = 0;
    let warm = reduce ? 160 : 0;
    const step = () => {
      for (const s of src.current?.() ?? []) splat(s.x, s.y, s.r ?? 0.06, (s.a ?? 0.08) * gain);
      if (pointer && ptr.on) {
        splat(ptr.x, ptr.y, 0.014, (0.02 + ptr.v * 0.06) * gain);
        ptr.v *= 0.9;
      }
      // Spread to neighbours and cool.
      for (let y = 0; y < H; y++) {
        const ym = y > 0 ? y - 1 : y;
        const yp = y < H - 1 ? y + 1 : y;
        for (let x = 0; x < W; x++) {
          const xm = x > 0 ? x - 1 : x;
          const xp = x < W - 1 ? x + 1 : x;
          const i = y * W + x;
          const n = a[ym * W + x] + a[yp * W + x] + a[y * W + xm] + a[y * W + xp];
          b[i] = (a[i] * 0.5 + n * 0.125) * cool;
        }
      }
      const t = a;
      a = b;
      b = t;
    };
    const LUT = tone === "light" ? LUT_LIGHT : LUT_DARK;
    const draw = () => {
      const d = img.data;
      for (let i = 0, j = 0; i < a.length; i++, j += 4) {
        // Soft knee so hot spots roll off instead of clipping.
        const v = 1 - Math.exp(-a[i] * 1.6);
        const k = Math.min(255, Math.max(0, Math.round(v * ceiling * 255))) * 3;
        d[j] = LUT[k];
        d[j + 1] = LUT[k + 1];
        d[j + 2] = LUT[k + 2];
      }
      ctx.putImageData(img, 0, 0);
    };
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      if (reduce) {
        // Settle once into a still image, then stop working.
        while (warm-- > 0) step();
        if (warm === -1) draw();
        return;
      }
      step();
      draw();
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [cell, cool, gain, ceiling, pointer, reduce, tone]);

  return <canvas ref={canvas} aria-hidden="true" className={`block h-full w-full ${className}`} style={{ imageRendering: "auto" }} />;
}
