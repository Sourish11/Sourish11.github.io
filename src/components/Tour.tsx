import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { experience } from '../data/experience';
import { openCase } from '../hooks/useHashRoute';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import avatar from '../assets/github-avatar.png';
import { unlock } from './Unlocks';

interface Slide {
  kicker: string;
  title: string;
  body: ReactNode;
}

function go(id: string) {
  document.getElementById(id)?.scrollIntoView();
}

/**
 * "30-second tour": four short slides for a busy visitor, in plain words.
 * Opens from the hero button, the shell (`tour`) or the `open-tour` event.
 */
export function Tour() {
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  const featured = projects.filter((p) => p.featured);

  const slides: Slide[] = [
    {
      kicker: '1 / 4 · who',
      title: "Hi, I'm Sourish.",
      body: (
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <img src={avatar} alt="" className="aspect-square w-20 shrink-0 rounded-[50%] object-cover ring-2 ring-term-primary" />
          <div className="space-y-2">
            <p className="text-lg leading-relaxed">{profile.intro}</p>
            <p className="text-term-muted">CS student at the University of Cincinnati, with 4 industry and research roles so far.</p>
            <p className="text-term-secondary">★ 1st of 50+ teams at the Revolution UC hackathon, and ★ 2nd at UC Startup Weekend with MechMyDay.</p>
          </div>
        </div>
      ),
    },
    {
      kicker: '2 / 4 · best work',
      title: 'Three things I built',
      body: (
        <ul className="space-y-3">
          {featured.map((p) => (
            <li key={p.slug}>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openCase(p.slug);
                }}
                className="w-full border border-term-border p-3 text-left transition-colors hover:border-term-primary focus-visible:border-term-primary"
              >
                <span className="font-bold uppercase text-term-primary">{p.name}</span>
                <span className="ml-2 text-xs text-term-secondary">for: {p.audience}</span>
                <span className="mt-1 block text-sm text-term-primary/85">{p.plain}</span>
              </button>
            </li>
          ))}
        </ul>
      ),
    },
    {
      kicker: '3 / 4 · experience',
      title: 'Where I have worked',
      body: (
        <ul className="space-y-3">
          {experience.map((e) => (
            <li key={e.org}>
              <span className="font-bold text-term-primary">{e.org}</span>
              <span className="ml-2 text-xs text-term-muted">
                {e.start} — {e.end}
              </span>
              <span className="block text-sm text-term-primary/85">{e.plain}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      kicker: '4 / 4 · say hello',
      title: "Let's talk.",
      body: (
        <div className="space-y-4">
          <p className="text-lg">Hiring, building something, or just curious? I reply to every message.</p>
          <div className="flex flex-wrap gap-3">
            <a className="border border-term-primary bg-term-primary px-3 py-1 font-bold text-term-bg" href={profile.links.linkedin} target="_blank" rel="noreferrer noopener">
              LinkedIn ↗
            </a>
            <a className="border border-term-primary px-3 py-1 text-term-primary" href={profile.links.github} target="_blank" rel="noreferrer noopener">
              GitHub ↗
            </a>
            <button
              type="button"
              className="border border-term-primary px-3 py-1 text-term-primary"
              onClick={() => {
                setOpen(false);
                go('contact');
              }}
            >
              email & contact
            </button>
          </div>
          <p className="border-t border-term-border pt-4 text-sm text-term-muted">
            Want the deep version?{' '}
            <button
              type="button"
              className="text-term-primary underline underline-offset-4"
              onClick={() => {
                setOpen(false);
                window.setTimeout(() => window.dispatchEvent(new Event('open-shell')), 150);
              }}
            >
              open the shell
            </button>{' '}
            and type <kbd className="border border-term-border px-1">ls</kbd>.
          </p>
        </div>
      ),
    },
  ];

  useEffect(() => {
    const onOpen = () => {
      restoreRef.current = document.activeElement as HTMLElement | null;
      setI(0);
      setOpen(true);
    };
    window.addEventListener('open-tour', onOpen);
    return () => window.removeEventListener('open-tour', onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => panelRef.current?.focus(), 0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
      } else if (e.key === 'ArrowRight') setI((n) => Math.min(n + 1, slides.length - 1));
      else if (e.key === 'ArrowLeft') setI((n) => Math.max(n - 1, 0));
      else if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      const back = restoreRef.current;
      if (back && back !== document.body && back.isConnected) back.focus();
    };
  }, [open, slides.length]);

  const slide = slides[i];
  const last = i === slides.length - 1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[75] flex items-end justify-center bg-black/85 backdrop-blur-sm sm:items-center sm:p-6"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-title"
            tabIndex={-1}
            className="tour-panel flex max-h-[92svh] w-full max-w-2xl flex-col border border-term-secondary bg-term-bg outline-none"
          >
            <div className="flex items-center gap-3 bg-term-secondary px-3 py-1.5 text-term-bg">
              <span aria-hidden="true">▶</span>
              <span className="font-bold uppercase tracking-wider">30-second tour</span>
              <button
                type="button"
                onClick={close}
                aria-label="Close tour"
                className="ml-auto px-2 font-bold hover:bg-term-bg hover:text-term-secondary"
              >
                [x]
              </button>
            </div>
            {/* progress */}
            <div className="flex gap-1 px-5 pt-4" aria-hidden="true">
              {slides.map((_, k) => (
                <span key={k} className={`h-1 flex-1 ${k <= i ? 'bg-term-secondary' : 'bg-term-border'}`} />
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={i}
                className="overflow-y-auto px-5 py-6 sm:px-8"
                initial={reduced ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.18 }}
              >
                <p className="text-xs uppercase tracking-widest text-term-secondary">{slide.kicker}</p>
                <h2 id="tour-title" className="text-glow mb-5 mt-1 text-2xl font-bold text-term-primary sm:text-3xl">
                  {slide.title}
                </h2>
                <div className="text-term-primary">{slide.body}</div>
              </motion.div>
            </AnimatePresence>
            <div className="mt-auto flex items-center justify-between gap-3 border-t border-term-border px-5 py-3">
              <button
                type="button"
                onClick={() => setI((n) => Math.max(0, n - 1))}
                disabled={i === 0}
                className={`px-2 py-1 text-term-muted hover:text-term-primary ${i === 0 ? 'invisible' : ''}`}
              >
                ← back
              </button>
              <span className="text-xs text-term-muted">← → keys work too</span>
              <button
                type="button"
                onClick={() => {
                  if (last) {
                    close();
                    unlock('tour');
                  } else setI((n) => n + 1);
                }}
                className="border border-term-secondary bg-term-secondary px-4 py-1 font-bold text-term-bg hover:bg-transparent hover:text-term-secondary"
              >
                {last ? 'done ✓' : 'next →'}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
