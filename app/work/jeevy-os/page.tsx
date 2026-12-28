import CaseShell, { type CaseMeta } from "@/components/case/CaseShell";
import { Grid, LinkTile, ListTile, Media, Section, Stat, Statement, TextRow } from "@/components/case/blocks";
import { GlareLadder, GloveTargets, SteelSchedule } from "@/components/case/jeevy/Interactives";

const T = "#C25E43";
const PAPER = "#f3efe9";

const meta: CaseMeta = {
  title: "Jeevy OS",
  subtitle: "Software for the hangar",
  kind: "Aerospace fabrication",
  year: "2025",
  accent: T,
  facts: [
    { label: "Role", value: "Lead product design and systems" },
    { label: "Where", value: "Cleburne, Texas" },
    { label: "Team", value: "VP Technology, engineering, shop ops" },
    { label: "Scope", value: "Six engines, one ledger" },
  ],
  next: { href: "/work/hack4impact", title: "Hack4Impact" },
};

const sections = [
  { id: "challenge", label: "Challenge" },
  { id: "floor", label: "The floor" },
  { id: "loop", label: "Closed loop" },
  { id: "system", label: "Design system" },
  { id: "governance", label: "Governance" },
  { id: "engines", label: "Deep dives" },
  { id: "outcome", label: "Outcome" },
];

const LATER = [
  { href: "/work/jeevy-os/inventory-revamp", src: "/thumbs/jeevy-inventory.webp", title: "Inventory", body: "I redesigned and built everything that happens after a fabrication shop buys something, from knowing a box is coming to handing parts out to a job, and shipped it in a month.", status: "Live" },
  { href: "/work/jeevy-os/shop-ranking", src: "/jeevy/shop-ranking/ranked-shop-picker.webp", title: "Shop Ranking", body: "I replaced picking the shops you remember with a picker, a dashboard and one shops list that show their working.", status: "In review" },
  { href: "/work/jeevy-os/telemetry", src: "/thumbs/jeevy-os.webp", title: "UX Telemetry", body: "I gave the product team its first real look at how people use the portal, without letting export-controlled data leave it.", status: "Live" },
  { href: "/work/jeevy-os/partner-network", src: "/jeevy/partner-network/new-packet-hub.webp", title: "Partner Network", body: "I redesigned how we split jobs into packets and send them to partner shops, from AND/OR shop search to PM sign-off on every offer.", status: "In staging" },
  { href: "/work/jeevy-os/my-workspace", src: "/jeevy/my-workspace/workspace-dark-overview.webp", title: "My Workspace", body: "I built a personal landing page for shop leads that routes blockers, mentions and due deliveries to the one person who needs them.", status: "Live" },
  { href: "/work/jeevy-os/bom-trees-tasking", src: "/jeevy/bom-trees-tasking/fire-tower-planning-canvas.webp", title: "BOM Trees & Work Orders", body: "I designed how a fabrication shop plans what it builds as a tree of work orders while the floor keeps working in work streams, with one gate to the kiosk.", status: "Built, not shipped" },
  { href: "/work/jeevy-os/command-center", src: "/jeevy/command-center/legacy-project-page.webp", title: "Command Center", body: "I turned a static form of project fields into a three tab command center with a live gross profit statement, after building it five times and deleting most of it.", status: "Live" },
];

const ENGINES = [
  { href: "/work/jeevy-os/shop-kiosk-feedback", src: "/thumbs/jeevy-kiosk.webp", title: "Shop-floor kiosk", body: "Six-digit PIN sign-in, break arithmetic that can't drift, and blocker notes for the person holding the torch." },
  { href: "/work/jeevy-os/blueprint-cad-manager", src: "/thumbs/jeevy-blueprint.webp", title: "Blueprint and CAD manager", body: "Scrapping my own prototype for the file-explorer model the shop lead actually uses, with in-browser 2D and 3D." },
  { href: "/work/jeevy-os/industrial-design-system", src: "/thumbs/jeevy-design-system.webp", title: "Industrial design system", body: "101 semantic tokens, a glare-proof surface ladder, and what migrating 31 production files taught me." },
  { href: "/work/jeevy-os/tasking-cpm-engine", src: "/thumbs/jeevy-tasking.webp", title: "Tasking and critical path", body: "Supplier delivery dates as hard predecessors in a forward Gantt, plus inventory pooled across projects." },
  { href: "/work/jeevy-os/deliverables-map-dashboard", src: "/thumbs/jeevy-deliverables.webp", title: "Deliverables map and dashboard", body: "Map each skid once and the tasks, milestones and cash-flow view derive from it." },
];

export default function JeevyCase() {
  return (
    <CaseShell meta={meta} sections={sections}>
      <Section id="challenge">
        <Media src="/thumbs/jeevy-os.mp4" alt="Jeevy OS in use" bg={T} aspect="16/9" chip="Jeevy OS" />
        <TextRow title="When software fails here, a welding crew stands idle">
          <p>
            For twelve weeks in Cleburne, Texas, I led product design and systems architecture for Jeevy OS, the operating system for a shop building <strong>multi-ton cryogenic process skids</strong> and launch infrastructure for a commercial space customer.
          </p>
          <p>
            Before it, the bill of materials lived in a <strong>15-tab Google Sheet</strong> tracking $800,036.25 of steel, pipe, valves and instruments. One bad edit in a formula cell could quietly distort margins on a whole build. When steel reached the dock, it went on a whiteboard the buyers in the front office never saw.
          </p>
        </TextRow>
        <Grid>
          <Stat value="$800k" label="Of material tracked in one spreadsheet" />
          <Stat value="15" label="Tabs, no change log" bg="#1a1a1c" />
        </Grid>
        <Media src="/jeevy/skid-delivery-launch-site.jpg" alt="A finished skid loaded for the run to the launch site" bg="#1a1a1c" aspect="16/9" chip="Delivery day" />
      </Section>

      <Section id="floor">
        <TextRow title="Software from quiet offices assumes clean hands">
          <p>I started on the floor, not in Figma, with the shop operations lead and the welding crew. Three things broke every assumption I had brought with me.</p>
          <p>
            <strong>Gloves.</strong> Fitters wear thick leather gauntlets, so a 20px button can&rsquo;t be hit. <strong>Glare.</strong> Metal-halide lights wash grey-on-grey interfaces into smears. <strong>Noise.</strong> Over plasma cutters nobody can shout a blocker across the bay, so it has to travel digitally.
          </p>
        </TextRow>
        <Grid>
          <Media src="/jeevy/interview-groundstaff-weld-shop.jpg" alt="Field research with the crew in the welding bays" bg="#1a1a1c" aspect="4/3" chip="Field research" />
          <Media src="/jeevy/cleburne-hangar-skid-handoff.jpg" alt="A skid handoff inside the Cleburne hangar" bg="#1a1a1c" aspect="4/3" chip="The hangar" />
        </Grid>
        <GloveTargets />
      </Section>

      <Section id="loop">
        <TextRow title="Sourcing, inventory, drawings and schedule are one physical loop">
          <p>
            Industrial software usually treats procurement as an accounting chore. I built Jeevy around one rule instead: <strong>steel dictates the schedule</strong>.
          </p>
          <p>
            In the critical path engine, verified dock dates are <strong>hard predecessors</strong>. A weld can&rsquo;t be scheduled for Tuesday if the flange arrives Thursday. Six engines feed that loop, from the ledger to the kiosk.
          </p>
        </TextRow>
        <SteelSchedule />
        <Media src="/jeevy/prod-tasking-gantt-v.webp" alt="The production Gantt with task bars held back by supplier delivery dates" bg={PAPER} aspect="1914/903" fit="contain" pad={28} chip="In production" />
      </Section>

      <Section id="system">
        <TextRow title="Design tokens that survive the shop floor">
          <p>
            I built and published the Jeevy Industrial Design System: <strong>101 semantic tokens</strong>, each tied to an ergonomic rule.
          </p>
          <p>
            Elevation comes from a <strong>monotonic surface ladder</strong>, stepped lightness instead of shadows, because shadows vanish under glare. Buttons look 28px tall in dense tables but answer inside an invisible <strong>44px hit area</strong>. And terracotta is a scalpel: one primary action per surface.
          </p>
        </TextRow>
        <Grid>
          <GlareLadder />
          <Stat value="101" label="Semantic tokens" bg={PAPER} ink="#0c0c0d" />
        </Grid>
        <Media src="/jeevy/ds-button-matrix.webp" alt="Every token-bound button variant and state in Figma" bg="#ffffff" aspect="1920/812" fit="contain" pad={24} chip="750 button variants" />
        <Grid cols={3}>
          <Media src="/jeevy/ds-input-set.webp" alt="Input set" bg={PAPER} aspect="1/1" fit="contain" pad={20} chip="Inputs" />
          <Media src="/jeevy/ds-indicator-set.webp" alt="Indicator set" bg="#1a1a1c" aspect="1/1" fit="contain" pad={20} chip="Indicators" />
          <Media src="/jeevy/ds-compliance-panel.webp" alt="Compliance panel" bg={PAPER} aspect="1/1" fit="contain" pad={20} chip="Compliance" />
        </Grid>
      </Section>

      <Section id="governance">
        <TextRow title="A governance model, not a set of screens">
          <p>
            The floor optimizes for throughput, procurement for price and lead time, and engineering answers to the customer&rsquo;s revision-controlled drawings. Each kept its own version of the truth, and money leaked through the gaps.
          </p>
          <p>
            The <strong>deliverables map</strong> connects them. A manager maps each skid once, and tasks, milestones and material allocations derive from that one structure, so the BOM the dock receives against is the one engineering revised and procurement priced.
          </p>
        </TextRow>
        <Grid>
          <ListTile
            title="Decisions"
            items={[
              { head: "One BOM revision, everywhere", body: "A partner shop lost $50,000 working from mismatched BOM files. Here every team reads the same ledger." },
              { head: "Milestones are not tasks", body: "Customers see “70% done on skid 1 piping”. The shop sees “weld 4 of this spool”. The model keeps them apart." },
              { head: "Deploy per workstream", body: "Updating skid 2 never interrupts a welder signed in on skid 1." },
            ]}
          />
          <ListTile
            title="Margin controls"
            items={[
              { head: "Spend gate in the schema", body: "Over $1,000 needs approval, enforced by a PostgreSQL check constraint, not a UI rule. Unapproved spend went to zero." },
              { head: "Auditable sourcing", body: "BOM to RFQ in under 12 minutes instead of about 48 hours, with every movement in an append-only ledger." },
              { head: "Capital in transit, visible", body: "The dashboard follows material from ordered to received to signed off." },
            ]}
          />
        </Grid>
        <Media src="/jeevy/dm-deliverables-map.webp" alt="The deliverables map canvas" bg={PAPER} aspect="16/9" fit="contain" pad={28} chip="Deliverables map" />
        <Statement bg={PAPER} ink="#0c0c0d" note="What the build kept teaching me">A sleek modal can&rsquo;t fix a broken schema.</Statement>
      </Section>

      <Section id="engines">
        <TextRow title="The first engines, each its own deep dive">
          <p>Each engine has a full write-up with the research, the trade-offs and the screens. Start anywhere.</p>
        </TextRow>
        <Grid cols={3}>
          {ENGINES.map((e) => (
            <LinkTile key={e.href} {...e} />
          ))}
        </Grid>
        <TextRow title="What I&rsquo;ve built since">
          <p>
            The platform kept growing after the first six engines: an inventory counter, a partner network for outsourcing work, telemetry so we decide from evidence, and a personal workspace for everyone on the floor. Newest first, and each one says plainly whether it is <strong>live, in review or not shipped</strong>.
          </p>
        </TextRow>
        <Grid cols={3}>
          {LATER.map((e) => (
            <LinkTile key={e.href} href={e.href} src={e.src} title={e.title} body={e.body} tag={e.status} />
          ))}
        </Grid>
      </Section>

      <Section id="outcome">
        <Grid cols={3}>
          <Stat value="273" label="Jobs run through it, 73 of them invoiced" />
          <Stat value="$3.84M" label="Of material ordered on the active jobs" bg="#1a1a1c" />
          <Stat value="114" label="Vendors in one directory instead of inboxes" bg={PAPER} ink="#0c0c0d" />
        </Grid>
        <Grid cols={3}>
          <Stat value="$283K" label="Of work outsourced to partner shops on 12 jobs" bg="#1a1a1c" />
          <Stat value="58" label="Bids sent in by 24 people at partner shops" bg={PAPER} ink="#0c0c0d" />
          <Stat value="364" label="Signed-in people since September, outside our test accounts" />
        </Grid>
        <TextRow title="What a second plant taught me">
          <p>
            Rolling Jeevy out to a partner plant was the real test. Their shop leads didn&rsquo;t want custom forks, they wanted clarity, and columns they could add themselves gave them room without a schema change.
          </p>
          <p>
            Enterprise design is systems architecture. When database constraints and shop-floor constraints move to the same rhythm, software stops being overhead and starts multiplying what the crew can do.
          </p>
        </TextRow>
        <Media src="/jeevy/team-onsite-cleburne.jpg" alt="Pradeep on site in Cleburne with the VP of Technology and an engineer" bg="#1a1a1c" aspect="16/10" chip="On site in Cleburne" />
      </Section>
    </CaseShell>
  );
}
