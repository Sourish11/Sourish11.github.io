import { resolveIcon } from '../lib/icons';

interface SkillChipProps {
  name: string;
  icon?: string;
}

/** A single skill shown as its logo (or a bullet fallback) beside its name. */
export function SkillChip({ name, icon }: SkillChipProps) {
  const url = resolveIcon(icon);
  return (
    <span className="flex items-center gap-2 text-term-primary">
      {url ? (
        <img src={url} alt="" aria-hidden="true" className="h-5 w-5 shrink-0 object-contain" />
      ) : (
        <span aria-hidden="true" className="shrink-0 text-term-muted">
          ▪
        </span>
      )}
      <span>{name}</span>
    </span>
  );
}
