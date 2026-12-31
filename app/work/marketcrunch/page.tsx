import PasswordGate from "@/components/PasswordGate";
import CaseShell, { type CaseMeta } from "@/components/case/CaseShell";
import { Grid, ListTile, Media, Section, Stat, Summary, TextRow } from "@/components/case/blocks";

const V = "#7c3aed";
const PAPER = "#fbf9f5";
const INK = "#141216";
const CARD = "#e9e3d9";
const IMG = "/Marketcrunchai";

const meta: CaseMeta = {
  title: "MarketCrunch AI",
  subtitle: "Showing retail investors how often the model is right",
  kind: "Fintech and AI · Product design internship",
  year: "2025",
  accent: V,
  facts: [],
  next: { href: "/work/xylem-institute", title: "Xylem AutoPilot" },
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

export default function MarketCrunchPage() {
  return (
    <PasswordGate password="marketcrunch2025" storageKey="mc-unlocked" projectName="MarketCrunch AI, Case Study">
      <MarketCrunchCase />
    </PasswordGate>
  );
}

function MarketCrunchCase() {
  return (
    <CaseShell meta={meta} sections={sections}>
      <Section id="overview">
        <Media src={`${IMG}/latest&currentanalyzepagedesignscreenrecording.gif`} alt="The redesigned Analyze page in production" bg={CARD} aspect="1898/988" fit="contain" chip="Analyze page, in production" />
        <Summary
          outcome="I was the only designer at an AI stock research startup. I redesigned its core pages around one question: can I trust this prediction?"
          items={[
            { label: "Company", value: "MarketCrunch AI, San Francisco" },
            { label: "Role", value: "Product design and UX research intern" },
            { label: "I owned", value: "The UX audit, the Analyze page, mobile navigation, the component library and part of the React build" },
            { label: "Team", value: "CEO, CTO, a research lead, an engineer and a quant researcher" },
            { label: "Timeline", value: "June to September 2025" },
            { label: "Platforms", value: "Web, desktop and mobile" },
          ]}
        />
        <Grid cols={3}>
          <Stat value="16×" label="Growth in monthly users in 2025, company figure" />
          <Stat value="300M+" label="Data points the platform analyses every day" bg={INK} />
          <Stat value="$450K+" label="Raised in SAFEs after the company left stealth" bg={PAPER} ink="#0c0c0d" />
        </Grid>
      </Section>

      <Section id="problem">
        <TextRow title="The models were good, and the interface gave no reason to believe them">
          <p>
            MarketCrunch runs quantitative models over Treasury data, sentiment and price history. It does not make numbers up. The business needed retail investors to see that and come back.
          </p>
          <p>
            Investors had the opposite experience. They jumped between screeners, watchlists, charts and news, then landed on a prediction with no track record beside it. The ticker bar, the most visible element on the page, did nothing when you clicked it.
          </p>
          <p>
            A prediction without a track record reads like a horoscope with better fonts.
          </p>
        </TextRow>
        <Grid>
          <Media src={`${IMG}/Legacyanalyzepagedesign.png`} alt="The Analyze page before the redesign" bg={PAPER} aspect="4/5" fit="contain" pad={20} chip="Before: Analyze page" />
          <Media src={`${IMG}/Legacyanalyzepagemobile.png`} alt="The Analyze page on mobile before the redesign" bg={PAPER} aspect="4/5" fit="contain" pad={20} chip="Before: mobile, no navigation" />
        </Grid>
      </Section>

      <Section id="constraints">
        <TextRow title="A live product, one designer and a daily sprint call">
          <p>I started with a heuristic audit of more than 20 screens, written up as a 10-page document, and benchmarked eight competitors. Four things shaped what came after.</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>No research phase.</strong> The company was angel funded and shipping daily. Every finding had to fit a sprint.</li>
            <li><strong>Live users.</strong> The platform was in production the whole time. Nothing could break the core loop.</li>
            <li><strong>Mobile first, without mobile navigation.</strong> Most use was on phones, and there was no persistent way to move between sections.</li>
            <li><strong>AI scepticism.</strong> New users assumed the model guessed. Raw accuracy metrics like RMSE meant nothing to them.</li>
          </ul>
          <p>I triaged every finding as P0, P1 or P2 in Asana. Three were P0: the missing mobile navigation, the dead ticker bar and the missing trust signal.</p>
        </TextRow>
        <Media src={`${IMG}/UXaudit-sample1.png`} alt="A page from the UX audit document" bg={PAPER} aspect="1387/590" fit="contain" pad={20} chip="From the 10-page audit" />
      </Section>

      <Section id="decisions">
        <TextRow title="I made the model show its own track record next to every prediction">
          <p>
            I designed a Hit Rate component. It turns model accuracy into a colour-coded streak over 90, 30, 7 and 5-day windows. A beginner reads it at a glance. A power user expands it for the detail.
          </p>
          <p>
            The trade-off is exposure. A bad week shows up on screen. I took that risk. Without a track record, new users assumed the model guessed.
          </p>
        </TextRow>
        <Grid>
          <Media src={`${IMG}/hitratecloseupview.gif`} alt="The Hit Rate component in the live product" bg={CARD} aspect="1900/908" fit="contain" chip="Hit Rate, live" />
          <Media src={`${IMG}/hitratecomponents.png`} alt="Hit Rate component variants" bg={PAPER} aspect="1900/908" fit="contain" pad={20} chip="Hit Rate variants" />
        </Grid>

        <TextRow title="I turned the dead ticker bar into the page's action bar">
          <p>
            The ticker header had the most attention and no actions. I moved Add Alert, Share and Bookmark into it. Then I grouped Hit Rate, sentiment and technicals in the order a trader reads them, with news in a separate right rail.
          </p>
          <p>
            It meant a busier header. In return, alerts and sharing sit where the eye already lands.
          </p>
        </TextRow>
        <Media src={`${IMG}/tickerbarcomparisionoldvsnew.png`} alt="The ticker bar before and after the redesign" bg={PAPER} aspect="1627/502" fit="contain" pad={20} chip="Ticker bar, before and after" />
        <Media src={`${IMG}/Analyzepage - Desktopproposeddesignv1.png`} alt="The redesigned Analyze page on desktop" bg={CARD} aspect="2115/1101" fit="contain" pad={16} chip="Analyze page, desktop" />

        <TextRow title="I gave mobile a persistent bottom tab bar">
          <p>
            Moving between Analyze, AI Picks, Options and Market Pulse on a phone meant remembering the path. I added a bottom tab bar with an icon and a label on every item, following iOS and Material conventions, with AI Picks as the anchor.
          </p>
          <p>
            A tab bar is not novel. That was the point. Users already know how it works.
          </p>
        </TextRow>
        <Grid>
          <Media src={`${IMG}/oldtonewcomparisionofbottomnavmobileview.png`} alt="Mobile navigation before and after the bottom tab bar" bg={PAPER} aspect="4/5" fit="contain" pad={20} chip="Mobile navigation, before and after" />
          <Media src={`${IMG}/latestviewanalyzepagemobileprototypevideo.gif`} alt="The mobile Analyze page prototype with the bottom tab bar" bg={CARD} aspect="4/5" fit="contain" pad={20} chip="Mobile prototype" />
        </Grid>
      </Section>

      <Section id="product">
        <TextRow title="What shipped, and what stayed a proposal">
          <p>
            I built part of this myself in React, using Cursor, and handed the rest to engineering through Figma Dev Mode. Each component had its states documented: default, hover, active, disabled and error. The left navigation and the Analyze page went to production. The AI Picks layouts and the payments flow were proposals.
          </p>
        </TextRow>
        <Media src={`${IMG}/navbarnewdesignlivescreenrecording.gif`} alt="The redesigned left navigation in production" bg={CARD} aspect="1900/908" fit="contain" chip="Left navigation, in production" />
        <Grid>
          <Media src={`${IMG}/Marcwindowopenlatest&current.gif`} alt="The Marc AI chat window opening in the product" bg={CARD} aspect="1898/908" fit="contain" chip="Marc AI chat" />
          <Media src={`${IMG}/oldtonewcomparisionofmostviewedmobileview.png`} alt="The Most Viewed table on mobile, before and after" bg={PAPER} aspect="2960/2584" fit="contain" pad={16} chip="Most Viewed, before and after" />
        </Grid>
        <TextRow title="Marc, the AI assistant, needed a face people would trust with money">
          <p>
            I designed Marc as a warm, middle-aged advisor. I avoided both the slick fund manager and the robot. The assistant translates quant data into plain language, so it had to look competent and neutral first.
          </p>
        </TextRow>
        <Grid>
          <Media src={`${IMG}/AI Picks- Desktopproposeddesignv1.png`} alt="Proposed AI Picks page with gated content" bg={CARD} aspect="2036/1024" fit="contain" pad={12} chip="AI Picks, proposal" />
          <Media src={`${IMG}/leftnav_upgradetopro_card.png`} alt="The Upgrade to Pro card in the left navigation" bg={PAPER} aspect="1623/1350" fit="contain" pad={16} chip="Upgrade card" />
        </Grid>
        <Media src={`${IMG}/Components.png`} alt="The MarketCrunch component library" bg={PAPER} aspect="4838/1887" fit="contain" pad={20} chip="Component library" />
      </Section>

      <Section id="results">
        <TextRow title="The company grew 16× in a year, and I cannot claim all of it">
          <p>
            During my internship MarketCrunch left stealth, finished UPenn&rsquo;s Venture Lab accelerator and raised <strong>more than $450K in SAFEs</strong>. In the post-stealth announcement, the CEO reported that monthly active users grew <strong>about 16× in 2025</strong>, with double-digit growth in engagement. He credited a small team that combined good UX with quantitative rigour.
          </p>
          <p>
            That is a company number, not a measure of my screens. I did not run controlled tests on the Hit Rate or the tab bar, so I will not put a percentage on them. I did receive a performance bonus at the end of the summer.
          </p>
        </TextRow>
      </Section>

      <Section id="reflection">
        <TextRow title="What I would do differently">
          <p>
            I shipped faster than I measured. With daily sprints, it was easy to move on once a design went live. Next time I would agree one metric per change before building it, such as alert creation for the ticker bar. Then the results section could say more than &ldquo;the company grew&rdquo;.
          </p>
          <p>
            Writing React myself was the best decision of the summer. It removed a handoff and let me fix my own spacing bugs.
          </p>
        </TextRow>
        <ListTile
          title="Still open"
          bg={INK}
          items={[
            { head: "AI Picks and payments", body: "Shown here as proposals, not as shipped screens." },
            { head: "Search history", body: "A recent-tickers dropdown I designed so traders stop retyping the same symbols each morning." },
            { head: "Per-feature metrics", body: "Nobody measured before the changes, so the effect of each one is unknown." },
          ]}
        />
      </Section>
    </CaseShell>
  );
}
