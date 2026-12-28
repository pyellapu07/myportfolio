import PasswordGate from "@/components/PasswordGate";
import CaseShell, { type CaseMeta } from "@/components/case/CaseShell";
import { Grid, ListTile, Media, Section, Stat, Statement, TextRow } from "@/components/case/blocks";
import { OneWrongLabel, SeasonScrubber } from "@/components/case/tgi/Interactives";

const LEAF = "#3B6B22";
const SAND = "#efe9dc";
const LIVE_URL = "https://tgi-gifs-ui.vercel.app/";

const meta: CaseMeta = {
  title: "TGI Crop Intelligence",
  subtitle: "Every number with its error bar",
  kind: "Food security · Taylor Geospatial Institute",
  year: "2026",
  accent: "#7DB044",
  facts: [
    { label: "Role", value: "Lead product and systems design, front end" },
    { label: "Consortium", value: "ASU, WashU, UMD" },
    { label: "Shown at", value: "TGI-GIFS Forum, St. Louis, Nov 2026" },
    { label: "Status", value: "Live prototype, operational hand-off 2027" },
  ],
  next: { href: "/work/xylemradio", title: "XylemRadio" },
};

const sections = [
  { id: "challenge", label: "Challenge" },
  { id: "trap", label: "The precision trap" },
  { id: "system", label: "Three labs, one surface" },
  { id: "research", label: "Research" },
  { id: "iterations", label: "Iterations" },
  { id: "stakeholders", label: "Stakeholder round" },
  { id: "production", label: "Real data" },
  { id: "accuracy", label: "Getting it right" },
  { id: "design-system", label: "Design system" },
  { id: "outcome", label: "Outcome" },
];

export default function TgiPage() {
  return (
    <PasswordGate
      password="tgi2026"
      storageKey="tgi-unlocked"
      projectName="TGI Crop Intelligence Workbench"
      note={
        <>
          This case study is shared on request.{" "}
          <a href="mailto:pyellapu@umd.edu" className="text-primary underline underline-offset-2 transition-opacity hover:opacity-75">
            Reach out
          </a>{" "}
          for access.
        </>
      }
    >
      <TgiCase />
    </PasswordGate>
  );
}

function TgiCase() {
  return (
    <CaseShell meta={meta} sections={sections}>
      <Section id="challenge">
        <Media src="/thumbs/tgi.mp4" alt="The TGI workbench: command bar, reference pins over Al Jazirah, and the calibrated estimate" bg={LEAF} aspect="16/10" fit="contain" pad={44} frame chip="The workbench, recorded" />
        <TextRow title="Crop area for places nobody can survey">
          <p>
            In Sudan&rsquo;s Al Jazirah State, fighting keeps ground teams from running crop surveys. Agencies like FEWS NET and WFP estimate production from orbit instead: <strong>area times yield</strong>. And they need the area <strong>three to six months before harvest</strong>, early enough to move grain before famine, not a retrospective map months after.
          </p>
          <p>
            For the Taylor Geospatial Institute&rsquo;s Food Security Initiative I led product and systems design for the workbench that turns three labs&rsquo; satellite models into one in-season figure. I also built the front end and the in-browser estimator with our statistics collaborator. The rule I designed around: <strong>no number leaves without its error bar</strong>.
          </p>
        </TextRow>
        <Grid cols={3}>
          <Stat value="1,636" label="Ground reference points across four Sudanese states" bg="#1a1a1c" />
          <Stat value="12" label="Monthly in-season figures, where there used to be one annual one" bg={LEAF} />
          <Stat value="2%" label="From the reviewer benchmark after the Al Jazirah 2024 fix" bg={SAND} ink="#15180f" />
        </Grid>
      </Section>

      <Section id="trap">
        <Statement bg={SAND} ink="#15180f" note="Uncalibrated foundation models and pixel classifiers in conflict settings">
          +98% to +246% too much cropland.
        </Statement>
        <TextRow title="Bloated numbers make a hungry region look fed">
          <p>
            Raw model output overcounts. Pixel counting over Al Jazirah came out <strong>366,100 ha too high</strong>, about 13% of the state. An estimate that inflated makes a conflict region look food-secure, and that can delay aid.
          </p>
          <p>
            The fix is statistical: calibrate the map against human-labelled reference points with the <strong>Olofsson and Stehman</strong> estimators. But that multiplies every label across a huge stratum, so each label carries thousands of hectares. The interface had to show the estimate, its interval and its fragility, in words a planner can carry into a bulletin.
          </p>
        </TextRow>
        <Grid>
          <Media src="/tgi/fig-1-1-conflict-background.webp" alt="Conflict background in Al Jazirah" bg="#1a1a1c" aspect="4/3" fit="contain" pad={28} chip="Why there are no field surveys" />
          <Media src="/tgi/16-comparative-bar-chart.webp" alt="Error-adjusted estimate with 95% whiskers beside pixel counting" bg={SAND} aspect="4/3" fit="contain" pad={28} chip="Calibrated vs pixel counting" />
        </Grid>
      </Section>

      <Section id="system">
        <TextRow title="Three labs, two file boundaries, one workbench">
          <p>
            ASU distils monthly in-season embeddings from AlphaEarth and Tessera. WashU turns a text prompt into a probability against that embedding space. At UMD we run the error adjustment, <strong>stratum weights, crop proportion, variance and a 95% interval, recomputed in the browser</strong> on every change of scope. Each lab keeps its colour in the UI, so every provenance tag says who produced that signal.
          </p>
          <p>
            One check mattered more than any screen. The model columns arrived formatted like reference labels, and they agreed with human reviewers only <strong>82.4%</strong> of the time. Calibrating against them would have compared a model with itself and reported zero error. So the estimator joins the reviewer annotations on plot and year and calibrates against those.
          </p>
        </TextRow>
        <Media src="/tgi/01-hero-full-platform.webp" alt="The full platform: command bar, map of reference pins, decision column" bg="#1a1a1c" aspect="16/10" fit="contain" pad={36} frame chip="Map owns the canvas, the decision owns the right" />
      </Section>

      <Section id="research">
        <TextRow title="Three readers of the same raster">
          <p>
            Our research lead at ASU found three people looking at the same data through different lenses: a <strong>humanitarian decision-maker</strong> who needs change against a baseline with plain-language risk, an <strong>investigative journalist</strong> who needs before-and-after proof without GIS skills, and a <strong>remote sensing researcher</strong> who wants the thresholds and logs.
          </p>
          <p>
            Early builds had a persona engine that changed vocabulary and drawer density per reader while the figures stayed the same. It was the right research instrument and the wrong default: every reviewer had to pick a role before seeing a number. The shipped build opens for the humanitarian reader, and the copy was rewritten for them.
          </p>
        </TextRow>
        <Grid>
          <Media src="/tgi/02-workspace-persona.webp" alt="Workspace persona switcher" bg="#1a1a1c" aspect="16/10" fit="contain" pad={24} frame chip="The persona engine, later retired" />
          <Media src="/tgi/fig-4-1-planet-basic-ux-failure.webp" alt="A competitor's research assistant with no interval on its figure" bg={SAND} aspect="16/10" fit="contain" pad={24} chip="Competitors: no interval anywhere" />
        </Grid>
      </Section>

      <Section id="iterations">
        <TextRow title="From a paper grid to one command bar">
          <p>
            The first sketch was a grid of equal boxes, with the map the same size as a number card, so the points an analyst has to inspect were trapped in a corner. The second made the map the canvas with floating pills, which collided. The third is what shipped: <strong>one command strip read Where, When, What, Status</strong>, with Run appearing only when the scope has changed and &ldquo;In sync&rdquo; otherwise.
          </p>
          <p>
            Two rules came with it. Model labels stay <strong>read-only until you ask</strong> &ldquo;Do you think this is incorrect?&rdquo;, because one override moves the published figure by thousands of hectares. And compare is a swipe between 2022 and 2024 imagery, the feature our research lead later said she loved most.
          </p>
        </TextRow>
        <Grid>
          <Media src="/tgi/figure-5-1-low-fid-paper-v1.webp" alt="Paper sketch, version one: a grid of equal cards" bg={SAND} aspect="4/3" fit="contain" pad={24} chip="Paper, version one" />
          <Media src="/tgi/figure-5-2-low-fid-paper-v2.webp" alt="Paper sketch, version two: map first" bg={SAND} aspect="4/3" fit="contain" pad={24} chip="Paper, version two" />
        </Grid>
        <Media src="/tgi/03-unified-command-bar.webp" alt="The unified command bar" bg="#1a1a1c" aspect="21/4" fit="contain" pad={28} chip="Where, When, What, Status in one row" />
        <Grid cols={3}>
          <Media src="/tgi/04b-visual-verification-swipe.webp" alt="Swipe compare between seasons" bg="#1a1a1c" aspect="3/4" fit="contain" pad={20} chip="Swipe compare" />
          <Media src="/tgi/m-override-step1.webp" alt="Override, step one: ask" bg={SAND} aspect="3/4" fit="contain" pad={20} chip="Override, step one" />
          <Media src="/tgi/m-override-step2.webp" alt="Override, step two: confirm" bg={SAND} aspect="3/4" fit="contain" pad={20} chip="Override, step two" />
        </Grid>
      </Section>

      <Section id="stakeholders">
        <TextRow title="Six notes, four changes, three days">
          <p>
            After the first milestone walkthrough our research lead sent six notes. Two were keeps. Four became changes, built and verified by 18 September.
          </p>
          <p>
            The biggest: uncertainty should be <strong>shared with the reader, not set by them</strong>. The confidence-cutoff slider became a read-only Uncertainty card. The query locked to cropland, because there was no data for sorghum. Collect Earth Online uploads went from an explained placeholder to live parsing in the browser. And Export PDF, which printed blank, turned out to be a modal stuck in the browser&rsquo;s top layer, so it now prints a dedicated sheet.
          </p>
        </TextRow>
        <ListTile
          title="What shipped from the round"
          items={[
            { head: "An Uncertainty card instead of a slider", body: "A low, medium, high bar. The cutoff still runs; it's no longer a dial." },
            { head: "The query locked to cropland", body: "With the reason on hover, so it reads as a scope, not a bug." },
            { head: "Collect Earth Online uploads, parsed in the browser", body: "CSV or GeoJSON, forgiving column names, and the estimate recomputes at once. Nothing leaves the device." },
            { head: "A one-page brief that actually prints", body: "Diagnosed before restyling: the fix was layout, not looks." },
          ]}
        />
        <Grid>
          <Media src="/tgi/10-uncertainty-card.webp" alt="The Uncertainty card" bg={SAND} aspect="4/3" fit="contain" pad={28} chip="Uncertainty, read-only" />
          <Media src="/tgi/12-ceo-upload-loaded.webp" alt="Collect Earth Online upload loaded" bg="#1a1a1c" aspect="4/3" fit="contain" pad={28} chip="Field data, in the browser" />
        </Grid>
      </Section>

      <Section id="production">
        <TextRow title="Real data revised the decisions">
          <p>
            The first milestone ran on a 50-point synthetic sandbox: fine for building an interface, far too small to carry an area figure. The build now loads a <strong>1,636-point export</strong> across Al Jazirah, South Kordofan, Al Gedaref and North Darfur, labelled for 2022 to 2025.
          </p>
          <p>
            The sandbox figure for 2022 sat <strong>outside the production interval entirely</strong>. It was wrong, not just imprecise. The interval narrowed by 43%, and the per-label swing fell by about 87%. That also killed my abstention gate: the prototype refused to report when the interval passed &plusmn;35%, a round number with no derivation. Now every season publishes its figure with a caution beside it, and 2023, the conflict-onset year, is no longer blank.
          </p>
        </TextRow>
        <OneWrongLabel />
        <Media src="/tgi/17-production-492-in-season.webp" alt="492 reference pins over Al Jazirah in September 2022, with the month dock" bg="#1a1a1c" aspect="10/9" fit="contain" pad={32} frame chip="492 reference points, September 2022" />
        <SeasonScrubber />
      </Section>

      <Section id="accuracy">
        <TextRow title="When the number didn't match">
          <p>
            In November, ahead of the St. Louis forum, our research lead flagged that Al Jazirah 2024 read <strong>0.74M ha</strong> when she expected about 1.2M. I traced it instead of tuning it. An earlier figure had come from a demo crop-share constant, and the estimator was applying one method to every year.
          </p>
          <p>
            The rebuild uses her real 2024 raster weights and splits the method by year. 2024&rsquo;s sample was drawn from the 2024 map, so it uses <strong>Olofsson (Method A)</strong>. Other years keep the 2024 stratum against a different map, so they use <strong>Stehman (Method B)</strong>, and the card says which. Al Jazirah 2024 now reads <strong>1.23M ha (1.11 to 1.34M)</strong>, 2% from the 1.21M reviewer benchmark. Area now comes from human reviewer labels, not model predictions.
          </p>
        </TextRow>
        <Grid cols={3}>
          <Stat value="1.65M" label="2022, from reviewer labels (ha)" bg="#1a1a1c" />
          <Stat value="1.31M" label="2023, the conflict-onset year (ha)" bg={LEAF} />
          <Stat value="1.21M" label="2024, after the method split (ha)" bg={SAND} ink="#15180f" />
        </Grid>
        <Statement bg="#1a1a1c" note="What I took from the Al Jazirah mismatch">Trace the number before you restyle the chart.</Statement>
      </Section>

      <Section id="design-system">
        <TextRow title="A design system for numbers people act on">
          <p>
            A warm sand canvas with institutional accents: Xylem leaf for confident signal, UMD crimson for the precision trap, gold for uncertainty, ASU maroon and WashU purple for provenance. Figures use <strong>tabular digits, never monospace</strong>, so 1.04M becomes 1.75M without the column moving.
          </p>
          <p>
            <strong>15 design-system gates run on every build.</strong> One fails the deploy if any text pair drops below WCAG AA in either theme. The proposed pins measured 2.54:1, so the shipped ones pair a muted fill with a darker stroke, with an amber ring for high uncertainty. Ask chips lead with a sparkle; Do chips end with an arrow. Same shape, and the glyph position tells you intent.
          </p>
        </TextRow>
        <Grid>
          <Media src="/tgi/card-map-pins.webp" alt="Map pin states that pass 3:1" bg={SAND} aspect="16/10" fit="contain" pad={20} chip="Pins that pass 3:1" />
          <Media src="/tgi/card-ask-do-chips.webp" alt="Ask versus Do chips" bg={SAND} aspect="16/10" fit="contain" pad={20} chip="Ask vs Do" />
          <Media src="/tgi/gov-6-6-command-bar-anatomy.webp" alt="Command bar anatomy" bg="#1a1a1c" aspect="16/10" fit="contain" pad={20} chip="Command bar anatomy" />
          <Media src="/tgi/card-surface-ladder.webp" alt="Surface ladder" bg="#1a1a1c" aspect="16/10" fit="contain" pad={20} chip="Surface ladder" />
        </Grid>
      </Section>

      <Section id="outcome">
        <TextRow title="What changed">
          <p>
            We demoed it at the <strong>TGI-GIFS Forum in St. Louis</strong> on 17 November. The live build is a static app with no server and no keys: it fetches the export, computes everything in the browser, and prints a one-page brief with its citation attached. Our research lead rated the compare slider above her own Sudan tool: &ldquo;This helps me so much.&rdquo;
          </p>
          <p>
            What I don&rsquo;t claim: a dollar figure. The workbench measures cropland area, not yield or outcomes. Its planning card converts area to tonnage under stated assumptions and labels it a conversion. Operational hand-off is planned for August 2027. <a className="underline decoration-white/30 underline-offset-4 hover:decoration-white" href={LIVE_URL} target="_blank" rel="noreferrer">Open the live build ↗</a>
          </p>
        </TextRow>
        <Grid cols={3}>
          <Stat value="43%" label="Narrower 95% interval on real reference data" bg={LEAF} />
          <Stat value="3 of 3" label="Seasons now publish a figure, with a caution where one applies" bg="#1a1a1c" />
          <Stat value="32×" label="More reference points than the sandbox" bg={SAND} ink="#15180f" />
        </Grid>
        <Media src="/tgi/19-executive-one-page-pdf.webp" alt="The one-page executive brief" bg={SAND} aspect="16/10" fit="contain" pad={32} chip="The one-page brief" />
      </Section>
    </CaseShell>
  );
}
