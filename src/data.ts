// Page content. Edit copy here; App.tsx only lays it out.
export interface Project {
  id: string; label: string; status: string; statusClass: string;
  name: string; kind: string; body: string; ai: string;
  notes: string[]; tags: string[];
  link: { href: string; text: string } | null; fine: string | null;
  diagram: string; blurb: string; indexStatus: string; indexStatusClass: string;
}
/** n: [id, label, sublabel, column, row, isModel?]   e: [from, to, label?] */
export interface Diagram { cap: string; alt: string; n: (string | number)[][]; e: string[][] }

export const projects: Project[] = [
  {
    "id": "race-analyst",
    "label": "Product",
    "statusClass": "live",
    "status": "Live, by invite",
    "name": "My Race Analyst",
    "kind": "Ask a question about a Grand Prix weekend",
    "body": "Why did that strategy work? Who had the better pace? My Race Analyst looks up the answer in real timing data, about half a million laps, and shows the database queries behind it. It also publishes race predictions and scores them after the race. Access is by invitation.",
    "ai": "Claude has to look up every racing figure, and it may not answer a data question from memory. Software calculates the gaps between drivers. Each question gets a bounded amount of work: at most eight lookups and sixty seconds, with every lookup validated before it reaches the database. A separate process, outside the chat, reads stewards' decision documents into a fixed format.",
    "notes": [
      "If a section of the race recap didn't look up any data, we leave it out, even if the AI reviewer accepted it.",
      "We test the analyst on about 190 cases. Some checks follow fixed rules. We also compare an AI reviewer's scores with human reviews to see how often they agree."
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
    "kind": "Compare homes after the tour",
    "body": "Film a walkthrough on your iPhone and talk through what you notice. Soglio turns the recording into notes you can compare across properties. Each claim in the written brief carries a timestamp, so you can find the moment it came from. It is for buyers, investors and the agents who work with them.",
    "ai": "Three models share the work. Whisper transcribes the tour. Claude Haiku reviews the transcript and selected video frames and pulls out observations. Claude Sonnet writes the brief.",
    "notes": [
      "We changed how uploads work after some tours were lost. The phone now checks what is on the device against what reached the server before choosing what to upload next.",
      "The app calculates the deal figures. The model gets the results and explains them in the brief.",
      "Two processes could try to publish the same brief. We changed the database so only one can publish it."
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
    "kind": "How we host the studio's projects",
    "body": "Meridian manages the studio's AWS hosting. Each project has one configuration file that drives both local development and deployment. A dashboard called Compass shows us what is running in AWS and on the studio's Mac mini, which accepts no inbound connections.",
    "ai": "No model runs on the platform. Coding agents can propose a change, working from a written spec and two dozen decision records. They have no production credentials. A person reviews each change, and production requires a release signed by the owner.",
    "notes": [
      "We test a build in staging, then release that same build to production after the owner signs the release.",
      "We keep two backup copies. When we restore one, we reapply the deletion history so previously deleted users stay deleted.",
      "Before trusting the platform with users' data, we look for evidence that we can restore a backup and roll back a release."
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
    "blurb": "How the studio hosts its projects",
    "indexStatus": "Running",
    "indexStatusClass": ""
  },
  {
    "id": "isogon",
    "label": "Product",
    "statusClass": "build",
    "status": "Design and guided demo",
    "name": "Isogon Cloud",
    "kind": "A demo of a hosting console for infrastructure you own",
    "body": "The idea is to run an app on your own Mac or Linux machine, then move it to your own AWS account when you are ready, without starting over. The proposed service would leave your apps, data, backups and secrets in your environment. Today there is a design, a written spec, and a demo of the console working with sample data and a simulated agent. There is no running service yet.",
    "ai": "The planned assistant would compare your settings with what is actually running, explain the difference and suggest a change for you to approve. It would run in your environment, on your own API key or a local model, and it would never apply a change itself. The demo simulates this workflow and calls no model.",
    "notes": [
      "An automated check reads roughly 300 pages of the demo. It fails if a shared screen can approve a production change, sign one or collect a secret.",
      "The demo keeps customer approval controls in a separate panel, so they can't accidentally ship as part of the shared console.",
      "We generate the console's styles from the brand mockups, so the demo follows the same design rules."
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
    "blurb": "A hosting console for infrastructure you own, shown as a demo",
    "indexStatus": "Design + demo",
    "indexStatusClass": "build"
  },
  {
    "id": "refinery",
    "label": "Internal tools",
    "statusClass": "",
    "status": "Private network",
    "name": "Refinery & Archive",
    "kind": "A private library for the things we want to keep",
    "body": "Refinery follows a short list of sources. It transcribes and analyzes new material so we can ask questions about it. We save selected items in Archive, where we can search them later and read answers with citations.",
    "ai": "For each claim it extracts, the model supplies a quote. Refinery checks whether those words appear in the source and flags any quote it can't match. The model runs with every tool switched off, and the search embeddings come from a local model.",
    "notes": [
      "We checked which tools the model could still use. Our blocklist had left 22 available, so we switched to allowing none.",
      "Jobs wait in the database. The computer that holds the credentials connects out to pick them up.",
      "Refinery can send material into Archive. An automated test catches changes that would let Archive call back into Refinery."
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
    "blurb": "A private reading tool and the library it fills",
    "indexStatus": "Private",
    "indexStatusClass": ""
  },
  {
    "id": "assay",
    "label": "Internal tools",
    "statusClass": "",
    "status": "Private network",
    "name": "Assay",
    "kind": "Company research from SEC filings",
    "body": "Assay uses a company's filings and daily share prices to compare it with similar businesses. It writes a short brief explaining the grade and flags figures it can't trace back to the filings it received. We use it privately for research and simulated trades. It does not connect to a broker or place orders.",
    "ai": "Python calculates the figures. Claude writes the explanation with every tool switched off, and the job stops if the model starts with tools enabled. Each brief records which model and prompt produced it and what the call cost.",
    "notes": [
      "When we change a grading threshold, we save the old rule and record why we changed it.",
      "The Mac requests the next job from the server. It has no direct database access.",
      "After every data build, Assay checks its results against 42 figures we verified by hand. All 42 must match."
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
    "kind": "One place for a family's deliveries, calendar and meals",
    "body": "A family uses Household OS every day to keep track of deliveries, meals, vehicles, pets and documents. Forward an order email and the app drafts a delivery record for someone to review. The app is private and runs on the web and iOS.",
    "ai": "The assistant can look up the same household records as the person asking the question, and no more. It can read records but never change them, and each answer includes the records it used. Most of the app runs without AI, and a feature has to justify using it.",
    "notes": [
      "A forwarded order can become a draft delivery. Someone in the household reviews it before it is saved.",
      "A simple filter checks each forwarded email first. A low-cost classifier comes next, and the more expensive extraction step is saved for messages that need it.",
      "Before a model runs, the app sets aside part of its monthly AI budget. It records the cost afterward and blocks models it doesn't recognize."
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
    "kind": "A learning app for one three-year-old",
    "body": "Little Room runs offline on one iPad. Its player traces, matches, sorts, draws and plays music in three languages. She can't read yet, so every activity has to make sense from the pictures and controls alone. We left out stars, streaks and characters that say they miss you.",
    "ai": "Nothing on the iPad calls a model. We make the narration ahead of time with a voice model and ship it as audio files, alongside recordings made by the family. Everything plays offline.",
    "notes": [
      "We black out every word on a screenshot and check whether the activity still makes sense.",
      "One test simulates an unsteady hand tracing 500 shapes.",
      "We can test how the activities behave without opening the app or touching an iPad."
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
    "kind": "A calm city builder where traffic is the puzzle",
    "body": "Build a city and watch the traffic move through it. Borough runs in a browser, so you can play it now.",
    "ai": "No model runs in the game. The traffic follows a simulation, and the in-game advisor follows rules.",
    "notes": [
      "We can run and test the city with the graphics turned off. The same starting conditions and inputs produce the same result.",
      "Borough recreates details such as trees from their map coordinates, so it doesn't need to save every tree.",
      "We limit how many cars, pedestrians and particles are active at once, to keep that part of the simulation manageable as the city grows."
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
    "blurb": "Build a city and untangle its traffic, in your browser",
    "indexStatus": "Playable",
    "indexStatusClass": "live"
  },
  {
    "id": "threshold",
    "label": "Game",
    "statusClass": "build",
    "status": "Private playtest",
    "name": "Project Threshold",
    "kind": "Co-op horror for two, with a partner for solo play",
    "body": "Project Threshold is a shooter for Mac and Windows. Two people can play together. For solo play, a computer-controlled partner joins you. The partner can perceive only what a player could, and it uses the same controls to act. The game is in private playtesting.",
    "ai": "The partner uses no language model. It weighs its available actions and chooses one.",
    "notes": [
      "We can replay the same actions from the same starting point and check that the simulation finishes in exactly the same state.",
      "Before we ship a playable section, bots play through it as part of our automated tests."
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
    "n": "01",
    "title": "We limit what each model can do",
    "body": "In Assay, the model receives only the material for a company brief. The job stops if the model starts with tools enabled."
  },
  {
    "n": "02",
    "title": "We show where an answer came from",
    "body": "Soglio ties claims to timestamps in a home tour. My Race Analyst shows the queries behind a race answer. Assay flags figures it can't match to the filings."
  },
  {
    "n": "03",
    "title": "Code does the arithmetic",
    "body": "In My Race Analyst, software calculates the gap between drivers. The model explains the result."
  },
  {
    "n": "04",
    "title": "We check the reviewer, too",
    "body": "In My Race Analyst, we compare the AI reviewer's scores with human reviews. That tells us how much weight to give its judgment."
  },
  {
    "n": "05",
    "title": "A person reviews proposed changes",
    "body": "In Household OS, the app can draft a record from a forwarded email. Someone in the household decides whether to save it."
  },
  {
    "n": "06",
    "title": "People control releases",
    "body": "On Meridian, coding assistants can propose changes. They have no production credentials, and the owner signs each production release."
  }
]

export const small = [
  {
    "kind": "Engine",
    "title": "Race replay engine",
    "body": "Drive one car while the rest of a recorded race plays out around you. My Race Analyst uses this engine. We test that the replay can't read a lap before it gets there."
  },
  {
    "kind": "Monitoring",
    "title": "Host monitor",
    "body": "The monitor collects readings from macOS and Linux machines every two seconds. If a machine can't report a measurement, the monitor marks it as missing."
  },
  {
    "kind": "Template",
    "title": "Product starter kit",
    "body": "Our new apps start with sign-in, file uploads and access controls. Automated tests check whether users can read data they shouldn't be able to see. The template records a deletion before removing the data."
  }
]

/** The person behind the studio, shown beside the contact link. */
export const about = {
  name: 'Allen',
  body: [
    'North South Labs is my studio. I have spent about 20 years in enterprise infrastructure: storage, backup, virtualization, networking and security.',
    'These projects started as tools and games I wanted for myself and my family. I now help other people bring their own ideas to life the same way.',
  ],
}

export const D: Record<string, Diagram> = {
  assay: {
      cap: "How filings, prices and grading rules produce a company brief",
      alt: 'A Mac runner claims jobs from a Postgres queue, reads SEC filings and prices, and runs headless Claude with no tools. Numbers in the write-up are checked against the filings. Results go back through the app, which applies versioned rules and stores append-only briefs and records.',
      n: [
        ['sec', 'SEC filings', 'bulk facts · 10-K text', 0, 0],
        ['run', 'Mac runner', 'launchd · dials out', 1, 0],
        ['cl', 'claude -p', 'no tools · empty directory', 2, 0, 1],
        ['chk', 'Number check', 'unmatched figures flagged', 3, 0],
        ['px', 'Prices', 'end-of-day closes', 0, 1],
        ['q', 'Job queue', 'Postgres · held by the app', 1, 1],
        ['app', 'App', 'FastAPI · React', 2, 1],
        ['rules', 'Rules', 'versioned · each with a why', 3, 1],
        ['ref', 'Reference set', '42 hand-checked figures', 1, 2],
        ['brief', 'Briefs', 'append-only', 2, 2],
        ['rec', 'Records', 'journal · verdicts', 3, 2]
      ],
      e: [['sec', 'run'], ['px', 'run'], ['run', 'app', 'asks for jobs'], ['run', 'cl'], ['cl', 'chk'], ['chk', 'app', 'results'], ['app', 'q'], ['rules', 'app'], ['app', 'brief'], ['app', 'rec'], ['ref', 'q']]
    },
  isogon: {
    cap: "Proposed design for planning and approving a change",
    alt: "Isogon Cloud architecture: a settings file in the customer's repository feeds a hosted console and planner, which puts signed jobs on a per-tenant queue. An agent in the customer's environment collects them, checks the customer's signature and applies them on their machine or AWS account. A drift assistant reads that environment and drafts fixes.",
    n: [
      ["repo", "Settings file", "in the customer's repo", 0, 0],
      ["console", "Console + planner", "hosted control plane", 1, 0],
      ["queue", "Job queue", "per tenant, signed jobs", 2, 0],
      ["drift", "Drift assistant", "planned · not built yet", 3, 0, 1],
      ["key", "Approval key", "held by the customer", 1, 1],
      ["agent", "Agent", "dials out, no inbound ports", 2, 1],
      ["env", "Their machine or AWS", "apps, data, backups", 3, 1],
    ],
    e: [["repo", "console", "change"], ["console", "queue", "plan"], ["queue", "agent", "collects"], ["key", "agent", "signature"], ["agent", "env", "applies"], ["env", "drift", "reads"], ["drift", "queue", "drafts fix"]],
  },
    race: {
      cap: "How a race question becomes a database query and an answer",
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
      cap: "From a recorded walkthrough to a timestamped brief",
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
      cap: "How the city simulation drives the game",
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
      cap: "How a source becomes a searchable item in Archive",
      alt: 'Sources are polled into a Postgres job table. A Mac worker claims jobs, transcribes, runs headless Claude with no tools and local embeddings, and writes one way into Archive, which answers questions with citations.',
      n: [
        ['src', 'Sources', 'RSS · newsletters · inbox', 0, 0],
        ['vm', 'Poller', 'VM worker', 1, 0],
        ['emb', 'Ollama', 'local embeddings', 3, 0, 1],
        ['feed', 'Feed UI', 'FastAPI · htmx', 0, 1],
        ['jobs', 'Postgres', 'jobs · leased claims', 1, 1],
        ['mac', 'Mac worker', 'whisper.cpp · OCR', 2, 1],
        ['cl', 'claude -p', 'no tools · statements, quotes', 3, 1, 1],
        ['arch', 'Archive', 'pgvector · PostgREST', 2, 2],
        ['ask', 'Grounded Ask', 'rank fusion · [n] cites', 3, 2, 1]
      ],
      e: [['src', 'vm'], ['vm', 'jobs'], ['jobs', 'feed'], ['jobs', 'mac', 'picks up job'], ['mac', 'cl'], ['mac', 'emb'], ['mac', 'arch', 'one way'], ['arch', 'ask']]
    },
    meridian: {
      cap: "How a code change reaches staging and production",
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
      cap: "What the assistant can read and how a draft gets approved",
      alt: 'Clients call an assistant function that runs Claude Haiku with read tools under the user\'s own token against Postgres with row-level security. Forwarded email goes through an ingest ladder into a review queue, under a budget guard.',
      n: [
        ['cli', 'Web + iOS', 'React · Capacitor', 0, 0],
        ['as', 'Assistant', 'the user\'s own token', 1, 0],
        ['hk', 'Claude Haiku', '5 read tools · 6 turns', 2, 0, 1],
        ['db', 'Postgres + RLS', '12 modules', 1, 1],
        ['q', 'Review queue', 'a person approves', 2, 1],
        ['mail', 'Forwarded email', 'inbound webhook', 0, 2],
        ['ing', 'Email processing', 'regex → classifier → LLM', 1, 2, 1],
        ['bud', 'Budget guard', 'reserve, then settle', 2, 2]
      ],
      e: [['cli', 'as'], ['as', 'hk'], ['as', 'db', 'their permissions'], ['mail', 'ing'], ['ing', 'q', 'drafts'], ['q', 'db'], ['ing', 'bud']]
    },
    threshold: {
      cap: "How players and computer partners act in the same simulation",
      alt: 'The Godot client and the AI partner both act only through an intent, which drives a seeded authoritative simulation hosted by a dedicated server. A headless harness tests it; coding agents work in waves under invariants.',
      n: [
        ['cl', 'Godot client', 'predicts · interpolates', 0, 0],
        ['srv', 'Dedicated server', 'headless · DTLS', 2, 0],
        ['int', 'ActorIntent', 'player or partner actions', 1, 1],
        ['sim', 'Authoritative sim', '30 Hz · seeded', 2, 1],
        ['hash', 'state_hash()', 'same seed, same result', 3, 1],
        ['bot', 'AI partner', 'utility AI · no LLM', 0, 2],
        ['test', 'Headless harness', '~930 tests · bot matrix', 2, 2],
        ['ag', 'Agent waves', '7 written invariants', 3, 2, 1]
      ],
      e: [['cl', 'int'], ['bot', 'int', 'same rules'], ['int', 'sim'], ['srv', 'sim', 'hosts'], ['sim', 'hash'], ['test', 'sim'], ['ag', 'test']]
    },
    room: {
      cap: "How activities and recorded voices work offline",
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
