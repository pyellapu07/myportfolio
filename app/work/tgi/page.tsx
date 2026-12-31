import PasswordGate from "@/components/PasswordGate";
import CaseShell, { type CaseMeta } from "@/components/case/CaseShell";
import { Grid, ListTile, Media, Section, Stat, Summary, TextRow } from "@/components/case/blocks";
import { OneWrongLabel, SeasonScrubber } from "@/components/case/tgi/Interactives";

const LEAF = "#3B6B22";
const SAND = "#efe9dc";
const INK = "#141216";
const CARD = "#e9e3d9";
const LIVE_URL = "https://tgi-gifs-ui.vercel.app/";

const meta: CaseMeta = {
  title: "TGI Crop Intelligence",
  subtitle: "A crop-area workbench that reports its own error",
  kind: "Food security, Taylor Geospatial Institute",
  year: "2026",
  accent: "#7DB044",
  facts: [],
  next: { href: "/work/xylemradio", title: "XylemRadio" },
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

export default function TgiPage() {
  return (
    <PasswordGate
      password="tgi2026"
      storageKey="tgi-unlocked"
      projectName="TGI Crop Intelligence Workbench"
      note={
        <>
          This case study is shared on request.{" "}
          <a href="mailto:pyellapu@umd.edu" className="text-black underline decoration-black/25 underline-offset-4 transition hover:decoration-black">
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
      <Section id="overview">
        <Media src="/thumbs/tgi.mp4" alt="The TGI workbench: command bar, reference pins over Al Jazirah, and the calibrated estimate" bg={LEAF} aspect="16/10" fit="contain" pad={44} frame chip="The workbench, recorded" />
        <Summary
          outcome="I designed and built the workbench that turns three labs' satellite models into one in-season crop-area figure for Sudan, with its error bar attached."
          items={[
            { label: "Company", value: "Taylor Geospatial Institute, Food Security Initiative" },
            { label: "Role", value: "Lead product and systems designer, front end" },
            { label: "I owned", value: "Product and systems design, the front end, the in-browser estimator with our statistics collaborator" },
            { label: "Team", value: "A research lead at ASU, a statistics collaborator, labs at ASU, WashU and UMD" },
            { label: "Timeline", value: "2026, shown in St. Louis in November" },
            { label: "Platforms", value: "Web, runs entirely in the browser" },
            {
              label: "Links",
              value: (
                <a className="underline decoration-white/30 underline-offset-4 hover:decoration-white" href={LIVE_URL} target="_blank" rel="noreferrer">
                  Live build ↗
                </a>
              ),
            },
          ]}
        />
        <Grid cols={3}>
          <Stat value="2%" label="Off the expert-reviewed figure for Al Jazirah 2024" bg={INK} />
          <Stat value="43%" label="Tighter error bar once real field data replaced test data" bg={LEAF} />
          <Stat value="1,636" label="Field-checked points across four states in Sudan" bg={SAND} ink="#15180f" />
        </Grid>
      </Section>

      <Section id="problem">
        <TextRow title="Raw satellite models report far more cropland than Sudan has">
          <p>
            Fighting in Al Jazirah State keeps survey teams out of the fields. Agencies like FEWS NET and WFP estimate production from orbit instead, as <strong>area times yield</strong>. They need the area three to six months before harvest, early enough to move grain.
          </p>
          <p>
            Uncalibrated models overcount by <strong>98% to 246%</strong>. Pixel counting put Al Jazirah <strong>366,100 ha too high</strong>, about 13% of the state. An inflated figure makes a hungry region look fed.
          </p>
          <p>
            The planner reading it has a second problem. Competing tools print a single number with no interval. Nobody can tell how far to trust it.
          </p>
        </TextRow>
        <Grid>
          <Media src="/tgi/fig-4-1-planet-basic-ux-failure.webp" alt="A competitor's research assistant showing a figure with no interval" bg={SAND} aspect="16/10" fit="contain" pad={24} chip="Before: a figure with no interval" />
          <Media src="/tgi/fig-1-1-conflict-background.webp" alt="Conflict background in Al Jazirah" bg={CARD} aspect="16/10" fit="contain" pad={24} chip="Why there are no field surveys" />
        </Grid>
      </Section>

      <Section id="constraints">
        <TextRow title="Every label carries thousands of hectares">
          <p>The fix is statistical. Calibrate the map against human-labelled reference points. That fix brought its own problems.</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Fragile labels.</strong> The estimator multiplies each label across its stratum. On the first 50-point test set, one label moved the figure by about 46,300 ha.</li>
            <li><strong>Three labs, two file boundaries.</strong> ASU produces monthly embeddings, WashU turns a prompt into a probability, and UMD runs the error adjustment. Each hand-off is a file.</li>
            <li><strong>Three readers.</strong> The research lead found a humanitarian planner, an investigative journalist and a remote sensing researcher reading the same raster.</li>
            <li><strong>No server.</strong> The build is a static app with no keys. Stratum weights, variance and the 95% interval recompute in the browser on every change of scope.</li>
            <li><strong>Accessibility as a gate.</strong> A build fails if any text pair drops below WCAG AA in either theme.</li>
          </ul>
        </TextRow>
        <Media src="/tgi/02-workspace-persona.webp" alt="The persona switcher from an early build" bg={CARD} aspect="16/10" fit="contain" pad={24} frame chip="Early build: pick a reader first" />
      </Section>

      <Section id="decisions">
        <TextRow title="I made the interval part of the number, and took the dial away">
          <p>
            Every figure ships with its <strong>95% interval</strong> and the method behind it. The early build let readers set a confidence cutoff with a slider. After the first milestone review, the research lead argued uncertainty should be shown to the reader, not set by them.
          </p>
          <p>
            I agreed and replaced the slider with a read-only Uncertainty card. The early persona switcher went the same way. It was a good research tool and a poor default, because every reviewer had to choose a role before seeing a number. The build now opens for the humanitarian planner.
          </p>
        </TextRow>
        <Grid>
          <Media src="/tgi/16-comparative-bar-chart.webp" alt="Error-adjusted estimate with 95% whiskers beside pixel counting" bg={SAND} aspect="4/3" fit="contain" pad={28} chip="Calibrated against pixel counting" />
          <Media src="/tgi/10-uncertainty-card.webp" alt="The read-only Uncertainty card" bg={SAND} aspect="4/3" fit="contain" pad={28} chip="Uncertainty, read-only" />
        </Grid>

        <TextRow title="I kept model labels read-only until an analyst asks to override">
          <p>
            One override moves the published figure by thousands of hectares. So a label only opens after the analyst answers &ldquo;Do you think this is incorrect?&rdquo; and confirms. Overrides never touch calibration.
          </p>
          <p>
            The cost is one extra step for a correct fix. The benefit is that nobody changes a national estimate by misclicking a pin.
          </p>
        </TextRow>
        <OneWrongLabel />
        <Grid>
          <Media src="/tgi/m-override-step1.webp" alt="Override, step one: the analyst is asked" bg={SAND} aspect="4/3" fit="contain" pad={20} chip="Override, step one" />
          <Media src="/tgi/m-override-step2.webp" alt="Override, step two: the analyst confirms" bg={SAND} aspect="4/3" fit="contain" pad={20} chip="Override, step two" />
        </Grid>

        <TextRow title="I traced a wrong number to its source instead of tuning it">
          <p>
            Two checks changed the figures more than any screen. First, the model columns arrived formatted like reference labels. They agreed with human reviewers only <strong>82.4%</strong> of the time. Calibrating against them would have compared a model with itself and reported zero error. The estimator now joins reviewer labels on plot and year.
          </p>
          <p>
            Second, in November the research lead flagged Al Jazirah 2024 at <strong>0.74M ha</strong> against an expected 1.2M. A demo crop-share constant had survived into the build, and one method was applied to every year. I split it. 2024 uses Olofsson, because its sample came from the 2024 map. Other years use Stehman. The card says which.
          </p>
        </TextRow>
        <Grid cols={3}>
          <Stat value="1.65M" label="Hectares of crops in Al Jazirah, 2022" bg={INK} />
          <Stat value="1.31M" label="Hectares in 2023, the year the war began" bg={LEAF} />
          <Stat value="1.23M" label="Hectares in 2024, within 2% of the expert figure" bg={SAND} ink="#15180f" />
        </Grid>
      </Section>

      <Section id="product">
        <TextRow title="One command bar, a map, and a decision column">
          <p>
            Two paper versions came first. The first gave the map the same box as a number card. The second floated pills over the map, and they collided. The shipped layout reads <strong>Where, When, What, Status</strong> in one strip. Run appears only when the scope has changed.
          </p>
          <p>Figures use tabular digits, so 1.04M can become 1.75M without the column moving.</p>
        </TextRow>
        <Media src="/tgi/01-hero-full-platform.webp" alt="The full platform: command bar, map of reference pins, decision column" bg={CARD} aspect="16/10" fit="contain" pad={36} frame chip="The workbench" />
        <Media src="/tgi/03-unified-command-bar.webp" alt="The unified command bar" bg={CARD} aspect="21/4" fit="contain" pad={28} chip="Where, When, What, Status" />
        <SeasonScrubber />
        <Grid>
          <Media src="/tgi/04b-visual-verification-swipe.webp" alt="Swipe compare between 2022 and 2024 imagery" bg={CARD} aspect="16/10" fit="contain" pad={20} chip="Swipe compare, 2022 to 2024" />
          <Media src="/tgi/12-ceo-upload-loaded.webp" alt="A Collect Earth Online upload parsed in the browser" bg={CARD} aspect="16/10" fit="contain" pad={20} chip="Field data, parsed on the device" />
          <Media src="/tgi/card-map-pins.webp" alt="Map pin states with a darker stroke and an amber ring for high uncertainty" bg={SAND} aspect="16/10" fit="contain" pad={20} chip="Pins that pass 3:1 contrast" />
          <Media src="/tgi/card-ask-do-chips.webp" alt="Ask chips lead with a sparkle, Do chips end with an arrow" bg={SAND} aspect="16/10" fit="contain" pad={20} chip="Ask and Do chips" />
        </Grid>
        <Media src="/tgi/19-executive-one-page-pdf.webp" alt="The one-page executive brief" bg={SAND} aspect="16/10" fit="contain" pad={32} chip="The one-page brief" />
      </Section>

      <Section id="results">
        <TextRow title="The workbench was demoed in St. Louis and hands off in 2027">
          <p>
            We showed it at the <strong>TGI-GIFS Forum</strong> in St. Louis on 17 November 2026. It runs on a <strong>1,636-point export</strong> across Al Jazirah, South Kordofan, Al Gedaref and North Darfur, labelled for 2022 to 2025. That is 32 times the sandbox.
          </p>
          <p>
            Real data narrowed the 95% interval by <strong>43%</strong> and cut the swing from one label by about 87%. The test-set figure for 2022 sat outside the production interval entirely. It was confident and wrong. Every season now publishes a figure, with a caution where one applies.
          </p>
          <p>
            The research lead rated the compare slider above their own Sudan tool: &ldquo;This helps me so much.&rdquo; I make no dollar claim. The workbench measures cropland area, not yield or outcomes. Operational hand-off is planned for August 2027.
          </p>
        </TextRow>
        <Media src="/tgi/17-production-492-in-season.webp" alt="492 reference pins over Al Jazirah in September 2022, with the month dock" bg={CARD} aspect="10/9" fit="contain" pad={32} frame chip="492 reference points, September 2022" />
      </Section>

      <Section id="reflection">
        <TextRow title="I shipped a rule I had not derived">
          <p>
            The prototype refused to report when the interval passed &plusmn;35%. That was a round number with no derivation, and it left 2023, the year the conflict began, blank. Real data removed the need for it.
          </p>
          <p>
            Next time I would get production data before designing the guardrails. I would also check every constant in the estimator before anyone sees a figure. The next step is the operational hand-off, and a planner using it for a real bulletin.
          </p>
        </TextRow>
        <ListTile
          title="Still open"
          bg={INK}
          items={[
            { head: "Operational hand-off", body: "Planned for August 2027." },
            { head: "Use in a bulletin", body: "The goal once the hand-off is done." },
            { head: "Crops beyond cropland", body: "The query stays locked to cropland until there is data for sorghum." },
          ]}
        />
      </Section>
    </CaseShell>
  );
}
