import { useActiveSection } from '../hooks/useActiveSection';
import { profile } from '../data/profile';

export const SECTIONS = [
  { id: 'about', label: 'about' },
  { id: 'projects', label: 'projects' },
  { id: 'achievements', label: 'awards' },
  { id: 'photos', label: 'photos' },
  { id: 'experience', label: 'experience' },
  { id: 'skills', label: 'skills' },
  { id: 'contact', label: 'contact' },
];

const SECTION_IDS = SECTIONS.map((s) => s.id);

export function NavBar() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <nav
      aria-label="Sections"
      className="sticky top-0 z-40 flex items-center gap-4 border-b border-term-border bg-term-bg/95 px-4 py-2 backdrop-blur"
    >
      <a href="#hero" className="text-glow shrink-0 font-bold text-term-primary">
        ~/{profile.handle}$
      </a>
      <ul className="no-scrollbar nav-fade -my-1 ml-auto flex min-w-0 gap-x-4 overflow-x-auto py-1 text-sm">
        {SECTIONS.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={isActive ? 'text-glow text-term-primary' : 'text-term-muted hover:text-term-primary'}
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
