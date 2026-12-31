import CaseShell, { type CaseMeta } from "@/components/case/CaseShell";
import { Chip, Grid, ListTile, Media, Section, Stat, Summary, TextRow } from "@/components/case/blocks";

const RED = "#E21833";
const GOLD = "#FFD200";
const INK = "#141216";
const CARD = "#e9e3d9";
const PAPER = "#fbf9f5";

const meta: CaseMeta = {
  title: "Terps Esports",
  subtitle: "Brand, graphics and film for Maryland's esports program",
  kind: "Creative direction · University of Maryland",
  year: "2024 to now",
  accent: RED,
  facts: [],
  next: { href: "/work/workflow", title: "Workflow" },
};

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "constraints", label: "Constraints" },
  { id: "decisions", label: "Decisions" },
  { id: "work", label: "The work" },
  { id: "results", label: "Results" },
  { id: "reflection", label: "Reflection" },
];

/** A rounded frame for a YouTube video or a Google Slides deck. */
function Embed({ src, title, chip, aspect = "16/9" }: { src: string; title: string; chip?: string; aspect?: string }) {
  return (
    <div className="relative overflow-hidden rounded-[12px]" style={{ background: INK, aspectRatio: aspect }}>
      <iframe src={src} title={title} className="absolute inset-0 h-full w-full" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" />
      {chip && <Chip className="pointer-events-none absolute left-4 top-4">{chip}</Chip>}
    </div>
  );
}

export default function TerpsEsportsCase() {
  return (
    <CaseShell meta={meta} sections={sections}>
      <Section id="overview">
        <Media src="/Esports/displaygif.gif" alt="Terps Esports game day graphics and crew" bg={CARD} aspect="3/2" chip="Terps Esports" />
        <Summary
          outcome="I turned Terps Esports from one-off match graphics into one brand, and directed a green-screen intro film for the Co-Ed Valorant team."
          items={[
            { label: "Company", value: "Terps Esports, University of Maryland" },
            { label: "Role", value: "Graphic designer, video director and content strategist" },
            { label: "I owned", value: "Game day graphics, the Co-Ed Valorant intro film, newsletters and social content" },
            { label: "Team", value: "Head coach, creative director, a videographer and the players" },
            { label: "Timeline", value: "November 2024 to now" },
            { label: "Platforms", value: "Social, YouTube and MailChimp" },
          ]}
        />
        <Grid cols={3}>
          <Stat value="1" label="Cold message to the head coach that started it" />
          <Stat value="6 hrs" label="On green screen for the intro film shoot" bg={INK} />
          <Stat value="0" label="AI-generated images, by rule" bg={GOLD} ink="#1a1400" />
        </Grid>
      </Section>

      <Section id="problem">
        <TextRow title="The program had graphics but no brand">
          <p>
            Terps Esports fields rosters across many games. Each match needed its own thumbnail and hype post, and each one was made on its own. Nothing tied them together.
          </p>
          <p>
            Fans, alumni and donors saw a stream of posts with no shared look. The team photos were static and looked the same from season to season. The creative director put the question plainly: what makes Terps Esports recognisable at a glance?
          </p>
        </TextRow>
        <Media src="/Esports/Val UMD COach Interview thumbnail.png" alt="An early game day thumbnail for the Valorant team" bg={CARD} aspect="16/9" chip="An early match graphic" />
      </Section>

      <Section id="constraints">
        <TextRow title="Student budgets, college schedules and a strict brand book">
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>No AI imagery.</strong> Every piece was built by hand in Photoshop and Illustrator.</li>
            <li><strong>UMD brand colours only.</strong> Terrapin Red, Maryland Gold, black and white.</li>
            <li><strong>Coach sign-off.</strong> Every design went through coaches and team managers before it went out.</li>
            <li><strong>Student time.</strong> Players had classes, so shoots had to fit their schedules, not mine.</li>
          </ul>
        </TextRow>
      </Section>

      <Section id="decisions">
        <TextRow title="I asked the head coach for the job before there was one">
          <p>
            In November 2024 I sent the head coach a cold message with no introduction. He agreed to an interview, and I came with a plan for the program&rsquo;s visual identity. I started on game day graphics right away.
          </p>
          <p>
            Learning the rosters, the games and the culture came second. The first deadline was the next match.
          </p>
        </TextRow>
        <Grid>
          <Media src="/Esports/valorant premier 2_1.5x_2x.jpg" alt="Valorant Premier match graphic" bg={CARD} aspect="16/9" chip="Valorant Premier" />
          <Media src="/Esports/hype up overwatch bec2_1.5x.png" alt="Overwatch hype graphic" bg={CARD} aspect="16/9" chip="Overwatch hype post" />
        </Grid>

        <TextRow title="I turned the team photo shoot into a short film">
          <p>
            Once the creative director joined, we audited our assets and agreed on one visual language. The bigger change was format. Each team could bring its own concept and tell its own story on video, instead of standing for another static photo.
          </p>
          <p>
            Film costs far more time than a photo. It also gives fans something to share, which a roster photo rarely does.
          </p>
        </TextRow>

        <TextRow title="I planned every second of the intro film on paper first">
          <p>
            The Co-Ed Valorant film shows each player turning into their favourite Valorant agent. I wrote the script, then built a scene-by-scene storyboard with camera angles, lighting, green screen placement and transition cues. The team saw it before a single frame was shot.
          </p>
          <p>
            On set I ran mock takes with our videographer and a player to fix angles before the full cast arrived. Then came the edit in Premiere Pro and After Effects: chroma key, compositing, motion graphics, colour and sound.
          </p>
        </TextRow>
        <Embed src="https://docs.google.com/presentation/d/1w58d4kyFiArqaRsV-YmZ8QnDTc5l8eqx7KAlmoCmkr0/embed?start=false&loop=false&delayms=4000" title="Co-Ed Valorant intro storyboard" chip="The storyboard" />
        <Grid>
          <Media src="/Esports/Explaiing Seth about the player positions while doing a mock with him (me and seth in the frame).mp4" alt="Walking the videographer through player positions during a mock take" bg={CARD} aspect="16/9" chip="Blocking a mock take" />
          <Media src="/Esports/in the frame is AnPhu where I'm holding the camera doing mock shooting.mp4" alt="A test shot with one of the players" bg={CARD} aspect="16/9" chip="Test shot" />
        </Grid>
        <Grid>
          <Media src="/Esports/me explaining seth the camera man for the camera angles.jpeg" alt="Explaining camera angles to the videographer" bg={CARD} aspect="3/2" chip="Setting camera angles" />
          <Media src="/Esports/Me hustling days and nights editing the footage from the office post production.jpeg" alt="Editing the footage in the office" bg={CARD} aspect="3/2" chip="The edit" />
        </Grid>
      </Section>

      <Section id="work">
        <TextRow title="What went out">
          <p>The finished film, the Giving Day video and the work fans responded to most.</p>
        </TextRow>
        <Embed src="https://www.youtube.com/embed/DzViorYUK3Q" title="Terps Esports Co-Ed Valorant intro film" chip="Co-Ed Valorant intro film" />
        <Grid>
          <Media src="/Esports/blossom poster OW5_1.5x.png" alt="The spring blossom poster for the Overwatch season" bg={PAPER} aspect="4/5" fit="contain" pad={20} chip="Blossom poster, most engaged" />
          <Embed src="https://www.youtube.com/embed/l4u8BRluzqM" title="UMD Giving Day campaign video" chip="Giving Day video" aspect="4/5" />
        </Grid>
        <Grid cols={3}>
          <Media src="/Esports/rl-grand-champions-poster.webp" alt="Rocket League LAN event poster" bg={CARD} aspect="16/9" chip="Rocket League LAN" />
          <Media src="/Esports/NJC valorant thumbnail_1.5x.png" alt="NJC Valorant thumbnail" bg={CARD} aspect="16/9" chip="NJC Valorant" />
          <Media src="/Esports/thumbnail RL6_2x.png" alt="Rocket League match thumbnail" bg={CARD} aspect="16/9" chip="Rocket League" />
        </Grid>
      </Section>

      <Section id="results">
        <TextRow title="Fans shared the odd work more than the polished work">
          <p>
            The <strong>blossom poster</strong> for the Overwatch season drew more engagement than anything else we posted. It paired spring blossoms with arena energy, and the softness reached people outside the usual esports crowd.
          </p>
          <p>
            For UMD&rsquo;s <strong>Giving Day</strong>, I directed and starred in a video of myself falling into a pool. The brief was to make it funny enough to share. The campaign hit its donation target, and the video travelled well past our usual audience.
          </p>
          <p>
            I also design the seasonal MailChimp newsletter for players, alumni, coaches, donors and fans. I did not track engagement numbers for any of this, so I am not quoting any.
          </p>
        </TextRow>
      </Section>

      <Section id="reflection">
        <TextRow title="What I would do differently">
          <p>
            I came in as a graphic designer and ended up writing scripts, directing players and editing at 2am. The brand rules helped more than they hurt, because they cut the options down early. What I would change is measurement. I would set up post analytics from the first match, so the next designer starts with numbers instead of my memory of what did well.
          </p>
        </TextRow>
        <ListTile
          title="Still open"
          bg={INK}
          items={[
            { head: "Team intro films", body: "The Co-Ed Valorant film is the template. Other rosters can bring their own concept." },
            { head: "Newsletters", body: "Seasonal issues continue, with director's notes, results and upcoming events." },
          ]}
        />
        <Media src="/Esports/TeamPicturewiththecrew.jpg" alt="The crew after the green screen shoot" bg={CARD} aspect="3/2" chip="The crew, after six hours of green screen" />
      </Section>
    </CaseShell>
  );
}
