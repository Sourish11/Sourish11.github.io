import { snapshots, type Snapshot } from '../data/snapshots';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

function Frame({ s, i, clone }: { s: Snapshot; i: number; clone?: boolean }) {
  const tilt = i % 3 === 0 ? '-rotate-1' : i % 3 === 1 ? 'rotate-1' : 'rotate-0';
  const inner = (
    <figure className={`snap-frame w-56 shrink-0 border border-term-border bg-term-bg p-2 transition-transform duration-200 sm:w-64 ${tilt} hover:rotate-0 hover:scale-[1.04]`}>
      <div className="aspect-[4/3] overflow-hidden bg-black">
        <img
          src={s.src}
          alt={clone ? '' : s.caption}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${s.src.endsWith('.png') ? '[image-rendering:pixelated] object-contain' : ''}`}
        />
      </div>
      <figcaption className="mt-2 text-xs leading-snug text-term-primary/85">
        <span className="text-term-muted">IMG_{String(i + 1).padStart(3, '0')} · </span>
        {s.caption}
      </figcaption>
    </figure>
  );
  if (!s.href) return inner;
  return (
    <a href={s.href} tabIndex={clone ? -1 : undefined} aria-hidden={clone || undefined} className="block focus-visible:outline-offset-4">
      {inner}
    </a>
  );
}

/** A slowly drifting film roll of real photos. Pauses on hover/focus; static row under reduced motion. */
export function Snapshots() {
  const reduced = usePrefersReducedMotion();
  return (
    <section aria-label="Snapshots" className="relative mt-10">
      <p className="mb-3 text-sm text-term-muted">
        <span aria-hidden="true">$ ls ~/photos</span>
        <span className="sr-only">Snapshots from events, teams and projects</span>
      </p>
      <div className={`snap-viewport overflow-hidden ${reduced ? 'overflow-x-auto' : ''}`}>
        <div className={`flex w-max gap-5 py-3 ${reduced ? '' : 'snap-track'}`}>
          {snapshots.map((s, i) => (
            <Frame key={s.src} s={s} i={i} />
          ))}
          {!reduced &&
            snapshots.map((s, i) => <Frame key={`c-${s.src}`} s={s} i={i} clone />)}
        </div>
      </div>
    </section>
  );
}
