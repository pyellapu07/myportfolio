"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Tile, TryIt } from "../blocks";

const EASE = [0.16, 0.84, 0.24, 1] as const;
const LEAF = "#7DB044";
const AMBER = "#F59E0B";

/* Al Jazirah 2022, read from the monthly in-season score column on the
   492-point reference set. These are the figures the build reports. */
const MONTHS = [
  { m: "Jan", area: 0, crop: 0, stage: "Bare, unplanted soil" },
  { m: "Jun", area: 0.92, crop: 163, stage: "Onset: land preparation into sowing" },
  { m: "Sep", area: 1.26, crop: 225, stage: "Peak vegetative greenness" },
  { m: "Nov", area: 1.53, crop: 272, stage: "Harvest window" },
];

/** A fixed scatter of 492 points so the field reads like the reference set. */
function useField(n: number, seed = 7) {
  return useMemo(() => {
    // Park-Miller sequence, so the same seed always draws the same field.
    const seq: number[] = [];
    for (let i = 0, v = seed; i < n * 3; i++) {
      v = (v * 16807) % 2147483647;
      seq.push(v / 2147483647);
    }
    return Array.from({ length: n }, (_, i) => ({ x: seq[i * 3], y: seq[i * 3 + 1], k: seq[i * 3 + 2] }));
  }, [n, seed]);
}

/**
 * The season emerges from the data: scrub the month and the same 492 reference
 * plots re-read against the monthly score, so the area grows the way crops do.
 */
export function SeasonScrubber() {
  const [i, setI] = useState(2);
  const pts = useField(492);
  const t = MONTHS[i];
  // Rank points by k so the same plots stay crop as the season fills in.
  const ranked = useMemo(() => [...pts].sort((a, b) => a.k - b.k), [pts]);
  return (
    <Tile bg="#13170f" className="min-h-[600px]">
      <TryIt>Scrub the season</TryIt>
      <div className="relative grid h-full min-h-[600px] gap-6 p-6 pt-16 md:grid-cols-[1.2fr_1fr] md:p-10">
        <div className="relative overflow-hidden rounded-[10px] bg-[#1c2216]">
          <svg viewBox="0 0 100 100" className="h-full min-h-[300px] w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            {ranked.map((p, j) => (
              <motion.circle
                key={j}
                cx={4 + p.x * 92}
                cy={4 + p.y * 92}
                r={0.85}
                initial={false}
                animate={{ fill: j < t.crop ? LEAF : "rgba(255,255,255,0.18)" }}
                transition={{ duration: 0.5, ease: EASE, delay: (j % 40) * 0.006 }}
              />
            ))}
          </svg>
          <span className="absolute bottom-3 left-3 rounded-[4px] bg-black/60 px-2 py-1 text-[12.5px] text-white/80">{t.crop} of 492 plots read as crop</span>
        </div>
        <div className="flex flex-col">
          <p className="text-[15px] text-white/55">Al Jazirah, 2022</p>
          <motion.p key={t.m} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.45, ease: EASE }} className="mt-2 text-[clamp(56px,7vw,104px)] font-semibold leading-none tracking-tight tabular-nums">
            {t.area === 0 ? "0" : `${t.area.toFixed(2)}M`}
            <span className="ml-2 text-[0.35em] font-medium text-white/50">ha</span>
          </motion.p>
          <p className="mt-3 text-[17px] text-white/75">{t.stage}</p>
          <p className="mt-6 max-w-[38ch] text-[15px] leading-relaxed text-white/55">
            January reading exactly zero is the useful result. The monthly model isn&rsquo;t hedging toward an annual average; it&rsquo;s reporting an empty field.
          </p>
          <div className="mt-auto pt-8">
            <div className="flex rounded-full bg-white/[0.08] p-1">
              {MONTHS.map((mm, k) => (
                <button key={mm.m} onClick={() => setI(k)} className="relative z-10 flex-1 py-2 text-[14px] font-semibold">
                  {k === i && <motion.span layoutId="tgi-month" className="absolute inset-0 -z-10 rounded-full" style={{ background: LEAF }} transition={{ duration: 0.45, ease: EASE }} />}
                  <span className={k === i ? "text-[#0f1409]" : "text-white/70"}>{mm.m}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Tile>
  );
}

/**
 * Area estimation multiplies every reference label across its stratum, so one
 * wrong label moves the published figure. How far depends on how many labels
 * there are: the sandbox and the production set, side by side.
 */
export function OneWrongLabel() {
  const [set, setSet] = useState<"sandbox" | "production">("sandbox");
  const [flipped, setFlipped] = useState<number | null>(null);
  const n = set === "sandbox" ? 50 : 492;
  const perLabel = set === "sandbox" ? 46300 : 5600;
  const pts = useField(n, set === "sandbox" ? 3 : 11);
  const base = set === "sandbox" ? 1.04 : 1.65;
  const shown = flipped === null ? base : base + perLabel / 1e6;
  return (
    <Tile bg="#f3efe6" className="min-h-[560px]">
      <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-1.5 text-[12.5px] font-semibold text-white">Flip any point ▸</span>
      <div className="relative grid h-full min-h-[560px] gap-6 p-6 pt-16 text-[#15180f] md:grid-cols-[1fr_1.15fr] md:p-10">
        <div className="flex flex-col">
          <p className="text-[26px] font-semibold tracking-tight">One wrong label</p>
          <p className="mt-1 text-[15px] opacity-70">Relabel a single reference point from non-crop to crop and watch the published figure.</p>
          <div className="mt-6 inline-flex self-start rounded-full bg-black/[0.07] p-1">
            {(["sandbox", "production"] as const).map((k) => (
              <button key={k} onClick={() => { setSet(k); setFlipped(null); }} className="relative z-10 px-4 py-1.5 text-[14px] font-semibold">
                {set === k && <motion.span layoutId="tgi-set" className="absolute inset-0 -z-10 rounded-full bg-[#15180f]" transition={{ duration: 0.45, ease: EASE }} />}
                <span className={set === k ? "text-white" : "opacity-70"}>{k === "sandbox" ? "50-point sandbox" : "492 ground points"}</span>
              </button>
            ))}
          </div>
          <p className="mt-8 text-[14px] font-medium opacity-60">Calibrated area</p>
          <motion.p key={shown} initial={{ scale: 0.96, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4, ease: EASE }} className="origin-left text-[clamp(48px,6vw,84px)] font-semibold leading-none tracking-tight tabular-nums">
            {shown.toFixed(2)}M ha
          </motion.p>
          <p className="mt-3 text-[16px]">
            {flipped === null ? (
              <span className="opacity-60">Pick a hollow point on the field.</span>
            ) : (
              <>
                One label moved it by <strong className="tabular-nums">{perLabel.toLocaleString()} ha</strong>
                {set === "sandbox" ? ", about the size of a district." : ", roughly an eighth of the sandbox swing."}
              </>
            )}
          </p>
          <p className="mt-auto pt-6 text-[13.5px] leading-relaxed opacity-60">
            Per-label weights as measured on each set: about 46,300 ha on 50 points, 5,000 to 6,100 ha on 492. That&rsquo;s why the model stays read-only until an analyst asks to override, and overrides never touch calibration.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-[10px] bg-[#e4dfd2]">
          <svg viewBox="0 0 100 100" className="h-full min-h-[300px] w-full" preserveAspectRatio="xMidYMid meet">
            {pts.map((p, j) => {
              const crop = p.k < 0.45 || j === flipped;
              const r = set === "sandbox" ? 2.4 : 1.1;
              return (
                <motion.circle
                  key={`${set}-${j}`}
                  cx={5 + p.x * 90}
                  cy={5 + p.y * 90}
                  r={r}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: j === flipped ? 1.6 : 1 }}
                  transition={{ duration: 0.4, ease: EASE, delay: Math.min(j, 60) * 0.004 }}
                  fill={crop ? (j === flipped ? AMBER : "#3B6B22") : "#fff"}
                  stroke={crop ? "none" : "#3B6B22"}
                  strokeWidth={set === "sandbox" ? 0.5 : 0.3}
                  style={{ cursor: crop && j !== flipped ? "default" : "pointer", transformOrigin: `${5 + p.x * 90}px ${5 + p.y * 90}px` }}
                  onClick={() => !crop && setFlipped(j)}
                />
              );
            })}
          </svg>
        </div>
      </div>
    </Tile>
  );
}
