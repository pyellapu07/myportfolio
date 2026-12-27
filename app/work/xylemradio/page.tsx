import type { Metadata } from "next";
import CaseShell, { type CaseMeta } from "@/components/case/CaseShell";
import { Grid, ListTile, Media, Section, Stat, Statement, TextRow } from "@/components/case/blocks";
import { GlossaryLookup, UpdatesVsConditions } from "@/components/case/xylemradio/Interactives";

export const metadata: Metadata = {
  title: "XylemRadio · Pradeep Yellapu",
  description: "A climate alert board for radio presenters in Karamoja, Uganda, built for a National Geographic grant at Xylem Lab.",
};

const Y = "#f5b70a";

const meta: CaseMeta = {
  title: "XylemRadio",
  subtitle: "Climate alerts, said out loud",
  kind: "Climate information · National Geographic grant",
  year: "2026",
  accent: Y,
  facts: [
    { label: "Role", value: "Product design and front end" },
    { label: "Where", value: "Karamoja, Uganda" },
    { label: "Launched", value: "14 Dec 2026" },
    { label: "Status", value: "Prototype, not yet on air" },
  ],
  next: { href: "/work/jeevy-os", title: "Jeevy OS" },
};

const sections = [
  { id: "challenge", label: "Challenge" },
  { id: "board", label: "The board" },
  { id: "language", label: "Language" },
  { id: "conditions", label: "Conditions" },
  { id: "honesty", label: "Honesty" },
  { id: "evolution", label: "Evolution" },
  { id: "system", label: "System" },
  { id: "next", label: "What's next" },
];

export default function XylemRadioCase() {
  return (
    <CaseShell meta={meta} sections={sections}>
      <Section id="challenge">
        <Media src="/xylemradio/walkthrough.mp4" alt="Walking through the XylemRadio board: alerts, a reading opened, the WhatsApp sheet" bg={Y} aspect="16/10" fit="contain" pad={44} frame chip="The live board, recorded" />
        <TextRow title="The forecast exists. The last mile doesn't.">
          <p>
            Karamoja already has seasonal outlooks, IPC hunger figures, government drought declarations and satellite rainfall. What it doesn&rsquo;t have is a way for that to reach a herder. Most people there hear it on <strong>FM radio</strong>, from a presenter with a five-minute segment, often in Ngakarimojong, with listeners calling in.
          </p>
          <p>
            Our <strong>National Geographic grant</strong> with Dr. Catherine Nakalembe set out to turn satellite rainfall and vegetation anomalies into radio scripts sent to presenters over WhatsApp. I designed and built the board that sits between the data and the presenter. A presenter needs three things, in this order: <strong>what is happening, what to say, and what a word means</strong> if a caller asks.
          </p>
        </TextRow>
        <Grid>
          <Stat value="15" label="Standing readings, each written as an on-air message" bg="#1a1a1c" />
          <Stat value="30s" label="Roughly what a presenter has per slot, so every message shows its reading time" bg={Y} ink="#1a1400" />
        </Grid>
      </Section>

      <Section id="board">
        <TextRow title="A reading column, not a dashboard">
          <p>
            Every reading is written to be read aloud: <strong>a headline, the place, one line of what it means, one thing to do</strong>. Drought by district, the seasonal rain forecast, flood preparedness, livestock, hunger and the government declaration. Each carries its reading time and its source.
          </p>
          <p>
            One press sends it to the presenters&rsquo; WhatsApp group. Nothing is automated across that gap: an operator relays each alert by hand, so the board <strong>leads with what hasn&rsquo;t gone out yet</strong>.
          </p>
        </TextRow>
        <Grid>
          <Media src="/xylemradio/open.webp" alt="A reading open: where, how long, observed rainfall against forecast, source" bg="#e9e6e1" aspect="16/10" fit="contain" pad={28} frame chip="A reading, opened" />
          <Media src="/xylemradio/broadcast.webp" alt="Push to WhatsApp sheet with language choice and the agreed term attached" bg="#e9e6e1" aspect="16/10" fit="contain" pad={28} frame chip="One press to WhatsApp" />
        </Grid>
      </Section>

      <Section id="language">
        <TextRow title="The model drafts. The workshop governs.">
          <p>
            Messages are written in English and machine-translated into Karamojong with <strong>Sunbird AI&rsquo;s Sunflower</strong> model. Then a second pass puts back <strong>34 climate terms</strong> agreed at local translation workshops.
          </p>
          <p>
            That pass isn&rsquo;t polish. When we tested it, the model used a workshop term <strong>zero times in eight chances</strong>. For &ldquo;drought&rdquo;, the word in nearly every alert, it wrote <em>Akamu</em>; the audience was taught <em>Awonite</em>. Fluent, and wrong for this audience. So the glossary runs on every response, and the Karamojong broadcast stays switched off until a speaker has checked it.
          </p>
        </TextRow>
        <GlossaryLookup />
      </Section>

      <Section id="conditions">
        <TextRow title="No new news is not no news">
          <p>
            Two kinds of card share one stack. An <strong>update</strong> is something that arrived; opening it clears the dot. A <strong>condition</strong> is a district reading; it stays pinned and goes out again next week while it still holds.
          </p>
          <p>
            That split is the product. Karamoja is rated act now all season. If a drought were a notification it would read as done on day two, and the board would go quiet while two districts were still in moderate drought.
          </p>
        </TextRow>
        <UpdatesVsConditions />
      </Section>

      <Section id="honesty">
        <Statement bg={Y} ink="#1a1400" note="The design rule I kept coming back to">The board refuses to be smoother than the data.</Statement>
        <ListTile
          title="Five places it says what it doesn't know"
          items={[
            { head: "Two districts carry no reading", body: "The script's counts add up, but name only five districts. Abim and Karenga stay grey, and their card tells the presenter to give the regional picture rather than invent one." },
            { head: "The legend prints 3 of 4", body: "It shows what is on the map against what the script states, rather than a tidy badge over districts it can't place." },
            { head: "Every figure carries its source", body: "ICPAC, IPC, the government declaration, CHIRPS. A tile that dropped the citation would be less honest than the script it summarises." },
            { head: "The caveat is said out loud", body: "These are an analysis, not an official government forecast, phrased as a line the presenter reads." },
            { head: "Karamojong is switched off on purpose", body: "An unchecked machine translation going to air is the exact failure the workshops existed to prevent." },
          ]}
        />
      </Section>

      <Section id="evolution">
        <TextRow title="Three builds to get to a light board">
          <p>
            The first version was a dark <strong>Short Rains Desk</strong> for Kenya: zones down the left, a serif reading column, and an on-the-desk rail with El Ni&ntilde;o, the Indian Ocean Dipole and words you may be asked. It read beautifully and was hard to scan in daylight.
          </p>
          <p>
            The current board moves to Karamoja&rsquo;s nine districts on a real map, with a light default and a dark mode. The map is a <strong>panel, not a canvas</strong>. The full-bleed first try cropped seven of nine districts and washed the hues out, so now the whole region always fits and only the focused district comes up to full colour.
          </p>
        </TextRow>
        <Media src="/xylemradio/v1.webp" alt="The first build: a dark three-column desk for Kenya's short rains" bg="#141416" aspect="16/10" fit="contain" pad={36} frame chip="Version one, Kenya" />
        <Grid>
          <Media src="/xylemradio/dark.webp" alt="The current board in dark mode" bg="#141416" aspect="16/10" fit="contain" pad={24} frame chip="Dark mode" />
          <Media src="/xylemradio/rain-ond-uganda.png" alt="October to December rainfall outlook for Uganda" bg="#e9e6e1" aspect="16/10" fit="contain" pad={24} chip="The rainfall outlook it reads from" />
        </Grid>
      </Section>

      <Section id="system">
        <TextRow title="A fab-shop design system, carried to a radio desk">
          <p>
            I built it on the <strong>Jeevy design system</strong> I run at work: the surface ladder, the control heights, the 44px glove-touch boundary, no dashed borders, no em dashes. Where the job was different, I named the departure.
          </p>
          <p>
            Jeevy tops out at 13px body because nothing in a fab shop is spoken. Here script type is <strong>23 to 28px</strong>, big enough to read at arm&rsquo;s length, and set in a serif so a presenter never wonders whether something is to be read aloud or is a label. Plain HTML, CSS and JS, no build step, and 11 automated checks. A new region is new data, not a rebuild.
          </p>
        </TextRow>
        <Grid cols={3}>
          <Stat value="34" label="Workshop terms enforced on every translation" bg="#1a1a1c" />
          <Stat value="11" label="Automated design and copy checks" bg={Y} ink="#1a1400" />
          <Stat value="0" label="Build steps or dependencies" bg="#1a1a1c" />
        </Grid>
      </Section>

      <Section id="next">
        <TextRow title="Honest status">
          <p>
            It&rsquo;s live as a <strong>working prototype</strong> and hasn&rsquo;t been used on air yet. The district readings still need a working presenter and the workshop lead to check them, and no speaker has reviewed the Karamojong.
          </p>
          <p>
            Next is exactly that: speaker-checked translations, the partner stations on the map once we know where they are, and a print layout for presenters who&rsquo;d rather hold paper. <a className="underline decoration-white/30 underline-offset-4 hover:decoration-white" href="https://xylem-lab.github.io/xylemradio/" target="_blank" rel="noreferrer">See the live board ↗</a>
          </p>
        </TextRow>
        <Media src="/xylemradio/phone.webp" alt="The board on a phone" bg={Y} aspect="16/10" fit="contain" pad={32} chip="On a presenter's phone" />
      </Section>
    </CaseShell>
  );
}
