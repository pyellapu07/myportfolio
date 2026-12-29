"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useAccent } from "./CaseShell";

const EASE = [0.16, 0.84, 0.24, 1] as const;
const CARD = "#ebe6de";

/** True when a tile colour is dark enough to need light type. */
function isDark(bg: string) {
  const m = bg.match(/^#([0-9a-f]{6})$/i);
  if (!m) return false;
  const n = parseInt(m[1], 16);
  const l = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return l < 0.5;
}

/** A section anchor for the sidebar contents. */
export function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-4 space-y-2">
      {children}
    </section>
  );
}

/**
 * A rounded tile that opens from its lower edge as it enters, while what's
 * inside settles from a slight zoom. Everything visual sits in one of these.
 */
export function Tile({
  children,
  bg = CARD,
  className = "",
  aspect,
  style,
  parallax = false,
  fill = false,
}: {
  children: ReactNode;
  bg?: string;
  className?: string;
  aspect?: string;
  style?: CSSProperties;
  parallax?: boolean;
  /** Children are laid out absolutely over a box sized by className. */
  fill?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden rounded-[16px] ring-1 ring-inset ring-black/[0.05] ${className}`}
      style={{ background: bg, aspectRatio: aspect, ...style }}
      initial={reduce ? false : { clipPath: "inset(14% 0% 0% 0% round 16px)", opacity: 0.2 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)", opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, ease: EASE }}
    >
      <motion.div
        className={aspect || fill ? "absolute inset-0" : "relative h-full"}
        initial={reduce ? false : { scale: aspect || fill ? 1.06 : 1.02 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.4, ease: EASE }}
        style={parallax && !reduce ? { y } : undefined}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** A picture or screen recording inside a tile. */
export function Media({
  src,
  alt,
  bg,
  aspect = "16/10",
  fit = "cover",
  pad = 0,
  chip,
  className = "",
  frame = false,
}: {
  src: string;
  alt: string;
  bg?: string;
  aspect?: string;
  fit?: "cover" | "contain";
  pad?: number;
  chip?: string;
  className?: string;
  frame?: boolean;
}) {
  const isVideo = /\.(mp4|webm)$/.test(src);
  return (
    <Tile bg={bg} aspect={aspect} className={className}>
      <div className="absolute inset-0" style={{ padding: pad ? `clamp(10px, 3.4vw, ${pad}px)` : 0 }}>
        <div className={`relative h-full w-full ${frame ? "overflow-hidden rounded-[8px] shadow-[0_30px_80px_-24px_rgba(20,18,22,0.35)]" : ""}`}>
          {isVideo ? (
            <PausableVideo src={src} fit={fit} />
          ) : (
            <Image src={src} alt={alt} fill unoptimized={src.endsWith(".gif")} sizes="(min-width:1024px) 70vw, 100vw" className={fit === "cover" ? "object-cover" : "object-contain"} />
          )}
        </div>
      </div>
      {chip && <Chip>{chip}</Chip>}
    </Tile>
  );
}

function PausableVideo({ src, fit }: { src: string; fit: "cover" | "contain" }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  return (
    <>
      <video ref={ref} src={src} autoPlay muted loop playsInline className={`h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"}`} />
      <button
        aria-label={playing ? "Pause" : "Play"}
        onClick={() => {
          const v = ref.current;
          if (!v) return;
          if (v.paused) v.play(); else v.pause();
          setPlaying(!v.paused);
        }}
        className="absolute bottom-4 right-4 grid h-8 w-8 place-items-center rounded-full border border-white/40 bg-black/45 text-white/90 backdrop-blur transition hover:bg-white/10"
      >
        {playing ? (
          <svg width="10" height="10" viewBox="0 0 10 10"><rect x="2" y="1.5" width="2" height="7" fill="currentColor" /><rect x="6" y="1.5" width="2" height="7" fill="currentColor" /></svg>
        ) : (
          <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2.5 1.5 8.5 5l-6 3.5z" fill="currentColor" /></svg>
        )}
      </button>
    </>
  );
}

/** A small label pinned to a tile, a coloured square beside the words. */
export function Chip({ children, tone = "light", className = "absolute bottom-4 left-4" }: { children: ReactNode; tone?: "light" | "dark"; className?: string }) {
  const accent = useAccent();
  return (
    <span className={`z-10 inline-flex items-stretch overflow-hidden rounded-[6px] text-[13px] font-normal ${tone === "light" ? "bg-white text-black" : "bg-black/70 text-white"} ${className}`}>
      <span className="grid w-6 place-items-center" style={{ background: accent }}>
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
      </span>
      <span className="px-2 py-1">{children}</span>
    </span>
  );
}

/** Heading on the left, the story on the right, a hairline above. */
export function TextRow({ title, children, kicker }: { title: ReactNode; children: ReactNode; kicker?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="grid gap-6 border-t border-black/10 px-2 pb-16 pt-6 md:grid-cols-2 md:gap-10 md:px-6 md:pb-24">
      <div>
        {kicker && <p className="mb-2 text-[14px] font-light text-black/50">{kicker}</p>}
        <motion.h2
          className="max-w-[22ch] text-[28px] font-light leading-[1.12] tracking-[-0.02em] md:text-[34px]"
          initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {title}
        </motion.h2>
      </div>
      <motion.div
        className="max-w-[58ch] space-y-5 text-[17px] font-light leading-[1.7] text-black/70 [&_strong]:font-normal [&_strong]:text-black"
        initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function Grid({ cols = 2, children }: { cols?: 2 | 3; children: ReactNode }) {
  return <div className={`grid gap-2 ${cols === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>{children}</div>;
}

/** Rolls a figure like "$6.8M" or "1,636" up from zero the first time it is seen. */
function CountUp({ value }: { value: string }) {
  const m = value.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const target = m ? Number(m[2].replace(/,/g, "")) : 0;
  const decimals = m && m[2].includes(".") ? m[2].split(".")[1].length : 0;
  const [n, setN] = useState(reduce || !m ? target : 0);
  useEffect(() => {
    if (!m || reduce || !seen) return;
    const c = animate(0, target, { duration: 1.6, ease: EASE, onUpdate: setN });
    return () => c.stop();
  }, [seen]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return <>{value}</>;
  const body = n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: m[2].includes(",") });
  return (
    <span ref={ref} className="tabular-nums">
      {m[1]}
      {body}
      {m[3]}
    </span>
  );
}

/** An oversized number that counts its own weight. */
export function Stat({ value, label, bg, ink = "#fff" }: { value: string; label: string; bg?: string; ink?: string }) {
  const accent = useAccent();
  return (
    <Tile bg={bg ?? accent} aspect="4/3">
      <div className="@container absolute inset-0 flex flex-col justify-between p-6 md:p-8" style={{ color: ink }}>
        <span className="max-w-[30ch] text-[15px] font-light leading-snug opacity-80">{label}</span>
        {/* Sized to the tile, by character count, so a 2-up and a 3-up both fit. */}
        <span
          className="whitespace-nowrap font-light leading-[0.85] tracking-[-0.045em]"
          style={{ fontSize: `min(148px, ${Math.min(42, 165 / Math.max(value.length, 2)).toFixed(1)}cqw)` }}
        >
          <CountUp value={value} />
        </span>
      </div>
    </Tile>
  );
}

/** Words set big on a colour field, for the one sentence a section is about. */
export function Statement({ children, bg, ink = "#fff", note }: { children: ReactNode; bg?: string; ink?: string; note?: string }) {
  const accent = useAccent();
  const reduce = useReducedMotion();
  return (
    <Tile bg={bg ?? accent}>
      <div className="relative flex min-h-[60vh] flex-col justify-end p-6 md:p-12" style={{ color: ink }}>
        {note && <p className="absolute left-6 top-6 max-w-[34ch] text-[15px] font-light opacity-75 md:left-12 md:top-12">{note}</p>}
        <motion.p
          className={`font-light ${typeof children === "string" && children.length > 70 ? "max-w-[24ch] text-[clamp(32px,4.2vw,72px)]" : "max-w-[18ch] text-[clamp(40px,6.2vw,104px)]"}`}
          style={{ lineHeight: 0.98, letterSpacing: "-0.035em" }}
          initial={reduce ? false : { y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
        >
          {children}
        </motion.p>
      </div>
    </Tile>
  );
}

/** A labelled list on a dark tile: findings, principles, lessons. */
export function ListTile({ title, items, bg = CARD }: { title: string; items: { head: string; body: string }[]; bg?: string }) {
  const accent = useAccent();
  const dark = isDark(bg);
  return (
    <Tile bg={bg} className="h-full">
      <div className={`relative p-6 md:p-8 ${dark ? "text-white" : "text-[#141216]"}`}>
        <Chip className="relative">{title}</Chip>
        <ul className="mt-6 space-y-5">
          {items.map((it) => (
            <li key={it.head} className={`border-t pt-4 ${dark ? "border-white/10" : "border-black/10"}`}>
              <p className="text-[19px] font-normal leading-snug tracking-[-0.01em]">
                <span className="mr-2 inline-block h-2 w-2 -translate-y-0.5 rounded-full" style={{ background: accent }} />
                {it.head}
              </p>
              <p className={`mt-1.5 text-[15px] font-light leading-relaxed ${dark ? "text-white/60" : "text-black/60"}`}>{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Tile>
  );
}

/** A marker that says the tile below can be played with. */
export function TryIt({ children = "Try it" }: { children?: ReactNode }) {
  return (
    <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[12.5px] font-medium text-white backdrop-blur">
      {children}
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 2.5 9 6 3 9.5z" fill="currentColor" /></svg>
    </span>
  );
}

/** A picture that opens another page: the image eases in on hover, an arrow slides. */
export function LinkTile({ href, src, title, body, bg = CARD, tag }: { href: string; src: string; title: string; body: string; bg?: string; tag?: string }) {
  return (
    <Tile bg={bg} className="group h-full">
      <a href={href} className={`relative flex h-full flex-col ${isDark(bg) ? "text-white" : "text-[#141216]"}`}>
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image src={src} alt="" fill sizes="(min-width:1024px) 35vw, 100vw" className="object-cover object-left-top transition duration-700 ease-out group-hover:scale-[1.04]" />
          {tag && <Chip className="absolute left-3 top-3">{tag}</Chip>}
        </div>
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <p className="flex items-start justify-between gap-4 text-[20px] font-normal leading-snug tracking-[-0.01em]">
            {title}
            <span className="mt-0.5 transition duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
          </p>
          <p className={`mt-2 text-[15px] font-light leading-relaxed ${isDark(bg) ? "text-white/60" : "text-black/60"}`}>{body}</p>
        </div>
      </a>
    </Tile>
  );
}

/** The 30-second read: who, what I owned, and the result, before any story. */
export function Summary({ items, outcome }: { items: { label: string; value: ReactNode }[]; outcome?: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="grid gap-8 border-t border-black/10 px-2 pb-16 pt-6 md:grid-cols-2 md:gap-10 md:px-6 md:pb-20"
      initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      {outcome ? (
        <p className="max-w-[24ch] text-[28px] font-light leading-[1.15] tracking-[-0.02em] md:text-[34px]">{outcome}</p>
      ) : (
        <span />
      )}
      <dl className="grid grid-cols-2 gap-x-8 gap-y-6">
        {items.map((f) => (
          <div key={f.label}>
            <dt className="text-[13px] font-light text-black/45">{f.label}</dt>
            <dd className="mt-1 text-[15px] font-light leading-snug text-black/85">{f.value}</dd>
          </div>
        ))}
      </dl>
    </motion.div>
  );
}
