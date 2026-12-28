import CaseShell, { type CaseMeta } from "@/components/case/CaseShell";
import { Grid, LinkTile, ListTile, Media, Section, Stat, Summary, TextRow } from "@/components/case/blocks";
import { GlareLadder, GloveTargets, SteelSchedule } from "@/components/case/jeevy/Interactives";

const T = "#C25E43";
const PAPER = "#f3efe9";
const INK = "#1a1a1c";

const meta: CaseMeta = {
  title: "Jeevy OS",
  subtitle: "The system a fabrication shop runs on",
  kind: "Aerospace fabrication",
  year: "2025 to now",
  accent: T,
  facts: [],
  next: { href: "/work/tgi", title: "TGI" },
};

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "constraints", label: "Constraints" },
  { id: "decisions", label: "Decisions" },
  { id: "product", label: "The product" },
  { id: "results", label: "Results" },
  { id: "deep-dives", label: "Deep dives" },
  { id: "reflection", label: "Reflection" },
];

const STORIES = [
  { href: "/work/jeevy-os/inventory-revamp", src: "/thumbs/jeevy-inventory.webp", title: "Inventory", body: "Everything after a purchase order, from the box arriving to parts going out to a job. Designed, built and shipped in a month.", status: "Live" },
  { href: "/work/jeevy-os/partner-network", src: "/jeevy/partner-network/new-packet-hub.webp", title: "Partner Network", body: "How we split a job into packets and send them to partner shops. $283K of work has gone out this way.", status: "In staging" },
  { href: "/work/jeevy-os/shop-ranking", src: "/jeevy/shop-ranking/ranked-shop-picker.webp", title: "Shop Ranking", body: "A shop picker that shows why each shop ranks where it does, instead of picking the shops you remember.", status: "In review" },
  { href: "/work/jeevy-os/my-workspace", src: "/jeevy/my-workspace/workspace-dark-overview.webp", title: "My Workspace", body: "One landing page per person that routes blockers, mentions and due deliveries to the one who needs them.", status: "Live" },
  { href: "/work/jeevy-os/command-center", src: "/jeevy/command-center/financials-pnl-dark.webp", title: "Command Center", body: "A project page with a live gross profit statement. I built it five times and deleted most of it.", status: "Live" },
  { href: "/work/jeevy-os/bom-trees-tasking", src: "/jeevy/bom-trees-tasking/fire-tower-planning-canvas.webp", title: "BOM Trees and Work Orders", body: "Planning a build as a tree of work orders while the floor keeps working in work streams.", status: "Built, not shipped" },
  { href: "/work/jeevy-os/telemetry", src: "/thumbs/jeevy-os.webp", title: "UX Telemetry", body: "The team's first real view of how people use the portal, without export-controlled data leaving it.", status: "Live" },
];

export default function JeevyCase() {
  return (
    <CaseShell meta={meta} sections={sections}>
      <Section id="overview">
        <Media src="/thumbs/jeevy-os.mp4" alt="Jeevy OS in use" bg={T} aspect="16/9" chip="Jeevy OS" />
        <Summary
          outcome="I designed the system a $6.8M aerospace fabrication shop now runs its jobs, purchasing and partner work on."
          items={[
            { label: "Company", value: "Jeevy, Cleburne, Texas" },
            { label: "Role", value: "Lead product designer, design and front end" },
            { label: "I owned", value: "Product design, the design system, inventory, outsourcing and workspace" },
            { label: "Team", value: "VP of Technology, engineers, shop operations lead" },
            { label: "Timeline", value: "2025 to now" },
            { label: "Platforms", value: "Web app and shop-floor kiosk" },
          ]}
        />
        <Grid cols={3}>
          <Stat value="$6.8M" label="Contract value on the 91 active jobs it runs" />
          <Stat value="$3.84M" label="Of material ordered through it on those jobs" bg={INK} />
          <Stat value="273" label="Jobs since launch, 73 of them invoiced" bg={PAPER} ink="#0c0c0d" />
        </Grid>
      </Section>

      <Section id="problem">
        <TextRow title="The shop ran $800k of material from a spreadsheet and a whiteboard">
          <p>
            Jeevy builds multi-ton cryogenic skids and launch infrastructure for a commercial launch customer. When I joined, the bill of materials lived in a <strong>15-tab Google Sheet tracking $800,036.25</strong> of steel, pipe and valves.
          </p>
          <p>
            Deliveries went on a whiteboard the buyers never saw. One bad edit in a formula cell could change the margin on a whole build, and nobody would know until the invoice.
          </p>
        </TextRow>
        <Media src="/jeevy/mat-legacy-quote-sheet.webp" alt="The 15-tab bill of materials spreadsheet the shop ran on before Jeevy" bg={PAPER} aspect="1894/981" fit="contain" pad={24} chip="Before: the $800k spreadsheet" />
      </Section>

      <Section id="constraints">
        <TextRow title="Office software breaks on a fabrication floor">
          <p>I started on the floor with the shop operations lead and the welding crew, not in Figma. Four constraints shaped everything after that.</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>Gloves.</strong> Fitters wear leather gauntlets. A 20px button cannot be hit.</li>
            <li><strong>Glare.</strong> Metal-halide lights wash grey-on-grey screens out.</li>
            <li><strong>Noise.</strong> Nobody can shout a blocker over a plasma cutter, so it has to travel in the app.</li>
            <li><strong>Live jobs.</strong> The shop could not stop to migrate. Every release had to land mid-build.</li>
          </ul>
        </TextRow>
        <Grid>
          <Media src="/jeevy/interview-groundstaff-weld-shop.jpg" alt="Field research with the crew in the welding bays" bg={INK} aspect="4/3" chip="Field research" />
          <Media src="/jeevy/cleburne-hangar-skid-handoff.jpg" alt="A skid handoff inside the Cleburne hangar" bg={INK} aspect="4/3" chip="The hangar" />
        </Grid>
      </Section>

      <Section id="decisions">
        <TextRow title="I made supplier delivery dates hard limits on the schedule">
          <p>
            Most shop software treats purchasing as accounting. I tied it to the schedule instead: a weld cannot be planned for Tuesday if its flange arrives Thursday.
          </p>
          <p>
            The trade-off is that plans look later on day one. They also stop being wrong, which the shop lead cared about more.
          </p>
        </TextRow>
        <SteelSchedule />

        <TextRow title="I put the $1,000 sign-off in the database, not on the screen">
          <p>
            Any purchase order over $1,000 needs a manager&rsquo;s approval. I enforced it on the server, so no screen, script or rushed buyer can skip it. Shops can set their own limit from $250 to $10,000.
          </p>
          <p>
            It is slower to change than a UI rule. That is the point.
          </p>
        </TextRow>
        <Media src="/jeevy/inventory-revamp/new-po.mp4" alt="Raising a purchase order in the current Jeevy design" bg={INK} aspect="16/9" fit="contain" chip="Raising a PO" />

        <TextRow title="I designed for gloves and glare before I designed screens">
          <p>
            The Jeevy design system has <strong>101 semantic tokens</strong>, each tied to a floor rule. Depth comes from stepped surface lightness instead of shadows, because shadows vanish under glare.
          </p>
          <p>
            Buttons look 28px tall in dense tables but answer inside a <strong>44px hit area</strong>. Terracotta is reserved for one primary action per screen.
          </p>
        </TextRow>
        <Grid>
          <GloveTargets />
          <GlareLadder />
        </Grid>
        <Media src="/jeevy/ds-v11/surface-ladder-status-tints.webp" alt="The surface ladder and status tints in the current design system" bg={INK} aspect="1600/930" fit="contain" pad={20} chip="Surface ladder" />
      </Section>

      <Section id="product">
        <TextRow title="What the shop uses today">
          <p>Every screen below is the current design in production or staging.</p>
        </TextRow>
        <Media src="/jeevy/inventory-revamp/receive-before-after.webp" alt="Receiving a delivery, before and after the inventory redesign" bg={PAPER} aspect="1920/780" fit="contain" pad={20} chip="Receiving, before and after" />
        <Grid>
          <Media src="/jeevy/partner-network/pm-review-offer-held.webp" alt="A project manager reviewing a partner shop's offer" bg={INK} aspect="16/10" fit="contain" pad={16} chip="Partner offers" />
          <Media src="/jeevy/shop-ranking/ranked-shop-picker.webp" alt="The ranked partner shop picker" bg={INK} aspect="16/10" fit="contain" pad={16} chip="Shop ranking" />
        </Grid>
        <Grid>
          <Media src="/jeevy/command-center/financials-pnl-dark.webp" alt="A project's live gross profit statement" bg={INK} aspect="16/10" fit="contain" pad={16} chip="Live job P&L" />
          <Media src="/jeevy/inventory-revamp/to-buy-by-vendor.webp" alt="Parts to buy, grouped by vendor" bg={PAPER} aspect="16/10" fit="contain" pad={16} chip="To buy, by vendor" />
        </Grid>
        <Media src="/jeevy/my-workspace/workspace-dark-overview.webp" alt="My Workspace, the personal landing page" bg={INK} aspect="1810/611" fit="contain" pad={16} chip="My Workspace" />
      </Section>

      <Section id="results">
        <TextRow title="Partner shops now bid on our overflow work">
          <p>
            When the floor is full, we split a job into packets and send them to partner shops. <strong>$283K of work</strong> has gone out that way on 12 active jobs. In a sample of 11 of those jobs, 12 packets were awarded to 9 different shops.
          </p>
          <p>
            Since September, <strong>364 people</strong> from 175 email domains have signed in, not counting our test accounts. The new inventory went live on Dec 13, so its first real read is in January. I will publish it then, whichever way it goes.
          </p>
        </TextRow>
        <Grid cols={3}>
          <Stat value="$283K" label="Of work sent to partner shops on 12 jobs" bg={INK} />
          <Stat value="58" label="Bids back from 24 people at partner shops" bg={PAPER} ink="#0c0c0d" />
          <Stat value="114" label="Vendors in one directory instead of inboxes" />
        </Grid>
      </Section>

      <Section id="deep-dives">
        <TextRow title="Each part has its own case study">
          <p>Newest first. Each one says plainly whether it is live, in review or not shipped.</p>
        </TextRow>
        <Grid cols={3}>
          {STORIES.map((e) => (
            <LinkTile key={e.href} href={e.href} src={e.src} title={e.title} body={e.body} tag={e.status} />
          ))}
        </Grid>
      </Section>

      <Section id="reflection">
        <TextRow title="What I would do differently">
          <p>
            Part of what broke inventory later was mine. In the summer I put item details, order history, quotes, the PO view and the catalog into one 360px panel. It went live early, nobody owned the whole flow, and about 100 commits later it had many ways in and no clear path through. Now every flow I ship has one owner before it goes live.
          </p>
          <p>
            Rolling out to a second plant taught me the rest. Their leads did not want custom features. They wanted columns they could add themselves, without a schema change.
          </p>
        </TextRow>
        <ListTile
          title="Still open"
          bg={INK}
          items={[
            { head: "Inventory adoption", body: "Live since Dec 13. The 30-day read is due around Jan 12." },
            { head: "Partner Network", body: "The redesign is in staging, not yet released." },
            { head: "BOM trees", body: "Built and tested, waiting on the shop's planning process." },
          ]}
        />
        <Media src="/jeevy/team-onsite-cleburne.jpg" alt="Pradeep on site in Cleburne with the VP of Technology and an engineer" bg={INK} aspect="16/10" chip="On site in Cleburne" />
      </Section>
    </CaseShell>
  );
}
