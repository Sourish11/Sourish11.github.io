interface ProgressBarProps {
  value: number;
  segments?: number;
  label?: string;
  showPercent?: boolean;
}

export function ProgressBar({ value, segments = 10, label, showPercent = false }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const filled = Math.round((clamped / 100) * segments);
  const bar = '#'.repeat(filled) + '.'.repeat(segments - filled);
  return (
    <div
      className="flex items-center gap-2"
      role="meter"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      {label && <span className="w-36 shrink-0 truncate text-term-primary">{label}</span>}
      <span className="text-glow text-term-primary" aria-hidden="true">
        [{bar}]
      </span>
      {showPercent && (
        <span className="w-10 shrink-0 text-right text-sm text-term-secondary" aria-hidden="true">
          {clamped}%
        </span>
      )}
    </div>
  );
}
