// Everything the sections under the hero say, in one place: roles, kind
// words and ways to get in touch. Components only lay it out.

import { SITE } from "@/lib/constants";

export type Role = {
  role: string;
  org: string;
  place: string;
  years: string;
  /** One line: what came of it. */
  outcome: string;
  /** Where it was, for the career globe. */
  lon: number;
  lat: number;
};

export const ROLES: Role[] = [
  {
    role: "Lead Product Designer",
    org: "Jeevy Fabrication",
    place: "Cleburne, TX",
    lon: -97.39,
    lat: 32.35,
    years: "2026",
    outcome: "The system an aerospace fabrication shop runs on, designed and led by me. It holds 91 active jobs worth $6.8M in contract value, and $3.84M of material has been ordered through it.",
  },
  {
    role: "Product Research & Designer",
    org: "Xylem Lab · NASA Harvest, UMD",
    place: "College Park, MD",
    lon: -76.94,
    lat: 38.99,
    years: "2025–",
    outcome: "A food security bulletin that took 2 to 3 analyst days now runs in under 30 minutes. Then the lab flew me to Nairobi to train 20 analysts from 9 countries on it.",
  },
  {
    role: "Product Design & UX Research Intern",
    org: "MarketCrunch AI",
    place: "San Francisco, CA",
    lon: -122.42,
    lat: 37.77,
    years: "2025",
    outcome: "Sole designer on the product. An audit of 20+ screens and tests with 12 enterprise users fed redesigns shipped in React. Monthly active users grew about 16× in 2025.",
  },
  {
    role: "UX Designer",
    org: "Hack4Impact, UMD",
    place: "College Park, MD",
    lon: -76.94,
    lat: 38.99,
    years: "2024–25",
    outcome: "A 33-page application became four steps that save as you go. 750+ people apply through it each year.",
  },
  {
    role: "Technical UX Analyst",
    org: "Computacenter",
    place: "Bengaluru, India",
    lon: 77.59,
    lat: 12.97,
    years: "2023–24",
    outcome: "Diagnostic dashboards for the support teams. Mean time to resolve dropped 40%.",
  },
  {
    role: "Market Research Analyst, UI/UX",
    org: "My Equation",
    place: "Ahmedabad, India",
    lon: 72.57,
    lat: 23.02,
    years: "2022–23",
    outcome: "User interviews and competitive analysis that shaped what the product team built next.",
  },
];

export type Quote = {
  tag: string;
  name: string;
  role: string;
  avatar: string;
  /** The line shown first. */
  short: string;
  /** The whole recommendation, shown on Read more. */
  full: string;
};

export const QUOTES: Quote[] = [
  {
    tag: "Terps Esports · UMD",
    name: "Erica Javadpour",
    role: "Creative & Info Lead",
    avatar: "/Erica.jpeg",
    short:
      "Pradeep is an extremely talented, thorough, and wildly creative graphic designer. Any company will be beyond lucky to have Pradeep on their team.",
    full: "Pradeep is an extremely talented, thorough, and wildly creative graphic designer. He consistently thinks outside of the box to elevate our program's brand, while still maintaining within the creative guidelines. More importantly though, he is a diligent, communicative worker who is eager to learn and grow, both as a creative but also as a budding professional. He takes feedback and incorporates it immediately into his work, to the point where the change is evident and reflected instantaneously. Although bittersweet that he leaves our team as he graduates from UMD, I'm excited to see where he takes his talents in this next chapter. Any company will be beyond lucky to have Pradeep on their team.",
  },
  {
    tag: "Computacenter UK",
    name: "Ravi Kumar",
    role: "Service Delivery Manager",
    avatar: "/ravi kumar.jpeg",
    short: "Never delayed on any task. A true team player, and a creative artist when it comes to editing or drawing.",
    full: "Happy to write this recommendation for Pradeep, post working very closely for 18 months. He joined us as an intern from SRM College and later got converted to permanent employment. He is a knowledgeable person and easy going. Never delayed on any task assigned to him. A true team player, and a creative artist as well when it comes to editing or drawing. I wish him the best for his masters in the states. All the best and keep doing what you do!",
  },
];

export const CONTACT = {
  email: SITE.email,
  links: [
    { label: "LinkedIn", href: SITE.linkedin },
    { label: "GitHub", href: SITE.github },
    { label: "Substack", href: SITE.substack },
    { label: "Résumé", href: SITE.resumeUrl },
  ],
};

/** How the work runs, as a loop, in first person, from the real work. */
export const METHOD = [
  {
    key: "listen",
    title: "I own the problem",
    body: "From the first interview to the launch, the outcome is mine to answer for. At Jeevy that started with the estimators. Picking files cost them 3 to 10 minutes per quote, and a suggested shop meant nothing to them until they could see why.",
  },
  {
    key: "system",
    title: "I start what the business needs",
    body: "No ticket needed. When something is slowing the business down, a plan goes to the stakeholders, onto the roadmap and into the build. At Jeevy that meant one design system in Figma and in code, with checks that catch contrast and spacing problems before they ship.",
  },
  {
    key: "ship",
    title: "I lead the team through the final sprint",
    body: "Clear scope, design and engineering in step, and a release that actually goes out. On Xylem AutoPilot, a bulletin that took 2 to 3 analyst days now runs in under 30 minutes.",
  },
];

/** The reel between Journey and Method: the work itself, playing. */
export const REELS = [
  { video: "/thumbs/jeevy-os.mp4", poster: "/thumbs/jeevy-os-poster.webp", label: "Jeevy OS", caption: "Designed on the shop floor, with the people who use it every day. It now runs 91 active jobs worth $6.8M in contract value." },
  { video: "/thumbs/xylem.mp4", poster: "/thumbs/xylem-poster.webp", label: "Xylem AutoPilot", caption: "From satellite data to a food security bulletin in under 30 minutes. It used to take 2 to 3 analyst days." },
  { video: "/thumbs/tgi.mp4", poster: "/thumbs/tgi-poster.webp", label: "TGI Crop Intelligence", caption: "In Sudan nobody can survey the fields, so analysts check cropland from orbit. This workbench gives them 12 monthly figures where there used to be one a year." },
];
