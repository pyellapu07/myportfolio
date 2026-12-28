"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";

export const INK = "#0c0c0d";
const EASE = [0.16, 0.84, 0.24, 1] as const;

export type CaseSection = { id: string; label: string };
export type CaseMeta = {
  title: string;
  subtitle: string;
  kind: string;
  year: string;
  accent: string;
  facts: { label: string; value: string }[];
  next?: { href: string; title: string };
};

const AccentCtx = createContext("#3651e6");
export const useAccent = () => useContext(AccentCtx);

/**
 * The case study frame: a quiet sidebar that holds the title and a live
 * table of contents, and a content column of tiles that scrolls past it.
 * Lenis smooths the wheel so the tiles glide rather than step.
 */
export default function CaseShell({ meta, sections, children }: { meta: CaseMeta; sections: CaseSection[]; children: ReactNode }) {
  const [active, setActive] = useState(sections[0]?.id);
  const [menu, setMenu] = useState(false);
  const lenis = useRef<Lenis | null>(null);
  // The facts card shows only when the whole sidebar fits, so "Next case"
  // is never pushed below the fold on a short window or a long contents list.
  const asideRef = useRef<HTMLElement>(null);
  const factsRef = useRef<HTMLDListElement>(null);
  const factsH = useRef(0);
  const [factsOn, setFactsOn] = useState(true);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const a = asideRef.current;
    if (!a) return;
    const fit = () => {
      if (factsRef.current) factsH.current = factsRef.current.offsetHeight + 12;
      setFactsOn((on) => {
        const spare = a.clientHeight - a.scrollHeight;
        if (on) return spare >= 0;
        return spare >= factsH.current;
      });
    };
    fit();
    // Still too tall without the facts: drop the subtitle and kind lines too.
    const squeeze = () => setCompact(window.innerHeight < 700 && a.scrollHeight > a.clientHeight + 1);
    requestAnimationFrame(squeeze);
    const ro = new ResizeObserver(() => { setCompact(false); fit(); requestAnimationFrame(squeeze); });
    ro.observe(a);
    return () => ro.disconnect();
  }, []);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    if (reduce) return;
    const l = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.current = l;
    let raf = 0;
    const tick = (t: number) => {
      l.raf(t);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      l.destroy();
      lenis.current = null;
    };
  }, [reduce]);

  // The section whose top has crossed the upper third of the screen is the one being read.
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  const go = (id: string) => {
    setMenu(false);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el, { offset: -16, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  const current = sections.find((s) => s.id === active);

  return (
    <AccentCtx.Provider value={meta.accent}>
      <div className="min-h-screen text-white" style={{ background: INK }}>
        {/* Phone and tablet: a slim bar that names the section and opens the contents. */}
        <div className="sticky top-0 z-40 px-3 pt-3 lg:hidden">
          <div className="rounded-2xl bg-[#1a1a1c]/90 backdrop-blur-md">
            <div className="flex items-center gap-3 px-4 py-3">
              <Link href="/#work" className="text-[15px] font-bold tracking-tight">pradeep.</Link>
              <button onClick={() => setMenu((m) => !m)} className="ml-auto flex items-center gap-2 text-[14px] text-white/80" aria-expanded={menu}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: meta.accent }} />
                {current?.label}
                <motion.svg animate={{ rotate: menu ? 180 : 0 }} width="12" height="12" viewBox="0 0 12 12" fill="none" className="opacity-60">
                  <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </motion.svg>
              </button>
            </div>
            <AnimatePresence initial={false}>
              {menu && (
                <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden px-4">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <button onClick={() => go(s.id)} className={`block w-full py-2 text-left text-[16px] ${s.id === active ? "text-white" : "text-white/45"}`}>{s.label}</button>
                    </li>
                  ))}
                  <li className="h-3" />
                </motion.ul>
              )}
            </AnimatePresence>
            <motion.div className="h-[2px] origin-left rounded-full" style={{ scaleX: progress, background: meta.accent }} />
          </div>
        </div>

        <div className="mx-auto flex max-w-[1680px] gap-4 px-3 pb-4 lg:px-4">
          <aside ref={asideRef} className="sticky top-0 hidden h-screen w-[300px] shrink-0 flex-col gap-3 overflow-y-auto overscroll-contain py-4 [scrollbar-width:none] lg:flex xl:w-[330px] [&::-webkit-scrollbar]:hidden">
            <div className="flex shrink-0 items-center gap-4 rounded-2xl bg-white/[0.05] px-5 py-4">
              <Link href="/" className="text-[17px] font-bold tracking-tight">pradeep.</Link>
              <nav className="flex items-center gap-2 text-[13px]">
                <Link href="/#work" className="font-semibold text-white/85 transition hover:text-white">Work</Link>
                <span className="text-white/25">/</span>
                <span className="text-white/45">{meta.title}</span>
              </nav>
            </div>

            <div className="mt-[clamp(12px,4.5vh,48px)] pl-5">
              <h1 className="text-[27px] font-semibold leading-[1.12] tracking-tight">{meta.title}</h1>
              {!compact && (
                <>
                  <p className="text-[27px] font-medium leading-[1.12] tracking-tight text-white/40">{meta.subtitle}</p>
                  <p className="mt-4 text-[13px] font-medium text-white/60">
                    {meta.kind} · {meta.year}
                  </p>
                </>
              )}
            </div>

            <div className="relative mt-[clamp(8px,3.5vh,40px)] pl-5">
              {/* A rail that fills as you read. */}
              <div className="absolute bottom-1 left-0 top-1 w-[3px] overflow-hidden rounded-full bg-white/[0.07]">
                <motion.div className="h-full w-full origin-top rounded-full" style={{ scaleY: progress, background: meta.accent }} />
              </div>
              <ul className="space-y-[clamp(0px,0.5vh,6px)]">
                {sections.map((s) => {
                  const on = s.id === active;
                  return (
                    <li key={s.id}>
                      <button onClick={() => go(s.id)} className="group relative flex items-center py-[3px] text-left">
                        <motion.span
                          animate={{ x: on ? 14 : 0, color: on ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.42)" }}
                          transition={{ duration: 0.5, ease: EASE }}
                          className="text-[clamp(15px,1.9vh,17px)] group-hover:!text-white/80"
                        >
                          {s.label}
                        </motion.span>
                        {on && (
                          <motion.span layoutId="case-dot" className="absolute left-0 h-[7px] w-[7px] rounded-full" style={{ background: meta.accent }} transition={{ duration: 0.5, ease: EASE }} />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {factsOn && (
            <dl ref={factsRef} className={`mt-auto grid shrink-0 grid-cols-2 gap-x-4 gap-y-3 rounded-2xl bg-white/[0.04] p-5`}>
              {meta.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-[12px] text-white/40">{f.label}</dt>
                  <dd className="mt-0.5 text-[13.5px] leading-snug text-white/85">{f.value}</dd>
                </div>
              ))}
            </dl>
            )}
            {meta.next && (
              <Link href={meta.next.href} className={`group flex shrink-0 items-center justify-between rounded-2xl ${factsOn ? "" : "mt-auto"} bg-white/[0.04] px-5 py-4 transition hover:bg-white/[0.08]`}>
                <span>
                  <span className="block text-[12px] text-white/40">Next case</span>
                  <span className="text-[15px] font-medium">{meta.next.title}</span>
                </span>
                <span className="text-xl transition group-hover:translate-x-1">→</span>
              </Link>
            )}
          </aside>

          <main id="main" className="min-w-0 flex-1 space-y-2 py-2 lg:py-4">
            {children}
          </main>
        </div>
      </div>
    </AccentCtx.Provider>
  );
}
