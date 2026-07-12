export interface Skill {
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
  icon?: string; // basename in components/Icons, e.g. "TypeScript"
}

export interface SkillGroup {
  label: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'languages',
    skills: [
      { name: 'TypeScript', level: 5, icon: 'typescript-svgrepo-com' },
      { name: 'JavaScript', level: 5, icon: 'javascript-svgrepo-com' },
      { name: 'Python', level: 4, icon: 'python-svgrepo-com' },
      { name: 'C#', level: 3, icon: 'CSharp' },
      { name: 'SQL', level: 3, icon: 'MySQL' },
      { name: 'HTML / CSS', level: 4, icon: 'HTML5' },
    ],
  },
  {
    label: 'frameworks',
    skills: [
      { name: 'React', level: 5, icon: 'React' },
      { name: 'MUI', level: 4, icon: 'Material UI' },
      { name: 'Next.js', level: 3, icon: 'Next.js' },
      { name: '.NET', level: 3, icon: 'NET' },
      { name: 'OpenCV', level: 4, icon: 'OpenCV' },
      { name: 'PyTorch', level: 3, icon: 'PyTorch' },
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
      { name: 'Git', level: 5, icon: 'Git' },
      { name: 'Azure DevOps', level: 4, icon: 'Azure Devops' },
      { name: 'Docker / Podman', level: 3, icon: 'Docker' },
      { name: 'CI/CD', level: 4 },
    ],
  },
];
