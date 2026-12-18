import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { PipelineStep } from '../data/projects';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface PipelineProps {
  steps: PipelineStep[];
  /** compact = card thumbnail (labels only); full = case file (labels + details). */
  variant?: 'compact' | 'feature' | 'full';
  className?: string;
  /** Shown under the stepper on feature cards. */
  footer?: ReactNode;
}

/**
 * A data-flow diagram drawn in terminal style: boxed nodes joined by a wire with a
 * packet that travels along it. Horizontal on wide screens, vertical on narrow ones
 * (full variant). The compact variant always wraps horizontally.
 */
export function Pipeline({ steps, variant = 'full', className = '', footer }: PipelineProps) {
  const reduced = usePrefersReducedMotion();
  // Pause the little animations while the diagram is off screen.
  const boxRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const full = variant === 'full';

  if (!full) {
    // A one-row stepper: numbered nodes joined by a wire, labels underneath.
    // Never wraps, so no arrow ever points at nothing.
    const big = variant === 'feature';
    return (
      <div
        ref={boxRef}
        aria-hidden="true"
        className={`relative flex w-full flex-col justify-center overflow-hidden border border-term-border bg-term-bg px-3 sm:px-5 ${
          big ? 'min-h-[13rem] gap-6 py-6 md:h-full' : 'aspect-video'
        } ${onScreen ? '' : 'anim-paused'} ${className}`.trim()}
      >
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        <ol className="relative flex w-full items-start">
          {steps.map((s, i) => (
            <li key={s.label} className="relative flex min-w-0 flex-1 flex-col items-center px-1 text-center">
              {i < steps.length - 1 && (
                <span className={`absolute left-1/2 h-px w-full bg-term-primary/40 ${big ? 'top-5' : 'top-4'}`}>
                  {!reduced && <span className="pipe-packet pipe-packet-x" style={{ animationDelay: `${i * 0.35}s` }} />}
                </span>
              )}
              <span
                className={`relative z-10 flex items-center justify-center border border-term-primary bg-term-bg font-bold text-term-primary${
                  reduced ? '' : ' pipe-node-pulse'
                } ${big ? 'h-10 w-10 text-sm' : 'h-8 w-8 text-xs'}`}
                style={{ animationDelay: `${i * 0.45}s` }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span
                className={`mt-2 w-full font-bold uppercase leading-tight text-term-primary [overflow-wrap:anywhere] ${
                  big ? 'text-xs tracking-wide sm:text-sm' : 'text-[0.62rem] tracking-normal'
                }`}
              >
                {s.short ?? s.label}
              </span>
            </li>
          ))}
        </ol>
        {footer && <div className="relative">{footer}</div>}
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
