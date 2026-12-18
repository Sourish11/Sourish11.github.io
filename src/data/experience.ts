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
      'Landed 61 merged MRs (205 commits) in a 15-week term on edWise, a CTE data platform for K-12 schools, across UI, SQL/EF data fixes and Ohio-specific reporting logic.',
      'Wrote the team’s 1,700-line UI style guide and used it to redesign 8 pages and the shared app shell.',
      'Cut review comments per UI change from 3.7 to 0.3 by agreeing on designs with the product lead before building.',
    ],
    stack: ['C#', '.NET', 'SQL Server', 'HTML / CSS'],
    plain: 'Helped improve the website K-12 schools use to run their career-tech programs, and wrote the design rulebook the team now follows.',
    story: {
      title: 'learning to ask first',
      text: 'In October my UI merge requests drew 3.7 review comments each. From November I showed mockups before writing code; for one page I made four, and only the one that moved no buttons went ahead, because teachers notice when buttons move mid-year. After that, comments dropped to 0.3 per MR, and 18 of 26 merged with none at all.',
      chart: {
        caption: 'review comments per UI merge request',
        unit: '',
        bars: [
          { label: 'Aug–Sep', value: 2.3 },
          { label: 'Oct', value: 3.7 },
          { label: 'Nov–Dec', value: 0.3 },
        ],
      },
    },
  },
  {
    org: 'IASRL — University of Cincinnati',
    role: 'AI Research Engineer',
    start: 'Feb 2026',
    end: 'May 2026',
    status: 'OK',
    bullets: [
      'Built, on my own, an end-to-end multi-camera pipeline that turns high-speed lizard video into 3D motion data for biomechanics research.',
      'Combined AI point tracking (CoTracker), automated video sync and multi-view triangulation, with a fallback when one camera loses sight.',
      'Moved the pipeline to the GPU, cutting processing time by 3–5x, and added checkpoints so long jobs resume without losing progress.',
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
      'Built and maintained 4 clinical and research web apps in React, TypeScript and .NET/C#, across 250+ commits and 45+ multi-file PRs.',
      'Built a shared MUI theme system used across every project, and TypeScript validation that cut bad requests from doctor-facing forms.',
    ],
    stack: ['React', 'TypeScript', '.NET', 'MUI', 'Azure DevOps'],
    plain: "Built web apps that doctors and researchers at a major children's hospital use in their daily work.",
    story: {
      title: 'from my manager’s letter',
      text: '“Able to take high-level requirements, ask the right questions, and produce the right output the first time almost every time.” — Brad Blackmore, Manager IS',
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
