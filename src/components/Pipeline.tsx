import type { PipelineStep } from '../data/projects';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface PipelineProps {
  steps: PipelineStep[];
  /** compact = card thumbnail (labels only); full = case file (labels + details). */
  variant?: 'compact' | 'feature' | 'full';
  className?: string;
}

/**
 * A data-flow diagram drawn in terminal style: boxed nodes joined by a wire with a
 * packet that travels along it. Horizontal on wide screens, vertical on narrow ones
 * (full variant). The compact variant always wraps horizontally.
 */
export function Pipeline({ steps, variant = 'full', className = '' }: PipelineProps) {
  const reduced = usePrefersReducedMotion();
  const full = variant === 'full';

  if (variant === 'feature') {
    return (
      <div
        aria-hidden="true"
        className={`relative flex aspect-video w-full items-center justify-center overflow-hidden border border-term-border bg-term-bg p-4 ${className}`.trim()}
      >
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        <div className="relative flex flex-wrap items-center justify-center gap-x-2 gap-y-4">
          {steps.map((s, i) => (
            <div key={s.label} className="flex items-center gap-2">
              <span
                className={`flex flex-col border border-term-primary/70 bg-term-bg px-3 py-2${reduced ? '' : ' pipe-node-pulse'}`}
                style={{ animationDelay: `${i * 0.45}s` }}
              >
                <span className="text-xs font-bold uppercase tracking-wide text-term-primary sm:text-sm">{s.label}</span>
                <span className="hidden max-w-[11rem] text-[0.7rem] leading-snug text-term-muted lg:block">{s.detail}</span>
              </span>
              {i < steps.length - 1 && <span className="text-term-secondary">→</span>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!full) {
    return (
      <div
        aria-hidden="true"
        className={`pipeline-compact relative flex aspect-video w-full flex-col justify-center gap-3 overflow-hidden border border-term-border bg-term-bg p-4 ${className}`.trim()}
      >
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        <div className="relative flex flex-wrap items-center justify-center gap-x-1 gap-y-3">
          {steps.map((s, i) => (
            <div key={s.label} className="flex items-center gap-1">
              <span
                className={`pipe-node border border-term-primary/70 bg-term-bg px-2 py-1 text-[0.7rem] uppercase tracking-wide text-term-primary sm:text-xs${
                  reduced ? '' : ' pipe-node-pulse'
                }`}
                style={{ animationDelay: `${i * 0.45}s` }}
              >
                {s.label}
              </span>
              {i < steps.length - 1 && <span className="text-term-muted">→</span>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <figure className={className}>
      <ol className="relative grid gap-3 md:grid-flow-col md:auto-cols-fr md:gap-0">
        {steps.map((s, i) => (
          <li key={s.label} className="relative flex md:flex-col md:items-stretch">
            {/* wire to the next node */}
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="pipe-wire absolute left-4 top-full h-3 w-px bg-term-border md:left-auto md:right-0 md:top-6 md:h-px md:w-full md:translate-x-1/2"
              >
                {!reduced && (
                  <span className="pipe-packet" style={{ animationDelay: `${i * 0.35}s` }} />
                )}
              </span>
            )}
            <div className="relative z-10 w-full border border-term-border bg-term-bg p-3 md:mx-2 md:flex-1">
              <div className="flex items-baseline gap-2">
                <span className="text-xs text-term-muted">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-glow font-bold uppercase text-term-primary">{s.label}</span>
              </div>
              <p className="mt-1 text-sm text-term-primary/80">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="sr-only">
        Data flow: {steps.map((s) => `${s.label} (${s.detail})`).join(', then ')}.
      </figcaption>
    </figure>
  );
}
