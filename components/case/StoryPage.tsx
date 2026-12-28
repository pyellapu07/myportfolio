import CaseShell, { type CaseMeta } from "./CaseShell";
import { Grid, ListTile, Media, Section, Stat, Summary, TextRow } from "./blocks";
import { InventoryLeak, ReceivingVersions, StockFlow, WorkspaceZones } from "./jeevy/StoryFigures";

/** Designed figures a story section can carry in place of a picture. */
const FIGURES = { "inventory-leak": InventoryLeak, "stock-flow": StockFlow, "workspace-zones": WorkspaceZones, "receiving-versions": ReceivingVersions } as const;

export type Story = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  blurb: string;
  /** One sentence a hiring manager can repeat: what I did and what it changed. */
  outcome?: string;
  facts: { label: string; value: string }[];
  stats?: { value: string; label: string }[];
  sections: {
    id: string;
    label: string;
    title: string;
    paragraphs: string[];
    list?: { title: string; items: { head: string; body: string }[] };
    images?: { file: string; alt: string; chip?: string; aspect?: string }[];
    figure?: keyof typeof FIGURES;
  }[];
  statement?: string;
  caveats?: string[];
};

const T = "#C25E43";
const PAPER = "#f3efe9";
const BGS = [PAPER, "#1a1a1c", "#ffffff", "#1a1a1c"];

function wide(a?: string) {
  if (!a) return false;
  const [w, h] = a.split("/").map(Number);
  return w / h > 2.2;
}

/** Bold is the only markup the copy carries. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/<strong>(.*?)<\/strong>/g);
  return <>{parts.map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : p))}</>;
}

/**
 * One Jeevy deep dive, laid out from its content: a hero picture, then each
 * section as story, pictures and findings, with the numbers near the end.
 */
export default function StoryPage({ story, next }: { story: Story; next?: { href: string; title: string } }) {
  const meta: CaseMeta = {
    title: story.title,
    subtitle: story.subtitle,
    kind: "Jeevy OS",
    year: story.year,
    accent: T,
    facts: [],
    next: next ?? { href: "/work/jeevy-os", title: "Back to Jeevy OS" },
  };
  const all = story.sections.flatMap((s) => s.images ?? []);
  const hero = all[0];
  const stats = story.stats ?? [];
  let imgN = 0;

  return (
    <CaseShell meta={meta} sections={story.sections.map((s) => ({ id: s.id, label: s.label }))}>
      {story.sections.map((s, si) => {
        const imgs = (s.images ?? []).filter((im) => im !== hero);
        const Fig = s.figure ? FIGURES[s.figure] : null;
        return (
          <Section key={s.id} id={s.id}>
            {si === 0 && hero && <Media src={hero.file} alt={hero.alt} bg={T} aspect="16/9" fit="contain" pad={44} frame chip={hero.chip} />}
            {si === 0 && <Summary outcome={story.outcome ?? story.blurb} items={story.facts} />}
            {si === 0 && stats.length > 0 && (
              <div className={`grid gap-2 ${stats.length === 3 ? "md:grid-cols-3" : stats.length === 2 ? "md:grid-cols-2" : ""}`}>
                {stats.map((st, i) => (
                  <Stat key={st.label} value={st.value} label={st.label} bg={[T, "#1a1a1c", PAPER][i % 3]} ink={i % 3 === 2 ? "#0c0c0d" : "#fff"} />
                ))}
              </div>
            )}
            <TextRow title={s.title}>
              {s.paragraphs.map((p, i) => (
                <p key={i}><Rich text={p} /></p>
              ))}
            </TextRow>
            {Fig && <Fig />}
            {imgs.length === 1 && <Media src={imgs[0].file} alt={imgs[0].alt} bg={BGS[imgN++ % 4]} aspect={wide(imgs[0].aspect) ? imgs[0].aspect : "16/9"} fit="contain" pad={32} chip={imgs[0].chip} />}
            {imgs.length >= 3 && imgs.length % 2 === 1 && (
              <Media src={imgs[0].file} alt={imgs[0].alt} bg={BGS[imgN++ % 4]} aspect="16/9" fit="contain" pad={32} chip={imgs[0].chip} />
            )}
            {imgs.length >= 2 && (
              <Grid>
                {(imgs.length % 2 === 1 ? imgs.slice(1, 5) : imgs.slice(0, 4)).map((im) => (
                  <Media key={im.file} src={im.file} alt={im.alt} bg={BGS[imgN++ % 4]} aspect="4/3" fit="contain" pad={24} chip={im.chip} />
                ))}
              </Grid>
            )}
            {s.list && <ListTile title={s.list.title} items={s.list.items} />}
            {si === story.sections.length - 1 && story.caveats && story.caveats.length > 0 && (
              <ListTile title="Still open" items={story.caveats.map((c) => { const [head, ...rest] = c.split(". "); return { head, body: rest.join(". ") }; })} />
            )}
          </Section>
        );
      })}
    </CaseShell>
  );
}
