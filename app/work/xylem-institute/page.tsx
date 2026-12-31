import PasswordGate from "@/components/PasswordGate";
import CaseShell, { type CaseMeta } from "@/components/case/CaseShell";
import { Grid, ListTile, Media, Section, Stat, Summary, TextRow } from "@/components/case/blocks";

const C = "#D97352";
const PAPER = "#fbf9f5";
const INK = "#141216";
const CARD = "#e9e3d9";
const IMG = "/xylem-autopilot";
const TRAINING_URL = "https://xylem-lab.github.io/agra_rfbs_training/kenya2026.html";

const meta: CaseMeta = {
  title: "Xylem AutoPilot",
  subtitle: "Satellite forecasts to a ministry bulletin in under 30 minutes",
  kind: "Food security · Xylem Lab, University of Maryland",
  year: "2025 to 2026",
  accent: C,
  facts: [],
  next: { href: "/work/transurban", title: "Transurban" },
};

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "constraints", label: "Constraints" },
  { id: "decisions", label: "Decisions" },
  { id: "product", label: "The bulletin" },
  { id: "results", label: "Results" },
  { id: "reflection", label: "Reflection" },
];

export default function XylemAutoPilotPage() {
  return (
    <PasswordGate password="nairobi2025" storageKey="xylem-unlocked" projectName="Xylem AutoPilot">
      <XylemCase />
    </PasswordGate>
  );
}

function XylemCase() {
  return (
    <CaseShell meta={meta} sections={sections}>
      <Section id="overview">
        <Media src={`${IMG}/01-nairobi-live-demo.webp`} alt="Presenting the AutoPilot pipeline to partner analysts in Nairobi, with the notebook on a large screen" bg={CARD} aspect="2000/1334" chip="Nairobi, March 2026" />
        <Summary
          outcome="I designed and built the pipeline that turns monthly crop forecasts into food security bulletins for six African countries. A country bulletin went from 2 to 3 analyst days to under 30 minutes."
          items={[
            { label: "Company", value: "Xylem Lab, University of Maryland" },
            { label: "Role", value: "Lead product designer and pipeline architect" },
            { label: "I owned", value: "The pipeline, the bulletin's information design, the notebook UI and the Nairobi training" },
            { label: "Partners", value: "AGRA, COMESA, NASA Harvest" },
            { label: "Timeline", value: "First bulletin Dec 2025, field deployment Mar 2026" },
            { label: "Platforms", value: "Google Colab, offline HTML bulletin" },
            { label: "Links", value: <a href={TRAINING_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Public training site ↗</a> },
          ]}
        />
        <Grid cols={3}>
          <Stat value="85×" label="Faster to produce a country bulletin" />
          <Stat value="20" label="Analysts from 9 countries ran it themselves in Nairobi" bg={INK} />
          <Stat value="$0.50–$2" label="Cost to produce one bulletin" bg={PAPER} ink="#0c0c0d" />
        </Grid>
      </Section>

      <Section id="problem">
        <TextRow title="Good forecasts reached ministries three days late, with blanks that looked like failed harvests">
          <p>
            The lab&rsquo;s yield model forecasts maize, beans and rice for six countries every month. The global benchmark, FAOSTAT, is 84% imputed for Africa and updated once a year. The Regional Food Balance Sheet bulletin exists to beat it by months. Three days of manual work gave much of that lead back.
          </p>
          <p>
            Each cycle meant 21 CSVs and more than 50 maps styled one at a time in QGIS, at about 45 minutes each. One person knew the styling. A wrong letter in a filename left a silent gap in the bulletin.
          </p>
          <p>
            The reader had it worse. Regions with no prediction rendered as blank polygons, and on a choropleth a blank reads as the bottom of the scale.
          </p>
        </TextRow>
        <Grid>
          <Media src={`${IMG}/03-fifty-maps-november.webp`} alt="A folder of about fifty map images for the November 2025 cycle" bg={PAPER} aspect="1676/1324" fit="contain" pad={16} chip="Before: 50 maps, made by hand" />
          <Media src={`${IMG}/02-qgis-manual-styling.webp`} alt="A Kenya yield raster in QGIS with hand-placed county labels" bg={CARD} aspect="2000/1126" fit="contain" chip="Before: styling in QGIS" />
        </Grid>
      </Section>

      <Section id="constraints">
        <TextRow title="The operators are not GIS specialists, and the readers will never see the code">
          <p>Five things set the limits of the design.</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Uneven ground truth.</strong> Yield records are dense for Kenya, Malawi and Zambia, and nearly absent for Rwanda and Uganda. Every map has regions the model cannot score.</li>
            <li><strong>Nothing to install.</strong> Partners had a browser and a Google account. That was the whole environment.</li>
            <li><strong>Two seasons at once.</strong> Tanzania runs Msimu in 17 regions and Vuli in 8. A single map has to show both.</li>
            <li><strong>Grant money.</strong> Funders expect the tool to outlive the grant, so each run has to cost very little.</li>
            <li><strong>AI in a policy document.</strong> A language model writes the narrative. It cannot be allowed to invent a figure.</li>
          </ul>
        </TextRow>
        <Media src={`${IMG}/16-ground-truth-availability.webp`} alt="Heatmap of yield training data by country and crop, 1970 to 2025" bg={PAPER} aspect="950/360" fit="contain" pad={20} chip="Training data by country, 1970 to 2025" />
      </Section>

      <Section id="decisions">
        <TextRow title="I made missing data look different from low yield">
          <p>
            From v10, regions without a prediction fill in flat gray, <strong>#E0E0E0</strong>, with a &ldquo;No Data&rdquo; label and a legend entry. In Tanzania, the out-of-season regions get a light blue with &ldquo;Different Season&rdquo;. Neither colour appears in the data ramp, so neither can be read as a value.
          </p>
          <p>
            The fills are quiet on purpose, 1.3:1 to 1.5:1 against the basemap. The outline and label carry the state and pass WCAG contrast. In v13 I moved the maps onto a muted Positron basemap, so the data is the loudest thing on the page.
          </p>
        </TextRow>
        <Grid>
          <Media src={`${IMG}/19-zambia-anomaly-manual-qgis.webp`} alt="Zambia maize yield anomaly, December 2025, styled by hand in QGIS" bg={PAPER} aspect="4/5" fit="contain" pad={16} chip="Before: by hand, about 45 minutes" />
          <Media src={`${IMG}/08-zambia-maize-anomaly.webp`} alt="The same Zambia map rendered by the pipeline, with a No Data swatch in the legend" bg={PAPER} aspect="4/5" fit="contain" pad={16} chip="After: rendered with the batch" />
        </Grid>

        <TextRow title="I let the language model write the sentences and kept the numbers in the CSV">
          <p>
            The narrative engine indexes 164 pages of past AGRA bulletins. For each country it retrieves the eight closest passages, and GPT-4.1-mini writes structured JSON from them. The passages supply tone and structure. The prompt forbids any figure that is not in this month&rsquo;s CSV.
          </p>
          <p>
            Every prompt and response goes to a log file, so a wrong sentence traces back to its input. In practice, when the text was wrong, the CSV usually was too. A person still reviews every bulletin before it goes out.
          </p>
        </TextRow>
        <Media src={`${IMG}/04-integrated-pipeline-architecture.webp`} alt="Pipeline architecture from satellite signals to a packaged HTML bulletin" bg={PAPER} aspect="1376/768" fit="contain" pad={20} chip="Five stages, satellite to bulletin" />

        <TextRow title="I cut the operator's job to five notebook cells with one decision each">
          <p>
            The pipeline runs in Colab because every partner already had it. I reduced it to five cells: setup, config, maps, bulletin and download. Forms replaced editable code, so nobody edits Python to change a month. Each cell ends with a check mark and a plain summary, so the operator knows it is safe to run the next one.
          </p>
          <p>
            Most of the two hours is Earth Engine exporting on its own servers. The operator&rsquo;s attention is needed for about 20 minutes.
          </p>
        </TextRow>
        <Media src={`${IMG}/05-colab-five-cell-notebook.webp`} alt="The Colab notebook form for folders, month, filter mode and the Tanzania season override" bg={CARD} aspect="2000/1082" fit="contain" chip="The map cell's form" />
      </Section>

      <Section id="product">
        <TextRow title="One bulletin with three depths, for three readers">
          <p>
            A minister reads the Executive Summary in about five minutes. A regional director reads a country tab in fifteen. A field analyst opens the regional tables and exports the CSV. Only countries with an in-season crop get a tab, so a missing tab is itself information.
          </p>
          <p>
            Every bar carries a min to max whisker, and every region gets a condition badge: Exceptional, Favorable, Watch or Poor. Each badge maps to a ministry action. The bulletin is one HTML file that opens offline from a ZIP.
          </p>
        </TextRow>
        <Media src={`${IMG}/20-bulletin-header-tabs.webp`} alt="The bulletin header with tabs for Overview, Executive Summary, each country and Appendix" bg={CARD} aspect="2000/1250" fit="contain" chip="Tabs as the disclosure model" />
        <Grid>
          <Media src={`${IMG}/13-umd-usda-fao-chart.webp`} alt="Production by country from USDA, FAO and UMD, with whiskers on the UMD bars" bg={PAPER} aspect="874/461" fit="contain" pad={16} chip="UMD beside USDA and FAO" />
          <Media src={`${IMG}/10-tanzania-production-whiskers.webp`} alt="Tanzania production by region with min to max whiskers" bg={PAPER} aspect="1500/900" fit="contain" pad={16} chip="Whisker length is the uncertainty" />
        </Grid>
        <Grid>
          <Media src={`${IMG}/21-bulletin-regional-chart-maize.webp`} alt="Tanzania regional chart for maize, top five regions" bg={CARD} aspect="1470/1052" fit="contain" chip="Regional chart, maize" />
          <Media src={`${IMG}/22-bulletin-regional-chart-beans-empty.webp`} alt="The same chart for beans, with flat bars" bg={CARD} aspect="1470/1052" fit="contain" chip="Beans: Tanzania reports no area" />
        </Grid>
        <Media src={`${IMG}/23-bulletin-regional-table.webp`} alt="Tanzania regional table with crop and condition filters and a CSV download" bg={CARD} aspect="1794/930" fit="contain" chip="The analyst layer" />
      </Section>

      <Section id="results">
        <TextRow title="Twenty partner analysts produced their own country bulletins in the room">
          <p>
            At the capacity-building workshop in Nairobi in March 2026, <strong>20 analysts from 9 countries</strong> ran the full pipeline on live data, in a browser, with nothing installed. Each generated a bulletin for their own country in the room.
          </p>
          <p>
            Policy Brief 2 measures the speed-up at <strong>2 to 3 analyst days down to under 30 minutes</strong> per country bulletin, or 85×. Across a whole six-country cycle the training decks are more conservative: about 25 hours down to about 2, or 20 to 30×. Both are true. They measure different things.
          </p>
          <p>
            Live data also found what testing did not: region names that did not match the boundary file, calendar edge cases and crops missing from national statistics. Those problems now surface at the start of the cycle instead of in front of a minister. The work fed two Xylem Lab policy briefs for member governments.
          </p>
        </TextRow>
        <Grid>
          <Media src={`${IMG}/24-nairobi-hands-on.webp`} alt="Partner analysts running the pipeline on their own laptops" bg={CARD} aspect="2000/1334" chip="Every analyst on their own laptop" />
          <Media src={`${IMG}/27-nairobi-cohort.webp`} alt="The workshop cohort of analysts and facilitators" bg={CARD} aspect="2000/1334" chip="The Nairobi cohort" />
        </Grid>
        <Grid>
          <Media src={`${IMG}/17-policy-brief-1-cover.webp`} alt="Cover of the policy brief on data gaps in EO and ML tools" bg={PAPER} aspect="4/5" fit="contain" pad={20} chip="Brief 1: data gaps" />
          <Media src={`${IMG}/18-policy-brief-2-cover.webp`} alt="Cover of the policy brief on workflow automation and capacity" bg={PAPER} aspect="4/5" fit="contain" pad={20} chip="Brief 2: automation and capacity" />
        </Grid>
      </Section>

      <Section id="reflection">
        <TextRow title="Accuracy is limited by ground truth, not by the pipeline">
          <p>
            The ensemble reaches 25.4% error across six countries but 7.9% in Zambia, where the training data goes back decades. No amount of interface fixes Rwanda&rsquo;s handful of training years. I would put that gap in front of funders sooner.
          </p>
          <p>
            The pipeline still runs by hand each month and its outputs are not versioned. Next are scheduled runs, archived outputs and country sections in Swahili, French and Chichewa.
          </p>
        </TextRow>
        <ListTile
          title="Still open"
          bg={INK}
          items={[
            { head: "Earth Engine queues", body: "3 to 15 minutes per raster. Shared projects slow down under load." },
            { head: "Print cartography", body: "No north arrow or hand label nudging. QGIS stays the standard for print maps." },
            { head: "Silent schema errors", body: "Case-sensitive CSV headers can still fail without an error. Clearer messages are next." },
          ]}
        />
      </Section>
    </CaseShell>
  );
}
