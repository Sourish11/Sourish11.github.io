import { resolveStackIcon } from '../lib/stackIcons';

interface StackChipProps {
  name: string;
}

/**
 * An experience tech-stack item shown as its logo, revealing the name in a
 * tooltip on hover. Falls back to a bracketed text chip when no icon exists.
 */
export function StackChip({ name }: StackChipProps) {
  const url = resolveStackIcon(name);
  if (!url) {
    return <span className="text-xs text-term-secondary">[{name}]</span>;
  }
  return (
    <span className="group relative inline-flex">
      <img
        src={url}
        alt={name}
        className="h-5 w-5 object-contain transition-transform duration-100 group-hover:scale-110"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-1 -translate-x-1/2 whitespace-nowrap border border-term-border bg-term-bg px-1.5 py-0.5 text-xs text-term-primary opacity-0 transition-opacity duration-100 group-hover:opacity-100"
      >
        {name}
      </span>
    </span>
  );
}
