"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Tile, TryIt } from "../blocks";

const EASE = [0.16, 0.84, 0.24, 1] as const;
const T = "#C25E43";
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Mon", "Tue", "Wed", "Thu", "Fri"];

/**
 * Steel dictates the schedule: the flange's dock date is a hard predecessor,
 * so moving the truck moves the weld, and everything after it.
 */
export function SteelSchedule() {
  const [arrive, setArrive] = useState(3); // index into DAYS
  const fitUp = Math.max(arrive + 1, 1);
  const tasks = [
    { name: "Cut and bevel spool", start: 0, len: 2, kind: "free" },
    { name: "Flange on the truck", start: 0, len: arrive, kind: "material" },
    { name: "Fit-up", start: fitUp, len: 1, kind: "gated" },
    { name: "Weld 4 of spool", start: fitUp + 1, len: 2, kind: "gated" },
    { name: "Hydro test", start: fitUp + 3, len: 1, kind: "gated" },
  ];
  const ship = fitUp + 4;
  const late = ship > 8;
  return (
    <Tile bg="#141416" className="min-h-[560px]">
      <TryIt>Drag the truck</TryIt>
      <div className="relative p-6 md:p-10">
        <p className="text-[26px] font-semibold tracking-tight">Steel dictates the schedule</p>
        <p className="text-[15px] text-white/55">Move the flange&rsquo;s dock date. The weld can&rsquo;t start before the steel does.</p>

        <div className="mt-8 overflow-x-auto">
          <div className="min-w-[640px]">
            <div className="grid grid-cols-[170px_repeat(10,1fr)] text-[12px] text-white/40">
              <span />
              {DAYS.map((d, i) => (
                <span key={i} className={`border-l border-white/[0.06] pl-1.5 ${i === 8 ? "text-white/80" : ""}`}>{i === 8 ? "Ship" : d}</span>
              ))}
            </div>
            <div className="relative mt-2 space-y-2">
              {/* The ship window the customer was promised. */}
              <div className="pointer-events-none absolute bottom-0 top-0 border-l-2 border-dashed border-white/25" style={{ left: `calc(170px + (100% - 170px) * ${8 / 10})` }} />
              {tasks.map((t) => (
                <div key={t.name} className="grid grid-cols-[170px_1fr] items-center">
                  <span className="pr-3 text-[14px] text-white/75">{t.name}</span>
                  <div className="relative h-9 rounded-[6px] bg-white/[0.03]">
                    <motion.div
                      className="absolute inset-y-1 flex items-center rounded-[5px] px-2 text-[12px] font-semibold"
                      animate={{ left: `${(t.start / 10) * 100}%`, width: `${(Math.max(t.len, 0.35) / 10) * 100}%` }}
                      transition={{ duration: 0.6, ease: EASE }}
                      style={{
                        background: t.kind === "material" ? "repeating-linear-gradient(135deg, #f2c14e 0 8px, #e0ad35 8px 16px)" : t.kind === "gated" ? (late ? "#e5484d" : T) : "rgba(255,255,255,0.22)",
                        color: t.kind === "material" ? "#1a1a1a" : "#fff",
                      }}
                    >
                      {t.kind === "material" && <span className="ml-auto">🚚</span>}
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <label className="block">
            <span className="text-[14px] text-white/60">Flange arrives at the dock: <strong className="text-white">{DAYS[arrive]}{arrive > 4 ? " next week" : ""}</strong></span>
            <input type="range" min={1} max={6} value={arrive} onChange={(e) => setArrive(+e.target.value)} className="mt-3 w-full accent-[#C25E43]" aria-label="Dock date" />
          </label>
          <motion.div key={String(late)} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`rounded-[10px] px-5 py-3 text-[15px] font-semibold ${late ? "bg-[#e5484d]" : "bg-white text-black"}`}>
            {late ? `Misses the ship date by ${ship - 8} day${ship - 8 > 1 ? "s" : ""}` : "Ships on time"}
          </motion.div>
        </div>
      </div>
    </Tile>
  );
}

/**
 * The glove contract: rows stay a dense 28px to look at, but every button
 * answers anywhere in a 44px box. Your pointer here is a gloved fingertip.
 */
export function GloveTargets() {
  const [contract, setContract] = useState(true);
  const [hits, setHits] = useState({ ok: 0, miss: 0 });
  const [tip, setTip] = useState<{ x: number; y: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const R = 22; // a gloved fingertip is about the size of the 44px box

  const tap = (e: React.MouseEvent) => {
    const b = box.current?.getBoundingClientRect();
    if (!b) return;
    const x = e.clientX, y = e.clientY;
    const targets = box.current!.querySelectorAll<HTMLElement>("[data-target]");
    let hit = false;
    targets.forEach((t) => {
      const r = t.getBoundingClientRect();
      const pad = contract ? 8 : 0; // 28px visual + 8px each side = 44px
      const cx = Math.max(r.left - pad, Math.min(x, r.right + pad));
      const cy = Math.max(r.top - pad, Math.min(y, r.bottom + pad));
      // The glove lands where the centre of the fingertip is; a miss is when it sits outside the box.
      if (Math.hypot(cx - x, cy - y) < 2) hit = true;
    });
    setHits((h) => (hit ? { ...h, ok: h.ok + 1 } : { ...h, miss: h.miss + 1 }));
  };

  return (
    <Tile bg={T} className="min-h-[520px]">
      <TryIt>Tap with the glove</TryIt>
      <div className="relative flex h-full min-h-[520px] flex-col p-6 md:p-10">
        <div className="inline-flex self-start rounded-full bg-black/25 p-1">
          {[true, false].map((v) => (
            <button key={String(v)} onClick={() => { setContract(v); setHits({ ok: 0, miss: 0 }); }} className="relative z-10 px-4 py-1.5 text-[14px] font-semibold">
              {contract === v && <motion.span layoutId="glove-tg" className="absolute inset-0 -z-10 rounded-full bg-white" transition={{ duration: 0.45, ease: EASE }} />}
              <span className={contract === v ? "text-black" : "text-white/80"}>{v ? "44px contract" : "28px only"}</span>
            </button>
          ))}
        </div>
        <div
          ref={box}
          onMouseMove={(e) => {
            const b = box.current!.getBoundingClientRect();
            setTip({ x: e.clientX - b.left, y: e.clientY - b.top });
          }}
          onMouseLeave={() => setTip(null)}
          onClick={tap}
          className="relative mt-6 flex-1 cursor-none overflow-hidden rounded-[10px] bg-[#f6f2ed] p-4 text-black"
        >
          {["Skid 1 piping · spool 4", "Skid 1 piping · spool 5", "Skid 2 frame · gusset", "Skid 2 frame · base rail"].map((row) => (
            <div key={row} className="flex h-[52px] items-center justify-between border-b border-black/10 text-[14px]">
              <span className="text-black/70">{row}</span>
              <span className="flex gap-3">
                {["Start", "Block"].map((a) => (
                  <span key={a} data-target className="relative grid h-[28px] place-items-center rounded-[6px] border border-black/25 px-3 text-[13px] font-semibold">
                    {contract && <span className="pointer-events-none absolute -inset-2 rounded-[8px] border border-dashed" style={{ borderColor: T }} />}
                    {a}
                  </span>
                ))}
              </span>
            </div>
          ))}
          {tip && (
            <span className="pointer-events-none absolute rounded-full border-2 border-black/60 bg-black/10" style={{ width: R * 2, height: R * 2, left: tip.x - R, top: tip.y - R }}>
              <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black" />
            </span>
          )}
        </div>
        <div className="mt-5 flex items-center gap-6 text-[15px]">
          <span><strong className="text-[28px]">{hits.ok}</strong> landed</span>
          <span><strong className="text-[28px]">{hits.miss}</strong> missed</span>
          <span className="ml-auto max-w-[30ch] text-right text-[13px] text-white/80">Dense to look at, forgiving to touch.</span>
        </div>
      </div>
    </Tile>
  );
}

/**
 * Under metal-halide glare, shadows wash out first. Stepped lightness is
 * what's still there when the lights are full on.
 */
export function GlareLadder() {
  const [glare, setGlare] = useState(0.55);
  const ladder = ["#1b1b1d", "#262629", "#323236", "#404045"];
  return (
    <Tile bg="#0f0f10" className="min-h-[520px]">
      <TryIt>Turn up the lights</TryIt>
      <div className="relative flex h-full min-h-[520px] flex-col p-6 md:p-10">
        <p className="text-[26px] font-semibold tracking-tight">Shadows versus a surface ladder</p>
        <p className="text-[15px] text-white/55">Same three cards, two ways to show depth.</p>
        <div className="relative mt-6 grid flex-1 grid-cols-2 gap-3">
          {[false, true].map((isLadder) => (
            <div key={String(isLadder)} className="relative overflow-hidden rounded-[10px] p-4" style={{ background: isLadder ? ladder[0] : "#2a2a2d" }}>
              <p className="text-[13px] font-semibold text-white/70">{isLadder ? "Stepped lightness" : "Drop shadows"}</p>
              <div className="mt-4 space-y-3">
                {[1, 2, 3].map((lvl) => (
                  <div
                    key={lvl}
                    className="h-14 rounded-[8px]"
                    style={
                      isLadder
                        ? { background: ladder[lvl], marginLeft: lvl * 10 }
                        : { background: "#2a2a2d", marginLeft: lvl * 10, boxShadow: `0 ${lvl * 6}px ${lvl * 14}px rgba(0,0,0,${0.35 + lvl * 0.1})` }
                    }
                  />
                ))}
              </div>
              {/* Glare: a wash that flattens contrast, strongest on soft gradients. */}
              <div className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(circle at 70% 10%, rgba(255,250,235,${glare}) 0%, rgba(255,250,235,${glare * 0.75}) 60%, rgba(255,250,235,${glare * 0.6}) 100%)`, mixBlendMode: "screen" }} />
            </div>
          ))}
        </div>
        <label className="mt-6 block">
          <span className="text-[14px] text-white/60">High-bay glare</span>
          <input type="range" min={0} max={0.8} step={0.01} value={glare} onChange={(e) => setGlare(+e.target.value)} className="mt-2 w-full accent-[#C25E43]" aria-label="Glare" />
        </label>
      </div>
    </Tile>
  );
}
