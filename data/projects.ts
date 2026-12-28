import type { Project } from "./types";

export const projects: Project[] = [
  // TODO: confirm role (solo build or team)
  {
    slug: "wingman",
    title: "WingMan",
    tagline: "An AI you talk to like a person. It answers out loud in about a second.",
    summary:
      "A real-time voice companion with a speculative speech pipeline, memory between conversations, an animated stick figure, and a live online version anyone can try.",
    period: "Dec 2025 – Present",
    year: 2025,
    status: "In progress",
    role: "Creator & engineer",
    disciplines: ["ai", "engineering"],
    tech: ["Python", "Claude Haiku 5.5", "Parakeet", "Kokoro", "Silero VAD", "Smart Turn", "WebSockets", "Vercel"],
    featured: true,
    metrics: [
      { value: "~1s", label: "from the end of your sentence to its reply" },
      { value: "64 ms", label: "before it starts drafting an answer" },
    ],
    links: {
      source: "https://github.com/TaufiqulK/WingMan",
      live: "https://hey-wingman-b371bb.vercel.app",
      liveLabel: "Talk to WingMan",
      liveNote: "A temporary demo that runs on my own computer, so if it says it’s asleep, try again later. 8 minutes a day per visitor.",
    },
    screenshot: {
      src: "/projects/wingman.png",
      alt: "WingMan's page: a stick figure with an open mouth, replying “Oh, a puppy named Biscuit, that’s” to someone who just got a puppy, with a 4:49 countdown",
      caption: "Mid-reply, about a puppy named Biscuit. Its words appear as it says them.",
      width: 1280,
      height: 720,
    },
    caseStudy: {
      problem:
        "Most voice assistants feel like walkie-talkies. You speak, they wait for silence, transcribe, think, and finally answer, and by then the moment has passed. You can’t interrupt them, and they forget you the minute you close the app. WingMan asks a simple question: what does an assistant feel like when it keeps up with a real conversation?",
      approach: [
        "Built the pipeline around speculation. WingMan starts drafting a reply 64 ms after you go quiet, while a turn-detection model decides whether you’ve actually finished. If you have, the answer is already on its way; if you keep talking, the draft is thrown away unheard.",
        "Kept speech on my own machine: Silero VAD hears speech, Smart Turn judges whether a sentence is done, Parakeet transcribes it, and Kokoro speaks the reply, so only text goes to the model.",
        "Streamed Claude Haiku 5.5’s reply into the voice sentence by sentence, so WingMan starts talking before it has finished thinking, with each word appearing on screen as it’s spoken.",
        "Made interruptions work like they do with people: start talking and it stops, and it knows which part of its reply you actually heard.",
        "Gave it memory between conversations and a stick figure whose mouth follows the voice.",
        "Put it online with a Vercel page and a Cloudflare tunnel to my computer, adding guest accounts, separate memories, and daily time limits per device, per network, and overall to keep costs predictable.",
      ],
      outcome:
        "From the end of your sentence to the start of its reply takes about 0.9 to 1.3 seconds on a laptop RTX 4070, fast enough that it feels like talking, not waiting. A temporary online version is live: type a name, allow the microphone, and say hello.",
      learnings: [
        "Latency is felt, not read. The biggest win wasn’t a faster model; it was starting before I was sure.",
        "Owning each stage makes tradeoffs visible that a single black-box API would hide.",
        "Putting a demo online is a product problem. Limits, privacy, and cost needed as much design as the voice loop.",
      ],
      next: [
        "Vision: reading expressions, outfits, and surroundings through the camera.",
        "Tone of voice: laughs, sighs, and whispers.",
        "A more expressive avatar.",
      ],
    },
  },

  // TODO: confirm role (solo build or team); add repo link if public
  {
    slug: "network-traffic-analyzer",
    title: "Network Traffic Analyzer",
    tagline: "Live packet capture that turns network noise into signal.",
    summary:
      "A Python packet sniffer that watches live traffic and flags suspicious patterns, like port scans and unusual connections, through a configurable rules engine.",
    period: "Feb 2026 – Present",
    year: 2026,
    status: "In progress",
    role: "Creator & engineer",
    disciplines: ["security", "engineering"],
    tech: ["Python", "Scapy", "SQLite", "Wireshark"],
    featured: true,
    metrics: [],
    links: {},
    caseStudy: {
      problem:
        "Almost everything that matters on a network shows up in its traffic, but a raw packet capture is noise until someone turns it into signal. Enterprise SOCs have heavyweight tools for this; most small networks and learners don’t. This project is a lightweight analyzer that watches live traffic and surfaces the patterns an analyst would actually act on.",
      approach: [
        "Captures live traffic with a Python sniffer built on Scapy, parsing packets into structured events.",
        "Evaluates events against a configurable rules engine, so detections like port scans and unusual connections are defined as rules, not hard-coded logic.",
        "Logs flagged activity to SQLite, keeping a queryable history for review and investigation.",
        "Surfaces what’s happening through a CLI dashboard, built for at-a-glance monitoring from a terminal.",
        "Uses Wireshark as a reference point to verify what the sniffer sees.",
      ],
      outcome:
        "The project is in active development. Separating capture, rules, storage, and display into distinct stages keeps each piece testable and makes new detections cheap to add.",
      learnings: [
        "Detection is mostly noise reduction: a rule that fires constantly is a rule nobody reads.",
        "Triaging real alerts in a bank SOC changed how I think about tool output: analysts need context, not just a flag.",
        "Making rules configurable turns a script into a tool other people can adapt.",
      ],
      next: [
        "Expand the rule library beyond scans and unusual connections.",
        "Test detections against recorded captures.",
        "Add alert export for use alongside other tooling.",
      ],
    },
  },

  {
    slug: "pigeoncoop",
    title: "Pigeon Coop",
    tagline: "Private group chat and voice for the people you actually talk to.",
    summary:
      "A small-scale texting and voice app designed around end-to-end encryption, built on a typed Fastify and Postgres backend.",
    period: "Apr 2026 – Present",
    year: 2026,
    status: "In progress",
    role: "Creator & engineer",
    disciplines: ["security", "engineering"],
    tech: ["TypeScript", "Fastify", "PostgreSQL", "Drizzle ORM", "Supabase", "pnpm workspaces"],
    featured: true,
    metrics: [],
    links: { source: "https://github.com/TaufiqulK/PigeonCoop" },
    caseStudy: {
      problem:
        "Most group chats live on platforms built for millions of strangers, with business models that depend on reading, ranking, or retaining what you say. Small groups of friends, teams, and families don’t need any of that. They need a place to talk that’s fast, simple, and private by design. Pigeon Coop is that place: a small-scale messaging and voice tool where end-to-end encryption is the starting assumption, not a feature added later.",
      approach: [
        "Set the project up as a pnpm TypeScript monorepo, so the backend and future clients share one toolchain and, eventually, shared types.",
        "Scaffolded the API on Fastify for its speed and low overhead, with CORS and structured logging configured from the first commit.",
        "Modeled the data in Drizzle ORM on Postgres: users, sessions, groups with admin and member roles, messages, and attachments for images, GIFs, stickers, and files.",
        "Stored refresh tokens only as hashes, with per-session expiry and revocation, so a leaked database row can’t be replayed as a login.",
        "Indexed for the reads a chat app actually does, like the latest messages in a group, and wired it to Supabase’s connection pooler.",
      ],
      outcome:
        "The backend foundation is in place: a running Fastify server, a typed schema, and a live Postgres database. Next comes the part that defines the product: client-side encryption, so the server only ever stores ciphertext.",
      learnings: [
        "Privacy is a data-model decision first. What you choose to store, and in what form, matters more than any later feature.",
        "A typed schema from day one makes every later layer, from API to client, safer to build.",
        "Small scale is a feature: designing for groups, not crowds, keeps the system simple enough to reason about.",
      ],
      next: [
        "Client-side end-to-end encryption, so messages are stored only as ciphertext.",
        "Authentication flows built on the session model.",
        "Real-time delivery, then encrypted voice.",
      ],
    },
  },

  {
    slug: "devoid-games",
    title: "Devoid Games",
    tagline: "Party games for the room you’re in, with a scoreboard everyone shares.",
    summary:
      "A multiplayer challenge game built in 20 hours at SpartaHack X: players pick a name, take on challenges, and watch one live scoreboard update for everyone, under a hand-built Three.js night sky.",
    period: "Jan – Feb 2025",
    year: 2025,
    status: "Shipped",
    role: "Front-end developer, hackathon team",
    disciplines: ["engineering", "visual"],
    tech: ["React", "Vite", "Three.js", "Firebase Firestore", "CSS"],
    metrics: [{ value: "20 hrs", label: "from idea to deployed build" }],
    links: { source: "https://github.com/TaufiqulK/DevoidGames", live: "https://devoid-games.vercel.app" },
    caseStudy: {
      problem:
        "Starting a game with friends in real life usually means someone on scorekeeping duty, a notes app, and arguments about who was winning. We wanted the opposite: open a link, type a name, and play. SpartaHack X’s theme was constellations, so the brief we set ourselves was a party game that tracks itself and looks like a night sky.",
      approach: [
        "Built the front end in React and Vite so the team could work on separate pages at once without stepping on each other.",
        "Used Firebase Firestore listeners so every player’s score and the shared challenge list update live on every screen, with no refresh and no accounts: a unique username is enough.",
        "Drew the backdrop in Three.js: a procedural starfield and constellation lines with custom shaders, kept behind a clean, readable interface.",
        "Owned the About page and much of the responsive layout, so the game works on the phones people actually have at a party.",
      ],
      outcome:
        "We shipped a working first game, Taurus Trails, deployed on Vercel before the deadline. Players join the same session, draw challenges, and score points that everyone sees update in real time.",
      learnings: [
        "In a 20-hour build, scope is the design decision. One game that works beats three that almost do.",
        "Real-time sync is what makes it feel multiplayer. Without it, it’s just a shared form.",
        "Splitting work by page and agreeing on shared styles early is what kept everyone merging cleanly against the clock.",
      ],
    },
  },

  {
    slug: "portfolio",
    title: "This Portfolio",
    tagline: "A personal brand, built like a product.",
    summary:
      "A fast, low-JavaScript Next.js 16 site designed as a positioning exercise: one clear message, editorial typography, and a strict performance budget.",
    period: "Dec 2026",
    year: 2026,
    status: "Shipped",
    role: "Designer, writer & engineer",
    disciplines: ["engineering", "business", "visual"],
    tech: ["Next.js 16", "React", "TypeScript", "CSS"],
    featured: false,
    metrics: [],
    links: {},
    caseStudy: {
      problem:
        "A portfolio is a product with one job: help the right person understand who you are, quickly. Most student portfolios read like a resume pasted into a template. I wanted this one to make a clear argument, and to load fast on any device while doing it.",
      approach: [
        "Started with positioning, not pixels: one sentence about where engineering, security, and storytelling meet, and every section had to support it.",
        "Chose an editorial type system, a serif for voice and a sans for clarity, to feel considered without feeling decorative.",
        "Set a performance budget up front: static rendering, minimal client-side JavaScript, and no heavy animation libraries, so the site stays fast on low-power phones.",
        "Separated content from components with a typed data schema, so copy can change without touching layout code.",
        "Designed mobile-first, with accessible contrast, semantic structure, and respect for reduced-motion preferences.",
      ],
      outcome:
        "A content-driven site that works the same on a phone as on a desktop, and that I can update in minutes. It doubles as the clearest statement of how I like to work.",
      learnings: [
        "Writing the headline was harder than writing the code.",
        "Constraints like a performance budget and a limited palette make design decisions faster, not slower.",
        "Treating yourself as the product is a useful marketing exercise: you have to decide what to leave out.",
      ],
    },
  },

  // TODO: confirm details (language, features, links)
  {
    slug: "ray-tracer",
    title: "Recursive Ray Tracer",
    tagline: "Photorealistic images from first principles.",
    summary:
      "A ray tracer that renders 3D scenes by simulating light, with recursive reflections, refraction, and shadows, built from the math up.",
    period: "2025",
    year: 2025,
    status: "Shipped",
    role: "Builder",
    disciplines: ["engineering", "visual"],
    tech: ["C++", "Linear algebra", "Computer graphics"],
    metrics: [],
    links: {},
    caseStudy: {
      problem:
        "Rendering engines are usually black boxes. Building a ray tracer from scratch is the most direct way to understand how light, geometry, and math turn into an image, and it sits right where my interest in engineering meets my interest in photography.",
      approach: [
        "Cast rays from a virtual camera through each pixel and computed intersections with scene geometry.",
        "Shaded surfaces with a lighting model that accounts for ambient, diffuse, and specular light, plus shadow rays to test occlusion.",
        "Traced reflected and refracted rays recursively, with a depth limit to keep rendering bounded.",
        "Kept vector math, geometry, and materials in separate modules so new shapes and materials could be added cleanly.",
      ],
      outcome:
        "A working renderer that produces images with reflections, refraction, and shadows from a scene description, and a much better intuition for how light behaves in a frame.",
      learnings: [
        "Recursion is elegant until it isn’t: bounding depth matters for both correctness and performance.",
        "Small numerical errors become visible artifacts. Precision is a visual problem, not just a math one.",
        "Understanding light computationally made me a more deliberate photographer.",
      ],
    },
  },

  // TODO: confirm details (language, hashing algorithm, monitoring mode, links)
  {
    slug: "file-integrity-monitor",
    title: "File Integrity Monitor",
    tagline: "Know the moment a file changes, and what changed.",
    summary:
      "A security tool that baselines files with cryptographic hashes and flags anything added, modified, or deleted.",
    period: "2025",
    year: 2025,
    status: "Shipped",
    role: "Builder",
    disciplines: ["security", "engineering"],
    tech: ["Python", "Cryptographic hashing"],
    metrics: [],
    links: {},
    caseStudy: {
      problem:
        "Unauthorized changes to files are often the first sign of compromise: a modified config, a swapped binary, a new script where none should be. File integrity monitoring is a core control in real security programs, and I wanted to understand it by building one.",
      approach: [
        "Built a baseline by hashing every file in a monitored directory and storing the results.",
        "Re-scanned and compared current hashes against the baseline to detect files that were added, modified, or deleted.",
        "Reported changes in a clear, readable format so an operator can see what changed at a glance.",
        "Kept the baseline separate from the scan logic so a trusted state can be re-established deliberately.",
      ],
      outcome:
        "A working monitor that turns silent file changes into visible, reviewable events, a small version of a control that security teams rely on.",
      learnings: [
        "Hashing makes integrity cheap to verify, but the baseline is only as trustworthy as the moment it was taken.",
        "Good security tools are mostly good reporting: detection is useless if no one reads the output.",
      ],
    },
  },

  // TODO: confirm details (endpoints, data model, links)
  {
    slug: "music-api",
    title: "Music API",
    tagline: "A clean REST API for a music catalog.",
    summary:
      "A Flask and SQLite back end that models a music catalog and exposes it through a predictable REST interface.",
    period: "2025",
    year: 2025,
    status: "Shipped",
    role: "Builder",
    disciplines: ["engineering"],
    tech: ["Python", "Flask", "SQLite", "REST"],
    metrics: [],
    links: {},
    caseStudy: {
      problem:
        "Every product eventually needs a back end that other software can trust. A music catalog is a compact way to practice the fundamentals: relational data modeling, clean endpoints, and predictable behavior when requests go wrong.",
      approach: [
        "Modeled the catalog relationally in SQLite, with tables for entities like artists, albums, and tracks.",
        "Exposed resources through RESTful Flask routes with consistent URLs, methods, and JSON responses.",
        "Validated input and returned clear status codes and error messages instead of failing silently.",
        "Used parameterized queries to keep the database safe from injection.",
      ],
      outcome:
        "A small, well-structured API that’s easy to read, extend, and call from any client.",
      learnings: [
        "An API is a user interface for developers, and consistency is the feature.",
        "Getting the data model right early makes every endpoint simpler.",
      ],
    },
  },
];
