export interface Skill {
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
}

export interface SkillGroup {
  label: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'languages',
    skills: [
      { name: 'TypeScript', level: 5 },
      { name: 'JavaScript', level: 5 },
      { name: 'Python', level: 4 },
      { name: 'C#', level: 3 },
      { name: 'SQL', level: 3 },
      { name: 'HTML / CSS', level: 4 },
    ],
  },
  {
    label: 'frameworks',
    skills: [
      { name: 'React', level: 5 },
      { name: 'MUI', level: 4 },
      { name: 'Next.js', level: 3 },
      { name: '.NET', level: 3 },
      { name: 'OpenCV', level: 4 },
      { name: 'PyTorch', level: 3 },
    ],
  },
  {
    label: 'ai / ml',
    skills: [
      { name: 'LLM integration', level: 4 },
      { name: 'Computer vision', level: 4 },
      { name: 'CoTracker / RIFE', level: 3 },
    ],
  },
  {
    label: 'tools',
    skills: [
      { name: 'Git', level: 5 },
      { name: 'Azure DevOps', level: 4 },
      { name: 'Docker / Podman', level: 3 },
      { name: 'CI/CD', level: 4 },
    ],
  },
];
