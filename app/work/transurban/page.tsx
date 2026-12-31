import CaseShell, { type CaseMeta } from "@/components/case/CaseShell";
import { Grid, ListTile, Media, Section, Stat, Summary, TextRow } from "@/components/case/blocks";

const T = "#4F46E5";
const PAPER = "#fbf9f5";
const INK = "#141216";
const CARD = "#e9e3d9";

const meta: CaseMeta = {
  title: "Transurban Express Lanes",
  subtitle: "Usability research on toll payment, signage and accounts",
  kind: "UX research · Usabilathon",
  year: "Usabilathon",
  accent: T,
  facts: [],
  next: { href: "/work/terps-esports", title: "Terps Esports" },
};

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "constraints", label: "Constraints" },
  { id: "decisions", label: "Decisions" },
  { id: "findings", label: "Findings" },
  { id: "results", label: "Results" },
  { id: "reflection", label: "Reflection" },
];

export default function TransurbanCase() {
  return (
    <CaseShell meta={meta} sections={sections}>
      <Section id="overview">
        <Media src="/transurban/payment_prototype.gif" alt="The payment flow prototype tested in the usability sessions" bg={PAPER} aspect="800/384" fit="contain" pad={24} chip="Payment flow under test" />
        <Summary
          outcome="I led a mixed-methods study of the Express Lanes experience on site in Virginia and presented four ranked fixes to Transurban's product and policy team."
          items={[
            { label: "Company", value: "E-ZPass and Transurban, Usabilathon challenge" },
            { label: "Role", value: "Lead UX researcher" },
            { label: "I owned", value: "Study design, interviews, usability testing, synthesis and the stakeholder presentation" },
            { label: "Team", value: "A small Usabilathon research team" },
            { label: "Timeline", value: "One in-house engagement at Transurban's Virginia offices" },
            { label: "Platforms", value: "Account portal, road signage, letters and the transponder kit" },
          ]}
        />
        <Grid cols={3}>
          <Stat value="127" label="Express Lane users surveyed" />
          <Stat value="8" label="In-depth interviews" bg={INK} />
          <Stat value="4" label="Problems found, each with a ranked fix" bg={PAPER} ink="#0c0c0d" />
        </Grid>
      </Section>

      <Section id="problem">
        <TextRow title="Drivers were paying penalties for a system they could not read">
          <p>
            Transurban runs the Express Lanes in Northern Virginia. Drivers who miss an HOV entry or mount a transponder badly get a penalty letter. Unpaid letters hurt collections and push people off the lanes.
          </p>
          <p>
            For the driver, the trouble starts well before the letter. Signs pack several cues into one panel at highway speed. The account portal gives every function the same weight. The install sheet never says where on the windshield the transponder goes.
          </p>
        </TextRow>
        <Media src="/transurban/clutteredoldviewtransurban.png" alt="The existing account portal with every function at equal visual weight" bg={PAPER} aspect="1885/859" fit="contain" pad={24} chip="Before: the account portal" />
      </Section>

      <Section id="constraints">
        <TextRow title="Half the product was not on a screen">
          <p>The brief covered the whole trip, from the first sign to the last statement. That made it hard in four ways.</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Physical touchpoints.</strong> Signs, letters and a plastic transponder sat alongside the web portal.</li>
            <li><strong>Speed.</strong> A sign is read at 65mph. Nobody can think aloud about it at the decision point.</li>
            <li><strong>One engagement.</strong> We had a fixed window on site, so interview time had to be spent on the right topics.</li>
            <li><strong>A policy audience.</strong> Findings went to a product and policy team who think in collections and retention, not heuristics.</li>
          </ul>
        </TextRow>
        <Media src="/transurban/researchplanonboard1.png" alt="The research plan on a whiteboard at the Transurban office on day one" bg={CARD} aspect="4/3" chip="Day one research plan" />
      </Section>

      <Section id="decisions">
        <TextRow title="I ran the survey first so interviews went where the pain was">
          <p>
            The survey reached <strong>127 Express Lane users</strong> across the corridor. It asked how often they drive the lanes, what goes wrong and how they rate it. I used the answers to pick interview topics and to recruit commuters, occasional drivers and first-timers.
          </p>
          <p>
            The trade-off was less room for surprises in the interviews. In return, eight sessions went to the problems most people had, instead of the ones I guessed.
          </p>
        </TextRow>
        <Media src="/transurban/affinitymapping on board.png" alt="Affinity map built from 8 interviews and 127 survey responses" bg={CARD} aspect="4/3" chip="Affinity map" />

        <TextRow title="I treated the letters, signs and install sheet as test material">
          <p>
            Being on site meant we could hold the real penalty letter, the real invoice and the real transponder. I audited each one alongside the portal, using Nielsen&rsquo;s heuristics and plain-language standards.
          </p>
          <p>
            Several participants said they left penalty letters unopened. That one behaviour explained more about collections than anything in the portal did.
          </p>
        </TextRow>
        <Grid>
          <Media src="/transurban/physicallettersentbytransurbantopenaltyusers.png" alt="The penalty letter sent to drivers" bg={PAPER} aspect="691/347" fit="contain" pad={20} chip="Penalty letter" />
          <Media src="/transurban/preventfinessignageonroads.png" alt="HOV enforcement signage on the road" bg={PAPER} aspect="691/347" fit="contain" pad={20} chip="HOV enforcement signs" />
        </Grid>
        <Grid>
          <Media src="/transurban/instructionsonwheretoputtheexpass.png" alt="The transponder placement guide shipped with the kit" bg={PAPER} aspect="666/382" fit="contain" pad={20} chip="Install guide" />
          <Media src="/transurban/physicalletterinvoicesentbytransurbantopenaltyusers.png" alt="The invoice sent with a penalty" bg={PAPER} aspect="666/382" fit="contain" pad={20} chip="Penalty invoice" />
        </Grid>

        <TextRow title="I paired every finding with a standard score">
          <p>
            After each think-aloud session, participants filled in the <strong>System Usability Scale</strong> and the <strong>User Experience Questionnaire</strong> while the tasks were fresh. I also timed each task and matched slow ones to what people were saying at that moment.
          </p>
          <p>
            Interviews tell you something is confusing. A SUS score, read against the average of 68, tells a policy team how confusing, in a unit they can compare.
          </p>
        </TextRow>
        <Grid cols={3}>
          <Media src="/transurban/systemusabilityscale.png" alt="System Usability Scale results" bg={PAPER} aspect="752/452" fit="contain" pad={12} chip="SUS" />
          <Media src="/transurban/User Experience Questionnaire (UEQ) Results.png" alt="User Experience Questionnaire results across six dimensions" bg={PAPER} aspect="752/452" fit="contain" pad={12} chip="UEQ" />
          <Media src="/transurban/timeontask.png" alt="Time on task for each usability scenario" bg={PAPER} aspect="752/452" fit="contain" pad={12} chip="Time on task" />
        </Grid>
      </Section>

      <Section id="findings">
        <TextRow title="Every problem traced back to how Transurban files its own data">
          <p>
            The four problems looked unrelated. They shared one cause. Signs, letters, the portal and the install guide all followed Transurban&rsquo;s internal categories, not how a driver decides at 65mph.
          </p>
        </TextRow>
        <ListTile
          title="Findings and the fix I recommended for each"
          bg={INK}
          items={[
            { head: "HOV signs caused lane confusion", body: "Show one decision cue per sign across the approach, in high-contrast colour that matches E-ZPass branding." },
            { head: "Penalty letters caused avoidance", body: "Lead with a single step to resolve it. Move fees and payment details to a separate touchpoint." },
            { head: "The portal hid routine tasks", body: "Put balance, add funds and recent trips at the top. Move statements and transponder settings one level down." },
            { head: "Transponders were mounted in the wrong place", body: "Replace the text sheet with windshield drawings that mark the metal band and mirror housing, plus a QR link to a short video." },
          ]}
        />
        <Grid>
          <Media src="/transurban/bettertransponderdesign.png" alt="My recommended transponder placement guide" bg={PAPER} aspect="665/383" fit="contain" pad={20} chip="Recommended install guide" />
          <Media src="/transurban/megivingpresentationtostakeholders.jpeg" alt="Presenting findings to the Transurban team in Virginia" bg={CARD} aspect="665/383" chip="Presenting in Virginia" />
        </Grid>
      </Section>

      <Section id="results">
        <TextRow title="The output was a ranked plan, not a shipped change">
          <p>
            I presented in person to Transurban&rsquo;s product and policy team. Each finding was tied to a business measure they already track: collections, retention or support volume. Fixes were ranked by how many people hit the problem, how badly it broke the task and how easy it was to change.
          </p>
          <p>
            I do not know which fixes Transurban adopted. There is no before and after data, so I am not claiming any.
          </p>
        </TextRow>
      </Section>

      <Section id="reflection">
        <TextRow title="What I would do differently">
          <p>
            The materials were the best data we had. A penalty letter on the table said more than an hour of interview notes. Next time I would ask for read-failure logs from the gantries and the unopened-letter rate, so the findings had Transurban&rsquo;s own numbers behind them. I would also test a rewritten letter before presenting, not only describe one.
          </p>
        </TextRow>
        <Media src="/transurban/teampicture.png" alt="The Usabilathon team at Transurban's Virginia offices" bg={CARD} aspect="4/3" chip="The Usabilathon team" />
      </Section>
    </CaseShell>
  );
}
