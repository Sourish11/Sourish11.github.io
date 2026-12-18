export interface ProjectLink {
  label: string;
  href: string;
}

export type Category = 'ai' | 'full-stack' | 'systems' | 'mobile';

export type Status = 'BUILDING' | 'LIVE' | 'SHIPPED' | 'AWARD' | 'DAILY';

export interface PipelineStep {
  label: string;
  detail: string;
  /** Plain-words label shown on cards (the case file keeps the technical one). */
  short?: string;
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
  /** One plain sentence: how it turned out. */
  result: string;
  outcome: string[];
  stack: string[];
  links: ProjectLink[];
  images: string[];
  /** Optional short looping clip, shown before the pictures. */
  video?: { mp4: string; webm: string; poster: string; caption: string };
}

export const CATEGORY_LABELS: Record<Category, string> = {
  ai: 'uses AI',
  'full-stack': 'web apps',
  systems: 'under the hood',
  mobile: 'phone apps',
};

export const projects: Project[] = [
  {
    slug: 'mechmyday',
    name: 'MechMyDay',
    tagline: 'Your car breaks down. Your wallet shouldn’t.',
    plain:
      "When your car acts up, you describe it (even by voice), and the app explains what's probably wrong, shows you how to fix it yourself, or gets you fair quotes from nearby mechanics.",
    audience: 'drivers and mechanics',
    period: 'Nov 2026',
    status: 'AWARD',
    featured: true,
    categories: ['ai', 'full-stack'],
    metric: { value: '2nd', label: 'place at UC Startup Weekend 2026' },
    problem:
      'Drivers walk into a shop not knowing what is wrong or what a fair price is. Good mobile mechanics have no easy way to find them. Our team took the idea to UC Startup Weekend; I built the working MVP over the weekend, and we pitched it on 2026-11-15 and won 2nd place.',
    built: [
      'Drivers pick their exact car and describe the problem however is easiest: talking, typing, a photo or a dashboard code — a Next.js 16 PWA over 35k EPA vehicle configurations.',
      'A few quick tap-to-answer questions turn that into a clear report: likely causes, how hard a DIY fix is, the right parts and videos — at most five AI questions, with an early stop for safety.',
      'Local mechanics weigh in and quote, so drivers compare fair prices and see what most mechanics agree on — vetting, consensus votes, a dynamic fee and a simulated pay-first escrow.',
      'A step-by-step 3D repair guide that still works with no signal in a parking lot — looping clips with torque callouts, cached by a service worker.',
    ],
    pipeline: [
      { label: 'driver', detail: 'voice / photo / OBD code', short: 'you describe it' },
      { label: 'AI triage', detail: '≤5 questions, safety stop', short: 'a few questions' },
      { label: 'case file', detail: 'causes, parts, DIY guide', short: 'clear report' },
      { label: 'mechanics', detail: 'consensus + quotes', short: 'mechanics weigh in' },
      { label: 'escrow', detail: 'pay → held → payout', short: 'pay safely' },
    ],
    hardPart:
      'Safety over engagement: the chat cuts itself short the moment an answer sounds dangerous and offers "show me my options now" instead of another question.',
    result: 'A few taps turn “it’s making a weird noise” into a clear report and fair quotes side by side.',
    outcome: [
      '2nd place at UC Startup Weekend 2026, pitched with a working end-to-end demo: driver, mechanic and admin flows, tested in Chrome from start to finish.',
      'Rebuilt after the pitch for thumbs: pinned one-tap navigation, a case file that is always in reach and a road-sign visual identity.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'SQLite', 'Drizzle', 'Zod', 'PWA'],
    links: [],
    video: {
      mp4: '/screenshots/mechmyday/guide-3d.mp4',
      webm: '/screenshots/mechmyday/guide-3d.webm',
      poster: '/screenshots/mechmyday/guide-3d-poster.webp',
      caption: 'The app’s 3D repair guide for my own car: replacing the ignition coil, step by step',
    },
    images: [
      '/screenshots/mechmyday/app-3up.webp',
      '/screenshots/mechmyday/app-2up.webp',
    ],
  },
  {
    slug: 'hunter',
    name: 'Hunter System',
    tagline: 'A real-life RPG: my actual day turns into quests, XP and hunter ranks.',
    plain:
      'An app that turns my real to-do list into a video game: finishing work and daily habits earns points and levels, and it can plan my day and talk to me out loud.',
    audience: 'me, every day',
    period: 'Oct 2026 — now',
    status: 'BUILDING',
    featured: true,
    categories: ['ai', 'full-stack', 'systems'],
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
      { label: 'calendar + laptop', detail: 'events, focus time, git activity', short: 'reads my day' },
      { label: 'game master', detail: 'LLM plans the day, judges quest changes', short: 'plans it' },
      { label: 'engine', detail: 'XP, stats, ranks E→S, coins', short: 'keeps score' },
      { label: 'vault', detail: 'Markdown is truth, SQLite is cache', short: 'saves to notes' },
      { label: 'web + voice', detail: 'React app, speakers, phone', short: 'talks back' },
    ],
    hardPart:
      'Keeping the engine pure: every XP change is a function of the vault, so undo, replays and edits made by hand in Obsidian all agree with what the app shows.',
    result: 'I use it every day to plan and track my work.',
    outcome: [
      'Plans my day every morning and talks me through it, without me typing a thing.',
      '1,200+ tests across engine, server and web, plus Playwright end-to-end runs with an axe WCAG check on every screen.',
    ],
    stack: ['TypeScript', 'React', 'Hono', 'SQLite', 'Python', 'faster-whisper', 'Piper', 'Home Assistant', 'Tailscale'],
    links: [],
    images: [
      '/screenshots/hunter/plan.webp',
      '/screenshots/hunter/2-levelup.webp',
      '/screenshots/hunter/3-hero-desktop.webp',
      '/screenshots/hunter/rank-s.webp',
    ],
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
    featured: true,
    categories: ['full-stack'],
    problem:
      'A design business in India was making GST invoices and quotations by hand. The owner needed to do it remotely, safely, from anywhere.',
    built: [
      'A Next.js app with a relational Postgres schema (Drizzle), server-side validation with Zod and client-side PDF export.',
      'Security in layers: bcrypt passwords, TOTP two-factor login, encrypted sessions, rate limiting and an IP allowlist.',
      'Vitest unit tests on the GST math and the auth logic.',
    ],
    pipeline: [
      { label: 'login', detail: 'password + TOTP', short: 'secure login' },
      { label: 'quote', detail: 'line items, GST rules', short: 'build a quote' },
      { label: 'invoice', detail: 'validated server-side', short: 'make the invoice' },
      { label: 'PDF', detail: 'exported in the browser', short: 'download PDF' },
    ],
    result: 'Live, and the business uses it instead of doing invoices by hand.',
    outcome: ['The business makes its invoices and quotes with it, from anywhere, instead of by hand.'],
    stack: ['Next.js', 'TypeScript', 'Postgres', 'Drizzle', 'Zod', 'Vitest', 'Vercel'],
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
      { label: 'banks', detail: 'Plaid sync', short: 'bank data' },
      { label: 'server', detail: 'Next.js actions', short: 'sorted' },
      { label: 'Postgres', detail: 'RLS locked down', short: 'locked down' },
      { label: 'dashboard', detail: 'by account + category', short: 'clear picture' },
    ],
    result: 'Live, and it is where I check my spending now.',
    outcome: ['I open it instead of five banking apps when I want to know where my month went.'],
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Drizzle', 'Postgres', 'Supabase Auth', 'Plaid'],
    links: [],
    images: [
      '/screenshots/whereditgo/home.webp',
      '/screenshots/whereditgo/transactions.webp',
      '/screenshots/whereditgo/subscriptions.webp',
    ],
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
    metric: { value: '3', label: 'trust levels: risky steps always need a tap, never just a voice' },
    problem:
      'Voice assistants can either do nothing useful or far too much. I wanted a laptop-wide chief of staff that can start real engineering work, where every risky step still needs a human.',
    built: [
      'I say what I need; it answers “on it”, writes the request down and starts the work where I can watch it — reuses Hunter’s local voice, opens an AI coding session in a fresh git worktree.',
      'It tells me out loud when the plan is ready for my OK, and again when the job is done, with a summary.',
      'Anything risky waits for me: talking and reading are free, work in its own sandbox is automatic, and publishing, sending, deleting or installing needs a tap on screen or phone.',
    ],
    pipeline: [
      { label: 'wake word', detail: 'local speech-to-text', short: 'hears the ask' },
      { label: 'task brief', detail: 'written to the vault', short: 'writes it down' },
      { label: 'worktree', detail: 'isolated branch per task', short: 'sets up a sandbox' },
      { label: 'agent session', detail: 'visible, normal prompts', short: 'does the work' },
      { label: 'spoken report', detail: 'plan ready / done', short: 'reports back' },
    ],
    hardPart:
      'Voice can’t be authenticated (a TV can say “Panda”), so the voice path never gets a shell. It can only write a brief; everything after that happens where I can see it.',
    result: 'It works today: I can start a coding task with my voice.',
    outcome: [
      'Phase 1 (task launcher) is built and running. A rebuilt voice with a better phonemizer is in testing.',
    ],
    stack: ['TypeScript', 'Python', 'faster-whisper', 'Piper', 'git worktrees', 'systemd'],
    links: [],
    images: [
      '/screenshots/panda/panda.webp',
    ],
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
    metric: { value: '5', label: 'people on the startup team I led' },
    problem:
      'Productivity apps reward starting, not finishing. We wanted a focus tool where follow-through is the thing that pays.',
    built: [
      'Led a team of five software engineers and marketers, all older than me.',
      'Starting a task locks part of its XP, finishing unlocks it and quitting burns it. A trust score eases the lock the more you follow through.',
      'React and Firebase, with live leaderboards and progress graphs.',
    ],
    pipeline: [
      { label: 'start', detail: 'XP locked', short: 'start a task' },
      { label: 'finish', detail: 'XP unlocked', short: 'finish it' },
      { label: 'quit', detail: 'XP burned', short: 'or quit' },
      { label: 'trust score', detail: 'eases the lock ratio', short: 'trust grows' },
    ],
    result: 'Launched as a live website at trufloapp.com.',
    outcome: ['Live at trufloapp.com.'],
    stack: ['React', 'Firebase', 'Zustand', 'Vercel'],
    links: [{ label: 'LIVE DEMO', href: 'https://trufloapp.com' }],
    images: [
      '/screenshots/truflo/P1.webp',
      '/screenshots/truflo/P2.webp',
      '/screenshots/truflo/P3.webp',
      '/screenshots/truflo/P4.webp',
    ],
  },
  {
    slug: 'bindery',
    name: 'bindery',
    tagline: 'A self-hosted ebook and PDF reader that tracks reading sessions and daily goals.',
    plain:
      'My own private online bookshelf for reading e-books and PDFs, which tracks how much I read each day.',
    audience: 'me, and anyone who self-hosts their books',
    period: 'Jul 2026',
    status: 'LIVE',
    categories: ['full-stack'],
    problem: 'I wanted my books on my own server, with reading stats that keep me honest.',
    built: [
      'React client and Node/Express server backed by SQLite, storing files on disk.',
      'Reading-session tracking, highlights and daily page goals, with PDFs rendered by pdf.js.',
    ],
    pipeline: [
      { label: 'upload', detail: 'EPUB / PDF', short: 'add a book' },
      { label: 'reader', detail: 'pdf.js, highlights', short: 'read it' },
      { label: 'sessions', detail: 'SQLite', short: 'log the session' },
      { label: 'goals', detail: 'pages per day', short: 'hit your goal' },
    ],
    result: 'Anyone can try the live demo: add a book and it starts counting your reading.',
    outcome: ['Live demo on Vercel; source on GitHub.'],
    stack: ['React', 'Vite', 'Node', 'Express', 'SQLite', 'pdf.js'],
    links: [
      { label: 'LIVE DEMO', href: 'https://bindery-beta.vercel.app' },
      { label: 'VIEW REPO', href: 'https://github.com/Sourish11/bindery' },
    ],
    images: [
      '/screenshots/bindery/library-light.webp',
      '/screenshots/bindery/library-dark.webp',
    ],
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
      { label: 'job page', detail: 'one-click capture', short: 'see a job' },
      { label: 'extension', detail: 'Chrome MV3', short: 'save it' },
      { label: 'Ollama', detail: 'on-device analysis', short: 'understand it' },
      { label: 'Kanban', detail: 'Saved → Offer', short: 'track it' },
    ],
    result: 'Saving a job posting takes one click instead of retyping 10+ fields.',
    outcome: ['Open source on GitHub.'],
    stack: ['React', 'TypeScript', 'Vite', 'Ollama', 'Chrome MV3'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/coop-tracker' }],
    images: [
      '/screenshots/coop-tracker/pipeline.webp',
      '/screenshots/coop-tracker/job-insight.webp',
    ],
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
      { label: 'config', detail: 'sites + rules', short: 'your sites' },
      { label: 'rules', detail: 'budget / schedule', short: 'your rules' },
      { label: '/etc/hosts', detail: 'block or allow', short: 'blocked or not' },
    ],
    result: 'A working blocker, built and tested for a university course.',
    outcome: ['Built for my programming languages course (CS3003), with tests.'],
    stack: ['Python', 'Linux', 'OOP'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/focus-enforcer' }],
    images: [
      '/screenshots/focusforce/status.webp',
    ],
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
      { label: 'WebView', detail: 'real Instagram session', short: 'open Instagram' },
      { label: 'route shim', detail: 'JS → native bridge', short: 'watch the page' },
      { label: 'classifier', detail: '/reels/ vs /reel/<id>', short: 'spot the feed' },
      { label: 'allowance', detail: 'persisted per tick', short: 'count the minutes' },
      { label: 'overlay', detail: 'blocks when spent', short: 'block when done' },
    ],
    hardPart:
      'Android delivers JavaScript bridge callbacks on a background thread; touching the WebView from there would crash on the first blocked page. The fix was a hop to the UI thread. iOS already guarantees the main thread.',
    result: 'The feed shuts off when time is up, while messages from friends keep working.',
    outcome: ['Android and iOS versions live in one repo and share one design, with the core logic unit-tested on both.'],
    stack: ['Kotlin', 'Swift', 'SwiftUI', 'WebView', 'xtool'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/blockinator' }],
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
      { label: '4 calendars', detail: 'Google, Outlook, Luma, Canvas', short: 'read calendars' },
      { label: 'LLM planner', detail: 'reasons about the day', short: 'plan the day' },
      { label: 'validator', detail: 'rejects bad plans', short: 'double-check' },
      { label: 'calendar + Telegram', detail: 'written, then reminded', short: 'calendar + texts' },
    ],
    result: 'Verified end to end: my day is planned before I wake up.',
    outcome: ['My day is already planned before I wake up, and verified end-to-end with tests over every integration.'],
    stack: ['Python', 'Flask', 'GitHub Actions', 'Google Calendar API', 'Telegram'],
    links: [],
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
      { label: 'symptom', detail: 'crash, lag, odd window', short: 'something breaks' },
      { label: 'root cause', detail: 'logs, dmesg, coredumps', short: 'find the cause' },
      { label: 'fix', detail: 'config, service or module', short: 'fix it' },
      { label: 'guard', detail: 'alert if it comes back', short: 'watch for it' },
    ],
    result: 'My daily machine: known problems are fixed, then watched.',
    outcome: ['Problems get fixed once, then watched: if one comes back, I hear about it before it bites.'],
    stack: ['Linux', 'C', 'DKMS', 'systemd', 'Hyprland', 'QML', 'Bash'],
    links: [],
    images: [],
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
      { label: 'trip input', detail: 'where, when, vibe', short: 'where + when' },
      { label: 'Places API', detail: 'hotels + sights', short: 'find places' },
      { label: 'Directions API', detail: 'route per day', short: 'plan routes' },
      { label: 'itinerary', detail: 'day-wise plan', short: 'day-by-day plan' },
    ],
    result: 'Turns hours of trip planning into a few minutes.',
    outcome: ['Open source on GitHub.'],
    stack: ['Next.js', 'Flask', 'Python', 'Google Maps API'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/Travel_Planner' }],
    images: [],
  },
];

export function findProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
