interface SectionHeaderProps {
  id: string;
  command: string;
  title: string;
  hint?: string;
}

/**
 * Every section starts the same way: the command you'd type (small, for flavor)
 * and a plain heading anyone can read. The h2 id labels the <section>.
 */
export function SectionHeader({ id, command, title, hint }: SectionHeaderProps) {
  return (
    <header className="mb-8">
      <p aria-hidden="true" className="text-sm text-term-muted">
        $ {command}
      </p>
      <h2 id={`${id}-title`} className="text-glow mt-1 text-3xl font-bold uppercase tracking-wide text-term-primary sm:text-4xl">
        {title}
      </h2>
      {hint && <p className="mt-2 max-w-2xl text-term-primary/80">{hint}</p>}
    </header>
  );
}
