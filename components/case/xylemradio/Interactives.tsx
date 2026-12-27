"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Tile, TryIt } from "../blocks";

const EASE = [0.16, 0.84, 0.24, 1] as const;
const Y = "#f5b70a";

/* A subset of the 34 terms agreed at the translation workshops, as the repo transcribes them. */
const CHART = [
  { en: "drought", say: "Awonite", api: "Akamu" },
  { en: "rainfall", say: "Akiru", alts: ["Akilim ka akiru"] },
  { en: "warning", say: "Acoit" },
  { en: "early warning", say: "Tocoite eringa" },
  { en: "forecast", say: "Akirereiyor" },
  { en: "el nino", say: "Eputiput" },
  { en: "la nina", say: "Elimilim" },
  { en: "heavy rainfall", say: "Akiru ngina apolon" },
  { en: "prepare", say: "Kitemokino" },
  { en: "dry spell", say: "Awonite ngina eyapaana" },
  { en: "risk", say: "Akidupori" },
  { en: "soil moisture", say: "Asisiuk angalup" },
  { en: "climate", say: "Ngakiwalet" },
  { en: "resilience", say: "Atitinyikiin", alts: ["Angirikiin"] },
];

/**
 * The word a presenter may be asked about, as the workshop agreed it, with the
 * one place the translation model disagreed on the word that matters most.
 */
export function GlossaryLookup() {
  const [pick, setPick] = useState(0);
  const t = CHART[pick];
  return (
    <Tile bg={Y} className="min-h-[560px]">
      <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-1.5 text-[12.5px] font-semibold text-white">Pick a word ▸</span>
      <div className="relative grid h-full min-h-[560px] gap-8 p-6 text-[#1a1400] pt-16 md:grid-cols-[1fr_1.1fr] md:p-10">
        <div>
          <p className="text-[26px] font-semibold tracking-tight">Words you may be asked</p>
          <p className="text-[15px] opacity-70">Agreed at local translation workshops. The board puts these back into every machine draft.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {CHART.map((c, i) => (
              <button
                key={c.en}
                onClick={() => setPick(i)}
                className={`rounded-full px-3.5 py-1.5 text-[14px] font-semibold transition ${i === pick ? "bg-[#1a1400] text-white" : "bg-black/[0.08] hover:bg-black/[0.14]"}`}
              >
                {c.en}
                {c.api && <span className="ml-1.5 inline-block h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-[#d4380d]" />}
              </button>
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[10px] bg-[#fffdf6] p-6 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div key={t.en} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
              <p className="text-[14px] font-medium opacity-60">English</p>
              <p className="text-[24px] font-semibold capitalize">{t.en}</p>
              <p className="mt-6 text-[14px] font-medium opacity-60">Say it this way</p>
              <p className="font-serif text-[44px] leading-tight md:text-[56px]" style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}>{t.say}</p>
              {t.alts && <p className="mt-1 text-[15px] opacity-70">Also agreed: {t.alts.join(", ")}</p>}
              {t.api ? (
                <div className="mt-8 rounded-[8px] bg-[#d4380d]/10 p-4 text-[15px] leading-relaxed">
                  <p className="font-semibold text-[#a82a06]">The model said {t.api}.</p>
                  <p className="mt-1">Fluent Karamojong, just not the word the audience was taught. Across fifteen readings the model used a workshop term zero times in eight chances, so the glossary pass runs on every response.</p>
                </div>
              ) : (
                <p className="mt-8 text-[15px] leading-relaxed opacity-70">Sent with the message, so a presenter can answer a caller who asks what it means.</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Tile>
  );
}

const READINGS = [
  { t: "Moderate drought in Kotido and Kaabong", tone: "#d4380d", standing: true },
  { t: "673,000 people face severe hunger", tone: "#d4380d", standing: true },
  { t: "Heavy rain is likely into early 2027", tone: Y, standing: false },
  { t: "Get herds vaccinated before the rains", tone: Y, standing: false },
];

/**
 * If a district reading were a notification, it would be "done" the day after
 * it was read and the board would go quiet while the drought carried on.
 */
export function UpdatesVsConditions() {
  const [day, setDay] = useState(1);
  const [model, setModel] = useState<"notify" | "condition">("notify");
  const visible = READINGS.filter((r) => (model === "notify" ? day === 1 : r.standing || day === 1));
  return (
    <Tile bg="#141416" className="min-h-[560px]">
      <TryIt>Move through the week</TryIt>
      <div className="relative flex h-full min-h-[560px] flex-col p-6 pt-16 md:p-10">
        <p className="text-[26px] font-semibold tracking-tight">No new news is not no news</p>
        <p className="text-[15px] text-white/55">Karamoja is rated act now all season. Watch what each model leaves on screen.</p>
        <div className="mt-6 inline-flex self-start rounded-full bg-white/10 p-1">
          {(["notify", "condition"] as const).map((m) => (
            <button key={m} onClick={() => setModel(m)} className="relative z-10 px-4 py-1.5 text-[14px] font-semibold">
              {model === m && <motion.span layoutId="xr-tg" className="absolute inset-0 -z-10 rounded-full bg-white" transition={{ duration: 0.45, ease: EASE }} />}
              <span className={model === m ? "text-black" : "text-white/75"}>{m === "notify" ? "As notifications" : "As conditions"}</span>
            </button>
          ))}
        </div>
        <div className="relative mt-6 flex-1 space-y-2">
          <AnimatePresence initial={false}>
            {visible.map((r) => (
              <motion.div
                key={r.t}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40, transition: { duration: 0.35 } }}
                transition={{ duration: 0.45, ease: EASE }}
                className="flex items-center gap-3 rounded-[8px] bg-white/[0.06] px-4 py-3.5"
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: r.tone }} />
                <span className="text-[16px] font-semibold">{r.t}</span>
                <span className="ml-auto text-[12.5px] text-white/50">{r.standing && model === "condition" ? "Pinned, goes out again weekly" : day === 1 ? "New" : ""}</span>
              </motion.div>
            ))}
          </AnimatePresence>
          {visible.length === 0 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-10 text-center text-[18px] text-white/60">
              Nothing to broadcast. Two districts are still in moderate drought.
            </motion.p>
          )}
        </div>
        <label className="mt-6 block">
          <span className="text-[14px] text-white/60">Day {day} of the week</span>
          <input type="range" min={1} max={7} value={day} onChange={(e) => setDay(+e.target.value)} className="mt-2 w-full accent-[#f5b70a]" aria-label="Day" />
        </label>
      </div>
    </Tile>
  );
}
