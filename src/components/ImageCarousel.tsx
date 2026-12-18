import type { KeyboardEvent } from 'react';
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { altFor } from '../data/imageAlts';

interface ImageCarouselProps {
  images: string[];
  label: string;
  intervalMs?: number;
  className?: string;
}

// Renders no visible label text — the project/achievement name would otherwise
// duplicate the card title and break `getByText(name)` queries. The label lives
// only in the container's aria-label.
function Placeholder() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-term-muted bg-term-bg px-3 text-center">
      <span className="font-mono text-sm text-term-muted">
        [ no image yet ]
        <span className="animate-blink">_</span>
      </span>
    </div>
  );
}

export function ImageCarousel({ images, label, intervalMs = 4000, className = '' }: ImageCarouselProps) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const [paused, setPaused] = useState(false);
  const count = images.length;

  const go = useCallback(
    (dir: number) => setIndex((i) => (count === 0 ? 0 : (i + dir + count) % count)),
    [count],
  );

  useEffect(() => {
    if (reduced || paused || count <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), intervalMs);
    return () => clearInterval(id);
  }, [reduced, paused, count, intervalMs]);

  const frame =
    `relative aspect-video w-full overflow-hidden border border-term-border bg-term-bg ${className}`.trim();

  if (count === 0) {
    return (
      <div className={frame} role="group" aria-label={`${label} screenshots`}>
        <Placeholder />
      </div>
    );
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (count <= 1) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    }
  };

  const btn =
    'absolute top-1/2 z-10 -translate-y-1/2 border border-term-border bg-term-bg/80 px-2 py-1 text-lg leading-none text-term-primary hover:bg-term-primary hover:text-term-bg focus:outline-none focus-visible:bg-term-primary focus-visible:text-term-bg';

  const interactive = count > 1;

  return (
    <div
      className={frame}
      role="group"
      aria-label={`${label} screenshots`}
      {...(interactive
        ? {
            'aria-roledescription': 'carousel',
            tabIndex: 0,
            onKeyDown,
            onMouseEnter: () => setPaused(true),
            onMouseLeave: () => setPaused(false),
            onFocus: () => setPaused(true),
            onBlur: () => setPaused(false),
          }
        : {})}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.35 }}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${count}`}
        >
          {failed[index] ? (
            <Placeholder />
          ) : (
            <img
              src={images[index]}
              alt={altFor(images[index], `${label} picture ${index + 1}`)}
              loading="lazy"
              decoding="async"
              className={`h-full w-full ${images[index].includes('/panda/') ? 'object-contain [image-rendering:pixelated]' : 'object-cover'}`}
              onError={() => setFailed((f) => ({ ...f, [index]: true }))}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => go(-1)}
            className={`${btn} left-1`}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => go(1)}
            className={`${btn} right-1`}
          >
            ›
          </button>
          <div className="absolute bottom-1 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 bg-term-bg/80 px-2 py-0.5 text-xs text-term-secondary">
            <span aria-hidden="true">
              {String(index + 1).padStart(2, '0')}/{String(count).padStart(2, '0')}
            </span>
            <span className="flex gap-1">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to image ${i + 1}`}
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => setIndex(i)}
                  className={
                    i === index ? 'text-term-primary' : 'text-term-muted hover:text-term-primary'
                  }
                >
                  {i === index ? '●' : '○'}
                </button>
              ))}
            </span>
          </div>
          <div className="sr-only" aria-live="polite">
            Image {index + 1} of {count}
          </div>
        </>
      )}
    </div>
  );
}
