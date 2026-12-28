// Every project as a card: where it lives on the map and its thumbnail
// (public/thumbs, 320×200). Cards at the same place stack on the map.
export type Project = {
  id: string;
  title: string;
  role: string;
  href: string;
  thumb: string;
  place: string;
  lon: number;
  lat: number;
  /** Subsystem of another project: shown as a small related node around it. */
  parent?: string;
  /** Full-size image for the index grid. */
  cover?: string;
  /** One line for the index grid. */
  blurb?: string;
  /** A short silent loop (scripts/video-thumb.py), played over the thumb. */
  video?: string;
};

// Index-grid details for the top-level projects.
const INDEX: Record<string, { cover: string; blurb: string }> = {
  xylem: { cover: "/xylem-autopilot/01-nairobi-live-demo.webp", blurb: "Under 30 minutes, down from 2 to 3 analyst days: a satellite-to-bulletin pipeline for food security analysts in 9 countries." },
  xylemradio: { cover: "/xylemradio/board.webp", blurb: "15 standing climate readings, each written as an on-air message: an alert board for radio presenters in Karamoja, under a National Geographic grant." },
  tgi: { cover: "/tgi/01-hero-full-platform.webp", blurb: "12 monthly cropland figures where there used to be one a year: an analyst workbench for conflict-affected Sudan, built with ASU, UMD and WashU." },
  "jeevy-os": { cover: "/jeevy/command-center/financials-pnl-dark.webp", blurb: "91 active jobs worth $6.8M run through it: the operating system for an aerospace fabrication shop, used by 364 people since September." },
  hack4impact: { cover: "/hack4impactpreview.gif", blurb: "A 33-page application cut to four steps: the recruitment portal for 750+ Hack4Impact applicants a year, as sole product designer." },
  "terps-esports": { cover: "/Esports/TerpsEsportsGraphic.jpeg", blurb: "Two years of brand, motion and event design for UMD's esports program, as creative director." },
  workflow: { cover: "/facultydashboardpreview.jpg", blurb: "Interviews with 8 faculty turned into a workload dashboard for a UMD college." },
  transurban: { cover: "/transurbanpreview.gif", blurb: "Research into toll payment and wayfinding for drivers on Virginia's Express Lanes." },
  marketcrunch: { cover: "/marketcrunchaipreview.gif", blurb: "Monthly users grew about 16× while I was the only designer: audit to shipped React for an AI investing startup." },
};

const JEEVY = { place: "Fort Worth, TX", lon: -97.3, lat: 32.8 };
const UMD = { place: "College Park, MD", lon: -76.9, lat: 39.0 };

export const PROJECTS: Project[] = [
  { id: "xylem", title: "Xylem AutoPilot", role: "Product & pipeline design", href: "/work/xylem-institute", thumb: "/thumbs/xylem-poster.webp", video: "/thumbs/xylem.mp4", place: "Nairobi, Kenya", lon: 36.8, lat: -1.3 },
  { id: "xylemradio", title: "XylemRadio", role: "Product design, climate alerts", href: "/work/xylemradio", thumb: "/thumbs/xylemradio.webp", place: "Karamoja, Uganda", lon: 34.2, lat: 2.9 },
  { id: "tgi", title: "TGI Crop Intelligence", role: "Product design, cropland in conflict regions", href: "/work/tgi", thumb: "/thumbs/tgi-poster.webp", video: "/thumbs/tgi.mp4", place: "Sudan & Syria", lon: 30.2, lat: 15.5 },
  { id: "jeevy-os", title: "Jeevy OS", role: "Aerospace fabrication OS", href: "/work/jeevy-os", thumb: "/thumbs/jeevy-os-poster.webp", video: "/thumbs/jeevy-os.mp4", ...JEEVY },
  { id: "jeevy-inventory", title: "Inventory", role: "Jeevy OS", href: "/work/jeevy-os/inventory-revamp", thumb: "/thumbs/jeevy-inventory.webp", ...JEEVY, parent: "jeevy-os" },
  { id: "jeevy-partner-network", title: "Partner Network", role: "Jeevy OS", href: "/work/jeevy-os/partner-network", thumb: "/jeevy/partner-network/new-packet-hub.webp", ...JEEVY, parent: "jeevy-os" },
  { id: "jeevy-shop-ranking", title: "Shop Ranking", role: "Jeevy OS", href: "/work/jeevy-os/shop-ranking", thumb: "/jeevy/shop-ranking/ranked-shop-picker.webp", ...JEEVY, parent: "jeevy-os" },
  { id: "jeevy-my-workspace", title: "My Workspace", role: "Jeevy OS", href: "/work/jeevy-os/my-workspace", thumb: "/jeevy/my-workspace/workspace-dark-overview.webp", ...JEEVY, parent: "jeevy-os" },
  { id: "jeevy-command-center", title: "Command Center", role: "Jeevy OS", href: "/work/jeevy-os/command-center", thumb: "/jeevy/command-center/financials-pnl-dark.webp", ...JEEVY, parent: "jeevy-os" },
  { id: "hack4impact", title: "Hack4Impact portal", role: "Product design", href: "/work/hack4impact", thumb: "/thumbs/hack4impact.webp", ...UMD },
  { id: "terps-esports", title: "Terps Esports", role: "Creative direction", href: "/work/terps-esports", thumb: "/thumbs/terps-esports.webp", ...UMD },
  { id: "workflow", title: "Faculty dashboard", role: "UX research", href: "/work/workflow", thumb: "/thumbs/workflow.webp", ...UMD },
  { id: "transurban", title: "Transurban Express Lanes", role: "UX research", href: "/work/transurban", thumb: "/thumbs/transurban.webp", place: "Virginia", lon: -77.4, lat: 37.9 },
  { id: "marketcrunch", title: "MarketCrunch AI", role: "Product design & UXR", href: "/work/marketcrunch", thumb: "/thumbs/marketcrunch.webp", place: "San Francisco, CA", lon: -122.4, lat: 37.8 },
].map((p) => ({ ...p, ...INDEX[p.id] }));
