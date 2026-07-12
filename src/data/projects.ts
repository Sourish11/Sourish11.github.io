export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    name: 'coop-tracker',
    description:
      'A co-op/internship application tracker: a React SPA for managing applications and tailoring resumes/cover letters per job, plus an optional job-board scout server and a one-click capture browser extension. Zero backend for core tracking.',
    tags: ['React', 'TypeScript', 'Vite', 'Ollama', 'Chrome MV3'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/coop-tracker' }],
  },
  {
    name: 'bindery',
    description:
      'A self-hosted ebook/PDF reader with reading-session tracking, highlights, and daily-page goals. React client + Node/Express server backed by SQLite, storing files on disk.',
    tags: ['React', 'Vite', 'Node', 'Express', 'SQLite', 'pdf.js'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/bindery' }],
  },
  {
    name: 'Travel_Planner',
    description:
      'An AI travel planner: a Next.js frontend and Python Flask backend that use Google Places and Directions APIs to find hotels and attractions and optimize day-wise routes.',
    tags: ['Next.js', 'Flask', 'Python', 'Google Maps API'],
    links: [{ label: 'VIEW REPO', href: 'https://github.com/Sourish11/Travel_Planner' }],
  },
  {
    name: 'TruFlo',
    description:
      'A mental-health productivity app with AI-assisted task generation: describe a goal and it breaks it into subtasks by mood and time available, synced with a Discord bot for a cross-platform experience.',
    tags: ['React', 'TypeScript', 'AI'],
    links: [{ label: 'LIVE DEMO', href: 'https://truflo-web.vercel.app' }],
  },
];
