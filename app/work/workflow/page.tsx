import CaseShell, { type CaseMeta } from "@/components/case/CaseShell";
import { Grid, ListTile, Media, Section, Stat, Summary, TextRow } from "@/components/case/blocks";

const T = "#6366F1";
const PAPER = "#fbf9f5";
const INK = "#141216";
const CARD = "#e9e3d9";
const FD = "/Faculty Dashboard";

const meta: CaseMeta = {
  title: "Workflow",
  subtitle: "How faculty manage teaching, research and service",
  kind: "UX research · University of Maryland iSchool",
  year: "Spring 2025",
  accent: T,
  facts: [],
  next: { href: "/work/hack4impact", title: "Hack4Impact" },
};

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "constraints", label: "Constraints" },
  { id: "decisions", label: "Decisions" },
  { id: "concept", label: "The concept" },
  { id: "results", label: "Results" },
  { id: "reflection", label: "Reflection" },
];

export default function WorkflowCase() {
  return (
    <CaseShell meta={meta} sections={sections}>
      <Section id="overview">
        <Media src={`${FD}/faculty navigator 360 concept with personalized dashboard homepage_macbook mockup.png`} alt="Faculty Navigator 360, the mid-fidelity dashboard concept" bg={PAPER} aspect="1360/824" fit="contain" pad={24} chip="Faculty Navigator 360" />
        <Summary
          outcome="Our team interviewed 8 faculty and co-designed with 5 of them, then turned 120+ observations into a dashboard concept that keeps promotion evidence current."
          items={[
            { label: "Company", value: "University of Maryland, College of Information Studies" },
            { label: "Role", value: "UX researcher, interviewer and note-taker" },
            { label: "I owned", value: "Interviews and notes, interpretation sessions, synthesis and concept sketches" },
            { label: "Team", value: "Five graduate researchers" },
            { label: "Timeline", value: "Spring 2025" },
            { label: "Platforms", value: "Web dashboard concept" },
          ]}
        />
        <Grid cols={3}>
          <Stat value="8" label="Faculty interviewed, 30 to 60 minutes each" />
          <Stat value="120+" label="Observations synthesised into 6 themes" bg={INK} />
          <Stat value="5" label="Faculty who co-designed their own dashboard" bg={PAPER} ink="#0c0c0d" />
        </Grid>
      </Section>

      <Section id="problem">
        <TextRow title="Faculty track three jobs across a pile of disconnected tools">
          <p>
            Professors teach, publish and sit on committees. The university then reviews all of it for promotion. Service work takes real time and barely shows up in that review.
          </p>
          <p>
            Our research question was simple: how do faculty manage and prioritise teaching, research and service? The answer was calendars, sticky notes, spreadsheets, email and memory. Faculty described using <strong>4 to 7 tools a day</strong> with no single overview. At review time they rebuild a year of evidence from scratch.
          </p>
        </TextRow>
        <Media src={`${FD}/Affinity Notes INST 710 - Journey Map 1.png`} alt="Journey map of a typical faculty week with emotional highs and lows" bg={PAPER} aspect="1808/2118" fit="contain" pad={24} chip="A typical faculty week" />
      </Section>

      <Section id="constraints">
        <TextRow title="Faculty time was the scarcest resource in the study">
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Busy participants.</strong> Each interview had to fit 30 to 60 minutes, so the guide could not ramble.</li>
            <li><strong>Sensitive topics.</strong> Promotion and recognition are personal. We used study IDs and needed IRB approval first.</li>
            <li><strong>Mixed roles.</strong> Teaching, research, director and advisory faculty work very differently.</li>
            <li><strong>New tools.</strong> Co-design ran in FigJam, so we walked each participant through it at their own pace.</li>
          </ul>
        </TextRow>
      </Section>

      <Section id="decisions">
        <TextRow title="We cut the interview guide down to four themes">
          <p>
            Our first guide was much longer. After an internal review we found overlapping questions and rebuilt it around four themes: daily tasks, tools, goals and promotion documents. Questions moved from broad routines to the most personal topic last.
          </p>
          <p>
            We lost some coverage. We gained less participant fatigue and better data. Interviewer and note-taker roles rotated across the team to reduce observer bias.
          </p>
        </TextRow>

        <TextRow title="We sorted 120+ notes on a wall before trusting any theme">
          <p>
            After every interview the team met to pull out single observations, quotes and behaviours. We grouped more than 120 of them into an affinity diagram, then walked the wall together. Six themes came out: workload, digital tools, productivity, performance reviews, growth goals and tool frustrations.
          </p>
          <p>
            Patterns we missed on screen were obvious on the wall. Sticky notes remain undefeated.
          </p>
        </TextRow>
        <Media src={`${FD}/Workflow Affinity Diagram - Complete Affinity Diagram.jpg`} alt="The complete affinity diagram, 120+ notes in 6 themes" bg={PAPER} aspect="7051/2269" fit="contain" pad={16} chip="Affinity diagram, 6 themes" />

        <TextRow title="We had faculty build their dashboard instead of describing it">
          <p>
            Five participants came back for two FigJam activities. First they mapped a real week and marked where tools helped and where they failed. Then they assembled an ideal dashboard from cards: task list, calendar, notes, recognition wall, goal tracker and promotion timeline.
          </p>
          <p>
            What people pick up tells you more than what they say they want. We adjusted the activities after the first two interviews showed that visual, reflective prompts worked best.
          </p>
        </TextRow>
        <Grid>
          <Media src={`${FD}/participatorydesignsessionmappingouttypicalworkweekandannotatedmomentsusingemojis.png`} alt="A participant's mapped work week annotated with emojis" bg={PAPER} aspect="16/10" fit="contain" pad={16} chip="Mapping a real week" />
          <Media src={`${FD}/participatorydesignsessiondesigningtheirownlowdifdashboard.png`} alt="A participant's self-assembled dashboard" bg={PAPER} aspect="16/10" fit="contain" pad={16} chip="Their own dashboard" />
        </Grid>
      </Section>

      <Section id="concept">
        <TextRow title="The concept logs work as it happens so the dossier builds itself">
          <p>
            Faculty said assembling promotion evidence after the fact was stressful, and they wished they tracked it all year. So the information architecture centres on a daily activity diary that tags each entry as teaching, research or service. Those entries feed a promotion tracker that flags gaps before review season.
          </p>
          <p>
            We sketched five concepts on paper from colour-tagged session feedback, then took the strongest into mid-fidelity screens.
          </p>
        </TextRow>
        <ListTile
          title="The six areas of the proposed dashboard"
          bg={INK}
          items={[
            { head: "Dashboard home", body: "Today's focus, quick-add activity, a weekly heatmap and upcoming deadlines." },
            { head: "Activity diary", body: "A daily log with category tags, voice entry and attached documents." },
            { head: "Promotion tracker", body: "Evidence filed by category, review progress, gap alerts and an exportable dossier." },
            { head: "Goals and milestones", body: "Long-term goals broken into quarterly milestones, linked to tasks." },
            { head: "Insights", body: "Workload balance, suggested time blocks and early burnout signals." },
            { head: "Weekly reflection", body: "A guided end-of-week review with highlights and next week's priorities." },
          ]}
        />
        <Media src={`${FD}/colortaggedfeedbackandlowfidelitymockupsonpaper.png`} alt="Colour-tagged participant feedback beside low-fidelity paper sketches" bg={PAPER} aspect="1089/1080" fit="contain" pad={24} chip="Feedback into sketches" />
        <Grid>
          <Media src={`${FD}/faculty navigator 360 concept with personalized dashboard diarylogpage_macbook mockup.png`} alt="Activity diary screen" bg={PAPER} aspect="1360/824" fit="contain" pad={16} chip="Activity diary" />
          <Media src={`${FD}/faculty navigator 360 concept with personalized dashboard documentspage_macbook mockup.png`} alt="Documents screen for promotion evidence" bg={PAPER} aspect="1360/824" fit="contain" pad={16} chip="Promotion documents" />
        </Grid>
        <Media src={`${FD}/faculty navigator 360 concept onboarding plan_macbook mockup.png`} alt="Onboarding plan screen" bg={PAPER} aspect="1360/824" fit="contain" pad={16} chip="Onboarding plan" />
      </Section>

      <Section id="results">
        <TextRow title="This is research and a concept, not a shipped product">
          <p>
            The output was a research report, six themes, a journey map, an identity model, an information architecture and mid-fidelity screens. Nothing was built or tested with faculty after the concept stage, and high-fidelity designs are not finished.
          </p>
          <p>
            The clearest finding stands on its own. Faculty do not want another standalone app. They want the tools they already use to add up to one view of their week.
          </p>
        </TextRow>
        <Media src={`${FD}/Affinity Notes INST 710 - Identity model 1.png`} alt="Identity model of faculty roles and relationships" bg={PAPER} aspect="1193/702" fit="contain" pad={24} chip="Identity model" />
      </Section>

      <Section id="reflection">
        <TextRow title="What I would do differently">
          <p>
            Co-design gave us more than the interviews did, and we started it too late. I would run a short card activity inside the first interviews, not after all of them. I would also put the mid-fidelity screens back in front of the five co-design participants. We designed a tool around invisible work and then never showed it to the people doing that work.
          </p>
        </TextRow>
        <ListTile
          title="Still open"
          bg={INK}
          items={[
            { head: "High-fidelity design", body: "In progress, based on the concept screens above." },
            { head: "Validation", body: "The concept has not been usability tested with faculty." },
          ]}
        />
        <Media src={`${FD}/pictureduringthewallwalkactivityofourproject.png`} alt="The team during the affinity wall walk" bg={CARD} aspect="720/531" chip="The wall walk" />
      </Section>
    </CaseShell>
  );
}
