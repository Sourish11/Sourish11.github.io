import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Project } from '../data/projects';
import { projects } from '../data/projects';
import { Pipeline } from './Pipeline';
import { ImageCarousel } from './ImageCarousel';
import { LoopVideo } from './LoopVideo';
import { BracketButton } from './BracketButton';
import { StatusBadge } from './StatusBadge';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface CaseFileProps {
  project: Project | undefined;
  onClose: () => void;
  onNavigate: (slug: string) => void;
}

function Heading({ n, children }: { n: string; children: string }) {
  return (
    <h3 className="mb-3 flex items-baseline gap-3 text-sm uppercase tracking-widest text-term-secondary">
      <span className="text-term-muted">{n}</span>
      {children}
      <span aria-hidden="true" className="h-px flex-1 translate-y-[-0.25em] bg-term-border" />
    </h3>
  );
}

export function CaseFile({ project, onClose, onNavigate }: CaseFileProps) {
  const reduced = usePrefersReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const slugRef = useRef<string | undefined>(undefined);
  if (project) slugRef.current = project.slug;
  const open = Boolean(project);

  // Focus management: remember what opened us, move focus in, trap Tab, restore on close.
  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => panelRef.current?.focus(), 0);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      const back = restoreRef.current;
      const stale = back?.dataset?.slug !== undefined && back.dataset.slug !== slugRef.current;
      if (back && !stale && back !== document.body && back.isConnected) back.focus();
      else {
        // Opened from a link or the shell: return to that project's card if it is on the page.
        const card = document.querySelector<HTMLElement>(`[data-slug="${slugRef.current}"]`);
        (card ?? document.getElementById('shell-fab'))?.focus();
      }
    };
  }, [open]);

  const index = project ? projects.findIndex((p) => p.slug === project.slug) : -1;
  const prev = index >= 0 ? projects[(index - 1 + projects.length) % projects.length] : undefined;
  const next = index >= 0 ? projects[(index + 1) % projects.length] : undefined;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      const typing = e.target instanceof Element ? e.target.closest('input, textarea, [role="group"]') : null;
      if (!typing && e.key === 'ArrowRight' && next) onNavigate(next.slug);
      if (!typing && e.key === 'ArrowLeft' && prev) onNavigate(prev.slug);
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (f.length === 0) return;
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
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, onNavigate, next, prev]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-backdrop"
          className="fixed inset-0 z-[70] flex items-stretch justify-center bg-black/80 backdrop-blur-sm sm:items-center sm:p-6"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            key={project.slug}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            tabIndex={-1}
            className="case-panel relative flex max-h-full w-full max-w-4xl flex-col border border-term-primary bg-term-bg outline-none glow-toast focus-visible:!outline-none"
            initial={reduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            {/* title bar */}
            <div className="flex items-center gap-3 bg-term-primary px-3 py-1.5 text-term-bg">
              <span aria-hidden="true">●</span>
              <span className="truncate font-bold uppercase tracking-wider">
                case-file --open {project.slug}
              </span>
              <span className="ml-auto hidden text-xs sm:inline">← → browse · esc close</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case file"
                className="px-2 font-bold hover:bg-term-bg hover:text-term-primary focus-visible:bg-term-bg focus-visible:text-term-primary focus:outline-none"
              >
                [x]
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain p-5 sm:p-8">
              <header className="mb-8">
                <div className="mb-3 flex flex-wrap items-center gap-3 text-sm">
                  <StatusBadge status={project.status} />
                  <span className="text-term-muted">{project.period}</span>
                </div>
                <h2 id="case-title" className="text-glow text-3xl font-bold uppercase text-term-primary sm:text-5xl">
                  {project.name}
                </h2>
                <p className="mt-4 max-w-3xl text-xl leading-relaxed text-term-primary">{project.plain}</p>
                <p className="mt-3 max-w-3xl border-l-2 border-term-secondary pl-3 text-term-primary">
                  <span className="text-term-secondary">result: </span>
                  {project.result}
                </p>
                <p className="mt-3 max-w-3xl text-sm text-term-muted">
                  <span>// the pitch: </span>
                  <span className="text-term-secondary">{project.tagline}</span>
                </p>
                {project.metric && (
                  <p className="mt-4 inline-flex items-baseline gap-2 border border-term-border px-3 py-1">
                    <span className="text-glow text-2xl font-bold text-term-primary">{project.metric.value}</span>
                    <span className="text-sm text-term-muted">{project.metric.label}</span>
                  </p>
                )}
              </header>

              {project.video && (
                <figure className="mb-6">
                  <div className="aspect-video w-full overflow-hidden border border-term-border">
                    <LoopVideo video={project.video} />
                  </div>
                  <figcaption className="mt-2 text-sm text-term-muted"># {project.video.caption}</figcaption>
                </figure>
              )}
              {project.images.length > 0 && (
                <div className="mb-10">
                  <ImageCarousel images={project.images} label={project.name} />
                </div>
              )}

              <section className="mb-10">
                <Heading n="01">the problem</Heading>
                <p className="max-w-3xl leading-relaxed text-term-primary">{project.problem}</p>
              </section>

              <section className="mb-10">
                <Heading n="02">what i built</Heading>
                <ul className="max-w-3xl space-y-3 text-term-primary">
                  {project.built.map((b) => (
                    <li key={b} className="flex gap-3 leading-relaxed">
                      <span aria-hidden="true" className="text-term-muted">
                        &gt;
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-10">
                <Heading n="03">how it flows</Heading>
                <p className="-mt-1 mb-4 text-sm text-term-muted">What happens, step by step, from start to finish.</p>
                <Pipeline steps={project.pipeline} />
              </section>

              {project.hardPart && (
                <section className="mb-10">
                  <Heading n="04">the hard part</Heading>
                  <blockquote className="max-w-3xl border-l-2 border-term-secondary pl-4 leading-relaxed text-term-primary">
                    {project.hardPart}
                  </blockquote>
                </section>
              )}

              <section className="mb-10">
                <Heading n={project.hardPart ? '05' : '04'}>outcome</Heading>
                <ul className="max-w-3xl space-y-2 text-term-primary">
                  {project.outcome.map((o) => (
                    <li key={o} className="flex gap-3 leading-relaxed">
                      <span aria-hidden="true" className="text-term-secondary">
                        ✓
                      </span>
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mb-8">
                <Heading n="$">stack</Heading>
                <div className="flex flex-wrap gap-2 text-sm text-term-secondary">
                  {project.stack.map((t) => (
                    <span key={t} className="border border-term-border px-2 py-0.5">
                      {t}
                    </span>
                  ))}
                </div>
              </section>

              <div className="flex flex-wrap items-center gap-3 border-t border-term-border pt-6">
                {project.links.length > 0 ? (
                  project.links.map((l) => (
                    <BracketButton key={l.href} href={l.href} external>
                      {l.label} ↗
                    </BracketButton>
                  ))
                ) : (
                  <span className="text-sm text-term-muted">
                    # source is private. happy to walk through it in an interview.
                  </span>
                )}
              </div>
            </div>

            {/* prev / next */}
            <div className="flex items-center justify-between gap-2 border-t border-term-border px-3 py-2 text-sm">
              {prev && (
                <button
                  type="button"
                  onClick={() => onNavigate(prev.slug)}
                  className="truncate px-2 py-1 text-term-muted hover:text-term-primary focus-visible:text-term-primary focus:outline-none"
                >
                  ← {prev.name}
                </button>
              )}
              <span className="text-xs text-term-muted">
                {index + 1}/{projects.length}
              </span>
              {next && (
                <button
                  type="button"
                  onClick={() => onNavigate(next.slug)}
                  className="truncate px-2 py-1 text-term-muted hover:text-term-primary focus-visible:text-term-primary focus:outline-none"
                >
                  {next.name} →
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
