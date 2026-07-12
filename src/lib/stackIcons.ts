import { resolveIcon } from './icons';

// Maps an experience "stack" display name to an icon basename in
// src/components/Icons (filename without extension). Names without an entry
// fall back to a bracketed text chip in StackChip.
const STACK_ICON: Record<string, string> = {
  Python: 'python-svgrepo-com',
  JavaScript: 'javascript-svgrepo-com',
  TypeScript: 'typescript-svgrepo-com',
  React: 'React',
  'Next.js': 'Next.js',
  PyTorch: 'PyTorch',
  OpenCV: 'OpenCV',
  '.NET': 'NET',
  'C#': 'CSharp',
  MUI: 'Material UI',
  SQL: 'MySQL',
  MySQL: 'MySQL',
  Git: 'Git',
  Docker: 'Docker',
  Podman: 'Podman',
  HTML5: 'HTML5',
  CSS3: 'CSS3',
  'Azure DevOps': 'Azure Devops',
};

/** Resolve an experience stack name to its icon URL, or undefined if none. */
export function resolveStackIcon(name: string): string | undefined {
  const base = STACK_ICON[name];
  return base ? resolveIcon(base) : undefined;
}
