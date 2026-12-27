import CaseShell, { type CaseMeta } from "@/components/case/CaseShell";
import { Grid, ListTile, Media, Section, Stat, Statement, TextRow } from "@/components/case/blocks";
import { EntryRouter, FormCompressor, PillPicker } from "@/components/case/hack4impact/Interactives";

const BLUE = "#3651e6";

const meta: CaseMeta = {
  title: "Hack4Impact",
  subtitle: "Applying, untangled",
  kind: "Nonprofit tech",
  year: "2025",
  accent: BLUE,
  facts: [
    { label: "Role", value: "UX research and design" },
    { label: "Timeline", value: "Nov 2024 to May 2025" },
    { label: "Team", value: "PMs, tech leads, engineers, designers" },
    { label: "Status", value: "Live in production" },
  ],
  next: { href: "/work/jeevy-os", title: "Jeevy OS" },
};

const sections = [
  { id: "challenge", label: "Challenge" },
  { id: "research", label: "Research" },
  { id: "process", label: "Process" },
  { id: "flow", label: "The flow" },
  { id: "details", label: "Details" },
  { id: "system", label: "System" },
  { id: "outcome", label: "Outcome" },
];

export default function Hack4ImpactCase() {
  return (
    <CaseShell meta={meta} sections={sections}>
      <Section id="challenge">
        <Media src="/hack4impact/latestversionview.gif" alt="The redesigned Hack4Impact application portal" bg={BLUE} aspect="16/9" fit="contain" pad={48} frame chip="The new portal" />
        <TextRow title="Thirty-three pages and no way to tell how many were left">
          <p>
            Hack4Impact UMD gets <strong>750+ applications a year</strong>. The portal asking for them was one long form spread over 33 pages, with no progress indicator and no sign your answers were saved.
          </p>
          <p>
            My heuristic evaluation kept landing on the same violation: <strong>visibility of system status</strong>. People were deciding whether to keep going without knowing where they were. An admin login button sat next to the apply button on the very first screen, and applicants kept thinking it was a step they had to take.
          </p>
        </TextRow>
        <Grid>
          <Stat value="33" label="Pages in the old form" />
          <Stat value="0" label="Ways to see your application's status" bg="#1a1a1c" />
        </Grid>
        <Media src="/hack4impact/formerapplicationformscreenshot.png" alt="The original form: a sidebar of sections and a long checkbox list" bg="#e9e6e1" aspect="16/9" fit="contain" pad={40} frame chip="Where we started" />
      </Section>

      <Section id="research">
        <TextRow title="Both sides of the form had a problem">
          <p>
            Before opening Figma I ran <strong>contextual inquiry</strong> with current and past applicants and a stakeholder interview with the recruitment manager, so the applicant flow would not break what reviewers needed on the back end.
          </p>
          <p>
            I mapped it as a <strong>dual-lane journey</strong>, applicants on one lane and reviewers on the other, to see where the two collided. They collided at the front door: everyone signed in through the same screen and landed on the same page, whatever they came to do.
          </p>
        </TextRow>
        <Media src="/hack4impact/userflow.png" alt="Dual-lane user flow for applicants and reviewers" bg="#f3efe9" aspect="16/8" fit="contain" pad={36} chip="Dual-lane user flow" />
        <Grid>
          <ListTile
            title="Applicants"
            items={[
              { head: "No idea how long it was", body: "Unknown form length raised cognitive load and people quit partway." },
              { head: "Afraid of losing answers", body: "No autosave and no cue that the session would hold." },
              { head: "Silence after submitting", body: "No status at all, so they emailed the team to ask." },
            ]}
          />
          <ListTile
            title="Reviewers"
            items={[
              { head: "Blind to drafts", body: "No view of partial applications, so the pipeline had gaps." },
              { head: "Status by hand", body: "Every change of state meant another manual email." },
              { head: "No shared UI language", body: "Every screen was styled on its own, which slowed engineering." },
            ]}
          />
        </Grid>
        <Statement note="The finding that shaped everything else">First-timers and returning applicants were being sent to the same screen.</Statement>
      </Section>

      <Section id="process">
        <TextRow title="Discovery and delivery in the same sprint">
          <p>
            We worked <strong>Agile UX</strong>: Lean UX thinking on a Scrum cadence, with discovery and delivery running in parallel instead of one after the other. Engineers were writing code while we designed, so waiting was never an option.
          </p>
          <p>
            Every Monday the whole team met. I showed findings and prototypes, engineers flagged constraints, and a dev reviewer from Microsoft gave implementation feedback before each sprint closed. The login screen alone went through <strong>six documented iterations</strong>.
          </p>
        </TextRow>
        <Grid>
          <Media src="/hack4impact/agile-ux-framework.png" alt="Agile UX sprint structure" bg="#ffffff" aspect="4/3" fit="contain" pad={28} chip="Sprint structure" />
          <Media src="/hack4impact/login page design versions figma view screenshot.png" alt="Login screen iterations in Figma" bg="#1e1e20" aspect="4/3" fit="cover" chip="Six login iterations" />
        </Grid>
      </Section>

      <Section id="flow">
        <TextRow title="From a scroll with no end to four steps that tell you where you are">
          <p>
            I split the form into <strong>four steps</strong>, each one a single cluster of related questions. A step indicator sits on every screen, answers save as you go, and you can go back without losing anything. That is <strong>progressive disclosure</strong>: you only see what the current step needs.
          </p>
          <p>Switch between the two below. The old one never tells you the total.</p>
        </TextRow>
        <FormCompressor />
        <Media src="/hack4impact/progressindicatorscreenrec.gif" alt="The step indicator in the shipped portal" bg="#e9e6e1" aspect="16/7" fit="contain" pad={36} chip="Shipped step indicator" />
      </Section>

      <Section id="details">
        <TextRow title="Every change traces back to something we heard">
          <p>
            I fixed the front door first. Sign-in now <strong>routes by context</strong>: first-timers go straight to step one, returning applicants land on their status page, and anyone applying twice in a cycle gets a clear stop instead of a dead end halfway through. The admin login moved to its own route.
          </p>
          <p>
            Skills used to be a dense checkbox grid. I replaced it with <strong>pill multi-select</strong>, grouped and easy to tap, which matches how people think about tagging themselves.
          </p>
        </TextRow>
        <EntryRouter />
        <Grid>
          <PillPicker />
          <Media src="/hack4impact/improved version.png" alt="The redesigned My applications page" bg={BLUE} aspect="auto" className="min-h-[520px]" fit="contain" pad={40} chip="My applications" />
        </Grid>
        <TextRow title="And a status page so nobody has to email to ask">
          <p>
            Applicants kept emailing to ask whether their application had arrived. The status page shows a <strong>three-stage timeline</strong>, submitted, in review, decision, and only offers actions like downloading your application or viewing the decision when they apply.
          </p>
        </TextRow>
        <Grid>
          <Media src="/hack4impact/latestversion Status Page__active.png" alt="Status page, active" bg="#e9e6e1" aspect="4/3" fit="contain" pad={28} chip="Active" />
          <Media src="/hack4impact/latestversion Status Page__inactive.png" alt="Status page, inactive" bg="#1a1a1c" aspect="4/3" fit="contain" pad={28} chip="Inactive" />
        </Grid>
      </Section>

      <Section id="system">
        <TextRow title="One component library, so a change lands everywhere">
          <p>
            The old portal had no shared design language. I built a <strong>component library in Figma</strong>: inputs and labels, buttons, pill selects, a type scale, spacing tokens and status variants, structured so the reviewer dashboard could reuse it.
          </p>
          <p>
            It paid off in sprint three, when the dev reviewer asked for changes across eight screens. I changed one component and it carried through all of them.
          </p>
        </TextRow>
        <Media src="/hack4impact/latestversioncomponents.png" alt="Component library in Figma" bg="#f3efe9" aspect="16/8" fit="contain" pad={40} chip="Component library" />
      </Section>

      <Section id="outcome">
        <Grid cols={3}>
          <Stat value="80%" label="Less time spent navigating" />
          <Stat value="750+" label="Applicants a year" bg="#1a1a1c" />
          <Stat value="4" label="Steps, down from 33 pages" bg="#f3efe9" ink="#0c0c0d" />
        </Grid>
        <TextRow title="What I took from it">
          <p>
            <strong>IA before UI.</strong> Fixing the flow before any visual design saved us two sprints. Polishing screens on top of a broken structure would have been expensive to undo.
          </p>
          <p>
            <strong>Put engineering in the room.</strong> With a developer reviewing every Monday, constraints showed up while designing, not at handoff.
          </p>
          <p>
            <strong>A system is leverage.</strong> The component library earned back the time it took to build within two weeks.
          </p>
        </TextRow>
        <Media src="/hack4impact/team picture.png" alt="The Hack4Impact team" bg="#1a1a1c" aspect="16/9" fit="cover" chip="The team" />
      </Section>
    </CaseShell>
  );
}
