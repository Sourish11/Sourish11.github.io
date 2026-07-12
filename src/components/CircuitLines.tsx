import { useMemo } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface CircuitLinesProps {
  count?: number;
}

interface Segment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay: number;
  dur: number;
}

/**
 * A faint field of random straight line-segments with node dots at each end,
 * scattered across the viewport to fill empty space behind the content.
 * Fixed and non-interactive, sits behind everything (-z-10). Node dots gently
 * twinkle unless the user prefers reduced motion.
 */
export function CircuitLines({ count = 30 }: CircuitLinesProps) {
  const reduced = usePrefersReducedMotion();

  const segments = useMemo<Segment[]>(
    () =>
      Array.from({ length: count }, () => {
        const x1 = Math.random() * 100;
        const y1 = Math.random() * 100;
        const angle = Math.random() * Math.PI * 2;
        const len = 5 + Math.random() * 18; // percent of viewport
        return {
          x1,
          y1,
          x2: x1 + Math.cos(angle) * len,
          y2: y1 + Math.sin(angle) * len,
          delay: Math.random() * 6,
          dur: 4 + Math.random() * 6,
        };
      }),
    [count],
  );

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {segments.map((s, i) => (
          <line
            key={i}
            x1={s.x1}
            y1={s.y1}
            x2={s.x2}
            y2={s.y2}
            stroke="#33ff00"
            strokeWidth={1}
            strokeOpacity={0.14}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {segments.flatMap((s, i) =>
        [
          { x: s.x1, y: s.y1 },
          { x: s.x2, y: s.y2 },
        ].map((p, j) => (
          <span
            key={`${i}-${j}`}
            className={`absolute h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-term-primary ${
              reduced ? '' : 'node-twinkle'
            }`}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              animationDelay: reduced ? undefined : `${s.delay}s`,
              animationDuration: reduced ? undefined : `${s.dur}s`,
            }}
          />
        )),
      )}
    </div>
  );
}
