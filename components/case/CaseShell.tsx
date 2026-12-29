"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";

export const INK = "#141216";
export const PAPER_BG = "#f4f1ec";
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
      <div className="min-h-screen" style={{ background: PAPER_BG, color: INK }}>
        <EdgeBlur />
        {/* Phone and tablet: a slim bar that names the section and opens the contents. */}
        <div className="sticky top-0 z-40 px-3 pt-3 lg:hidden">
          <div className="rounded-2xl bg-[#f4f1ec]/90 ring-1 ring-black/[0.06] backdrop-blur-md">
            <div className="flex items-center gap-3 px-4 py-3">
              <Link href="/#work" className="text-[15px] font-normal tracking-tight">pradeep.</Link>
              <button onClick={() => setMenu((m) => !m)} className="ml-auto flex items-center gap-2 text-[14px] text-black/75" aria-expanded={menu}>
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
                      <button onClick={() => go(s.id)} className={`block w-full py-2 text-left text-[16px] ${s.id === active ? "text-black" : "text-black/45"}`}>{s.label}</button>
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
          <aside className="sticky top-0 z-40 hidden h-screen w-[300px] shrink-0 flex-col gap-3 overflow-y-auto overscroll-contain py-4 [scrollbar-width:none] lg:flex xl:w-[330px] [&::-webkit-scrollbar]:hidden">
            <div className="flex shrink-0 items-center gap-4 rounded-2xl bg-black/[0.04] px-5 py-4">
              <Link href="/" className="text-[17px] font-normal tracking-tight">pradeep.</Link>
              <nav className="flex items-center gap-2 text-[13px]">
                <Link href="/#work" className="font-normal text-black/80 transition hover:text-black">Work</Link>
                <span className="text-black/25">/</span>
                <span className="text-black/45">{meta.title}</span>
              </nav>
            </div>

            <div className="mt-[clamp(12px,4.5vh,48px)] pl-5">
              <h1 className="text-[30px] font-light leading-[1.1] tracking-[-0.02em]">{meta.title}</h1>
              <p className="text-[30px] font-light leading-[1.1] tracking-[-0.02em] text-black/45">{meta.subtitle}</p>
              <p className="mt-5 text-[13px] font-light text-black/55">
                {meta.kind} · {meta.year}
              </p>
            </div>

            <div className="relative mt-[clamp(8px,3.5vh,40px)] pl-5">
              {/* A rail that fills as you read. */}
              <div className="absolute bottom-1 left-0 top-1 w-[3px] overflow-hidden rounded-full bg-black/[0.07]">
                <motion.div className="h-full w-full origin-top rounded-full" style={{ scaleY: progress, background: meta.accent }} />
              </div>
              <ul className="space-y-[clamp(0px,0.5vh,6px)]">
                {sections.map((s) => {
                  const on = s.id === active;
                  return (
                    <li key={s.id}>
                      <button onClick={() => go(s.id)} className="group relative flex items-center py-[3px] text-left">
                        <motion.span
                          animate={{ x: on ? 14 : 0, color: on ? "rgba(20,18,22,1)" : "rgba(20,18,22,0.42)" }}
                          transition={{ duration: 0.5, ease: EASE }}
                          className="text-[clamp(15px,1.9vh,17px)] font-light group-hover:!text-black/80"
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

          </aside>

          <main id="main" data-case-shell className="min-w-0 flex-1 space-y-2 py-2 lg:py-4">
            {children}
            <CaseFooter meta={meta} />
          </main>
        </div>
      </div>
    </AccentCtx.Provider>
  );
}

/** Credits and the way on, set quietly at the end instead of crowding the sidebar. */
function CaseFooter({ meta }: { meta: CaseMeta }) {
  return (
    <footer className="grid gap-10 border-t border-black/10 px-2 pb-10 pt-6 md:grid-cols-2 md:px-6">
      <dl className="grid grid-cols-2 gap-x-8 gap-y-5 self-start">
        {meta.facts.map((f) => (
          <div key={f.label}>
            <dt className="text-[13px] font-light text-black/45">{f.label}</dt>
            <dd className="mt-1 text-[15px] font-light leading-snug text-black/80">{f.value}</dd>
          </div>
        ))}
      </dl>
      {meta.next && (
        <Link href={meta.next.href} className="group flex items-end justify-between gap-6 rounded-2xl bg-black/[0.04] p-6 transition hover:bg-black/[0.07] md:p-8">
          <span>
            <span className="block text-[13px] font-light text-black/50">Next case</span>
            <span className="mt-2 block text-[clamp(28px,3vw,40px)] font-light leading-none tracking-[-0.02em]">{meta.next.title}</span>
          </span>
          <span className="text-2xl transition group-hover:translate-x-1">&rarr;</span>
        </Link>
      )}
    </footer>
  );
}

/**
 * A progressive blur at the top and bottom of the viewport, so content softens
 * as it enters and leaves instead of being cut by the window edge. Stacked
 * layers with growing blur, each masked to its own band, read as one smooth ramp.
 */
function EdgeBlur() {
  const layers = [1, 2, 4, 8];
  const strip = (edge: "top" | "bottom", h: number) => (
    <div aria-hidden className={`pointer-events-none fixed inset-x-0 z-30 ${edge === "top" ? "top-0" : "bottom-0"}`} style={{ height: h }}>
      {layers.map((b, i) => {
        const from = (i / layers.length) * 100;
        const dir = edge === "top" ? "to top" : "to bottom";
        const mask = `linear-gradient(${dir}, transparent ${from}%, black ${Math.min(100, from + 25)}%)`;
        return <div key={b} className="absolute inset-0" style={{ backdropFilter: `blur(${b}px)`, WebkitBackdropFilter: `blur(${b}px)`, maskImage: mask, WebkitMaskImage: mask }} />;
      })}
      <div className="absolute inset-0" style={{ background: `linear-gradient(${edge === "top" ? "to bottom" : "to top"}, ${PAPER_BG}d9, transparent)` }} />
    </div>
  );
  return (
    <>
      {strip("top", 56)}
      {strip("bottom", 88)}
    </>
  );
}
