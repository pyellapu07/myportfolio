import type { Metadata } from "next";
import CaseShell, { type CaseMeta } from "@/components/case/CaseShell";
import { Grid, ListTile, Media, Section, Stat, Summary, TextRow } from "@/components/case/blocks";
import { GlossaryLookup, UpdatesVsConditions } from "@/components/case/xylemradio/Interactives";

export const metadata: Metadata = {
  title: "XylemRadio · Pradeep Yellapu",
  description: "A climate alert board for radio presenters in Karamoja, Uganda, built for a National Geographic grant at Xylem Lab.",
};

const Y = "#f5b70a";
const INK = "#141216";
const CARD = "#e9e3d9";
const LIVE_URL = "https://xylem-lab.github.io/xylemradio/";

const meta: CaseMeta = {
  title: "XylemRadio",
  subtitle: "Climate alerts written for radio presenters",
  kind: "Climate information, National Geographic grant",
  year: "2026",
  accent: Y,
  facts: [],
  next: { href: "/work/jeevy-os", title: "Jeevy OS" },
};

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "constraints", label: "Constraints" },
  { id: "decisions", label: "Decisions" },
  { id: "product", label: "The product" },
  { id: "results", label: "Results" },
  { id: "reflection", label: "Reflection" },
];

export default function XylemRadioCase() {
  return (
    <CaseShell meta={meta} sections={sections}>
      <Section id="overview">
        <Media src="/xylemradio/walkthrough.mp4" alt="Walking through the XylemRadio board: alerts, a reading opened, the WhatsApp sheet" bg={Y} aspect="16/10" fit="contain" pad={44} frame chip="The live board, recorded" />
        <Summary
          outcome="I designed and built the board that turns satellite climate data into scripts a radio presenter in Karamoja can read on air."
          items={[
            { label: "Company", value: "Xylem Lab, on a National Geographic grant" },
            { label: "Role", value: "Product designer and front-end developer" },
            { label: "I owned", value: "The board, its copy rules, the glossary pass and the design checks" },
            { label: "Team", value: "Grant lead at the lab and the translation workshop lead" },
            { label: "Timeline", value: "2026, live as a prototype since 14 Dec" },
            { label: "Platforms", value: "Web, desktop and phone" },
            {
              label: "Links",
              value: (
                <a className="underline decoration-white/30 underline-offset-4 hover:decoration-white" href={LIVE_URL} target="_blank" rel="noreferrer">
                  Live board ↗
                </a>
              ),
            },
          ]}
        />
        <Grid cols={3}>
          <Stat value="0 of 8" label="Times the translator used the agreed local word, before my fix" bg={INK} />
          <Stat value="34" label="Workshop climate terms enforced on every translation" bg={Y} ink="#1a1400" />
          <Stat value="15" label="Standing readings, each written as an on-air message" bg="#e9e6e1" ink="#1a1400" />
        </Grid>
      </Section>

      <Section id="problem">
        <TextRow title="Karamoja has the forecasts but no way to get them to herders">
          <p>
            The data already exists. Seasonal outlooks, IPC hunger figures, government drought declarations and satellite rainfall all cover the region. Our grant set out to turn them into radio scripts sent to presenters over WhatsApp.
          </p>
          <p>
            Most people in Karamoja hear the news on <strong>FM radio</strong>. A presenter gets a five-minute segment, often in Ngakarimojong, with listeners calling in. They need three things in order: what is happening, what to say, and what a word means if a caller asks. A seasonal outlook map answers none of those.
          </p>
        </TextRow>
        <Media src="/xylemradio/rain-ond-uganda.png" alt="October to December rainfall outlook for Uganda" bg="#e9e6e1" aspect="16/10" fit="contain" pad={24} chip="Before: the raw rainfall outlook" />
      </Section>

      <Section id="constraints">
        <TextRow title="The board has to work for someone about to go on air">
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>About 30 seconds per slot.</strong> Every message shows its reading time.</li>
            <li><strong>A manual last mile.</strong> An operator relays each alert to WhatsApp by hand. Nothing is automated across that gap.</li>
            <li><strong>Two languages.</strong> Messages are written in English and machine-translated into Karamojong with Sunbird AI&rsquo;s Sunflower model.</li>
            <li><strong>Gaps in the data.</strong> The script names only five districts. Two of the nine have no reading at all.</li>
            <li><strong>No build step.</strong> Plain HTML, CSS and JS, so a new region is new data, not a rebuild.</li>
          </ul>
        </TextRow>
      </Section>

      <Section id="decisions">
        <TextRow title="I made a glossary pass run on every translation">
          <p>
            Local translation workshops agreed <strong>34 climate terms</strong>. When we tested the model, it used a workshop term zero times in eight chances. For &ldquo;drought&rdquo;, the word in nearly every alert, it wrote <em>Akamu</em>. The audience was taught <em>Awonite</em>. Fluent, and wrong for this audience.
          </p>
          <p>
            So a second pass puts the agreed terms back on every response. The Karamojong broadcast stays switched off until a speaker has checked it. That costs us the feature for now. It is cheaper than teaching a region the wrong word for drought.
          </p>
        </TextRow>
        <GlossaryLookup />

        <TextRow title="I split updates from conditions so a drought never reads as done">
          <p>
            Two kinds of card share one stack. An <strong>update</strong> is something that arrived. Opening it clears the dot. A <strong>condition</strong> is a district reading. It stays pinned and goes out again next week while it still holds.
          </p>
          <p>
            Karamoja is rated act now all season. If a drought were a notification it would read as done on day two. The board would go quiet while two districts were still in moderate drought.
          </p>
        </TextRow>
        <UpdatesVsConditions />

        <TextRow title="I made the board say what it does not know">
          <p>
            The rule I kept coming back to: the board is never smoother than the data. Where a tidy badge would hide a gap, it shows the gap and tells the presenter what to say instead.
          </p>
        </TextRow>
        <ListTile
          title="Where it admits a gap"
          bg={INK}
          items={[
            { head: "Two districts carry no reading", body: "Abim and Karenga stay grey. Their card tells the presenter to give the regional picture rather than invent one." },
            { head: "The legend prints 3 of 4", body: "It shows what is on the map against what the script states." },
            { head: "Every figure carries its source", body: "ICPAC, IPC, the government declaration or CHIRPS." },
            { head: "The caveat is read out loud", body: "These are an analysis, not an official government forecast, written as a line for the presenter." },
          ]}
        />
      </Section>

      <Section id="product">
        <TextRow title="A reading column on a map of nine districts">
          <p>
            Each reading has a headline, the place, one line of meaning and one thing to do. The board leads with what has not gone out yet. One press sends it to the presenters&rsquo; WhatsApp group.
          </p>
          <p>
            It runs on the Jeevy design system I maintain at work, with one named departure. Script type is <strong>23 to 28px</strong> and set in a serif, so a presenter never mistakes a label for a line to say on air. Jeevy tops out at 13px body text, because nothing in a fabrication shop is read aloud.
          </p>
        </TextRow>
        <Grid>
          <Media src="/xylemradio/open.webp" alt="A reading open: where, how long, observed rainfall against forecast, source" bg="#e9e6e1" aspect="16/10" fit="contain" pad={28} frame chip="A reading, opened" />
          <Media src="/xylemradio/broadcast.webp" alt="Push to WhatsApp sheet with language choice and the agreed term attached" bg="#e9e6e1" aspect="16/10" fit="contain" pad={28} frame chip="One press to WhatsApp" />
        </Grid>
        <Grid>
          <Media src="/xylemradio/dark.webp" alt="The current board in dark mode" bg="#141416" aspect="16/10" fit="contain" pad={24} frame chip="Dark mode" />
          <Media src="/xylemradio/phone.webp" alt="The board on a phone" bg={Y} aspect="16/10" fit="contain" pad={32} chip="On a presenter's phone" />
        </Grid>
      </Section>

      <Section id="results">
        <TextRow title="It is live as a prototype and has not been used on air">
          <p>
            The board went live on <strong>14 December 2026</strong>. No presenter has used it in a broadcast yet, so there is no listener data to report.
          </p>
          <p>
            What exists is the groundwork: 15 standing readings, 34 enforced terms and <strong>11 automated design and copy checks</strong>, with no build step or dependencies. The district readings still need a working presenter and the workshop lead to check them. No speaker has reviewed the Karamojong.
          </p>
        </TextRow>
        <Grid>
          <Stat value="11" label="Automatic design and copy checks on every change" bg={INK} />
          <Stat value="0" label="Things to install to run it" bg={Y} ink="#1a1400" />
        </Grid>
      </Section>

      <Section id="reflection">
        <TextRow title="My first version read well and scanned badly">
          <p>
            The first build was a dark desk for Kenya&rsquo;s short rains, with a serif reading column. It was hard to scan in daylight. My first map then went full bleed and cropped seven of nine districts. Now the map is a panel, the whole region always fits, and only the focused district comes up to full colour.
          </p>
          <p>Next I would put the board in front of a presenter before adding anything else.</p>
        </TextRow>
        <Media src="/xylemradio/v1.webp" alt="The first build: a dark three-column desk for Kenya's short rains" bg="#141416" aspect="16/10" fit="contain" pad={36} frame chip="Version one, Kenya" />
        <ListTile
          title="Still open"
          bg={INK}
          items={[
            { head: "Speaker-checked Karamojong", body: "The broadcast stays off until a speaker reviews it." },
            { head: "Partner stations on the map", body: "Once we know where they are." },
            { head: "A print layout", body: "For presenters who would rather hold paper." },
          ]}
        />
      </Section>
    </CaseShell>
  );
}
