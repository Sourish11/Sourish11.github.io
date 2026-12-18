export interface StoryBar {
  label: string;
  value: number;
}

export interface ExperienceEntry {
  org: string;
  role: string;
  start: string;
  end: string;
  status: 'OK' | 'RUNNING';
  bullets: string[];
  stack: string[];
  /** One sentence for readers who don't write software. */
  plain?: string;
  /** Optional deeper story, shown when the entry is expanded. */
  story?: {
    title: string;
    text: string;
    chart?: { caption: string; unit: string; bars: StoryBar[] };
    photo?: { src: string; alt: string };
  };
}

export const experience: ExperienceEntry[] = [
  {
    org: 'Learn21 — edWise',
    role: 'Software Engineer Co-op',
    start: 'Aug 2026',
    end: 'Dec 2026',
    status: 'OK',
    bullets: [
      'Wrote the team’s 1,700-line UI style guide and used it to redesign 8 pages and the navigation every user sees.',
      'Cut review comments per UI change from 3.7 to 0.3 by agreeing on designs with the product lead before building.',
      'Landed 61 merged changes (205 commits) in 15 weeks across UI, SQL/EF data fixes and Ohio-specific reporting logic.',
    ],
    stack: ['C#', '.NET', 'SQL Server', 'HTML / CSS'],
    plain: 'Helped improve the website K-12 schools use to run their career-tech programs, and wrote the design rulebook the team now follows.',
    story: {
      title: 'learning to ask first',
      text: 'In October my UI merge requests drew 3.7 review comments each. From November I showed mockups before writing code; for one page I made four, and only the one that moved no buttons went ahead, because teachers notice when buttons move mid-year. After that, comments dropped to 0.3 per MR, and 18 of 26 merged with none at all.',
      chart: {
        caption: 'Review comments per UI merge request',
        unit: '',
        bars: [
          { label: 'Aug–Sep', value: 2.3 },
          { label: 'Oct', value: 3.7 },
          { label: 'Nov–Dec', value: 0.3 },
        ],
      },
      photo: { src: '/photos/learn21-team.webp', alt: 'The Learn21 team and me with the company banner, December 2026' },
    },
  },
  {
    org: 'IASRL — University of Cincinnati',
    role: 'AI Research Engineer',
    start: 'Feb 2026',
    end: 'May 2026',
    status: 'OK',
    bullets: [
      'Gave biologists precise 3D movement data from slow-motion lizard video, built on my own end to end as a multi-camera computer vision pipeline.',
      'Made multi-hour jobs 3–5x faster and crash-safe: moved processing to the GPU and added checkpoints so a run resumes where it stopped.',
      'Kept results usable when a camera loses sight of the animal: AI point tracking (CoTracker), automated video sync and multi-view triangulation with a two-camera fallback.',
    ],
    stack: ['Python', 'PyTorch', 'CUDA', 'OpenCV'],
    plain: 'Built software that watches slow-motion video of lizards and measures exactly how they move in 3D, for a biology research team.',
  },
  {
    org: "Cincinnati Children's",
    role: 'Software Engineer Co-op',
    start: 'Aug 2025',
    end: 'Dec 2025',
    status: 'OK',
    bullets: [
      'Built and maintained 4 web apps that doctors and researchers rely on, in React, TypeScript and .NET/C# (250+ commits, 45+ multi-file PRs).',
      'Made doctor-facing forms catch mistakes before they are sent, and built the shared theme every one of the team’s apps uses.',
    ],
    stack: ['React', 'TypeScript', '.NET', 'MUI', 'Azure DevOps'],
    plain: "Built web apps that doctors and researchers at a major children's hospital use in their daily work.",
    story: {
      title: 'from my manager’s letter',
      text: '“Able to take high-level requirements, ask the right questions, and produce the right output the first time almost every time.” — my manager at Cincinnati Children’s',
    },
  },
  {
    org: 'Novel Devices Lab — University of Cincinnati',
    role: 'Research Student',
    start: 'Jan 2025',
    end: 'Aug 2025',
    status: 'OK',
    bullets: [
      'Engineered a micro-scale sensor testing system that cut reagent use by 90%+ and enabled real-time observation.',
    ],
    stack: ['Hardware', 'Sensors'],
    plain: 'Built a tiny-scale testing setup that let the lab run experiments with a fraction of the chemicals.',
  },
];
