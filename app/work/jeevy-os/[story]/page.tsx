import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoryPage, { type Story } from "@/components/case/StoryPage";

const DIR = path.join(process.cwd(), "content/jeevy");

/** The order the deep dives are read in, so "next" walks through them. */
const STORY_ORDER = ["command-center", "bom-trees-tasking", "my-workspace", "partner-network", "shop-ranking", "telemetry", "inventory-revamp"];

function load(slug: string): Story | null {
  const f = path.join(DIR, `${slug}.json`);
  return fs.existsSync(f) ? (JSON.parse(fs.readFileSync(f, "utf8")) as Story) : null;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return STORY_ORDER.filter((s) => load(s)).map((story) => ({ story }));
}

export async function generateMetadata({ params }: { params: Promise<{ story: string }> }): Promise<Metadata> {
  const s = load((await params).story);
  return s ? { title: `${s.title} · Jeevy OS · Pradeep Yellapu`, description: s.blurb } : {};
}

export default async function Page({ params }: { params: Promise<{ story: string }> }) {
  const slug = (await params).story;
  const story = load(slug);
  if (!story) notFound();
  const live = STORY_ORDER.filter((s) => load(s));
  const nextSlug = live[live.indexOf(slug) + 1];
  const next = nextSlug ? { href: `/work/jeevy-os/${nextSlug}`, title: load(nextSlug)!.title } : undefined;
  return <StoryPage story={story} next={next} />;
}
