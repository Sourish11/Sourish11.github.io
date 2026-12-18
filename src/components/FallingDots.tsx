import { useEffect, useMemo, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface FallingDotsProps {
  count?: number;
}

/**
 * A field of faint white dots drifting downward, fixed behind the page content
 * (z-index below the content and CRT overlays). Purely decorative; renders
 * nothing under prefers-reduced-motion.
 */
export function FallingDots({ count = 44 }: FallingDotsProps) {
  const reduced = usePrefersReducedMotion();
  // The dots belong to the hero: fade and pause them once it scrolls away.
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 1.1);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dots = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 1 + Math.random() * 2,
        duration: 7 + Math.random() * 12,
        delay: -Math.random() * 18,
        opacity: 0.12 + Math.random() * 0.45,
      })),
    [count],
  );

  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-opacity duration-500 ${pastHero ? 'anim-paused opacity-0' : ''}`}
      style={{ transform: 'translateY(var(--parallax-dots, 0px))', willChange: 'transform' }}
    >
      {dots.map((d, i) => (
        <span
          key={i}
          className="falling-dot absolute rounded-[50%] bg-white"
          style={{
            left: `${d.left}%`,
            width: `${d.size}px`,
            height: `${d.size}px`,
            opacity: d.opacity,
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
