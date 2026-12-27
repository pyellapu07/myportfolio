"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Tile, TryIt } from "../blocks";

const EASE = [0.16, 0.84, 0.24, 1] as const;

function Toggle<T extends string>({ value, options, onChange, dark = false }: { value: T; options: { v: T; label: string }[]; onChange: (v: T) => void; dark?: boolean }) {
  return (
    <div className={`relative inline-flex rounded-full p-1 ${dark ? "bg-black/25" : "bg-white/10"}`}>
      {options.map((o) => (
        <button key={o.v} onClick={() => onChange(o.v)} className="relative z-10 px-4 py-1.5 text-[14px] font-semibold">
          {value === o.v && <motion.span layoutId={`tg-${options[0].v}`} className="absolute inset-0 -z-10 rounded-full bg-white" transition={{ duration: 0.45, ease: EASE }} />}
          <span className={value === o.v ? "text-black" : "text-white/75"}>{o.label}</span>
        </button>
      ))}
    </div>
  );
}

const STEPS = [
  { name: "About you", fields: ["Full name", "UMD email", "Year and major"] },
  { name: "Your skills", fields: ["Skills", "Languages and tools", "Portfolio link"] },
  { name: "Why Hack4Impact", fields: ["What draws you here", "A project you are proud of"] },
  { name: "Review", fields: ["Check your answers", "Submit"] },
];

/**
 * The form itself, before and after: thirty-three pages with no sense of
 * where you are, then four steps that always tell you.
 */
export function FormCompressor() {
  const [mode, setMode] = useState<"before" | "after">("before");
  const [page, setPage] = useState(1);
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();

  // The old form just keeps going: the page counter ticks on with no total.
  useEffect(() => {
    if (mode !== "before" || reduce) return;
    const t = setInterval(() => setPage((p) => (p >= 33 ? 1 : p + 1)), 420);
    return () => clearInterval(t);
  }, [mode, reduce]);

  return (
    <Tile bg="#3651e6" className="min-h-[640px]">
      <TryIt />
      <div className="relative flex h-full min-h-[640px] flex-col p-6 md:p-10">
        <Toggle value={mode} onChange={setMode} options={[{ v: "before", label: "33 pages" }, { v: "after", label: "4 steps" }]} dark />
        <div className="relative mt-8 flex flex-1 items-center justify-center">
          <AnimatePresence mode="wait">
            {mode === "before" ? (
              <motion.div key="b" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: EASE }} className="flex w-full max-w-[720px] flex-col items-center gap-8 sm:flex-row">
                <div className="relative h-[330px] w-full max-w-[420px] sm:h-[420px] sm:flex-1">
                  {Array.from({ length: 33 }).map((_, i) => {
                    const d = i - (page - 1);
                    const shown = d >= 0 && d < 8;
                    return (
                      <motion.div
                        key={i}
                        className="absolute inset-x-0 top-0 h-[340px] rounded-[10px] bg-white p-6 text-black shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]"
                        animate={{ y: shown ? d * 11 : d < 0 ? -60 : 88, scale: shown ? 1 - d * 0.035 : 0.7, opacity: shown ? 1 - d * 0.1 : 0, zIndex: 40 - Math.max(d, 0) }}
                        transition={{ duration: 0.35, ease: EASE }}
                      >
                        <div className="h-3 w-24 rounded bg-black/80" />
                        <div className="mt-6 space-y-3">
                          {[0, 1, 2, 3, 4].map((r) => (
                            <div key={r} className="flex items-center gap-3">
                              <span className="h-4 w-4 rounded-[3px] border-2 border-black/30" />
                              <span className="h-2.5 rounded bg-black/15" style={{ width: `${40 + ((i * 7 + r * 13) % 45)}%` }} />
                            </div>
                          ))}
                        </div>
                        <div className="absolute bottom-5 left-6 h-8 w-24 rounded bg-black/10" />
                        <div className="absolute bottom-5 right-6 h-8 w-24 rounded bg-black/80" />
                      </motion.div>
                    );
                  })}
                </div>
                <div className="w-full shrink-0 sm:w-[190px]">
                  <p className="text-[15px] text-white/70">You are on</p>
                  <p className="text-[64px] font-semibold leading-none tabular-nums">p.{page}</p>
                  <p className="mt-1 text-[22px] font-semibold text-white/50">of ???</p>
                  <p className="mt-6 text-[14px] leading-relaxed text-white/70">No progress bar, no save cue, an admin login next to the apply button. People gave up somewhere in the middle.</p>
                </div>
              </motion.div>
            ) : (
              <motion.div key="a" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: EASE }} className="w-full max-w-[720px]">
                <div className="flex items-center">
                  {STEPS.map((s, i) => (
                    <div key={s.name} className="flex flex-1 items-center last:flex-none">
                      <button onClick={() => setStep(i)} className="flex flex-col items-start gap-2">
                        <motion.span
                          className="grid h-9 w-9 place-items-center rounded-full text-[14px] font-bold"
                          animate={{ background: i <= step ? "#ffffff" : "rgba(255,255,255,0.18)", color: i <= step ? "#3651e6" : "#ffffff" }}
                        >
                          {i < step ? "✓" : i + 1}
                        </motion.span>
                        <span className={`hidden text-[13px] font-semibold sm:block ${i === step ? "text-white" : "text-white/55"}`}>{s.name}</span>
                      </button>
                      {i < STEPS.length - 1 && (
                        <div className="mx-3 mb-7 h-[3px] flex-1 overflow-hidden rounded-full bg-white/20 sm:mb-7">
                          <motion.div className="h-full bg-white" animate={{ width: i < step ? "100%" : "0%" }} transition={{ duration: 0.6, ease: EASE }} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="relative mt-8 h-[300px] overflow-hidden rounded-[10px] bg-white p-6 text-black">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div key={step} initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -60, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
                      <p className="text-[13px] font-semibold text-[#3651e6]">Step {step + 1} of 4 · saved</p>
                      <p className="mt-1 text-[24px] font-semibold tracking-tight">{STEPS[step].name}</p>
                      <div className="mt-5 space-y-3">
                        {STEPS[step].fields.map((f) => (
                          <div key={f} className="rounded-[6px] border border-black/15 px-3 py-2.5 text-[14px] text-black/45">{f}</div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute bottom-5 left-6 right-6 flex justify-between">
                    <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="rounded-[6px] px-4 py-2 text-[14px] font-semibold text-black/60 disabled:opacity-30">Back</button>
                    <button onClick={() => setStep((s) => (s === 3 ? 0 : s + 1))} className="rounded-[6px] bg-[#3651e6] px-5 py-2 text-[14px] font-semibold text-white">{step === 3 ? "Start over" : "Continue"}</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Tile>
  );
}

const SKILLS = ["Figma", "React", "User research", "Python", "Writing", "Node", "Prototyping", "SQL", "Accessibility", "Product strategy", "Swift", "Data viz"];

/** Checkbox grid versus pills: the same choice, a different mental model. */
export function PillPicker() {
  const [mode, setMode] = useState<"check" | "pill">("pill");
  const [picked, setPicked] = useState<string[]>(["Figma", "User research"]);
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  return (
    <Tile bg="#f3efe9" className="min-h-[520px]">
      <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-1.5 text-[12.5px] font-semibold text-white">Try it ▸</span>
      <div className="relative flex h-full min-h-[520px] flex-col p-6 text-black md:p-10">
        <div className="relative inline-flex self-start rounded-full bg-black/[0.07] p-1">
          {(["check", "pill"] as const).map((m) => (
            <button key={m} onClick={() => setMode(m)} className="relative z-10 px-4 py-1.5 text-[14px] font-semibold">
              {mode === m && <motion.span layoutId="pp-tg" className="absolute inset-0 -z-10 rounded-full bg-black" transition={{ duration: 0.45, ease: EASE }} />}
              <span className={mode === m ? "text-white" : "text-black/60"}>{m === "check" ? "Checkboxes" : "Pills"}</span>
            </button>
          ))}
        </div>
        <p className="mt-8 text-[26px] font-semibold tracking-tight">What do you bring?</p>
        <p className="text-[15px] text-black/55">{picked.length} picked · tap to add or remove</p>
        <div className="mt-6 flex-1">
          {mode === "check" ? (
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {SKILLS.map((s) => (
                <label key={s} className="flex cursor-pointer items-center gap-2.5 text-[14px] text-black/70">
                  <input type="checkbox" checked={picked.includes(s)} onChange={() => toggle(s)} className="h-4 w-4 accent-black" />
                  {s}
                </label>
              ))}
            </div>
          ) : (
            <motion.div layout className="flex flex-wrap gap-2.5">
              {SKILLS.map((s) => {
                const on = picked.includes(s);
                return (
                  <motion.button
                    layout
                    key={s}
                    onClick={() => toggle(s)}
                    whileTap={{ scale: 0.94 }}
                    animate={{ background: on ? "#3651e6" : "rgba(0,0,0,0.06)", color: on ? "#fff" : "rgba(0,0,0,0.75)" }}
                    transition={{ duration: 0.25 }}
                    className="rounded-full px-4 py-2 text-[15px] font-semibold"
                  >
                    {on ? "✓ " : "+ "}
                    {s}
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </div>
        <p className="mt-6 max-w-[52ch] text-[14px] leading-relaxed text-black/60">
          Checkboxes say pick from a list. Pills say build your set. In walkthroughs, people hesitated less with pills.
        </p>
      </div>
    </Tile>
  );
}

const ROUTES = [
  { who: "First time here", to: "Step 1 of the form", y: 0 },
  { who: "Already applied", to: "Your status page", y: 1 },
  { who: "Applying twice", to: "A clear, friendly stop", y: 2 },
];

/** One door used to send everyone to the same room. Now it reads who you are. */
export function EntryRouter() {
  const [who, setWho] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setWho((w) => (w + 1) % 3), 3200);
    return () => clearInterval(t);
  }, [reduce, who]);
  const ys = [70, 190, 310];
  return (
    <Tile bg="#141416" className="min-h-[520px]">
      <TryIt />
      <div className="relative p-6 md:p-10">
        <p className="text-[26px] font-semibold tracking-tight">One door, three destinations</p>
        <p className="text-[15px] text-white/55">Pick who is signing in.</p>
        <div className="mt-8 grid grid-cols-[1fr_1.2fr_1fr] items-center gap-2">
          <div className="space-y-[72px]">
            {ROUTES.map((r, i) => (
              <button key={r.who} onClick={() => setWho(i)} className={`block w-full rounded-[8px] px-3 py-3 text-left text-[14px] font-semibold transition ${who === i ? "bg-white text-black" : "bg-white/[0.06] text-white/60 hover:bg-white/10"}`}>
                {r.who}
              </button>
            ))}
          </div>
          <svg viewBox="0 0 240 380" className="h-[380px] w-full">
            {ys.map((y, i) => (
              <g key={i}>
                <path d={`M0 ${y} C 70 ${y}, 70 190, 120 190`} stroke="rgba(255,255,255,0.12)" strokeWidth="2" fill="none" />
                <path d={`M120 190 C 170 190, 170 ${y}, 240 ${y}`} stroke="rgba(255,255,255,0.12)" strokeWidth="2" fill="none" />
              </g>
            ))}
            <motion.path
              key={`in-${who}`}
              d={`M0 ${ys[who]} C 70 ${ys[who]}, 70 190, 120 190 C 170 190, 170 ${ys[who]}, 240 ${ys[who]}`}
              stroke="#3651e6"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, ease: EASE }}
            />
            <rect x="92" y="166" width="56" height="48" rx="10" fill="#3651e6" />
            <text x="120" y="195" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Sign in</text>
          </svg>
          <div className="space-y-[72px]">
            {ROUTES.map((r, i) => (
              <motion.div key={r.to} animate={{ opacity: who === i ? 1 : 0.35, x: who === i ? 0 : 6 }} transition={{ duration: 0.5, ease: EASE }} className={`rounded-[8px] px-3 py-3 text-[14px] font-semibold ${who === i ? "bg-[#3651e6] text-white" : "bg-white/[0.06] text-white/70"}`}>
                {r.to}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Tile>
  );
}
