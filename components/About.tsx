"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import HeatField from "@/components/landing/HeatField";

// About, in the site's language: warm paper, one light grotesk, heat as the
// accent. The portrait is seen through a thermal lens that follows the cursor.
// The story runs as chapters, one per place, each pinned label on the left.

const PAPER = "#f4f1ec";
const INK = "#141216";
const EASE = [0.16, 0.84, 0.24, 1] as const;
const WRAP = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";

/** Light thermal palette, sampled for the portrait lens. */
const STOPS: [number, [number, number, number]][] = [
  [0, [28, 10, 52]],
  [0.25, [110, 22, 110]],
  [0.5, [214, 64, 92]],
  [0.72, [250, 128, 64]],
  [0.88, [255, 204, 132]],
  [1, [255, 246, 226]],
];
function thermal(v: number): [number, number, number] {
  let k = 0;
  while (k < STOPS.length - 2 && v > STOPS[k + 1][0]) k++;
  const [a, ca] = STOPS[k];
  const [b, cb] = STOPS[k + 1];
  const f = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return [0, 1, 2].map((c) => ca[c] + (cb[c] - ca[c]) * f) as [number, number, number];
}

/** The portrait, with a thermal lens that follows the pointer (or drifts on touch). */
function ThermalPortrait({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [heat, setHeat] = useState<string | null>(null);
  const reduce = useReducedMotion();

  // Render the thermal version once, from the photo's own brightness.
  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      const w = 900;
      const h = Math.round((img.height / img.width) * w);
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const ctx = c.getContext("2d");
      if (!ctx) return;
      ctx.filter = "blur(2px)";
      ctx.drawImage(img, 0, 0, w, h);
      const d = ctx.getImageData(0, 0, w, h);
      for (let i = 0; i < d.data.length; i += 4) {
        const r = d.data[i];
        const g = d.data[i + 1];
        const b = d.data[i + 2];
        // Skin and warm cloth read hot, open sky reads cold.
        const lum = (0.3 * r + 0.55 * g + 0.15 * b) / 255;
        const warm = Math.max(0, (r - b) / 255);
        const v = Math.min(1, Math.max(0, (1 - lum * 0.85 + warm * 0.9 - 0.12 - 0.5) * 1.2 + 0.46));
        const [R, G, B] = thermal(v);
        d.data[i] = R;
        d.data[i + 1] = G;
        d.data[i + 2] = B;
      }
      ctx.putImageData(d, 0, 0);
      setHeat(c.toDataURL("image/webp", 0.85));
    };
  }, [src]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const cur = { x: 0.55, y: 0.45, r: 0 };
    const tgt = { x: 0.45, y: 0.5, r: reduce ? 0 : 0.21 };
    let inside = false;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      tgt.x = (e.clientX - b.left) / b.width;
      tgt.y = (e.clientY - b.top) / b.height;
      inside = true;
      tgt.r = 0.2;
    };
    const onLeave = () => {
      inside = false;
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    const t0 = performance.now();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!inside && !reduce) {
        // Drift slowly across the face when nobody is pointing.
        const t = (performance.now() - t0) / 1000;
        tgt.x = 0.45 + Math.sin(t * 0.35) * 0.07;
        tgt.y = 0.5 + Math.cos(t * 0.27) * 0.08;
        tgt.r = 0.21;
      }
      cur.x += (tgt.x - cur.x) * 0.09;
      cur.y += (tgt.y - cur.y) * 0.09;
      cur.r += (tgt.r - cur.r) * 0.06;
      el.style.setProperty("--lx", `${cur.x * 100}%`);
      el.style.setProperty("--ly", `${cur.y * 100}%`);
      el.style.setProperty("--lr", `${cur.r * el.clientWidth}px`);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce]);

  const mask = "radial-gradient(circle var(--lr) at var(--lx) var(--ly), #000 70%, transparent 100%)";
  return (
    <div ref={box} className="relative aspect-[16/10] w-full overflow-hidden rounded-[28px] bg-[#e9e4dc]">
      {/* eslint-disable-next-line @next/next/no-img-element -- local, already sized */}
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
      {heat && (
        // eslint-disable-next-line @next/next/no-img-element -- generated in the browser
        <img src={heat} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" style={{ maskImage: mask, WebkitMaskImage: mask }} />
      )}
      {/* The lens rim, so it reads as an instrument and not a smudge. */}
      <span
        aria-hidden
        className="pointer-events-none absolute rounded-full border border-white/70 shadow-[0_0_0_1px_rgba(20,18,22,0.08)]"
        style={{ left: "var(--lx)", top: "var(--ly)", width: "calc(var(--lr) * 1.7)", height: "calc(var(--lr) * 1.7)", transform: "translate(-50%, -50%)" }}
      />
      <p className="absolute bottom-4 left-5 rounded-full bg-black/35 px-3 py-1 text-[12px] font-light text-white/90 backdrop-blur-md">Move over the photo to see it in thermal</p>
    </div>
  );
}

/** A project name that previews its work on hover. */
function Work({ href, children, preview }: { href: string; children: React.ReactNode; preview: string }) {
  const [show, setShow] = useState(false);
  return (
    <span className="relative inline-block">
      <Link
        href={href}
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        className="text-black underline decoration-[#e0532b]/50 decoration-1 underline-offset-[0.2em] transition-colors hover:decoration-[#e0532b]"
      >
        {children}
      </Link>
      {show && (
        <motion.span
          initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.25, ease: EASE }}
          className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-3 block w-64 -translate-x-1/2 overflow-hidden rounded-2xl shadow-[0_20px_50px_-12px_rgba(20,18,22,0.35)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="" className="block h-auto w-full" />
        </motion.span>
      )}
    </span>
  );
}

function Photo({ src, alt, className = "", ratio = "aspect-[4/3]" }: { src: string; alt: string; className?: string; ratio?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.figure
      initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: EASE }}
      className={className}
    >
      <div className={`${ratio} overflow-hidden rounded-[20px] bg-[#e9e4dc]`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- local, already sized */}
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-[1.03]" />
      </div>
      <figcaption className="mt-2.5 text-[13px] font-light text-black/50">{alt}</figcaption>
    </motion.figure>
  );
}

type Chapter = { place: string; years: string; title: string; body: React.ReactNode[]; photos?: { src: string; alt: string; ratio?: string }[] };

const CHAPTERS: Chapter[] = [
  {
    place: "Vizag and Chennai",
    years: "Growing up",
    title: "It started with stories, then a hanger icon.",
    body: [
      "Vizag is a coastal city in India where the sea is five minutes from everywhere. Quiet, clean, good food. University at SRM in Chennai is where things picked up speed.",
      "Theatre and direction came first. Through the Movies & Dramatics Club I met a founder running a clothing startup on the side who needed a designer. No formal training, just curiosity and a lot of hours in Figma. The first real decision was the cart icon. Nobody puts clothes in a cart, they hang them. So it became a hanger, with a horizontal scroll that browses like a wardrobe. Other founders, student clubs and early teams started calling after that.",
      "Working with more people taught me that design is not about what I find beautiful. It is about what someone else can use without a manual.",
    ],
  },
  {
    place: "Bengaluru",
    years: "2023 to 2024",
    title: "Root cause over symptom.",
    body: [
      "A degree in CS and Business Systems showed me a gap. Design without evidence is decoration, so data analysis became part of the product work. Computacenter UK hired me in my final year.",
      "A year in, my manager asked a question I still use. Not how do we fix this problem, but why does it exist at all. The diagnostic dashboards that came out of that cut mean time to resolve by 40%.",
    ],
  },
  {
    place: "College Park",
    years: "2024 to 2025",
    title: "Sole designer, twice.",
    body: [
      <>
        An MS in Data Science and UX Research brought me to the University of Maryland. At <Work href="/work/hack4impact" preview="/hack4impactpreview.gif">Hack4Impact</Work> the recruitment portal that 750+ applicants a year go through went from 33 pages to four steps, presented to stakeholders including Microsoft Reston and CMNS directors.
      </>,
      <>
        Then <Work href="/work/marketcrunch" preview="/marketcrunchaipreview.gif">MarketCrunch AI</Work> in San Francisco, again as the only designer: an audit of the product, then features shipped in React. Monthly active users grew about 16× that year.
      </>,
      <>
        On the side, two years as creative director for <Work href="/work/terps-esports" preview="/Esports/displaygif.gif">Terps Esports</Work>: motion, brand and event shoots. It began as a one-off project.
      </>,
    ],
    photos: [
      { src: "/about/esports-team.webp", alt: "The Terps Esports team", ratio: "aspect-[3/2]" },
      { src: "/about/testudo.webp", alt: "With Testudo, the UMD mascot", ratio: "aspect-[3/4]" },
      { src: "/about/midnight-mile.webp", alt: "The Midnight Mile at UMD", ratio: "aspect-[4/3]" },
    ],
  },
  {
    place: "Nairobi",
    years: "2025 to now",
    title: "One coffee, then a lab.",
    body: [
      "A TED talk by a NASA-affiliated data scientist at UMD led to a cold email, and one coffee later a seat in her lab.",
      <>
        At <Work href="/work/xylem-institute" preview="/xylemlabscreenrecording.gif">Xylem Institute</Work> a satellite workflow that took 2 to 3 analyst days became a bulletin that runs in under 30 minutes. The brand, the interface and the pipeline behind it were mine to design. In March 2026 the lab flew me to Nairobi to train 20 analysts from 9 countries. By the end, each had generated a bulletin for their own country. That was the point.
      </>,
    ],
    photos: [
      { src: "/about/xylem-team.webp", alt: "The Xylem Lab team, Nairobi, March 2026", ratio: "aspect-[4/3]" },
      { src: "/about/giraffe.webp", alt: "Kenya, March 2026. Networking.", ratio: "aspect-[16/9]" },
    ],
  },
  {
    place: "Cleburne, Texas",
    years: "2026",
    title: "The system a shop runs on.",
    body: [
      <>
        Jeevy Fabrication builds multi-ton skids and launch infrastructure. As lead product designer I own <Work href="/work/jeevy-os" preview="/thumbs/jeevy-os-poster.webp">Jeevy OS</Work>, the system the shop runs on. It holds 91 active jobs worth $6.8M in contract value, $3.84M of material has been ordered through it, and 364 people have signed in since September.
      </>,
    ],
  },
  {
    place: "Off the clock",
    years: "Always",
    title: "A thing is either finished or it is not.",
    body: [
      "Marvel, Star Wars and comic action figures, collected since I was five. It started with Kinder Joy superhero capsules, which my parents used to get me to eat. The first full figure was Spider-Man. The collection is past 50 now.",
      "Lego came later. Building was calming, but the part that stuck was losing a single piece and the whole set feeling unfinished. Design works the same way.",
    ],
    photos: [
      { src: "/about/lego.webp", alt: "Spider-Man and Ghost Rider, photographed by me", ratio: "aspect-[3/4]" },
      { src: "/about/chai.webp", alt: "Chai latte, the usual", ratio: "aspect-[3/4]" },
      { src: "/about/climbing.webp", alt: "Wall climbing", ratio: "aspect-[3/4]" },
    ],
  },
];

const EXPERIENCE = [
  { org: "Jeevy Fabrication", role: "Lead Product Designer", years: "2026 to now", href: "/work/jeevy-os" },
  { org: "NASA Harvest · Xylem Institute", role: "Product Designer & UX Researcher", years: "2025 to now", href: "/work/xylem-institute" },
  { org: "MarketCrunch AI", role: "Product Design Intern, sole designer", years: "Summer 2025", href: "/work/marketcrunch" },
  { org: "Hack4Impact UMD", role: "Product Designer & Researcher", years: "Spring 2025", href: "/work/hack4impact" },
  { org: "Terps Esports · UMD", role: "Creative Director", years: "2024 to now", href: "/work/terps-esports" },
  { org: "Computacenter UK", role: "UX & Automation Analyst", years: "2023 to 2024", href: null },
];

const STRIP = [
  { src: "/about/safari-van.webp", alt: "Safari, day two" },
  { src: "/about/beach-shadows.webp", alt: "Shadows, sand and coconuts" },
  { src: "/about/safari-van-2.webp", alt: "No wifi on safari. It was fine." },
  { src: "/about/gym.webp", alt: "The gym, occasionally" },
  { src: "/about/road.webp", alt: "On the road" },
];

function Rise({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const reduce = !!useReducedMotion();
  return (
    <div style={{ background: PAPER, color: INK }}>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-14 sm:pt-20">
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <HeatField tone="light" cell={9} cool={0.975} ceiling={0.6} reduce={reduce} />
        </div>
        <div className={`relative ${WRAP}`}>
          <p className="text-[14px] text-black/50">About</p>
          <Rise>
            <h1 className="mt-6 max-w-[15ch] text-[clamp(2.8rem,7vw,7rem)] font-light leading-[0.94] tracking-[-0.035em]">
              Hi, I&rsquo;m Pradeep. <span className="text-black/45">I design the software teams run on.</span>
            </h1>
          </Rise>
          <Rise delay={0.1}>
            <p className="mt-8 max-w-[56ch] text-[18px] font-light leading-[1.65] text-black/70">
              Product designer, researcher and engineer. Lead product designer at Jeevy Fabrication, and before that NASA Harvest, MarketCrunch AI, Hack4Impact and Computacenter.
            </p>
          </Rise>
          <Rise delay={0.18} className="mt-12">
            <ThermalPortrait src="/about/portrait.webp" alt="Pradeep under cherry blossoms" />
          </Rise>
        </div>
      </section>

      {/* Chapters */}
      <section className={`${WRAP} pb-10`}>
        {CHAPTERS.map((c) => (
          <article key={c.place} className="grid gap-6 border-t border-black/10 py-16 sm:py-20 lg:grid-cols-[280px_1fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-[15px] font-normal">{c.place}</p>
              <p className="mt-1 text-[14px] font-light text-black/50">{c.years}</p>
            </div>
            <div>
              <Rise>
                <h2 className="max-w-[22ch] text-[clamp(1.9rem,3.4vw,3.2rem)] font-light leading-[1.05] tracking-[-0.03em]">{c.title}</h2>
              </Rise>
              <div className="mt-8 max-w-[62ch] space-y-5 text-[17px] font-light leading-[1.75] text-black/75">
                {c.body.map((b, i) => (
                  <Rise key={i} delay={0.04 * i}>
                    <p>{b}</p>
                  </Rise>
                ))}
              </div>
              {c.photos && (
                <div className={`mt-12 grid items-start gap-5 ${c.photos.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                  {c.photos.map((p) => (
                    <Photo key={p.src} {...p} />
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </section>

      {/* Experience */}
      <section className={`${WRAP} pb-24`}>
        <div className="grid gap-6 border-t border-black/10 pt-16 lg:grid-cols-[280px_1fr] lg:gap-16">
          <p className="text-[15px] font-normal">Experience</p>
          <ul>
            {EXPERIENCE.map((e) => {
              const row = (
                <span className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-black/10 py-5 sm:grid-cols-[1.2fr_1fr_auto]">
                  <span className="text-[clamp(1.15rem,1.6vw,1.5rem)] font-light tracking-[-0.015em] transition-colors group-hover:text-[#c2402a]">{e.org}</span>
                  <span className="order-3 col-span-2 text-[15px] font-light text-black/55 sm:order-none sm:col-span-1">{e.role}</span>
                  <span className="text-[14px] font-light tabular-nums text-black/45">{e.years}</span>
                </span>
              );
              return <li key={e.org}>{e.href ? <Link href={e.href}>{row}</Link> : row}</li>;
            })}
          </ul>
        </div>
      </section>

      {/* Photo strip */}
      <section
        aria-label="More photos"
        className="overflow-hidden pb-28"
        style={{ maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)" }}
      >
        <motion.div
          className="flex w-max gap-5 hover:[animation-play-state:paused]"
          animate={reduce ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 60, ease: "linear", repeat: Infinity }}
        >
          {[...STRIP, ...STRIP].map((p, i) => (
            <figure key={i} className="w-[min(70vw,380px)] shrink-0">
              <div className="aspect-[3/2] overflow-hidden rounded-[20px] bg-[#e9e4dc]">
                {/* eslint-disable-next-line @next/next/no-img-element -- local, already sized */}
                <img src={p.src} alt={i < STRIP.length ? p.alt : ""} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-2.5 text-[13px] font-light text-black/50">{p.alt}</figcaption>
            </figure>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
