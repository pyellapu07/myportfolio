"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { CONTACT, METHOD, QUOTES } from "./content";
import AgentOrb from "@/components/agent/AgentOrb";
import HeatField, { type HeatSource } from "./HeatField";

// The page under the terrain, in the same thermal language on warm paper:
// heat that moves with the reader, read like a printed heat map, one light
// grotesk. Each section tells the
// header which ink to use (data-header).

const BG = "#f4f1ec";
const INK = "#141216";
const HOT = "#e0532b";
const EASE = [0.16, 0.84, 0.24, 1] as const;

const WRAP = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";
const KICKER = "text-[14px] font-normal text-black/50";
const HEADLINE = "text-[clamp(2.8rem,7.6vw,7.6rem)] font-light leading-[0.92] tracking-[-0.035em]";

/** Tabs that advance on their own, with a bar filling under the active one. */
function AutoTabs({
  items,
  active,
  onPick,
  paused,
  duration,
}: {
  items: string[];
  active: number;
  onPick: (i: number, byUser: boolean) => void;
  paused: boolean;
  duration: number;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((label, i) => {
        const on = i === active;
        return (
          <button
            key={label}
            type="button"
            onClick={() => onPick(i, true)}
            aria-pressed={on}
            className={`relative overflow-hidden rounded-full border px-4 py-2 text-[14px] font-normal transition-colors ${on ? "border-black/70 text-black" : "border-black/15 text-black/55 hover:text-black"}`}
          >
            {on && !reduce && (
              <motion.span
                key={`${i}-${paused}`}
                className="absolute inset-y-0 left-0 bg-black/[0.06]"
                initial={{ width: "0%" }}
                animate={{ width: paused ? "0%" : "100%" }}
                transition={{ duration: paused ? 0.3 : duration, ease: "linear" }}
                onAnimationComplete={() => !paused && onPick((i + 1) % items.length, false)}
              />
            )}
            <span className="relative">{label}</span>
          </button>
        );
      })}
    </div>
  );
}

const isWide = () => typeof window !== "undefined" && window.innerWidth >= 1024;

// ── Method: the loop, drawn in heat ─────────────────────────────────────────
// A single heat source traces a figure of eight as you scroll: research on one
// side, code on the other, the system where they cross. Where it has been
// stays warm for a moment, so the loop draws itself and cools behind you.

export function Method() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [step, setStep] = useState(0);
  const prog = useRef(0);
  useMotionValueEvent(p, "change", (v) => {
    prog.current = v;
    setStep(Math.min(METHOD.length - 1, Math.floor(v * METHOD.length * 0.999)));
  });
  const head = useRef(Math.PI / 2);

  const sources = (): HeatSource[] => {
    // Ease the head toward the scroll position, in small sub-steps so a fast
    // scroll still lays down a continuous line.
    const target = prog.current * Math.PI * 2 + Math.PI / 2;
    const from = head.current;
    head.current += (target - head.current) * 0.12 + (reduce ? 0 : 0.004);
    const wide = isWide();
    const cx = wide ? 0.66 : 0.5;
    const cy = wide ? 0.52 : 0.34;
    const ax = wide ? 0.25 : 0.4;
    const ay = wide ? 0.32 : 0.16;
    const out: HeatSource[] = [];
    // A faint ghost of the whole loop, so the figure reads before it is drawn.
    for (let k = 0; k < 3; k++) {
      const t = Math.random() * Math.PI * 2;
      const s = Math.sin(t);
      const c = Math.cos(t);
      const d = 1 + s * s;
      out.push({ x: cx + (ax * c) / d, y: cy + (ay * s * c) / d, r: wide ? 0.006 : 0.012, a: 0.012 });
    }
    const n = 6;
    for (let k = 1; k <= n; k++) {
      const t = from + ((head.current - from) * k) / n;
      const s = Math.sin(t);
      const c = Math.cos(t);
      const d = 1 + s * s;
      out.push({ x: cx + (ax * c) / d, y: cy + (ay * s * c) / d, r: wide ? 0.007 : 0.014, a: 0.05 });
    }
    return out;
  };

  return (
    <section ref={ref} id="method" data-header="light" data-askbar-hide aria-label="How I work" className="relative" style={{ background: BG, color: INK, height: "320vh" }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0">
          <HeatField sources={sources} cool={0.988} cell={6} ceiling={0.9} reduce={reduce} tone="light" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(244,241,236,0.9)_0%,rgba(244,241,236,0.5)_34%,transparent_58%)] max-lg:bg-[linear-gradient(0deg,rgba(244,241,236,0.95)_0%,rgba(244,241,236,0.75)_45%,transparent_68%)]" />
        {/* The two ends of the loop, named. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden text-[13px] font-light text-black/45 lg:block">
          <span className="absolute left-[38%] top-[51%]">Research</span>
          <span className="absolute left-[92%] top-[51%]">Code</span>
        </div>

        <div className={`relative flex h-full flex-col pb-10 pt-24 lg:pt-28 ${WRAP}`}>
          <div className="flex items-baseline justify-between gap-6">
            <p className={KICKER}>How I work</p>
            <p className={`${KICKER} hidden sm:block`}>Designer, researcher, engineer</p>
          </div>
          <h2 className={`mt-8 max-w-[11ch] ${HEADLINE}`}>
            I own the work, <span className="text-black/45">start to ship.</span>
          </h2>

          <ol className="mt-auto max-w-[520px] space-y-5 lg:mt-14">
            {METHOD.map((m, i) => {
              const on = i === step;
              return (
                <li key={m.key} className="transition-opacity duration-500" style={{ opacity: on ? 1 : 0.32 }}>
                  <p className="flex items-center gap-3 text-[clamp(1.25rem,1.8vw,1.6rem)] font-normal tracking-[-0.02em]">
                    <span className={`h-px transition-all duration-700 ${on ? "w-10 bg-[#e0532b]" : "w-4 bg-black/30"}`} />
                    {m.title}
                  </p>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.p
                        initial={reduce ? false : { opacity: 0, height: 0, filter: "blur(6px)" }}
                        animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
                        exit={{ opacity: 0, height: 0, filter: "blur(6px)" }}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="overflow-hidden pl-[52px] text-[16px] font-light leading-[1.65] text-black/75"
                      >
                        <span className="block pt-3">{m.body}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

// ── Kind words: the quote warms up as you read it ───────────────────────────

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const a = i / n;
  const opacity = useTransform(p, [a - 0.08, a + 0.02], [0.14, 1]);
  const color = useTransform(p, [a - 0.02, a + 0.06, a + 0.22], [HOT, "#9a3b2a", INK]);
  return (
    <motion.span style={{ opacity, color }} className="inline">
      {w}{" "}
    </motion.span>
  );
}

export function KindWords() {
  const reduce = !!useReducedMotion();
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const q = QUOTES[i];
  const block = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: block, offset: ["start 0.9", "end 0.55"] });
  const words = `“${q.short}”`.split(" ");
  const t0 = useRef(0);

  const sources = (): HeatSource[] => {
    const t = (t0.current += 0.006);
    return [
      { x: 0.82 + Math.sin(t) * 0.08, y: 0.25 + Math.cos(t * 0.7) * 0.08, r: 0.09, a: 0.018 },
      { x: 0.12 + Math.cos(t * 0.8) * 0.06, y: 0.88 + Math.sin(t * 0.6) * 0.05, r: 0.07, a: 0.012 },
    ];
  };

  return (
    <section
      id="testimonials"
      data-header="light"
      className="relative overflow-hidden py-28 sm:py-40"
      style={{ background: BG, color: INK }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <div className="absolute inset-0 opacity-80">
        <HeatField sources={sources} cool={0.982} cell={9} gain={0.9} ceiling={0.7} reduce={reduce} tone="light" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_40%_50%,rgba(244,241,236,0.6),rgba(244,241,236,0.15)_70%)]" />

      <div className={`relative ${WRAP}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-6">
          <p className={KICKER}>What colleagues have said</p>
          <AutoTabs
            items={QUOTES.map((x) => x.name)}
            active={i}
            onPick={(j, byUser) => {
              setI(j);
              if (byUser || j !== i) setOpen(false);
            }}
            paused={hover || open}
            duration={9}
          />
        </div>

        <div ref={block} className="mt-16 min-h-[3.2em] max-w-[22ch] text-[clamp(2rem,4.8vw,4.6rem)] font-light leading-[1.06] tracking-[-0.03em] sm:max-w-[24ch]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote
              key={q.name}
              initial={reduce ? false : { opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(10px)" }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              {reduce ? `“${q.short}”` : words.map((w, k) => <Word key={k} w={w} i={k} n={words.length} p={scrollYProgress} />)}
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {open && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-10 max-w-[720px] overflow-hidden text-[17px] font-light leading-[1.7] text-black/75"
            >
              {q.full}
            </motion.p>
          )}
        </AnimatePresence>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-black/10 pt-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={q.name}
              className="flex items-center gap-4"
              initial={reduce ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- small, local */}
              <img src={q.avatar} alt="" width={52} height={52} className="h-[52px] w-[52px] rounded-full object-cover grayscale" />
              <div>
                <p className="text-[18px] font-normal tracking-[-0.01em]">{q.name}</p>
                <p className="text-[14px] font-light text-black/55">
                  {q.role}, {q.tag}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="rounded-full border border-black/20 px-5 py-2.5 text-[15px] font-normal text-[#141216] transition-colors hover:border-black hover:bg-[#141216] hover:text-white"
          >
            {open ? "Show less" : "Read the whole note"}
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Contact: a warm horizon, and the cursor as a heat source ────────────────

const timeFmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/New_York" });
const subscribeMinute = (cb: () => void) => {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
};

/** The agent, big and awake: the other way to reach me, straight into the chat. */
function AgentCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Built a screen early, rendered only while on screen.
    const pre = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "100% 0px" });
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    pre.observe(el);
    io.observe(el);
    return () => {
      pre.disconnect();
      io.disconnect();
    };
  }, []);
  const ask = () => {
    const input = document.querySelector<HTMLTextAreaElement>("form textarea, textarea");
    input?.focus();
  };
  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <button
        type="button"
        onClick={ask}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        aria-label="Ask my agent about my work"
        className="grid aspect-square w-full max-w-[300px] place-items-center [mask-image:radial-gradient(circle,#000_58%,transparent_71%)]"
      >
        {near ? <AgentOrb size={300} bg={BG} mood={hover ? "listening" : "idle"} active={inView} /> : <span className="h-[180px] w-[180px] rounded-full bg-black/5" />}
      </button>
      <p className="mt-2 text-[19px] font-normal tracking-[-0.01em]">Or ask my agent.</p>
      <p className="mt-1 max-w-[290px] text-[15px] font-light leading-snug text-black/60">It has read every case study. Ask it a question, or paste a job description to check the fit.</p>
      <button type="button" onClick={ask} className="mt-5 rounded-full bg-[#141216] px-5 py-2.5 text-[15px] font-normal text-white transition-transform hover:scale-[1.03]">
        Ask it now
      </button>
    </div>
  );
}

export function Closing() {
  const reduce = !!useReducedMotion();
  const time = useSyncExternalStore(subscribeMinute, () => timeFmt.format(new Date()), () => "");
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  const t0 = useRef(0);
  // A low sun under the bottom edge, breathing slowly.
  const sources = (): HeatSource[] => {
    const t = (t0.current += 0.01);
    const out: HeatSource[] = [];
    for (let k = 0; k < 7; k++) {
      out.push({ x: 0.08 + k * 0.14, y: 1.02, r: 0.07, a: 0.022 * (0.7 + 0.3 * Math.sin(t + k * 1.3)) });
    }
    return out;
  };
  const btn = "rounded-full border border-black/20 px-5 py-2.5 text-[15px] font-normal text-[#141216] transition-colors hover:border-black hover:bg-[#141216] hover:text-white";

  return (
    <footer id="contact" data-header="light" className="relative overflow-hidden pb-36 pt-28 sm:pb-40 sm:pt-36" style={{ background: BG, color: INK }}>
      <div className="absolute inset-0">
        <HeatField sources={sources} cool={0.978} cell={9} ceiling={0.86} reduce={reduce} tone="light" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(244,241,236,0.92)_0%,rgba(244,241,236,0.55)_55%,rgba(244,241,236,0.1)_100%)]" />

      <div className={`relative ${WRAP}`}>
        <div className="flex items-baseline justify-between gap-6">
          <p className={KICKER}>Get in touch</p>
          <p className={KICKER}>Email is fastest</p>
        </div>

        <div className="mt-12 grid items-end gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-[clamp(2.6rem,6vw,6.2rem)] font-light leading-[0.95] tracking-[-0.035em]">
              I design software
              <br />
              <span className="text-black/45">people run a business on.</span>
            </h2>
            <a
              href={`mailto:${CONTACT.email}`}
              className="mt-12 inline-block break-all text-[clamp(1.3rem,2.8vw,2.3rem)] font-light tracking-[-0.02em] underline decoration-black/20 decoration-1 underline-offset-[0.22em] transition-colors hover:decoration-[#e0532b]"
            >
              {CONTACT.email}
            </a>
            <div className="mt-6 flex flex-wrap gap-2">
              <button type="button" onClick={copy} className={btn}>
                {copied ? "Copied" : "Copy email"}
              </button>
              <a className={btn} href={`https://mail.google.com/mail/?view=cm&to=${CONTACT.email}`} target="_blank" rel="noopener noreferrer">
                Open in Gmail
              </a>
            </div>
          </div>
          <AgentCard />
        </div>

        <div className="mt-20 grid gap-8 border-t border-black/10 pt-8 sm:grid-cols-3">
          <div>
            <p className={KICKER}>My time</p>
            <p className="mt-2 text-[22px] font-light tabular-nums tracking-[-0.01em]">{time || " "}</p>
          </div>
          <div className="sm:col-span-2">
            <p className={KICKER}>Elsewhere</p>
            <ul className="mt-2 flex flex-wrap gap-x-7 gap-y-2">
              {CONTACT.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-[22px] font-light tracking-[-0.01em] text-black/85 transition-colors hover:text-[#e0532b]">
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sign-off: the name across the full width. */}
        <p aria-hidden="true" className="mt-24 select-none whitespace-nowrap text-[clamp(2.6rem,11.2vw,10.5rem)] font-light leading-[0.95] tracking-[-0.04em] text-black/90">
          Pradeep Yellapu
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5 text-[14px] font-light text-black/55">
          <span>© {new Date().getFullYear()} Pradeep Yellapu</span>
          <span>Built with Next.js and three.js</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-black">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
