import { useState } from 'react';
import { snapshots, type Snapshot } from '../data/snapshots';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { SectionHeader } from './SectionHeader';

function Frame({ s, i, clone }: { s: Snapshot; i: number; clone?: boolean }) {
  const tilt = i % 3 === 0 ? '-rotate-1' : i % 3 === 1 ? 'rotate-1' : 'rotate-0';
  const inner = (
    <figure className={`w-64 shrink-0 border border-term-border bg-term-bg p-2 transition-transform duration-200 sm:w-80 ${tilt} hover:rotate-0 hover:scale-[1.03]`}>
      <div className="aspect-[4/3] overflow-hidden bg-black">
        <img src={s.src} alt={clone ? '' : s.caption} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      </div>
      <figcaption className="mt-2 text-sm leading-snug text-term-primary/90">
        <span className="text-term-muted">IMG_{String(i + 1).padStart(3, '0')} · </span>
        {s.caption}
      </figcaption>
    </figure>
  );
  if (!s.href) return inner;
  return (
    <a href={s.href} tabIndex={clone ? -1 : undefined} aria-hidden={clone || undefined} className="block">
      {inner}
    </a>
  );
}

/**
 * Real-life photos as a slowly drifting film roll. A visible pause button stops it (WCAG 2.2.2);
 * it also pauses on hover/focus, and is a static scrollable row under reduced motion.
 * Sits above the CRT overlay so photos stay crisp.
 */
export function Snapshots() {
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const moving = !reduced && !paused;
  return (
    <section id="photos" aria-labelledby="photos-title" className="relative z-[51] mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader id="photos" command="ls ~/photos" title="the people behind the work" hint="Hackathons, teammates and the end of a co-op." />
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="mb-8 border border-term-border px-3 py-1 text-sm text-term-primary hover:border-term-primary"
          >
            {paused ? '▶ play' : '❚❚ pause'}
          </button>
        )}
      </div>
      <div className={`snap-viewport ${moving ? 'overflow-hidden' : 'overflow-x-auto'}`}>
        <div className={`flex w-max gap-6 py-3 ${moving ? 'snap-track' : ''}`}>
          {snapshots.map((s, i) => (
            <Frame key={s.src} s={s} i={i} />
          ))}
          {moving && snapshots.map((s, i) => <Frame key={`c-${s.src}`} s={s} i={i} clone />)}
        </div>
      </div>
    </section>
  );
}
