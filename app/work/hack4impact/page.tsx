import CaseShell, { type CaseMeta } from "@/components/case/CaseShell";
import { Grid, ListTile, Media, Section, Stat, Summary, TextRow } from "@/components/case/blocks";
import { EntryRouter, FormCompressor, PillPicker } from "@/components/case/hack4impact/Interactives";

const BLUE = "#3651e6";
const INK = "#141216";
const CARD = "#e9e3d9";
const PAPER = "#fbf9f5";

const meta: CaseMeta = {
  title: "Hack4Impact",
  subtitle: "An application portal that tells you where you are",
  kind: "Nonprofit tech",
  year: "2025",
  accent: BLUE,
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

export default function Hack4ImpactCase() {
  return (
    <CaseShell meta={meta} sections={sections}>
      <Section id="overview">
        <Media src="/hack4impact/latestversionview.gif" alt="The redesigned Hack4Impact application portal" bg={BLUE} aspect="16/9" fit="contain" pad={48} frame chip="The new portal" />
        <Summary
          outcome="I turned a 33-page application form into four steps with saved progress and a status page. It is live for the 750+ people who apply each year."
          items={[
            { label: "Company", value: "Hack4Impact UMD, a student nonprofit that builds software for nonprofits" },
            { label: "Role", value: "UX researcher and designer" },
            { label: "I owned", value: "Research, the applicant flow, sign-in routing, the status page and the component library" },
            { label: "Team", value: "Product managers, tech leads, engineers, designers, a developer reviewer from Microsoft" },
            { label: "Timeline", value: "Nov 2024 to May 2025" },
            { label: "Platforms", value: "Web" },
          ]}
        />
        <Grid cols={3}>
          <Stat value="33 → 4" label="Pages in the old form, steps in the new one" />
          <Stat value="750+" label="Applications a year go through it" bg={INK} />
          <Stat value="6" label="Versions of the sign-in screen before it worked" bg={PAPER} ink="#0c0c0d" />
        </Grid>
      </Section>

      <Section id="problem">
        <TextRow title="Applicants could not tell how long the form was or whether it had saved">
          <p>
            Hack4Impact UMD recruits from <strong>750+ applications a year</strong>. Each one went through a single form spread over 33 pages. There was no progress indicator, no autosave and no status after submitting. Applicants emailed the team to ask whether anything had arrived.
          </p>
          <p>
            Reviewers had the other half of the problem. They could not see drafts, and every change of status meant a manual email. On the first screen, an admin login sat next to the apply button. Applicants kept treating it as a step. My heuristic evaluation kept landing on one violation: <strong>visibility of system status</strong>.
          </p>
        </TextRow>
        <Media src="/hack4impact/formerapplicationformscreenshot.png" alt="The original form: a sidebar of sections and a long checkbox list" bg="#e9e6e1" aspect="16/9" fit="contain" pad={40} frame chip="Before: 33 pages, no progress" />
      </Section>

      <Section id="constraints">
        <TextRow title="We designed while engineers were already building">
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Parallel sprints.</strong> Discovery and delivery ran in the same Scrum sprint. Engineers were writing code while we designed.</li>
            <li><strong>Two audiences, one front door.</strong> Applicants and reviewers signed in on the same screen and landed on the same page.</li>
            <li><strong>A live back end.</strong> The recruitment manager needed the reviewer side to keep working through the redesign.</li>
            <li><strong>No shared UI language.</strong> Every screen had been styled on its own, which slowed engineering.</li>
          </ul>
          <p>Every Monday the whole team met. I showed findings and prototypes, engineers flagged constraints, and the developer reviewer gave feedback before each sprint closed.</p>
        </TextRow>
        <Media src="/hack4impact/userflow.png" alt="Dual-lane user flow for applicants and reviewers" bg={PAPER} aspect="16/8" fit="contain" pad={36} chip="Applicants and reviewers, mapped side by side" />
      </Section>

      <Section id="decisions">
        <TextRow title="I split the form into four steps that save as you go">
          <p>
            Each step holds one cluster of related questions. A step indicator sits on every screen, answers save automatically, and going back loses nothing. The trade-off is more screens to build than one long page.
          </p>
          <p>
            Skills used to be a dense checkbox grid. I replaced it with grouped pills that are easier to scan and tap. Switch between the two forms below. The old one never tells you the total.
          </p>
        </TextRow>
        <FormCompressor />
        <Grid>
          <PillPicker />
          <Media src="/hack4impact/progressindicatorscreenrec.gif" alt="The step indicator in the shipped portal" bg="#e9e6e1" aspect="auto" className="min-h-[520px]" fit="contain" pad={36} chip="Shipped step indicator" />
        </Grid>

        <TextRow title="I made sign-in route people by what they came to do">
          <p>
            Contextual inquiry with current and past applicants found one root cause. First-timers and returning applicants were sent to the same screen. Now first-timers go straight to step one. Returning applicants land on their status page. Anyone applying twice in a cycle gets a clear stop, not a dead end halfway through.
          </p>
          <p>The admin login moved to its own route. It is no longer mistaken for step zero.</p>
        </TextRow>
        <EntryRouter />
        <Media src="/hack4impact/login page design versions figma view screenshot.png" alt="Sign-in screen iterations in Figma" bg="#1e1e20" aspect="16/9" fit="cover" chip="Six sign-in iterations" />

        <TextRow title="I gave applicants a status page so they stop emailing to ask">
          <p>
            The status page shows a three-stage timeline: submitted, in review, decision. Actions like downloading your application or viewing the decision appear only when they apply. Applicants get an answer without having to write in.
          </p>
        </TextRow>
        <Grid>
          <Media src="/hack4impact/latestversion Status Page__active.png" alt="Status page, active" bg="#e9e6e1" aspect="4/3" fit="contain" pad={28} chip="Status, active" />
          <Media src="/hack4impact/latestversion Status Page__inactive.png" alt="Status page, inactive" bg={CARD} aspect="4/3" fit="contain" pad={28} chip="Status, inactive" />
        </Grid>
      </Section>

      <Section id="product">
        <TextRow title="The portal runs on one component library">
          <p>
            I built the library in Figma: inputs and labels, buttons, pill selects, a type scale, spacing tokens and status variants. The reviewer dashboard can reuse it. In sprint three, the developer reviewer asked for changes across eight screens. I changed one component and it carried through all of them.
          </p>
        </TextRow>
        <Media src="/hack4impact/improved version.png" alt="The redesigned My applications page" bg={BLUE} aspect="16/10" fit="contain" pad={40} chip="My applications" />
        <Media src="/hack4impact/latestversioncomponents.png" alt="Component library in Figma" bg={PAPER} aspect="16/8" fit="contain" pad={40} chip="Component library" />
      </Section>

      <Section id="results">
        <TextRow title="The new portal is live, and completion was not measured">
          <p>
            The redesign shipped to production and now takes every application, <strong>750+ a year</strong>. Applicants see four steps instead of 33 pages, their progress saves, and their status is on a page instead of in an inbox.
          </p>
          <p>
            I do not have a before-and-after completion rate, so I will not claim one. That is the first number I would add.
          </p>
        </TextRow>
      </Section>

      <Section id="reflection">
        <TextRow title="Fixing the structure first was the right call">
          <p>
            I settled the flow before any visual design. Polishing screens on a broken structure would have been expensive to undo. Having a developer in the room every Monday meant constraints arrived while designing, not at handoff.
          </p>
          <p>
            What I would change: add analytics at launch, so the result is a number and not a description. Next, I would bring the reviewer dashboard onto the same library.
          </p>
        </TextRow>
        <ListTile
          title="Still open"
          bg={INK}
          items={[
            { head: "Completion data", body: "Not measured yet. The first metric to add." },
            { head: "Reviewer dashboard", body: "The component library is built to cover it." },
          ]}
        />
        <Media src="/hack4impact/team picture.png" alt="The Hack4Impact team" bg={CARD} aspect="16/9" fit="cover" chip="The team" />
      </Section>
    </CaseShell>
  );
}
