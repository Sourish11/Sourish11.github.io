import { useEffect, useState } from 'react';
import { useInViewOnce } from '../hooks/useInViewOnce';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface CountUpProps {
  value: number;
  suffix?: string;
  durationMs?: number;
}

/** Counts from 0 to value the first time it scrolls into view. */
export function CountUp({ value, suffix = '', durationMs = 1400 }: CountUpProps) {
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInViewOnce<HTMLSpanElement>();
  const [n, setN] = useState(reduced ? value : 0);

  useEffect(() => {
    if (reduced) {
      setN(value);
      return;
    }
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / durationMs);
      const eased = 1 - Math.pow(1 - k, 3);
      setN(Math.round(value * eased));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, value, durationMs]);

  return (
    <span ref={ref}>
      <span className="sr-only">{`${value.toLocaleString('en-US')}${suffix}`}</span>
      <span aria-hidden="true">
        {n.toLocaleString('en-US')}
        {suffix}
      </span>
    </span>
  );
}
