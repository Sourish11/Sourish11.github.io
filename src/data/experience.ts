export interface ExperienceEntry {
  org: string;
  role: string;
  start: string;
  end: string;
  status: 'OK' | 'RUNNING';
  bullets: string[];
  stack: string[];
}

export const experience: ExperienceEntry[] = [
  {
    org: 'IASRL — University of Cincinnati',
    role: 'AI Research Engineer',
    start: 'Feb 2026',
    end: 'May 2026',
    status: 'OK',
    bullets: [
      'Independently built an end-to-end CV pipeline that tracks lizard movement from video, contributing to a research paper.',
      'Redesigned the pipeline to run on GPU acceleration cutting processing time by 3-5x.',
      'Automated checkpointing so long jobs could resume without losing progress.',
    ],
    stack: ['Python', 'PyTorch', 'CUDA', 'OpenCV'],
  },
  {
    org: "Cincinnati Children's",
    role: 'Software Engineer Co-op',
    start: 'Aug 2025',
    end: 'Dec 2025',
    status: 'OK',
    bullets: [
      'Built and maintained clinical/research web apps across 4 enterprise apps using React, TypeScript, and .NET/C#.',
      'Engineered a generalized MUI theme system referenced across all projects; added TypeScript client-side validation to streamline doctor workflows.',
    ],
    stack: ['React', 'TypeScript', '.NET', 'MUI', 'Azure DevOps'],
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
  },
];
