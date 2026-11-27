// Page content. Edit copy here; App.tsx only lays it out.
export interface Project {
  id: string; label: string; status: string; statusClass: string;
  name: string; kind: string; body: string; ai: string;
  notes: string[]; tags: string[];
  link: { href: string; text: string } | null; fine: string | null;
  diagram: string; blurb: string; indexStatus: string; indexStatusClass: string;
}
/** n: [id, label, sublabel, column, row, isModel?]   e: [from, to, label?] */
export interface Diagram { alt: string; n: (string | number)[][]; e: string[][] }

export const projects: Project[] = [
  {
    "id": "race-analyst",
    "label": "Product",
    "statusClass": "live",
    "status": "Live, by invite",
    "name": "My Race Analyst",
    "kind": "A chat analyst for grand prix weekends",
    "body": "Ask why a strategy worked or who had the pace, and it answers from real timing data: half a million laps behind versioned database views. Every answer comes with the queries that produced it, and its race predictions are published and scored afterwards.",
    "ai": "Claude runs a bounded tool loop: eight calls and sixty seconds per turn, every call validated before it touches the database. It may not answer a data question from memory or work out a gap itself. A second, headless pipeline reads stewards' decision PDFs into a strict schema.",
    "notes": [
      "An eval bank of about 190 cases, scored by rule graders plus a model judge whose agreement with people is itself measured.",
      "A cheaper routing model was tested and dropped: 87% accuracy at 3.7 times the cost.",
      "A debrief section that read no data is withheld, even when the judge rated it grounded."
    ],
    "tags": [
      "React",
      "Vercel",
      "Supabase",
      "pgvector",
      "Anthropic SDK",
      "LightGBM",
      "Capacitor"
    ],
    "link": {
      "href": "https://myraceanalyst.app",
      "text": "myraceanalyst.app"
    },
    "fine": "Unofficial. Not affiliated with Formula One, the FIA, or any team.",
    "diagram": "race",
    "blurb": "A chat analyst for grand prix weekends that shows its evidence",
    "indexStatus": "Live, by invite",
    "indexStatusClass": "live"
  },
  {
    "id": "soglio",
    "label": "Product",
    "statusClass": "live",
    "status": "Live on web and the App Store",
    "name": "Soglio",
    "kind": "Tour. Analyze. Decide.",
    "body": "For buyers, investors and the agents who work with them. Film and narrate a walkthrough on an iPhone; Soglio turns the audio and video into structured observations, writes a brief, and lines properties up against each other.",
    "ai": "Three models share the work. Whisper transcribes. Claude Haiku pulls observations out through a forced tool call and reads batches of scene-change frames. Claude Sonnet writes the brief, and every claim in it must carry a timestamp back into the recording.",
    "notes": [
      "Python does the deal arithmetic, and the model only writes about the numbers it is handed.",
      "One conditional UPDATE decides which pipeline may publish a brief, which closed a race between two of them.",
      "On the phone, what to upload next is a pure function of disk and server state, written after tours were lost."
    ],
    "tags": [
      "SwiftUI",
      "ARKit",
      "Next.js",
      "FastAPI",
      "Supabase",
      "Whisper",
      "Claude",
      "LiveKit"
    ],
    "link": {
      "href": "https://soglio.app",
      "text": "soglio.app"
    },
    "fine": null,
    "diagram": "soglio",
    "blurb": "Walk through a house, get a structured brief",
    "indexStatus": "Live",
    "indexStatusClass": "live"
  },
  {
    "id": "meridian",
    "label": "Infrastructure",
    "statusClass": "",
    "status": "Running",
    "name": "Meridian",
    "kind": "The studio's own hosting platform",
    "body": "An AWS platform described in OpenTofu, where one manifest per project drives local development and deploys. It sits beside a home rack: a Mac mini running a Linux VM with no inbound path. Compass, a read-only dashboard, watches both.",
    "ai": "No model runs on the platform. Coding agents build it from a written spec, two dozen decision records and scoped work packages. They run as a separate operating-system user with no production credentials, their pull requests come from a machine account, and a person approves them.",
    "notes": [
      "Each image is built once and promoted by digest. Production accepts only a release tag the owner has signed.",
      "Two backup copies with two recovery paths, and a deletion ledger replayed after every restore so deleted users stay deleted.",
      "Readiness for real users' data is judged on evidence: restore tests, an exit drill, a rollback."
    ],
    "tags": [
      "OpenTofu",
      "ECS",
      "RDS",
      "CloudFront",
      "Zitadel",
      "Tailscale",
      "Coolify",
      "Lima"
    ],
    "link": null,
    "fine": null,
    "diagram": "meridian",
    "blurb": "The hosting platform the rest of this runs on",
    "indexStatus": "Running",
    "indexStatusClass": ""
  },
  {
    "id": "isogon",
    "label": "Product",
    "statusClass": "build",
    "status": "Design and guided demo",
    "name": "Isogon Cloud",
    "kind": "A control plane that never holds your data",
    "body": "A hosted control plane for infrastructure the customer owns. You start on your own Mac or Linux machine and move into your own AWS account later without starting over. Apps, data, backups and secrets stay on the customer's side. What exists today is the design, a written spec, and a guided demo of the console on sample data with a simulated agent. There is no running service yet.",
    "ai": "A drift assistant is designed in and not yet built. It would compare what is declared with what is running, explain the gap and draft the fix, running inside the customer's environment on their own API key or a local model. Comparisons are deterministic wherever they can be. The model never writes restore commands and never applies anything: every fix is a pull request or a signed job the customer approves. The demo calls no model.",
    "notes": [
      "About 1,700 tests. One reads some 300 pages and fails if a shared screen gains a control that signs, approves a production change or takes a secret.",
      "Acts only the customer may perform sit in a separate demo panel that the console package never imports, so a real portal cannot inherit them.",
      "The console's CSS is generated from the brand kit: a headless browser opens the mockups and keeps every rule they use."
    ],
    "tags": [
      "React",
      "TypeScript",
      "Vite",
      "Vitest",
      "OpenTofu",
      "AWS"
    ],
    "link": null,
    "fine": "Sample organizations and figures in the demo are invented.",
    "diagram": "isogon",
    "blurb": "A control plane for infrastructure you own, shown as a guided demo",
    "indexStatus": "Design + demo",
    "indexStatusClass": "build"
  },
  {
    "id": "refinery",
    "label": "Internal tools",
    "statusClass": "",
    "status": "Private network",
    "name": "Refinery & Archive",
    "kind": "A reading pipeline, and the library it feeds",
    "body": "Refinery follows a short list of trusted sources, transcribes and analyzes what they publish, and lets one reader question it. What is worth keeping crosses, one way, into Archive: a permanent library with search and grounded answers.",
    "ai": "Analysis is headless Claude with every tool switched off, run from an empty directory. It returns structured claims with verbatim evidence, and a claim whose quote cannot be matched in the source is marked as a hallucination. Embeddings come from a local model. Archive answers with numbered citations over a three-arm rank fusion.",
    "notes": [
      "An allowlist of nothing replaced a denylist that, when measured, still left 22 tools open.",
      "The database is the message bus. The worker that holds the credentials dials out and never listens.",
      "The two systems share a written contract, and a test fails if Archive ever gains a way to call back."
    ],
    "tags": [
      "FastAPI",
      "htmx",
      "Postgres",
      "pgvector",
      "whisper.cpp",
      "Ollama",
      "claude -p",
      "PostgREST"
    ],
    "link": null,
    "fine": null,
    "diagram": "refinery",
    "blurb": "A private reading pipeline and the library it feeds",
    "indexStatus": "Private",
    "indexStatusClass": ""
  },
  {
    "id": "assay",
    "label": "Internal tools",
    "statusClass": "",
    "status": "Private network",
    "name": "Assay",
    "kind": "Company research from SEC filings, in plain English",
    "body": "Assay reads SEC filings and daily prices, works out each company's last twelve months, and grades it against similar companies. It writes a brief a non-specialist can read, and keeps a watchlist, a journal and a paper-trading simulator beside it. It does not connect to a broker or place orders.",
    "ai": "The arithmetic is Python. Claude writes the prose, run headless from an empty directory with every tool switched off, and a call is rejected unless the CLI reports no tools and no MCP servers. Any number in the write-up that cannot be matched to the filings it was given is flagged as unverified. Each brief stores the model that answered, the prompt hash and the cost.",
    "notes": [
      "The rules are data. Every threshold lives in a versioned table, and saving a change requires a written reason.",
      "The runner on the Mac dials out to claim jobs. It never touches the database, and the server never reaches into the Mac.",
      "A set of 42 hand-checked figures runs after every data build and has to pass in full."
    ],
    "tags": [
      "FastAPI",
      "React",
      "Postgres",
      "Alembic",
      "launchd",
      "SEC EDGAR",
      "claude -p"
    ],
    "link": null,
    "fine": "The clip shows grades computed from public SEC data. Assay is a private research tool, and nothing in it is investment advice.",
    "diagram": "assay",
    "blurb": "Company research from SEC filings, graded and explained",
    "indexStatus": "Private",
    "indexStatusClass": ""
  },
  {
    "id": "household",
    "label": "Product",
    "statusClass": "",
    "status": "Private, in daily use",
    "name": "Household OS",
    "kind": "One family's operating system",
    "body": "An invite-only app, on the web and iOS, built from twelve modules: deliveries, calendar, meals, vehicles, pets, documents and more, all feeding one home dashboard. The default rule is that AI is used to build it; AI at runtime is an exception each module has to ask for.",
    "ai": "The assistant is Claude Haiku with five typed read tools and a six-turn cap. It never writes SQL. It reads through the signed-in person's own token, so row-level security limits the model exactly as it limits the app, and each answer returns the rows behind it.",
    "notes": [
      "Forwarded order emails climb a cost ladder: a regex filter, a cheap classifier, then structured extraction, under a monthly cap.",
      "Every model call reserves budget before it runs and settles after. An unknown model fails closed.",
      "Anything the model drafts lands in a review queue. A person approves it before it becomes a record."
    ],
    "tags": [
      "React",
      "Capacitor",
      "Supabase",
      "Row-level security",
      "Edge Functions",
      "Claude Haiku"
    ],
    "link": null,
    "fine": null,
    "diagram": "household",
    "blurb": "One family's deliveries, calendar, meals and records",
    "indexStatus": "Private",
    "indexStatusClass": ""
  },
  {
    "id": "little-room",
    "label": "Game",
    "statusClass": "",
    "status": "Private, on one iPad",
    "name": "Little Room",
    "kind": "A learning app with exactly one user",
    "body": "Built for one three-year-old and installed on one iPad. She traces, matches, sorts, draws and plays music, in three languages, fully offline. She cannot read yet, so every control has to say what it does by its shape. Most of the spec lists things the app refuses to do, such as stars, streaks, and characters that miss you.",
    "ai": "Nothing on the iPad calls a model, and the app never touches the network. Narration is generated ahead of time with a voice model and shipped as plain audio files, next to clips the family records themselves. Coding agents built the app against a spec made mostly of non-goals.",
    "notes": [
      "The teaching logic is pure, seeded and clock-injected, so 609 tests run it without a screen.",
      "A seeded shaky-hand test simulates 500 traced forms before any stroke data is trusted.",
      "The black-marker test: black out every word on a screenshot, and every control and every round must still make sense."
    ],
    "tags": [
      "React",
      "TypeScript",
      "Canvas",
      "Web Audio",
      "Capacitor"
    ],
    "link": null,
    "fine": null,
    "diagram": "room",
    "blurb": "A learning app built for one three-year-old",
    "indexStatus": "Private",
    "indexStatusClass": ""
  },
  {
    "id": "borough",
    "label": "Game",
    "statusClass": "live",
    "status": "Playable in the browser",
    "name": "Borough",
    "kind": "A calm 3D city builder",
    "body": "It runs in a browser tab, and traffic is the puzzle. About 93,000 lines of TypeScript, with the simulation kept strictly apart from everything that draws it.",
    "ai": "No model runs in the game. The advisor is a rule engine and the traffic is classical simulation. The model's work was in the build, where coding agents follow written invariants and 312 test files tell them when they have broken one.",
    "notes": [
      "The simulation never imports the renderer, so it stays deterministic and runs under test without a browser.",
      "Trees, weather and the daily challenge are derived from hashes of tile coordinates and ticks, so none of them is stored.",
      "Fixed caps on cars, pedestrians and particles are the performance budget, so cost does not grow with the city."
    ],
    "tags": [
      "TypeScript",
      "Three.js",
      "React",
      "zustand",
      "Electron",
      "CloudFront"
    ],
    "link": {
      "href": "https://borough.nslbuild.dev/",
      "text": "Play Borough"
    },
    "fine": null,
    "diagram": "borough",
    "blurb": "A calm city builder where traffic is the puzzle",
    "indexStatus": "Playable",
    "indexStatusClass": "live"
  },
  {
    "id": "threshold",
    "label": "Game",
    "statusClass": "build",
    "status": "Private playtest",
    "name": "Project Threshold",
    "kind": "Co-op horror for two",
    "body": "A two-player shooter for Mac and Windows, built in Godot, with an AI partner for playing alone. The simulation is authoritative and seeded, and it lives in plain script objects that never touch the engine's scene tree.",
    "ai": "The partner is classical utility AI, not a language model, and it gets no special rules: it perceives what a player could and acts through the same intent a player sends. The language models were in the build, where parallel coding agents worked in waves under seven written invariants, followed by an adversarial review.",
    "notes": [
      "The same seed and the same intents always give the same state hash.",
      "About 930 tests run headless, including a matrix of bots that plays each slice before it ships.",
      "A hundred enemies simulate in about two milliseconds at the 95th percentile."
    ],
    "tags": [
      "Godot 4",
      "GDScript",
      "ENet",
      "DTLS",
      "Blender scripts",
      "OpenTofu"
    ],
    "link": null,
    "fine": null,
    "diagram": "threshold",
    "blurb": "A two-player co-op horror shooter",
    "indexStatus": "Playtest",
    "indexStatusClass": "build"
  }
]

export const rules = [
  {
    "n": "Rule 01",
    "title": "No tools unless the job needs them",
    "body": "Pipeline calls that only need to read run headless with every tool switched off. A run is rejected unless its startup record confirms that."
  },
  {
    "n": "Rule 02",
    "title": "Evidence or silence",
    "body": "A claim carries a quote, a timestamp, a database row or a numbered citation. What cannot be supported is not shown."
  },
  {
    "n": "Rule 03",
    "title": "Code does the arithmetic",
    "body": "Models read and write language. Gaps, ratios, scores and deal maths are computed by ordinary code and handed to the model as facts."
  },
  {
    "n": "Rule 04",
    "title": "Measure before believing",
    "body": "Eval banks, judge-agreement checks and blind bake-offs decide which model and which pipeline. Some ideas that looked good are on record as tested and dropped."
  },
  {
    "n": "Rule 05",
    "title": "A person approves the write",
    "body": "The model drafts and proposes. A person decides whether the email goes out, the record is saved or the release ships."
  },
  {
    "n": "Rule 06",
    "title": "Agents build under written rules",
    "body": "Specs, decision records, invariants and tests come first. Coding agents open pull requests without production credentials, and a person merges."
  }
]

export const small = [
  {
    "kind": "Engine",
    "title": "Ghost-replay race engine",
    "body": "A deterministic, seedable engine that replays a real race around one car you control. A property test asserts it cannot read the lap it has not reached yet. My Race Analyst calls it as a tool."
  },
  {
    "kind": "Monitoring",
    "title": "Host monitor",
    "body": "Standard-library agents on macOS and Linux push metrics every two seconds to a small server on plain Postgres. A metric a platform cannot measure is reported as absent."
  },
  {
    "kind": "Template",
    "title": "Product template",
    "body": "The starting point for new products: sign-in, row-level security with a harness that fails the build on any leaky table, exact-size presigned uploads, and deletion tombstones written before the data goes."
  }
]

export const D: Record<string, Diagram> = {
  assay: {
      alt: 'A Mac runner claims jobs from a Postgres queue, reads SEC filings and prices, and runs headless Claude with no tools. Numbers in the write-up are checked against the filings. Results go back through the app, which applies versioned rules and stores append-only briefs and records.',
      n: [
        ['sec', 'SEC filings', 'bulk facts · 10-K text', 0, 0],
        ['run', 'Mac runner', 'launchd · dials out', 1, 0],
        ['cl', 'claude -p', 'no tools · empty directory', 2, 0, 1],
        ['chk', 'Number check', 'unmatched figures flagged', 3, 0],
        ['px', 'Prices', 'end-of-day closes', 0, 1],
        ['q', 'Job queue', 'Postgres · leased claims', 1, 1],
        ['app', 'App', 'FastAPI · React', 2, 1],
        ['rules', 'Rules', 'versioned · each with a why', 3, 1],
        ['ref', 'Reference set', '42 hand-checked figures', 1, 2],
        ['brief', 'Briefs', 'append-only', 2, 2],
        ['rec', 'Records', 'journal · verdicts', 3, 2]
      ],
      e: [['sec', 'run'], ['px', 'run'], ['q', 'run', 'claims'], ['run', 'cl'], ['cl', 'chk'], ['chk', 'app', 'results'], ['app', 'q'], ['rules', 'app'], ['app', 'brief'], ['app', 'rec'], ['ref', 'q']]
    },
  isogon: {
    alt: "Isogon Cloud architecture: a settings file in the customer's repository feeds a hosted console and planner, which puts signed jobs on a per-tenant queue. An agent in the customer's environment collects them, checks the customer's signature and applies them on their machine or AWS account. A drift assistant reads that environment and drafts fixes.",
    n: [
      ["repo", "Settings file", "in the customer's repo", 0, 0],
      ["console", "Console + planner", "hosted control plane", 1, 0],
      ["queue", "Job queue", "per tenant, signed jobs", 2, 0],
      ["drift", "Drift assistant", "their key or a local model", 3, 0, 1],
      ["key", "Approval key", "held by the customer", 1, 1],
      ["agent", "Agent", "dials out, no inbound ports", 2, 1],
      ["env", "Their machine or AWS", "apps, data, backups", 3, 1],
    ],
    e: [["repo", "console", "change"], ["console", "queue", "plan"], ["queue", "agent", "collects"], ["key", "agent", "signature"], ["agent", "env", "applies"], ["env", "drift", "reads"], ["drift", "queue", "drafts fix"]],
  },
    race: {
      alt: 'Web and iOS clients call a chat function, which runs a Claude tool loop over typed database tools. Results feed an evidence panel. Ingest jobs and a headless stewards pipeline fill the data plane.',
      n: [
        ['web', 'Web + iOS', 'React · Capacitor', 0, 0],
        ['chat', '/api/chat', 'Vercel fn · streamed', 1, 0],
        ['claude', 'Claude Sonnet', 'tool loop · 8 calls max', 2, 0, 1],
        ['ev', 'Evidence panel', 'every query, shown', 1, 1],
        ['rpc', 'Typed tools', 'Postgres RPCs · ≤200 rows', 2, 1],
        ['core', 'Data plane', 'Supabase · 513k laps', 3, 1],
        ['pred', 'Predictions', 'LightGBM · SHAP', 0, 2],
        ['stew', 'Stewards PDFs', 'claude -p → JSON schema', 2, 2, 1],
        ['ing', 'Ingest jobs', 'Python · launchd', 3, 2]
      ],
      e: [['web', 'chat'], ['chat', 'claude'], ['claude', 'rpc', 'validated'], ['rpc', 'core'], ['rpc', 'ev', 'traces'], ['ev', 'web'], ['pred', 'web'], ['stew', 'ing'], ['ing', 'core']]
    },
    soglio: {
      alt: 'The iPhone uploads video and audio to storage. A FastAPI pipeline sends it to Whisper, Claude Haiku and Claude Sonnet, stores observations and briefs in Postgres, and the web app reads them.',
      n: [
        ['ios', 'iPhone capture', 'SwiftUI · ARKit', 0, 0],
        ['store', 'Storage', 'Supabase · video + audio', 1, 0],
        ['wh', 'Whisper', 'transcript', 2, 0, 1],
        ['api', 'Pipeline API', 'FastAPI', 1, 1],
        ['haiku', 'Claude Haiku', 'extraction · frames', 2, 1, 1],
        ['web', 'Web app', 'Next.js · share + compare', 0, 2],
        ['pg', 'Postgres', 'observations · briefs', 1, 2],
        ['son', 'Claude Sonnet', 'brief · compare', 2, 2, 1]
      ],
      e: [['ios', 'store'], ['store', 'api'], ['api', 'wh'], ['api', 'haiku', 'tool call'], ['api', 'son'], ['api', 'pg'], ['pg', 'web']]
    },
    borough: {
      alt: 'A pure TypeScript simulation feeds a Three.js renderer, a React HUD and JSON saves. The same build ships to the browser and an Electron desktop shell. Coding agents work on the simulation under written invariants.',
      n: [
        ['ag', 'Coding agents', 'written invariants', 0, 0, 1],
        ['sim', 'Simulation', 'pure TypeScript · 10 Hz', 0, 1],
        ['adv', 'Advisor', 'rule engine · no LLM', 0, 2],
        ['ren', 'Renderer', 'Three.js · instanced', 1, 0],
        ['hud', 'HUD', 'React · zustand', 1, 1],
        ['save', 'Saves', 'local · JSON export', 1, 2],
        ['web', 'Browser build', 'S3 · CloudFront', 2, 0],
        ['desk', 'Desktop shell', 'Electron', 2, 1]
      ],
      e: [['ag', 'sim', '312 test files'], ['adv', 'sim'], ['sim', 'ren'], ['sim', 'hud'], ['sim', 'save'], ['ren', 'web'], ['ren', 'desk']]
    },
    refinery: {
      alt: 'Sources are polled into a Postgres job table. A Mac worker claims jobs, transcribes, runs headless Claude with no tools and local embeddings, and writes one way into Archive, which answers questions with citations.',
      n: [
        ['src', 'Sources', 'RSS · newsletters · inbox', 0, 0],
        ['vm', 'Poller', 'VM worker', 1, 0],
        ['emb', 'Ollama', 'local embeddings', 3, 0, 1],
        ['feed', 'Feed UI', 'FastAPI · htmx', 0, 1],
        ['jobs', 'Postgres', 'jobs · leased claims', 1, 1],
        ['mac', 'Mac worker', 'whisper.cpp · OCR', 2, 1],
        ['cl', 'claude -p', 'no tools · JSON claims', 3, 1, 1],
        ['arch', 'Archive', 'pgvector · PostgREST', 2, 2],
        ['ask', 'Grounded Ask', 'rank fusion · [n] cites', 3, 2, 1]
      ],
      e: [['src', 'vm'], ['vm', 'jobs'], ['jobs', 'feed'], ['jobs', 'mac', 'claims'], ['mac', 'cl'], ['mac', 'emb'], ['mac', 'arch', 'one way'], ['arch', 'ask']]
    },
    meridian: {
      alt: 'Coding agents open pull requests into CI, which builds one image. Staging deploys on merge; production takes only a tag signed by the owner. Data is backed up to a locked vault with an offsite copy on the home rack. Compass reads everything.',
      n: [
        ['ag', 'Coding agents', 'no prod credentials', 0, 0, 1],
        ['ci', 'CI', 'GitHub Actions · OIDC', 1, 0],
        ['reg', 'Registry', 'one image, built once', 2, 0],
        ['stg', 'Staging', 'auto on merge', 3, 0],
        ['own', 'Owner', 'reviews · signs releases', 1, 1],
        ['prod', 'Production', 'ECS · signed tag only', 2, 1],
        ['data', 'Data', 'RDS · S3 · CloudFront', 3, 1],
        ['cmp', 'Compass', 'read-only portfolio view', 1, 2],
        ['rack', 'Home rack', 'Mac mini · offsite copy', 2, 2],
        ['vault', 'Backup vault', 'locked · second region', 3, 2]
      ],
      e: [['ag', 'ci', 'PRs'], ['ci', 'reg'], ['reg', 'stg'], ['reg', 'prod', 'digest'], ['own', 'prod', 'signs'], ['prod', 'data'], ['data', 'vault'], ['vault', 'rack'], ['prod', 'cmp']]
    },
    household: {
      alt: 'Clients call an assistant function that runs Claude Haiku with read tools under the user\'s own token against Postgres with row-level security. Forwarded email goes through an ingest ladder into a review queue, under a budget guard.',
      n: [
        ['cli', 'Web + iOS', 'React · Capacitor', 0, 0],
        ['as', 'Assistant', 'the user\'s own token', 1, 0],
        ['hk', 'Claude Haiku', '5 read tools · 6 turns', 2, 0, 1],
        ['db', 'Postgres + RLS', '12 modules', 1, 1],
        ['q', 'Review queue', 'a person approves', 2, 1],
        ['mail', 'Forwarded email', 'inbound webhook', 0, 2],
        ['ing', 'Ingest ladder', 'regex → classifier → LLM', 1, 2, 1],
        ['bud', 'Budget guard', 'reserve, then settle', 2, 2]
      ],
      e: [['cli', 'as'], ['as', 'hk'], ['as', 'db', 'RLS-scoped'], ['mail', 'ing'], ['ing', 'q', 'drafts'], ['q', 'db'], ['ing', 'bud']]
    },
    threshold: {
      alt: 'The Godot client and the AI partner both act only through an intent, which drives a seeded authoritative simulation hosted by a dedicated server. A headless harness tests it; coding agents work in waves under invariants.',
      n: [
        ['cl', 'Godot client', 'predicts · interpolates', 0, 0],
        ['srv', 'Dedicated server', 'headless · DTLS', 2, 0],
        ['int', 'ActorIntent', 'the only way to act', 1, 1],
        ['sim', 'Authoritative sim', '30 Hz · seeded', 2, 1],
        ['hash', 'state_hash()', 'same seed, same result', 3, 1],
        ['bot', 'AI partner', 'utility AI · no LLM', 0, 2],
        ['test', 'Headless harness', '~930 tests · bot matrix', 2, 2],
        ['ag', 'Agent waves', '7 written invariants', 3, 2, 1]
      ],
      e: [['cl', 'int'], ['bot', 'int', 'same rules'], ['int', 'sim'], ['srv', 'sim', 'hosts'], ['sim', 'hash'], ['test', 'sim'], ['ag', 'test']]
    },
    room: {
      alt: 'Content packs drive pure teaching logic, which drives the iPad interface and an on-device store. A voice model generates narration at build time; with family recordings it becomes audio files played by the sound engine. Shaky-hand tests exercise the logic.',
      n: [
        ['pk', 'Content packs', 'strokes · 3 languages', 0, 0],
        ['lg', 'Teaching logic', 'pure · seeded · no clock', 1, 0],
        ['ui', 'iPad interface', 'React · canvas ink', 2, 0],
        ['st', 'On-device store', 'nothing leaves the iPad', 3, 0],
        ['vm', 'Voice model', 'narration, at build time', 0, 1, 1],
        ['ts', 'Shaky-hand tests', '500 simulated traces', 1, 1],
        ['sn', 'Sound engine', 'Web Audio · synth', 2, 1],
        ['rc', 'Recorder page', 'the family\'s own voices', 0, 2],
        ['au', 'Audio files', 'named by convention', 1, 2]
      ],
      e: [['pk', 'lg'], ['lg', 'ui'], ['ui', 'st', 'saves'], ['ts', 'lg'], ['vm', 'au', 'offline'], ['rc', 'au'], ['au', 'sn'], ['ui', 'sn']]
    }
  };
