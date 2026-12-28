"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Tile, TryIt } from "../blocks";

const EASE = [0.16, 0.84, 0.24, 1] as const;
const T = "#C25E43";
const PAPER = "#f3efe9";
const MINT = "#dff3ea";
const MINT_INK = "#0f5a3c";
const ROSE = "#fbe6df";
const ROSE_INK = "#8a2c12";

/* ------------------------------------------------------------------ */
/* Inventory: where materials get lost                                 */
/* ------------------------------------------------------------------ */

/** The 60-day production read, drawn as the loop it failed to close. */
const LEAK = [
  { n: 319, label: "POs issued", note: "Buying worked." },
  { n: 9, label: "Deliveries logged in the app", note: "By 4 people, 99% from a desk." },
  { n: 0, label: "Parts checked out to a job", note: "Ever." },
];

const SIDE = [
  { v: "72%", l: "of owed lines had no expected date" },
  { v: "105 days", l: "median lateness on overdue lines" },
  { v: "0 of 267", l: "POs ever moved past \u201cissued\u201d" },
  { v: "81%", l: "of stock held for a job, none handed out" },
];

export function InventoryLeak() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const max = LEAK[0].n;
  return (
    <div ref={ref} className="grid gap-2 lg:grid-cols-[1.35fr_1fr]">
      <Tile bg="#141416" className="min-h-[520px]">
        <div className="flex h-full min-h-[520px] flex-col p-6 md:p-10">
          <p className="text-[15px] text-white/55">Production data and PostHog, 60 days before I designed anything</p>
          <p className="mt-2 text-[clamp(28px,3vw,40px)] font-semibold leading-[1.05] tracking-tight text-white">Where our materials got lost</p>
          <div className="mt-auto space-y-6 pt-10">
            {LEAK.map((s, i) => (
              <div key={s.label}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[16px] font-medium text-white/85">{s.label}</span>
                  <span className="text-[clamp(36px,4vw,56px)] font-semibold leading-none tracking-tight tabular-nums text-white">{s.n}</span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/[0.07]">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: i === 0 ? "#e9e4dc" : T }}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${Math.max((s.n / max) * 100, s.n ? 1.5 : 0)}%` } : {}}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.25 + i * 0.35 }}
                  />
                </div>
                <p className="mt-1.5 text-[14px] text-white/45">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </Tile>
      <div className="grid gap-2">
        <Tile bg={T} className="min-h-[200px]">
          <div className="flex h-full min-h-[200px] flex-col justify-between p-6 md:p-8 text-white">
            <span className="text-[15px] font-medium opacity-85">Still showing as owed to the shop, with no way to say where</span>
            <span className="text-[clamp(56px,6vw,96px)] font-semibold leading-[0.85] tracking-[-0.04em]">$971k</span>
          </div>
        </Tile>
        <Tile bg={PAPER}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 p-6 md:p-8 text-[#15140f]">
            {SIDE.map((s) => (
              <div key={s.l}>
                <dt className="text-[clamp(24px,2.4vw,34px)] font-semibold leading-none tracking-tight tabular-nums">{s.v}</dt>
                <dd className="mt-1.5 text-[14px] leading-snug opacity-65">{s.l}</dd>
              </div>
            ))}
          </dl>
        </Tile>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Inventory: the stock state machine                                  */
/* ------------------------------------------------------------------ */

type Kind = "stock" | "step" | "fix" | "end";
type State = { name: string; where: string; kind: Kind; planned?: boolean };
type Step = { s: State; via?: string };

const S = {
  ordered: { name: "Ordered", where: "Orders: on the way", kind: "stock" },
  transit: { name: "On the way", where: "In transit", kind: "stock" },
  counter: { name: "At the counter", where: "Photo the slip and the box", kind: "step" },
  unknown: { name: "Unknown shelf", where: "Buyer finds the PO", kind: "fix", planned: true },
  receive: { name: "Receive here", where: "Not received yet", kind: "stock" },
  qc: { name: "Needs QC", where: "Received, not checked", kind: "stock" },
  held: { name: "Held for job", where: "Job bay, not free", kind: "stock" },
  stock: { name: "In stock", where: "Shelf, free", kind: "stock" },
  quarantine: { name: "Quarantine", where: "Photo, locked cage", kind: "fix" },
  claim: { name: "Claim", where: "Buyer, 14 days", kind: "fix", planned: true },
  vendor: { name: "Back to vendor", where: "End", kind: "end" },
  used: { name: "Used on job", where: "End, in the product", kind: "end" },
  back: { name: "Back at the counter", where: "Good or bad?", kind: "step" },
  free: { name: "In stock", where: "Free again", kind: "stock" },
  scrap: { name: "Scrapped", where: "Reason picked, end", kind: "end" },
} satisfies Record<string, State>;

const PATHS: { key: string; label: string; steps: Step[] }[] = [
  {
    key: "job",
    label: "A part for a job",
    steps: [
      { s: S.ordered },
      { s: S.transit, via: "Paste the tracking number, or it arrives from the vendor\u2019s email" },
      { s: S.counter, via: "Delivered. The box goes to the stores counter" },
      { s: S.receive, via: "Orders, open the PO" },
      { s: S.qc, via: "Received, or partly received and how many" },
      { s: S.held, via: "QC passed on a job PO, so it goes to the job bay" },
      { s: S.used, via: "Checked out: which job, how many, who took it" },
      { s: S.back, via: "End of day, leftovers come back to the counter" },
      { s: S.free, via: "Good, so it\u2019s returned to the shelf" },
    ],
  },
  {
    key: "stock",
    label: "Shop stock",
    steps: [
      { s: S.ordered },
      { s: S.transit, via: "Paste the tracking number, or it arrives from the vendor\u2019s email" },
      { s: S.counter, via: "Delivered. The box goes to the stores counter" },
      { s: S.receive, via: "Orders, open the PO" },
      { s: S.qc, via: "Received" },
      { s: S.stock, via: "QC passed on a shop stock PO, with a suggested shelf" },
    ],
  },
  {
    key: "wrong",
    label: "Wrong or damaged",
    steps: [
      { s: S.ordered },
      { s: S.transit, via: "Paste the tracking number" },
      { s: S.counter, via: "Delivered" },
      { s: S.receive, via: "Orders, open the PO" },
      { s: S.quarantine, via: "Damaged or the wrong part, photographed at receive" },
      { s: S.claim, via: "Open a claim with the vendor" },
      { s: S.vendor, via: "Credit or swap" },
    ],
  },
  {
    key: "nopo",
    label: "No PO on the box",
    steps: [
      { s: S.counter },
      { s: S.unknown, via: "No PO found for the slip" },
      { s: S.receive, via: "The buyer matches it to a PO" },
      { s: S.qc, via: "Received" },
      { s: S.stock, via: "QC passed" },
    ],
  },
];

function chip(kind: Kind) {
  if (kind === "stock") return { bg: MINT, ink: MINT_INK };
  if (kind === "fix") return { bg: ROSE, ink: ROSE_INK };
  return { bg: "#ece8e1", ink: "#2b2925" };
}

export function StockFlow() {
  const [p, setP] = useState(0);
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const path = PATHS[p];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-25% 0px" });

  useEffect(() => {
    if (!auto || !inView) return;
    const t = setTimeout(() => {
      if (i < path.steps.length - 1) setI(i + 1);
      else setAuto(false);
    }, 1500);
    return () => clearTimeout(t);
  }, [auto, inView, i, path.steps.length]);

  const pick = (k: number) => { setP(k); setI(0); setAuto(true); };
  const cur = path.steps[i];
  const c = chip(cur.s.kind);

  return (
    <Tile bg="#141416" className="min-h-[620px]">
      <TryIt>Follow a part</TryIt>
      <div ref={ref} className="grid h-full min-h-[620px] gap-8 p-6 pt-16 md:grid-cols-[1fr_1.1fr] md:p-10">
        <div className="flex flex-col">
          <p className="text-[clamp(26px,2.6vw,34px)] font-semibold leading-tight tracking-tight text-white">Every state has one owner and one way out</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {PATHS.map((pp, k) => (
              <button key={pp.key} onClick={() => pick(k)} className="relative rounded-full px-4 py-2 text-[14px] font-semibold">
                {k === p && <motion.span layoutId="flow-path" className="absolute inset-0 rounded-full" style={{ background: T }} transition={{ duration: 0.45, ease: EASE }} />}
                <span className={`relative ${k === p ? "text-white" : "text-white/60 hover:text-white"}`}>{pp.label}</span>
              </button>
            ))}
          </div>
          <div className="mt-auto pt-10">
            <AnimatePresence mode="wait">
              <motion.div key={`${p}-${i}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE }}>
                {cur.via && <p className="mb-4 max-w-[40ch] text-[16px] leading-relaxed text-white/60">{cur.via}</p>}
                <span className="inline-flex flex-col rounded-[14px] px-6 py-5" style={{ background: c.bg, color: c.ink }}>
                  <span className="text-[clamp(28px,3vw,40px)] font-semibold leading-none tracking-tight">{cur.s.name}</span>
                  <span className="mt-2 text-[16px] opacity-80">{cur.s.where}</span>
                </span>
                {cur.s.planned && <p className="mt-3 text-[13.5px] text-white/45">Designed, not built yet.</p>}
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 flex items-center gap-3">
              <button onClick={() => { setAuto(false); setI(Math.max(0, i - 1)); }} aria-label="Previous state" className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.08] text-white hover:bg-white/15">&larr;</button>
              <button onClick={() => { setAuto(false); setI(Math.min(path.steps.length - 1, i + 1)); }} aria-label="Next state" className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.08] text-white hover:bg-white/15">&rarr;</button>
              <span className="text-[14px] tabular-nums text-white/45">{i + 1} of {path.steps.length}</span>
            </div>
          </div>
        </div>
        <ol className="relative self-center">
          <span className="absolute bottom-3 left-[11px] top-3 w-px bg-white/10" aria-hidden="true" />
          {path.steps.map((st, k) => {
            const done = k <= i;
            const cc = chip(st.s.kind);
            return (
              <li key={`${path.key}-${k}`}>
                <button onClick={() => { setAuto(false); setI(k); }} className="group relative flex w-full items-center gap-4 py-[7px] text-left">
                  <motion.span
                    className="relative z-10 h-[23px] w-[23px] shrink-0 rounded-full border-2"
                    animate={{ background: done ? cc.bg : "#141416", borderColor: done ? cc.bg : "rgba(255,255,255,0.22)", scale: k === i ? 1.15 : 1 }}
                    style={{ borderStyle: st.s.planned ? "dashed" : "solid" }}
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                  <span className={`text-[17px] font-medium transition-colors ${k === i ? "text-white" : done ? "text-white/70" : "text-white/35 group-hover:text-white/60"}`}>{st.s.name}</span>
                  <span className="ml-auto hidden text-[13.5px] text-white/35 sm:inline">{st.s.where}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </Tile>
  );
}

/* ------------------------------------------------------------------ */
/* My Workspace: zones, and why the heights are fixed                  */
/* ------------------------------------------------------------------ */

const ZONES = {
  aura: { t: "Greeting", b: "The page addresses you before it shows your work. The time-of-day light bleeds behind the whole header." },
  a: { t: "Zone A: act now", b: "A filterable triage feed: blockers, mentions, POs to sign, deliveries due." },
  b: { t: "Zone B: understand the pace", b: "My jobs, the Daily Standup and the merged activity log." },
  rail: { t: "Companion rail: remember", b: "Reminders and a month calendar that stay beside the work instead of being a page you leave for." },
} as const;
type Z = keyof typeof ZONES;

export function WorkspaceZones() {
  const [z, setZ] = useState<Z>("a");
  const [fixed, setFixed] = useState(true);
  const [filter, setFilter] = useState(0);
  const feedRows = [5, 2, 7][filter];
  const zone = (k: Z, cls: string, children?: React.ReactNode) => (
    <button
      onClick={() => setZ(k)}
      className={`relative overflow-hidden rounded-[10px] text-left transition-[box-shadow] ${cls}`}
      style={{ boxShadow: z === k ? `0 0 0 2px ${T}` : "0 0 0 1px rgba(0,0,0,0.08)" }}
    >
      {children}
    </button>
  );
  const rows = (n: number) => Array.from({ length: n }, (_, i) => <span key={i} className="block h-[14px] rounded-[4px] bg-black/[0.07]" />);

  return (
    <Tile bg={PAPER} className="min-h-[600px]">
      <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-1.5 text-[12.5px] font-semibold text-white">Tap a zone, then a filter ▸</span>
      <div className="grid h-full min-h-[600px] gap-8 p-6 pt-16 text-[#15140f] md:grid-cols-[1fr_1.35fr] md:p-10">
        <div className="flex flex-col">
          <p className="text-[clamp(26px,2.6vw,34px)] font-semibold leading-tight tracking-tight">One question, split by the attention it needs</p>
          <AnimatePresence mode="wait">
            <motion.div key={z} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="mt-6">
              <p className="text-[18px] font-semibold" style={{ color: T }}>{ZONES[z].t}</p>
              <p className="mt-2 max-w-[38ch] text-[16px] leading-relaxed opacity-75">{ZONES[z].b}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-auto pt-8">
            <p className="text-[14px] font-medium opacity-60">Card heights</p>
            <div className="mt-2 inline-flex rounded-full bg-black/[0.07] p-1">
              {[true, false].map((f) => (
                <button key={String(f)} onClick={() => setFixed(f)} className="relative px-4 py-1.5 text-[14px] font-semibold">
                  {fixed === f && <motion.span layoutId="ws-h" className="absolute inset-0 rounded-full bg-[#15140f]" transition={{ duration: 0.4, ease: EASE }} />}
                  <span className={`relative ${fixed === f ? "text-white" : "opacity-70"}`}>{f ? "Fixed, scroll inside" : "Natural height"}</span>
                </button>
              ))}
            </div>
            <p className="mt-3 max-w-[40ch] text-[14px] leading-relaxed opacity-60">
              {fixed ? "Change the inbox filter: nothing else on the page moves." : "Change the inbox filter and watch everything below it jump. That\u2019s what made me fix the heights."}
            </p>
          </div>
        </div>
        <motion.div layout className="grid grid-cols-[1fr_0.42fr] gap-2 self-start">
          {zone("aura", "col-span-2 h-[64px]", <span className="absolute inset-0 bg-gradient-to-r from-[#f6c9a8] via-[#f3dccb] to-transparent" />)}
          <div className="grid gap-2">
            {zone(
              "a",
              "bg-white p-3",
              <>
                <span className="mb-2 flex gap-1.5">
                  {["All", "Blockers", "POs"].map((f, k) => (
                    <span
                      key={f}
                      role="button"
                      tabIndex={0}
                      onClick={(e) => { e.stopPropagation(); setFilter(k); setZ("a"); }}
                      onKeyDown={(e) => { if (e.key === "Enter") { setFilter(k); setZ("a"); } }}
                      className={`rounded-full px-2.5 py-1 text-[12px] font-semibold ${filter === k ? "bg-[#15140f] text-white" : "bg-black/[0.06]"}`}
                    >
                      {f}
                    </span>
                  ))}
                </span>
                <motion.span layout className={`flex flex-col gap-1.5 ${fixed ? "h-[118px] overflow-hidden" : ""}`} transition={{ duration: 0.45, ease: EASE }}>
                  {rows(feedRows)}
                </motion.span>
              </>,
            )}
            <motion.div layout transition={{ duration: 0.45, ease: EASE }}>
              {zone("b", "grid w-full grid-cols-3 gap-2 bg-white p-3", <>{[0, 1, 2].map((k) => <span key={k} className="flex flex-col gap-1.5">{rows(4)}</span>)}</>)}
            </motion.div>
          </div>
          {zone("rail", "bg-white p-3", <span className="grid grid-cols-4 gap-1">{Array.from({ length: 20 }, (_, k) => <span key={k} className={`aspect-square rounded-[3px] ${k === 9 ? "" : "bg-black/[0.07]"}`} style={k === 9 ? { background: T } : undefined} />)}</span>)}
        </motion.div>
      </div>
    </Tile>
  );
}

/* ------------------------------------------------------------------ */
/* Inventory: receiving, as a version history                          */
/* ------------------------------------------------------------------ */

const VERSIONS = [
  {
    tag: "Original",
    body: "Before any software. A box arrived with a paper packing list, someone wrote the counts in by hand, and the system never heard about it.",
    src: "/jeevy/inventory-revamp/original-packing-list.webp",
    bg: "#e9e6e1",
  },
  {
    tag: "Version 1",
    body: "My first design. A receiving log with a four-step QC check on every part, even a box of bolts.",
    src: "/jeevy/mat-inventory-ledger-view.webp",
    bg: "#0d1626",
  },
  {
    tag: "Version 2",
    body: "Receiving moved into a pop-up checklist. It listed all 434 open lines at once, so finding one delivery meant scrolling.",
    src: "/jeevy/inventory-revamp/receive-v2-modal.webp",
    bg: "#14161b",
  },
  {
    tag: "Current",
    body: "A page of open purchase orders, sorted into Overdue, Today, This week and Later. Receiving and QC are separate steps, and simple parts skip QC.",
    src: "/jeevy/inventory-revamp/receive-current.webp",
    bg: "#14161b",
  },
];

/** Every real state of the receiving flow, from the spreadsheet to now. */
export function ReceivingVersions() {
  const [i, setI] = useState(VERSIONS.length - 1);
  const v = VERSIONS[i];
  return (
    <Tile bg="#1a1a1c">
      <div className="flex flex-col gap-5 p-5 md:p-8">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Receiving, version history">
          {VERSIONS.map((x, k) => (
            <button
              key={x.tag}
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              className={`rounded-full px-4 py-2 text-[14px] transition ${k === i ? "bg-white text-[#0c0c0d]" : "bg-white/[0.06] text-white/70 hover:bg-white/[0.12]"}`}
            >
              {x.tag}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={v.tag}
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(8px)" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex flex-col gap-4"
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl" style={{ background: v.bg }}>
              {v.src.endsWith(".mp4") ? (
                <video src={v.src} autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-contain" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={v.src} alt={`${v.tag}: ${v.body}`} className="absolute inset-0 h-full w-full object-contain" />
              )}
            </div>
            <p className="max-w-[60ch] text-[16px] leading-[1.55] text-white/75">{v.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </Tile>
  );
}
