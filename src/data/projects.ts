export interface ProjectLink {
  label: string;
  href: string;
}

export type Category = 'ai' | 'full-stack' | 'systems' | 'mobile';

export type Status = 'BUILDING' | 'LIVE' | 'SHIPPED' | 'PITCHED' | 'DAILY';

export interface PipelineStep {
  label: string;
  detail: string;
}

export interface Project {
  slug: string;
  name: string;
  /** One line that makes someone want to open the case file. */
  tagline: string;
  /** The same idea for someone who doesn't write software. No jargon. */
  plain: string;
  /** Who it is for, in two or three words. */
  audience: string;
  period: string;
  status: Status;
  categories: Category[];
  featured?: boolean;
  metric?: { value: string; label: string };
  /** Why it exists. */
  problem: string;
  /** What I actually built. */
  built: string[];
  /** How data flows through it; rendered as a pipeline diagram. */
  pipeline: PipelineStep[];
  /** The interesting engineering call, in one or two sentences. */
  hardPart?: string;
  outcome: string[];
  stack: string[];
  links: ProjectLink[];
  images: string[];
}

export const CATEGORY_LABELS: Record<Category, string> = {
  ai: 'uses AI',
  'full-stack': 'web apps',
  systems: 'under the hood',
  mobile: 'phone apps',
};

export const projects: Project[] = [
  {
    slug: 'hunter',
    name: 'Hunter System',
    tagline: 'A real-life RPG: my actual day turns into quests, XP and hunter ranks.',
    plain:
      'An app that turns my real to-do list into a video game: finishing work and daily habits earns points and levels, and it can plan my day and talk to me out loud.',
    audience: 'me',
    period: 'Oct 2026 — now',
    status: 'BUILDING',
    categories: ['ai', 'full-stack', 'systems'],
    featured: true,
    metric: { value: '1,200+', label: 'automatic checks run on every change, so it keeps working' },
    problem:
      'To-do apps either nag or get ignored. I wanted everyday work to feel like leveling up in an anime, with rewards instead of punishment, and without me typing everything in by hand.',
    built: [
      'Turns real life into a game: quests, XP, four stats, ranks from E to S and a reward shop — a TypeScript monorepo with a pure game engine, a Hono API, a React/Vite app and a laptop activity watcher.',
      'My notes are the save file, so I can edit my game in a notes app and the screen updates live — Markdown vault as source of truth, SQLite only as a cache.',
      'An AI "game master" plans each day around my work hours and calendar, and judges whether a quest change is fair — behind a swappable LLM backend.',
      'You can talk to it, and it answers out loud through the house speakers or my phone, without sending audio to the cloud — faster-whisper, Piper, a wake word, Home Assistant and Tailscale.',
    ],
    pipeline: [
      { label: 'calendar + laptop', detail: 'events, focus time, git activity' },
      { label: 'game master', detail: 'LLM plans the day, judges quest changes' },
      { label: 'engine', detail: 'XP, stats, ranks E→S, coins' },
      { label: 'vault', detail: 'Markdown is truth, SQLite is cache' },
      { label: 'web + voice', detail: 'React app, speakers, phone' },
    ],
    hardPart:
      'Keeping the engine pure: every XP change is a function of the vault, so undo, replays and edits made by hand in Obsidian all agree with what the app shows.',
    outcome: [
      '1,200+ tests across engine, server and web, plus Playwright end-to-end runs with an axe WCAG check on every screen.',
      'Plans my day every morning and talks me through it, without me typing a thing.',
    ],
    stack: ['TypeScript', 'React', 'Hono', 'SQLite', 'Python', 'faster-whisper', 'Piper', 'Home Assistant', 'Tailscale'],
    links: [],
    images: [],
  },
  {
    slug: 'mechmyday',
    name: 'MechMyDay',
    tagline: 'Your car breaks down. Your wallet shouldn’t. Startup MVP built for a weekend pitch.',
    plain:
      "When your car acts up, you describe it (even by voice), and the app explains what's probably wrong, shows you how to fix it yourself, or gets you fair quotes from nearby mechanics.",
    audience: 'drivers and mechanics',
    period: 'Nov 2026',
    status: 'PITCHED',
    categories: ['ai', 'full-stack'],
    featured: true,
    metric: { value: '35k', label: 'car configurations, so advice matches your exact engine' },
    problem:
      'Drivers walk into a shop not knowing what is wrong or what a fair price is. Good mobile mechanics have no easy way to find them. I built the MVP for UC Startup Weekend and pitched it on 2026-11-15.',
    built: [
      'Drivers pick their exact car and describe the problem however is easiest: talking, typing, a photo or a dashboard code — a Next.js 16 PWA over 35k EPA vehicle configurations.',
      'A few quick tap-to-answer questions turn that into a clear report: likely causes, how hard a DIY fix is, the right parts and videos — at most five AI questions, with an early stop for safety.',
      'Local mechanics weigh in and quote, so drivers compare fair prices and see what most mechanics agree on — vetting, consensus votes, a dynamic fee and a simulated pay-first escrow.',
      'A step-by-step 3D repair guide that still works with no signal in a parking lot — looping clips with torque callouts, cached by a service worker.',
    ],
    pipeline: [
      { label: 'driver', detail: 'voice / photo / OBD code' },
      { label: 'AI triage', detail: '≤5 questions, safety stop' },
      { label: 'case file', detail: 'causes, parts, DIY guide' },
      { label: 'mechanics', detail: 'consensus + quotes' },
      { label: 'escrow', detail: 'pay → held → payout' },
    ],
    hardPart:
      'Safety over engagement: the chat cuts itself short the moment an answer sounds dangerous and offers "show me my options now" instead of another question.',
    outcome: [
      'Working end-to-end demo for the pitch: driver, mechanic and admin flows, tested in Chrome from start to finish.',
      'Rebuilt after the pitch for thumbs: pinned one-tap navigation, a case file that is always in reach and a road-sign visual identity.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'SQLite', 'Drizzle', 'Zod', 'PWA'],
    links: [],
    images: [],
  },
  {
    slug: 'panda',
    name: 'Panda',
    tagline: 'Say “Panda, start a task” and a coding agent opens in its own git worktree.',
    plain:
      'A voice assistant on my laptop: I say what I want built, and it starts the work on its own, but it always asks me before doing anything risky.',
    audience: 'me',
    period: 'Dec 2026 — now',
    status: 'BUILDING',
    categories: ['ai', 'systems'],
    featured: true,
    metric: { value: '3', label: 'trust levels: risky steps always need a tap, never just a voice' },
    problem:
      'Voice assistants can either do nothing useful or far too much. I wanted a laptop-wide chief of staff that can start real engineering work, where every risky step still needs a human.',
    built: [
      'I say what I need; it answers “on it”, writes the request down and starts the work where I can watch it — reuses Hunter’s local voice, opens an AI coding session in a fresh git worktree.',
      'It tells me out loud when the plan is ready for my OK, and again when the job is done, with a summary.',
      'Anything risky waits for me: talking and reading are free, work in its own sandbox is automatic, and publishing, sending, deleting or installing needs a tap on screen or phone.',
    ],
    pipeline: [
      { label: 'wake word', detail: 'local speech-to-text' },
      { label: 'task brief', detail: 'written to the vault' },
      { label: 'worktree', detail: 'isolated branch per task' },
      { label: 'agent session', detail: 'visible, normal prompts' },
      { label: 'spoken report', detail: 'plan ready / done' },
    ],
    hardPart:
      'Voice can’t be authenticated (a TV can say “Panda”), so the voice path never gets a shell. It can only write a brief; everything after that happens where I can see it.',
    outcome: [
      'Phase 1 (task launcher) is built and running. A rebuilt voice with a better phonemizer is in testing.',
    ],
    stack: ['TypeScript', 'Python', 'faster-whisper', 'Piper', 'git worktrees', 'systemd'],
    links: [],
    images: [],
  },
  {
    slug: 'whereditgo',
    name: 'whereditgo',
    tagline: 'A personal finance tracker that answers one question: where did my money go?',
    plain:
      'A private money tracker that pulls in my bank accounts and shows, simply, where my money went each month.',
    audience: 'me',
    period: 'Dec 2026',
    status: 'LIVE',
    categories: ['full-stack'],
    problem:
      'My money is spread across checking, credit cards and shared expenses, and no app showed it the way I think about it.',
    built: [
      'Next.js App Router, TypeScript, Tailwind v4 and Drizzle on Postgres, with bank sync through Plaid.',
      'Magic-link sign-in that only one email address can use.',
      'Row-level security is on for every table with no policies, so the database’s public API can read nothing. Only the server talks to Postgres.',
      'Every deploy runs migrations and a safe re-runnable seed, so the database sets itself up.',
    ],
    pipeline: [
      { label: 'banks', detail: 'Plaid sync' },
      { label: 'server', detail: 'Next.js actions' },
      { label: 'Postgres', detail: 'RLS locked down' },
      { label: 'dashboard', detail: 'by account + category' },
    ],
    outcome: ['I open it instead of five banking apps when I want to know where my month went.'],
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Drizzle', 'Postgres', 'Supabase Auth', 'Plaid'],
    links: [],
    images: [],
  },
  {
    slug: 'invoice-manager',
    name: 'Invoice Manager',
    tagline: 'GST invoicing for a real small business in India, locked down like a bank.',
    plain:
      'A website that lets a small business create official tax invoices and quotes in minutes, protected by a two-step login.',
    audience: 'a small business',
    period: 'Aug 2026',
    status: 'LIVE',
    categories: ['full-stack'],
    problem:
      'A design business in India was making GST invoices and quotations by hand. The owner needed to do it remotely, safely, from anywhere.',
    built: [
      'A Next.js app with a relational Postgres schema (Drizzle), server-side validation with Zod and client-side PDF export.',
      'Security in layers: bcrypt passwords, TOTP two-factor login, encrypted sessions, rate limiting and an IP allowlist.',
      'Vitest unit tests on the GST math and the auth logic.',
    ],
    pipeline: [
      { label: 'login', detail: 'password + TOTP' },
      { label: 'quote', detail: 'line items, GST rules' },
      { label: 'invoice', detail: 'validated server-side' },
      { label: 'PDF', detail: 'exported in the browser' },
    ],
    outcome: ['The business makes its invoices and quotes with it, from anywhere, instead of by hand.'],
    stack: ['Next.js', 'TypeScript', 'Postgres', 'Drizzle', 'Zod', 'Vitest', 'Vercel'],
    links: [],
    images: [],
  },
  {
    slug: 'blockinator',
    name: 'blockinator',
    tagline: 'Instagram without the infinite scroll. iOS app built on Linux, no Mac.',
    plain:
      'A phone app that lets you keep using Instagram for messages and friends, but switches off the endless video feed once your daily time is up.',
    audience: 'anyone who doomscrolls',
    period: 'Jul 2026',
    status: 'SHIPPED',
    categories: ['mobile'],
    metric: { value: '2', label: 'phones covered: iPhone and Android, from one design' },
    problem:
      'Screen Time can only block Instagram entirely. I still wanted DMs and friends, just not Reels and Explore once my daily allowance runs out.',
    built: [
      'You keep messages and friends; the endless video feed switches off when your time is up — native apps (Kotlin, Swift) that wrap Instagram in their own WebView with injected filters.',
      'A video a friend sends you still opens; only the feed is blocked — a route classifier that tells /reels/ apart from /reel/<id>.',
      'No cheating by force-quitting: the daily allowance is saved every second.',
      'Built the iPhone app without owning a Mac — signed and deployed from Linux with xtool, core logic unit-tested on Linux.',
    ],
    pipeline: [
      { label: 'WebView', detail: 'real Instagram session' },
      { label: 'route shim', detail: 'JS → native bridge' },
      { label: 'classifier', detail: '/reels/ vs /reel/<id>' },
      { label: 'allowance', detail: 'persisted per tick' },
      { label: 'overlay', detail: 'blocks when spent' },
    ],
    hardPart:
      'Android delivers JavaScript bridge callbacks on a background thread; touching the WebView from there would crash on the first blocked page. The fix was a hop to the UI thread. iOS already guarantees the main thread.',
    outcome: ['Android and iOS versions live in one repo and share one design, with the core logic unit-tested on both.'],
    stack: ['Kotlin', 'Swift', 'SwiftUI', 'WebView', 'xtool'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/blockinator' }],
    images: [],
  },
  {
    slug: 'laptop',
    name: 'The Laptop',
    tagline: 'My Arch/Hyprland machine, treated like production: kernel modules, guards, health checks.',
    plain:
      'I treat my own computer like a product: when something breaks, I find the real cause and build a fix that keeps it from happening again.',
    audience: 'me',
    period: '2026',
    status: 'DAILY',
    categories: ['systems'],
    metric: { value: '8 kHz', label: 'how often my game controller reports, via my own kernel module' },
    problem:
      'A gaming laptop with three monitors, two GPUs and a dual boot breaks in creative ways. I would rather write a fix once than live with it.',
    built: [
      'A custom DKMS kernel module that polls a PS5 DualSense controller at 8 kHz over USB, because the usual polling knobs do nothing on xHCI.',
      'A wallpaper plugin that spans one image across three monitors of different sizes, sliced by real millimeters so lines line up across the bezels.',
      'Guard services that keep Linux first in the UEFI boot order after Windows changes it, and that put game windows on the right monitor at native aspect.',
      'Hourly health checks with desktop alerts for failed services, GPU memory pressure and display flip timeouts.',
    ],
    pipeline: [
      { label: 'symptom', detail: 'crash, lag, odd window' },
      { label: 'root cause', detail: 'logs, dmesg, coredumps' },
      { label: 'fix', detail: 'config, service or module' },
      { label: 'guard', detail: 'alert if it comes back' },
    ],
    outcome: ['Problems get fixed once, then watched: if one comes back, I hear about it before it bites.'],
    stack: ['Linux', 'C', 'DKMS', 'systemd', 'Hyprland', 'QML', 'Bash'],
    links: [],
    images: [],
  },
  {
    slug: 'dayplan',
    name: 'DayPlan',
    tagline: 'Wakes up before I do and writes my whole day into my calendar.',
    plain:
      'A tool that reads all my calendars and class deadlines every morning, plans my day for me, and texts me reminders.',
    audience: 'me',
    period: 'Jul 2026',
    status: 'SHIPPED',
    categories: ['ai', 'systems'],
    problem:
      'My commitments live in four calendars and a course site. Planning the day by hand took longer than some of the tasks.',
    built: [
      'Separate integration modules pull Google, Outlook, Luma and Canvas. An LLM reasons about the day, and the result is validated before anything is written.',
      'Runs on a scheduled GitHub Actions job, so it needs no always-on computer.',
      'Telegram reminders, plus replan prompts you accept with one tap. A local Flask dashboard edits habits and fixes placements.',
    ],
    pipeline: [
      { label: '4 calendars', detail: 'Google, Outlook, Luma, Canvas' },
      { label: 'LLM planner', detail: 'reasons about the day' },
      { label: 'validator', detail: 'rejects bad plans' },
      { label: 'calendar + Telegram', detail: 'written, then reminded' },
    ],
    outcome: ['My day is already planned before I wake up, and verified end-to-end with tests over every integration.'],
    stack: ['Python', 'Flask', 'GitHub Actions', 'Google Calendar API', 'Telegram'],
    links: [],
    images: [],
  },
  {
    slug: 'focusforce',
    name: 'FocusForce',
    tagline: 'A Linux website blocker with daily time budgets, enforced in /etc/hosts.',
    plain:
      'A program that blocks distracting websites on a computer, with a daily time allowance per site.',
    audience: 'anyone on Linux',
    period: 'Aug 2026',
    status: 'SHIPPED',
    categories: ['systems'],
    problem:
      'Browser extensions are easy to switch off. I wanted blocking at the system level: YouTube blocked 9–5, Reddit capped at 20 minutes a day.',
    built: [
      'Blocks configured sites by default by writing them into /etc/hosts, and opens them only while budget remains.',
      'An abstract BlockRule class with BudgetRule and ScheduleRule subclasses. A Site just asks its rules, so new rule types need no changes elsewhere.',
    ],
    pipeline: [
      { label: 'config', detail: 'sites + rules' },
      { label: 'rules', detail: 'budget / schedule' },
      { label: '/etc/hosts', detail: 'block or allow' },
    ],
    outcome: ['Built for my programming languages course (CS3003), with tests.'],
    stack: ['Python', 'Linux', 'OOP'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/focus-enforcer' }],
    images: [],
  },
  {
    slug: 'truflo',
    name: 'TruFlo',
    tagline: 'A startup focus app where quitting a task burns your XP. I led a team of five.',
    plain:
      'A focus app, built with a five-person startup team I led, that rewards you for finishing what you start.',
    audience: 'people who procrastinate',
    period: '2025',
    status: 'LIVE',
    categories: ['full-stack'],
    problem:
      'Productivity apps reward starting, not finishing. We wanted a focus tool where follow-through is the thing that pays.',
    built: [
      'Led a team of five software engineers and marketers, all older than me.',
      'Starting a task locks part of its XP, finishing unlocks it and quitting burns it. A trust score eases the lock the more you follow through.',
      'React and Firebase, with live leaderboards and progress graphs.',
    ],
    pipeline: [
      { label: 'start', detail: 'XP locked' },
      { label: 'finish', detail: 'XP unlocked' },
      { label: 'quit', detail: 'XP burned' },
      { label: 'trust score', detail: 'eases the lock ratio' },
    ],
    outcome: ['Live at trufloapp.com.'],
    stack: ['React', 'Firebase', 'Zustand', 'Vercel'],
    links: [{ label: 'LIVE DEMO', href: 'https://trufloapp.com' }],
    images: [
      '/screenshots/truflo/P1.png',
      '/screenshots/truflo/P2.png',
      '/screenshots/truflo/P3.png',
      '/screenshots/truflo/P4.png',
    ],
  },
  {
    slug: 'bindery',
    name: 'bindery',
    tagline: 'A self-hosted ebook and PDF reader that tracks reading sessions and daily goals.',
    plain:
      'My own private online bookshelf for reading e-books and PDFs, which tracks how much I read each day.',
    audience: 'readers',
    period: 'Jul 2026',
    status: 'LIVE',
    categories: ['full-stack'],
    problem: 'I wanted my books on my own server, with reading stats that keep me honest.',
    built: [
      'React client and Node/Express server backed by SQLite, storing files on disk.',
      'Reading-session tracking, highlights and daily page goals, with PDFs rendered by pdf.js.',
    ],
    pipeline: [
      { label: 'upload', detail: 'EPUB / PDF' },
      { label: 'reader', detail: 'pdf.js, highlights' },
      { label: 'sessions', detail: 'SQLite' },
      { label: 'goals', detail: 'pages per day' },
    ],
    outcome: ['Live demo on Vercel; source on GitHub.'],
    stack: ['React', 'Vite', 'Node', 'Express', 'SQLite', 'pdf.js'],
    links: [
      { label: 'LIVE DEMO', href: 'https://bindery-beta.vercel.app' },
      { label: 'VIEW REPO', href: 'https://github.com/Sourish11/bindery' },
    ],
    images: ['/screenshots/bindery/p1.png', '/screenshots/bindery/P2.png', '/screenshots/bindery/p3.png'],
  },
  {
    slug: 'coop-tracker',
    name: 'coop-tracker',
    tagline: 'A co-op application tracker with a one-click job capture extension and on-device AI.',
    plain:
      'A tool that keeps track of every internship I apply to, and saves a job posting with one click.',
    audience: 'students hunting internships',
    period: 'May 2026',
    status: 'SHIPPED',
    categories: ['ai', 'full-stack'],
    problem: 'Applying to dozens of co-ops meant retyping every posting into a spreadsheet.',
    built: [
      'A React SPA with a Kanban pipeline from Saved to Offer, with no backend: everything lives in the browser.',
      'A Chrome MV3 extension that captures role, requirements, skills and deadlines from a job page in one click.',
      'Local LLM analysis through Ollama surfaces role type, seniority and must-have skills, with no API keys or cloud.',
    ],
    pipeline: [
      { label: 'job page', detail: 'one-click capture' },
      { label: 'extension', detail: 'Chrome MV3' },
      { label: 'Ollama', detail: 'on-device analysis' },
      { label: 'Kanban', detail: 'Saved → Offer' },
    ],
    outcome: ['Open source on GitHub.'],
    stack: ['React', 'TypeScript', 'Vite', 'Ollama', 'Chrome MV3'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/coop-tracker' }],
    images: ['/screenshots/coop-tracker/image.png', '/screenshots/coop-tracker/p2.png'],
  },
  {
    slug: 'travel-planner',
    name: 'Travel_Planner',
    tagline: 'An AI travel planner that finds hotels and attractions and optimizes routes day by day.',
    plain:
      "Tell it where you're going, and it suggests hotels and sights and plans the best route for each day.",
    audience: 'travelers',
    period: 'Mar 2026',
    status: 'SHIPPED',
    categories: ['ai', 'full-stack'],
    problem: 'Planning a multi-day trip meant juggling maps, reviews and routes across tabs.',
    built: [
      'A Next.js frontend and a Python Flask backend.',
      'Google Places finds hotels and attractions; Google Directions optimizes the route for each day.',
    ],
    pipeline: [
      { label: 'trip input', detail: 'where, when, vibe' },
      { label: 'Places API', detail: 'hotels + sights' },
      { label: 'Directions API', detail: 'route per day' },
      { label: 'itinerary', detail: 'day-wise plan' },
    ],
    outcome: ['Open source on GitHub.'],
    stack: ['Next.js', 'Flask', 'Python', 'Google Maps API'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/Travel_Planner' }],
    images: [],
  },
];

export function findProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
