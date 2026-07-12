export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
  images: string[];
}

export const projects: Project[] = [
  {
    name: 'coop-tracker',
    description:
      'A co-op/internship application tracker: a React SPA for managing applications and tailoring resumes/cover letters per job, plus an optional job-board scout server and a one-click capture browser extension. Zero backend for core tracking.',
    tags: ['React', 'TypeScript', 'Vite', 'Ollama', 'Chrome MV3'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/coop-tracker' }],
    images: ['/screenshots/coop-tracker/image.png', '/screenshots/coop-tracker/p2.png'],
  },
  {
    name: 'bindery',
    description:
      'A self-hosted ebook/PDF reader with reading-session tracking, highlights, and daily-page goals. React client + Node/Express server backed by SQLite, storing files on disk.',
    tags: ['React', 'Vite', 'Node', 'Express', 'SQLite', 'pdf.js'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/bindery' }],
    images: [
      '/screenshots/bindery/p1.png',
      '/screenshots/bindery/P2.png',
      '/screenshots/bindery/p3.png',
    ],
  },
  {
    name: 'Travel_Planner',
    description:
      'An AI travel planner: a Next.js frontend and Python Flask backend that use Google Places and Directions APIs to find hotels and attractions and optimize day-wise routes.',
    tags: ['Next.js', 'Flask', 'Python', 'Google Maps API'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/Travel_Planner' }],
    images: [],
  },
  {
    name: 'TruFlo',
    description:
      'A startup productivity app where I led a team of five — software engineers and marketers, all older than me — to ship a gamified focus tool. Starting a task locks a chunk of its XP, finishing unlocks it, and quitting burns it, building a trust score that eases the lock ratio the more you follow through. React + Firebase, with live leaderboards and progress graphs.',
    tags: ['React', 'Firebase', 'Zustand', 'Vercel'],
    links: [{ label: 'LIVE DEMO', href: 'https://trufloapp.com' }],
    images: [
      '/screenshots/truflo/P1.png',
      '/screenshots/truflo/P2.png',
      '/screenshots/truflo/P3.png',
      '/screenshots/truflo/P4.png',
    ],
  },
];
