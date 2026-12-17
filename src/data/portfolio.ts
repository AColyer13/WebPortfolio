export interface SkillBlock {
  title: string
  skills: string[]
}

export interface TimelineItem {
  /** Omit to show only `end` (e.g. "Present"). */
  start?: string
  end: string
  title: string
  company: string
  description: string
}

export interface EducationItem {
  /** Year or month the credential was earned, or a status such as "In progress". */
  date: string
  title: string
  institution: string
}

export interface Project {
  id: number
  title: string
  tech: string
  /** One or two sentences: what it is, then the most interesting thing about how it works. */
  description: string
  imageUrl: string
  liveUrl?: string
  /** Label authenticated production sites differently from public demos. */
  liveLabel?: string
  /** Short heads-up shown beside the live link, e.g. when the demo needs an account. */
  demoNote?: string
  /** Only set for public repos; omit it to hide the Source link. */
  githubUrl?: string
  /** Opens the in-page live demo instead of an external site. */
  demo?: 'benches'
  featured?: boolean
}

export const skillBlocks: SkillBlock[] = [
  {
    title: 'Frontend Engineering',
    skills: [
      'TypeScript',
      'React 19',
      'Next.js',
      'Vite',
      'Tailwind CSS',
      'Radix UI',
      'Framer Motion',
      'React Hook Form',
      'Zustand',
      'TanStack Query',
      'Axios',
      'Three.js',
      'WebGPU',
      'HTML5 / CSS3',
    ],
  },
  {
    title: 'Mobile Development',
    skills: [
      'React Native',
      'Expo & EAS',
      'React Native Reanimated & Skia',
      'Mobile Architecture',
      'Mobile Release Engineering',
      'Offline-First & Sync',
    ],
  },
  {
    title: 'Backend & API Architecture',
    skills: [
      'Node.js',
      'Express',
      'Hono',
      'FastAPI',
      'Flask',
      'REST API Design',
      'OpenAPI / Swagger',
      'WebSockets / Socket.IO',
      'Zod',
    ],
  },
  {
    title: 'Data, Auth & Security',
    skills: [
      'PostgreSQL',
      'Prisma ORM',
      'SQLModel',
      'Supabase',
      'Firebase / Firestore',
      'Redis',
      'DragonflyDB',
      'Valkey',
      'OAuth 2.0 & Google Sign-In',
      'Auth.js (NextAuth)',
      'JWT & Refresh Tokens',
      'Passwordless Auth',
      'RBAC & Firestore Rules',
      'Rate Limiting',
      'Helmet & CSP',
      'OWASP / AppSec',
      'PII Redaction (Presidio)',
    ],
  },
  {
    title: 'AI / ML Engineering',
    skills: [
      'Claude API',
      'Google Gemini',
      'LangChain',
      'LangGraph',
      'RAG Pipelines',
      'ChromaDB',
      'Prompt Engineering',
      'AI Agent Development',
      'Ollama',
      'Local LLMs',
      'MCP',
      'Cursor',
      'Claude Code',
      'faster-whisper',
    ],
  },
  {
    title: 'Cloud, DevOps & Infrastructure',
    skills: [
      'Docker',
      'AWS',
      'Google Cloud',
      'Microsoft Azure',
      'Cloud Run',
      'Firebase Hosting',
      'Cloudflare',
      'Vercel',
      'Render',
      'CI/CD (GitHub Actions)',
      'Secrets & IAM',
      'Git & Monorepos',
    ],
  },
  {
    title: 'Data Science & Analytics',
    skills: [
      'Python',
      'Pandas',
      'Statistical Analysis',
      'PyTorch',
      'LoRA',
      'PEFT',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    title: 'Quality, Testing & Observability',
    skills: [
      'Vitest',
      'Jest',
      'pytest',
      'Playwright',
      'Lighthouse CI',
      'axe Accessibility',
      'Supertest',
      'Sentry',
      'OpenTelemetry',
      'Pino Logging',
      'Web Vitals',
    ],
  },
]

export const timeline: TimelineItem[] = [
  {
    end: 'Present',
    title: 'AI Generalist Expert',
    company: 'Mercor – Remote',
    description: 'Helps a top AI lab improve its models.',
  },
  {
    start: 'Nov 2025',
    end: 'Jun 2026',
    title: 'AI Search Quality Evaluator',
    company: 'Activus Connect (Tech Mahindra) – Remote',
    description:
      'Scored LLM search answers against Google quality rubrics. Flagged hallucinations, unsupported claims, and weak sourcing. Wrote structured error notes and pointed models to better sources when answers were wrong.',
  },
  {
    start: 'Sep 2022',
    end: 'Aug 2024',
    title: 'Account Executive',
    company: 'Citizen Observer – St. Paul, MN',
    description:
      'Sold the tip411 public-safety platform to cities, counties, and law enforcement agencies. Ran 100+ live product demos, then followed up with police chiefs, mayors, and city councils, including trips to San Diego and Dallas.',
  },
  {
    start: 'Jul 2021',
    end: 'Jul 2022',
    title: 'Sales Development Representative',
    company: 'Digital River – Minnetonka, MN',
    description:
      'Built and qualified an e-commerce pipeline that helped source and close a $500K+ Rec Room contract.',
  },
  {
    start: 'Oct 2020',
    end: 'Jul 2021',
    title: 'Account Executive',
    company: 'INRY – Eden Prairie, MN',
    description:
      'Ran a $500K+ ServiceNow pipeline with VP and director-level IT and HR buyers. Submitted RFPs and walked buyers through the responses.',
  },
  {
    start: 'May 2019',
    end: 'Jun 2020',
    title: 'Business Development Representative',
    company: 'Epicor Software – St. Louis Park, MN',
    description:
      'Built an ERP pipeline with $1.1M accepted by account executives as qualified. Received an Excellence Award from the CEO.',
  },
]

export const education: EducationItem[] = [
  {
    date: 'In progress',
    title: 'Microsoft Azure certification',
    institution: 'Microsoft',
  },
  {
    date: 'Feb 2026',
    title: 'Full Stack Certificate',
    institution: 'Coding Temple',
  },
  {
    date: '2021',
    title: 'Business Analytics',
    institution: 'Harvard Business School Online',
  },
  {
    date: '2019',
    title: 'B.A. Marketing',
    institution: 'University of St. Thomas',
  },
]

export const projects: Project[] = [
  {
    id: 1,
    title: 'MissionCtrl',
    tech: 'React, Firebase, Firestore, Gemini AI',
    description:
      'Satellite mission simulator that plots positions and orbital paths on a 3D globe from TLE data, with a Gemini flight assistant for the current orbit and upcoming burns.',
    imageUrl: 'images/missionctrl-tr41-groundctrl-new.png',
    liveUrl: 'https://missionctrl.org',
    demoNote: 'Sign-in only for NOVA.',
    featured: true,
  },
  {
    id: 14,
    title: 'Colyer Encyclopedia',
    tech: 'HTML, CSS, Vanilla JS',
    description:
      'A small encyclopedia of 3,500+ entries in ten books, written in plain words with a Heads up box wherever the famous story is better than the evidence. A static site with search, a timeline and cross-links, and no build step or dependencies.',
    imageUrl: 'images/colyer-encyclopedia.png',
    liveUrl: 'https://acolyer13.github.io/colyer-encyclopedia/',
    featured: true,
  },
  {
    id: 2,
    title: 'Valley Forge Automotive',
    tech: 'React, Firebase, Firestore',
    description:
      'Shop management system for an auto repair shop: service records, parts inventory, and scheduling. Firestore role rules keep customers and staff out of each other\'s records while admins see everything.',
    imageUrl: 'images/mechanicapiicon-new.png',
    liveUrl: 'https://valleyforgeautomotive.org',
    liveLabel: 'Visit site',
    demoNote: 'Staff sign-in only.',
    featured: true,
  },
  {
    id: 8,
    title: 'Stardust',
    tech: 'Next.js, FastAPI, Postgres, PWA',
    description:
      'Guided life storytelling for families: answer prompts, record interviews, and write letters to be opened later. Transcription runs faster-whisper on the server, so audio never goes to a hosted AI service.',
    imageUrl: 'images/stardust-new.png',
    liveUrl: 'https://acolyer13.github.io/Stardust/',
  },
  {
    id: 4,
    title: 'Writing Consultant',
    tech: 'Python, Flask',
    description:
      'AI writing assistant where one model drafts, a second critiques, and the first rewrites. Runs as a local Flask app, or as a browser-only build where your API key never leaves the page.',
    imageUrl: 'images/writing-consultant.png',
    liveUrl: 'https://acolyer13.github.io/writing_consultant/',
  },
  {
    id: 3,
    title: 'Legal Eagle Project',
    tech: 'Next.js, Prisma, AI SDK, NextAuth',
    description:
      'Practice tools for estate attorneys: client files, filing deadlines, and a per-case change log. The built-in assistant answers only from app data, after names and other sensitive details are stripped.',
    imageUrl: 'images/legaleagleproject-new.png',
    liveUrl: 'https://legaleagleproject-mu.vercel.app',
    demoNote: 'Free sign-up required',
  },
  {
    id: 15,
    title: 'C8 Arcade Racer',
    tech: 'Three.js, JavaScript, Web Audio',
    description:
      'Arcade racer built on a real-spec Corvette C8 Z51, with its actual torque curve and gearing. Race AI drivers with their own personalities across six tracks, chase gold ghosts, or split the screen with a friend.',
    imageUrl: 'images/c8-arcade-racer.png',
    liveUrl: 'https://acolyer13.github.io/c8-arcade-racer/',
  },
  {
    id: 13,
    title: 'Pure Strike Golf',
    tech: 'Three.js, JavaScript, PWA',
    description:
      'Browser golf with real ball-flight physics, four tribute courses and a daily challenge. After every shot the game explains why the ball did what it did, with strokes-gained stats to match.',
    imageUrl: 'images/pure-strike-golf.png',
    liveUrl: 'https://acolyer13.github.io/pure-strike-golf/',
  },
  {
    id: 12,
    title: 'Minnesota Snowmobile',
    tech: 'Three.js, WebGL, JavaScript',
    description:
      'SSX-style 3D snowmobile racer on Minnesota trails like Spirit Mountain and Lake Bemidji. Race five rivals, chain tricks off big kickers to fill your boost, and find the shortcuts.',
    imageUrl: 'images/minnesota-snowmobile-new.png',
    liveUrl: 'https://acolyer13.github.io/minnesota-snowmobile/',
  },
  {
    id: 7,
    title: 'Swimming Website',
    tech: 'HTML, CSS, JS, PWA',
    description:
      'Swim lesson guide that teaches one skill at a time: water safety, body position, kick, arms, timing, then breath, before moving on to the four competitive strokes.',
    imageUrl: 'images/Swimmingsiteicon-new.png',
    liveUrl: 'https://acolyer13.github.io/Swim-Teaching-Website/',
  },
  {
    id: 5,
    title: 'Event Center Website',
    tech: 'HTML, CSS, JS, PWA',
    description:
      'Website for an Edina event venue covering tournaments, live music, and private bookings. Five static pages with no build step and no runtime dependencies, installable as a PWA.',
    imageUrl: 'images/Eventcentericon-new.png',
    liveUrl: 'https://acolyer13.github.io/Event-Center-Website-v2/',
  },
  {
    id: 9,
    title: 'The Office',
    tech: 'Node.js, Express, Three.js',
    description:
      'Walk a 3D Dunder Mifflin Scranton in first person and chat with the characters. Each one is played by an AI model, local through Ollama or any OpenAI-compatible API, prompted to stay in character.',
    imageUrl: 'images/the-office.png',
  },
  {
    id: 10,
    title: 'HOF Draft',
    tech: 'HTML, CSS, JavaScript',
    description:
      'Baseball trivia game: draft a 10-man lineup from MLB and Negro Leagues history. Answer the trivia question to pick from Hall of Famers; miss it and you choose from non-HOF starters.',
    imageUrl: 'images/immaculate-grid-copy-new.png',
    liveUrl: 'https://acolyer13.github.io/hof-draft/',
  },
  {
    id: 19,
    title: 'The Long Record',
    tech: 'HTML, CSS, JavaScript',
    description:
      'One-page history of the world from the Big Bang to 2026 that sets what sacred texts say beside what strata, isotopes and ancient DNA show. Twelve claims each get a verdict, and the whole page is a single file.',
    imageUrl: 'images/the-long-record.png',
    liveUrl: 'https://acolyer13.github.io/the-long-record/',
  },
  {
    id: 20,
    title: 'Bible Book by Book',
    tech: 'HTML, CSS, JavaScript',
    description:
      'All 81 books of the Bible explained in plain words, with a chapter guide behind each. A to-scale strip of the whole library, search and read tracking are built in, and there is no build step.',
    imageUrl: 'images/bible-book-by-book.png',
    liveUrl: 'https://acolyer13.github.io/bible-book-by-book/',
  },
  {
    id: 21,
    title: 'Fly brain',
    tech: 'TypeScript, WebGPU, React',
    description:
      'A browser simulation of a real FlyWire connectome cut. The same live demo scrolls on to Sat bench, which grades a satellite fault on how fast the correction comes and whether the trajectory stays in the corridor. Nothing is sent to a server.',
    imageUrl: 'images/fly-brain.png',
    demo: 'benches',
  },
  {
    id: 22,
    title: 'Everything AI',
    tech: 'HTML, CSS, JavaScript, Python',
    description:
      'Study guide to Python, data science, machine learning, deep learning and generative AI, built from the Microsoft AI Engineer program. Twenty pages with runnable code examples and a searchable glossary, generated by a small Python build script into plain static files.',
    imageUrl: 'images/everything-ai.png',
    liveUrl: 'https://acolyer13.github.io/everything-ai/',
    githubUrl: 'https://github.com/AColyer13/everything-ai',
  },
  {
    id: 23,
    title: 'Home Video',
    tech: 'Python, FFmpeg, RIFE, HLS, Tailscale',
    description:
      'Self-hosted movie server that runs frame interpolation on your own GPU and streams the smoother video to phones and TVs over HLS, Chromecast or AirPlay. Accounts, invite links and Tailscale keep remote access private, with no public ports opened.',
    imageUrl: 'images/home-video.png',
  },
  {
    id: 24,
    title: 'Looper',
    tech: 'Python, Typer, Claude Code, Codex, Ollama',
    description:
      'Agent loop engine: a router picks the right loop for a task, then runs its stages across a team of one to five agents. Members can be coding CLIs such as Claude Code and Codex, hosted APIs, or local models, and each loop adapts to the weakest tier on the team.',
    imageUrl: 'images/looper.png',
  },
  {
    id: 25,
    title: 'Savage Sales Agent',
    tech: 'Python, Claude Code',
    description:
      'Sales coach that runs inside Claude Code, with about twenty slash commands from cold scripts and call prep to deal inspection and business cases. It drafts only, never sends, and a practice mode with a fictional company lets you try everything first.',
    imageUrl: 'images/savage-sales-agent.png',
    githubUrl: 'https://github.com/AColyer13/savage-sales-agent',
  },
  {
    id: 26,
    title: 'Closed Book',
    tech: 'Python, OCR, openpyxl',
    description:
      'Offline document intake for small tax-prep offices: drop in a client’s W-2s and 1099s and get a workbook plus a list of missing documents. Any non-local network connection is blocked at startup, and a hash-chained audit log records every step without storing field values.',
    imageUrl: 'images/closedbook.png',
  },
  {
    id: 27,
    title: 'Daily Wisdom',
    tech: 'HTML, CSS, JavaScript',
    description:
      'A quote and an idea for every day of the year, from the Bhagavad Gita to the classical world, with the original text and a transliteration beside the translation. Each quote carries a label for how sure the attribution is, and you can step through days, copy a quote or flag one for review.',
    imageUrl: 'images/daily-wisdom.png',
    liveUrl: 'https://acolyer13.github.io/daily-wisdom/',
  },
]

export const featuredProjects = projects.filter((project) => project.featured)

