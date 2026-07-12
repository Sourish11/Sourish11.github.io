import { ProgressBar } from './ProgressBar';
import { resolveIcon } from '../lib/icons';

interface SkillRowProps {
  name: string;
  value: number;
  icon?: string;
}

export function SkillRow({ name, value, icon }: SkillRowProps) {
  const url = resolveIcon(icon);
  const tag = `[${name.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() || 'SYS'}]`;
  return (
    <div className="flex items-center gap-2">
      <span className="flex w-6 shrink-0 justify-center" aria-hidden="true">
        {url ? (
          <img src={url} alt="" className="h-4 w-4 object-contain" />
        ) : (
          <span className="text-xs text-term-secondary">{tag}</span>
        )}
      </span>
      <ProgressBar label={name} value={value} showPercent />
    </div>
  );
}
