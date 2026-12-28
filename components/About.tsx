"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Caveat } from "next/font/google";
import SectionWrapper from "./SectionWrapper";

const caveat = Caveat({ subsets: ["latin"], weight: ["400", "700"] });

/* ─── Highlight marker ──────────────────────────────────────────────────── */
type HiColor = "yellow" | "green" | "blue" | "pink" | "purple";
function Hi({ children, color = "yellow" }: { children: React.ReactNode; color?: HiColor }) {
  const palette: Record<HiColor, string> = {
    yellow: "bg-yellow-200/90 text-yellow-900",
    green:  "bg-green-200/90  text-green-900",
    blue:   "bg-sky-200/90    text-sky-900",
    pink:   "bg-pink-200/90   text-pink-900",
    purple: "bg-purple-200/90 text-purple-900",
  };
  return (
    <mark className={`${palette[color]} px-1 rounded-[3px] not-italic`}>
      {children}
    </mark>
  );
}

/* ─── Cursive accent ────────────────────────────────────────────────────── */
function Cur({ children }: { children: React.ReactNode }) {
  return (
    <span className={`${caveat.className} text-primary text-[1.18em] italic font-normal`}>
      {children}
    </span>
  );
}

/* ─── Project link with GIF tooltip ────────────────────────────────────── */
function PLink({ href, label, gif }: { href: string; label: string; gif: string }) {
  const [show, setShow] = useState(false);
  return (
    <span className="relative inline-block">
      <Link
        href={href}
        className="text-primary font-medium underline underline-offset-2 decoration-primary/30 hover:decoration-primary transition-all"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
      >
        {label}
      </Link>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.18 }}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50 w-64 rounded-xl overflow-hidden shadow-2xl border border-white/10 pointer-events-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={gif} alt={`${label} preview`} className="w-full h-auto block" />
        </motion.div>
      )}
    </span>
  );
}

/* ─── Polaroid — square ─────────────────────────────────────────────────── */
function Polaroid({
  src,
  caption,
  rotate = 0,
  delay = 0,
}: {
  src: string;
  caption: string;
  rotate?: number;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.04, rotate: 0, zIndex: 20 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotate: `${rotate}deg` }}
      className="relative bg-white p-[10px] pb-9 shadow-md cursor-pointer"
    >
      <div className="w-full aspect-square overflow-hidden bg-neutral-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={caption} className="w-full h-full object-cover" />
      </div>
      <p className={`${caveat.className} absolute bottom-1.5 left-0 right-0 text-center text-[13px] text-neutral-500 px-1`}>
        {caption}
      </p>
    </motion.div>
  );
}

/* ─── Polaroid — landscape ──────────────────────────────────────────────── */
function PolaroidLandscape({
  src,
  caption,
  rotate = 0,
  delay = 0,
  aspectClass = "aspect-video",
}: {
  src: string;
  caption: string;
  rotate?: number;
  delay?: number;
  aspectClass?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03, rotate: 0, zIndex: 20 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotate: `${rotate}deg` }}
      className="relative bg-white p-[10px] pb-9 shadow-md cursor-pointer"
    >
      <div className={`w-full ${aspectClass} overflow-hidden bg-neutral-100`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={caption} className="w-full h-full object-cover" />
      </div>
      <p className={`${caveat.className} absolute bottom-1.5 left-0 right-0 text-center text-[13px] text-neutral-500 px-1`}>
        {caption}
      </p>
    </motion.div>
  );
}

/* ─── Data ──────────────────────────────────────────────────────────────── */

// Remaining photos not in the float column — shown in the loop strip
const LOOP_PHOTOS = [
  { src: "/About m/Me waving hand to a giraffe in kenya safari.JPEG",                              caption: "Kenya, March 2026. Networking.",               rotate:  2  },
  { src: "/About m/me and gang at the midnight mile run terps umd.JPEG",                           caption: "The Midnight Mile at UMD",   rotate: -1  },
  { src: "/About m/lego spidey and ghost rider photography by me.JPEG",                            caption: "Spider-Man and Ghost Rider, photographed by me",         rotate: -3  },
  { src: "/About m/xylem lab team group picture.JPEG",                                              caption: "The Xylem Lab team, Nairobi, March 2026",           rotate:  1  },
  { src: "/About m/Me smiling in the safari van.JPEG",                                             caption: "Safari, day two",                  rotate: -2  },
  { src: "/About m/Me and my friends' shadow photography on beach sand with coconuts chilling lol.JPEG", caption: "Shadows, sand and coconuts",  rotate:  2  },
  { src: "/About m/me with our mascot testudo.JPEG",                                               caption: "With Testudo, the UMD mascot",       rotate: -1  },
  { src: "/About m/me with gang bice flex lol.JPEG",                                               caption: "The gym, occasionally",         rotate:  3  },
];

const EXPERIENCES = [
  { company: "Jeevy Fabrication",               role: "Lead Product Designer",                  period: "2026 – Present",  href: "/work/jeevy-os"        },
  { company: "NASA Harvest · Xylem Institute",  role: "Product Designer & UX Researcher",       period: "2025 – Present",  href: "/work/xylem-institute" },
  { company: "MarketCrunch AI",                 role: "Product Design Intern · Sole Designer",  period: "Summer 2025",     href: "/work/marketcrunch"    },
  { company: "Hack4Impact UMD",                 role: "Product Designer & Researcher",          period: "Spring 2025",     href: "/work/hack4impact"     },
  { company: "Terps Esports · UMD",            role: "Creative Director & Graphic Designer",   period: "2024 – Present",  href: "/work/terps-esports"   },
  { company: "Computacenter UK",                role: "UX & Automation Analyst",                period: "2023 – 2024",     href: null                    },
];

/* ─── Component ─────────────────────────────────────────────────────────── */
export default function About() {
  return (
    <SectionWrapper id="about" alternate>

      {/* Tag */}
      <motion.span
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-mono text-xs font-medium uppercase tracking-widest text-primary"
      >
        About
      </motion.span>

      {/* Hero heading */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.08 }}
        className="mt-4"
      >
        <h2 className="font-heading text-4xl font-normal leading-tight text-text md:text-[3.25rem]">
          Hi, I&apos;m Pradeep.
        </h2>
        <p className="mt-2 font-mono text-sm tracking-wide text-text-secondary">
          Product designer and researcher
        </p>
      </motion.div>

      {/* Story + polaroids — float layout so text stretches full-width below photos */}
      <div className="mt-12">

        {/* Polaroid column — floated right, text wraps around it */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="float-right ml-10 mb-6 flex w-[300px] flex-col gap-5 md:w-[340px]"
        >
          {/* 1 — landscape esports team */}
          <PolaroidLandscape
            src="/About m/me and my esports gang.JPEG"
            caption="The Terps Esports team"
            rotate={-1.5}
            delay={0.1}
            aspectClass="aspect-video"
          />
          {/* 2 — big landscape safari */}
          <PolaroidLandscape
            src="/About m/Me smiling in the safari van 2.JPEG"
            caption="No wifi on safari. It was fine."
            rotate={2}
            delay={0.18}
            aspectClass="aspect-[3/2]"
          />
          {/* 3 — two square polaroids */}
          <div className="grid grid-cols-2 gap-4">
            <Polaroid
              src="/About m/Me with my all time go to Chai Latte starbucks.JPEG"
              caption="Chai latte, the usual"
              rotate={-2.5}
              delay={0.26}
            />
            <Polaroid
              src="/About m/me wall climbing.JPEG"
              caption="Wall climbing"
              rotate={2}
              delay={0.32}
            />
          </div>
        </motion.div>

        {/* Story — stretches to full width once polaroid column ends */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="space-y-5 text-[15.5px] leading-[1.82] text-text-secondary"
        >
          <p>
            I grew up in <Hi color="blue">Vizag</Hi>, a coastal city in India where the sea is five minutes from everywhere. It is quiet, clean and the food is good. I moved to Chennai for university at SRM, and that is where things picked up speed.
          </p>
          <p>
            I started with storytelling: theatre, direction, making things. At university I joined the Movies &amp; Dramatics Club. Its president ran a clothing startup on the side and needed a designer. I had no formal training, only curiosity and a lot of hours in Figma. My first real decision was the cart icon. Nobody puts clothes in a cart.{" "}
            <Hi color="yellow">They hang them.</Hi> I drew a hanger icon with the pen tool and built a horizontal scroll that browses like a wardrobe. Other founders, student clubs and early teams started calling. I had no plan. The work kept coming anyway.
          </p>
          <p>
            Working with more people taught me that{" "}
            <Hi color="pink">design is not about what I find beautiful.</Hi> It is about what someone else can use without a manual. A product works when a first-grader and an 85-year-old reach for it the same way.{" "}
            <Cur>That changed how I judge my own work.</Cur>
          </p>
          <p>
            I finished a degree in CS and Business Systems and noticed a gap. Design without evidence is decoration.{" "}
            <Hi color="green">So I started pairing data analysis with product work.</Hi> Computacenter UK hired me in my final year. A year in, my manager asked a question I still use. Not how do we fix this problem, but why does it exist at all.{" "}
            <Cur>Root cause over symptom.</Cur>
          </p>
          <p>
            I came to the US for an MS in Data Science and UX Research at the{" "}
            <Hi color="blue">University of Maryland.</Hi> At{" "}
            <PLink href="/work/hack4impact" label="Hack4Impact" gif="/hack4impactpreview.gif" /> I was the sole product designer. I rebuilt the recruitment portal that{" "}
            <Hi color="yellow">750+ applicants a year</Hi> go through and presented it to stakeholders including Microsoft Reston and CMNS directors. Then I interned at{" "}
            <PLink href="/work/marketcrunch" label="MarketCrunch AI" gif="/marketcrunchaipreview.gif" /> in San Francisco, again as the only designer. I audited the product and shipped features in React. Monthly active users grew about 16× that year.
          </p>
          <p>
            After the internship I watched a TED talk by a NASA-affiliated data scientist at UMD and sent her a cold email. One coffee later, I was in her lab. At{" "}
            <PLink href="/work/xylem-institute" label="Xylem Institute" gif="/xylemlabscreenrecording.gif" /> I turned a satellite workflow that took 2 to 3 analyst days into a{" "}
            <Hi color="green">bulletin that runs in under 30 minutes</Hi>. I designed the brand, the interface and the pipeline behind it. In March 2026 the lab flew me to <Cur>Nairobi, Kenya</Cur> to train 20 analysts from 9 countries. By the end of the session each had generated a bulletin for their own country. That was the point.
          </p>
          <p>
            Now I lead product design at Jeevy Fabrication, an aerospace fabrication shop in Texas. I design{" "}
            <PLink href="/work/jeevy-os" label="Jeevy OS" gif="/thumbs/jeevy-os-poster.webp" />, the system the shop runs on. It holds{" "}
            <Hi color="blue">91 active jobs worth $6.8M</Hi> in contract value, and $3.84M of material has been ordered through it. 364 people have signed in to it since September.
          </p>
          <p>
            Alongside all of that, I was creative director for{" "}
            <PLink href="/work/terps-esports" label="Terps Esports" gif="/Esports/displaygif.gif" /> at UMD: motion graphics, brand identity and event shoots. It started as a one-off project and grew into two years of work.
          </p>
          <p>
            Off the clock, I collect{" "}
            <Hi color="purple">Marvel, Star Wars and comic action figures</Hi>. I have since I was five. It started with Kinder Joy superhero capsules, which my parents used to get me to eat. I kept every one. My first full figure was Spider-Man. The collection is past 50 now, and each one has a story. My dad also brought home Lego sets. Building them was calming, but what I remember most is losing a single piece and the whole set feeling unfinished. A thing is either finished or it is not. Design works the same way.
          </p>
        </motion.div>

        {/* Clear float so experiences section sits below everything */}
        <div className="clear-both" />
      </div>

      {/* Experiences */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mt-20"
      >
        <p className="mb-6 font-mono text-xs font-medium uppercase tracking-widest text-primary">
          Experience
        </p>
        <div className="divide-y divide-border/30">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i }}
              className="group flex items-center justify-between py-4"
            >
              <div>
                <p className="text-[15px] font-medium text-text transition-colors group-hover:text-primary">
                  {exp.href ? (
                    <Link href={exp.href}>{exp.company}</Link>
                  ) : (
                    exp.company
                  )}
                </p>
                <p className="mt-0.5 text-sm text-text-secondary">{exp.role}</p>
              </div>
              <span className="ml-6 whitespace-nowrap font-mono text-xs text-text-secondary/50">
                {exp.period}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ── Infinite photo loop ───────────────────────────────────────────── */}
      <div
        className="mt-16 -mx-8 overflow-hidden py-8 md:-mx-16 lg:-mx-24"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
        }}
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 45, ease: "linear", repeat: Infinity, repeatType: "loop" }}
          className="flex gap-4"
          style={{ width: "max-content" }}
        >
          {/* Duplicate array for seamless loop */}
          {[...LOOP_PHOTOS, ...LOOP_PHOTOS].map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.06, rotate: 0, zIndex: 20 }}
              transition={{ duration: 0.25 }}
              style={{ rotate: `${p.rotate}deg`, minWidth: 360 }}
              className="relative bg-white p-[10px] pb-10 shadow-md cursor-pointer flex-shrink-0"
            >
              <div className="w-[340px] aspect-[3/2] overflow-hidden bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.caption} className="w-full h-full object-cover" />
              </div>
              <p className={`${caveat.className} absolute bottom-1 left-0 right-0 text-center text-[12px] text-neutral-500 px-1`}>
                {p.caption}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

    </SectionWrapper>
  );
}
