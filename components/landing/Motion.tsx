"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";

const EASE = [0.16, 0.84, 0.24, 1] as const;

/**
 * Headline lines that rise into place from behind their own edge, one after
 * another, when they first come into view.
 */
export function LineRise({ lines, className = "", delay = 0 }: { lines: { text: string; className?: string }[]; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  // Watched on the wrapper: each line sits clipped below its own edge, so an
  // observer on the line itself would never see it enter.
  return (
    <motion.span className={`block ${className}`} initial={reduce ? false : "hidden"} whileInView="shown" viewport={{ once: true, amount: 0.3 }}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={`block ${l.className ?? ""}`}
            variants={{ hidden: { y: "105%", rotate: 2.5 }, shown: { y: "0%", rotate: 0 } }}
            transition={{ duration: 1.05, ease: EASE, delay: delay + i * 0.09 }}
            style={{ transformOrigin: "0% 100%" }}
          >
            {l.text}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export type Reel = { video: string; poster: string; label: string; caption: string };

/**
 * A pinned stage: the video starts as a rounded card in the middle and opens
 * to the full screen as you scroll; the reels change by thirds.
 */
export function ReelStage({ reels }: { reels: Reel[] }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // inset(vertical% horizontal% round radius), all from one value.
  const clipPath = useTransform(scrollYProgress, (p) => {
    const k = reduce ? 1 : Math.min(1, p / 0.3);
    const e = 1 - (1 - k) ** 3;
    return `inset(${18 * (1 - e)}% ${24 * (1 - e)}% round ${36 * (1 - e)}px)`;
  });
  const [i, setI] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => setI(Math.min(reels.length - 1, Math.max(0, Math.floor(((p - 0.3) / 0.7) * reels.length)))));
  const r = reels[i];

  return (
    <section ref={ref} id="reel" data-header="dark" className="relative bg-[#07060a]" style={{ height: `${120 + reels.length * 90}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div className="absolute inset-0" style={{ clipPath }}>
          {reels.map((x, j) => (
            <video
              key={x.video}
              poster={x.poster}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
              style={{ opacity: j === i ? 1 : 0 }}
            >
              <source src={x.video.replace(/\.mp4$/, ".webm")} type="video/webm" />
              <source src={x.video} type="video/mp4" />
            </video>
          ))}
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(7,6,10,0.88)_0%,rgba(7,6,10,0.35)_38%,transparent_60%,rgba(7,6,10,0.25)_100%)]" />
        </motion.div>
        {/* The pinned caption with its vertical rule. */}
        <div className="absolute bottom-[clamp(7rem,14vh,9rem)] left-5 right-5 max-w-[560px] text-white sm:left-8">
          <motion.div
            key={r.label}
            initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <p className="text-[14px] font-normal text-white/60">{r.label}</p>
            <p className="mt-2 text-[clamp(1.25rem,2vw,1.75rem)] font-light leading-[1.3] tracking-[-0.015em] text-white">{r.caption}</p>
          </motion.div>
          <div className="mt-6 flex gap-1.5">
            {reels.map((x, j) => (
              <span
                key={x.label}
                className="h-px rounded-full transition-all duration-700"
                style={{ width: j === i ? 56 : 24, background: j === i ? "linear-gradient(90deg,#c33a5a,#ff7a2a,#ffd9a0)" : "rgba(255,255,255,0.25)" }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
