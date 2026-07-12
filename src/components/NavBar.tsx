import { useActiveSection } from '../hooks/useActiveSection';
import { profile } from '../data/profile';

export const SECTIONS = [
  { id: 'about', label: 'about' },
  { id: 'experience', label: 'experience' },
  { id: 'skills', label: 'skills' },
  { id: 'projects', label: 'projects' },
  { id: 'achievements', label: 'achievements' },
  { id: 'contact', label: 'contact' },
];

const SECTION_IDS = SECTIONS.map((s) => s.id);

export function NavBar() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <nav className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-2 border-b border-term-border bg-term-bg/95 px-4 py-2 backdrop-blur">
      <a href="#hero" className="text-glow font-bold text-term-primary">
        ~/{profile.handle}$
      </a>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {SECTIONS.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={
                  isActive
                    ? 'text-glow text-term-primary'
                    : 'text-term-muted hover:text-term-primary'
                }
              >
                {isActive ? '> ' : ''}
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
