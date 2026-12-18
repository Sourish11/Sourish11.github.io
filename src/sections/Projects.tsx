import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollReveal } from '../components/ScrollReveal';
import { Pipeline } from '../components/Pipeline';
import { StatusBadge } from '../components/StatusBadge';
import { SectionHeader } from '../components/SectionHeader';
import { Achievements } from './Achievements';
import { CATEGORY_LABELS, projects, type Category, type Project } from '../data/projects';
import { openCase } from '../hooks/useHashRoute';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

type Filter = 'all' | Category;
const FILTER_HINT: Record<Filter, string> = {
  all: 'Everything, best first.',
  ai: 'Projects with an AI model doing real work inside.',
  'full-stack': 'Things you use in a web browser.',
  systems: 'Tools that run my laptop and my day behind the scenes.',
  mobile: 'Apps for iPhone and Android.',
};
const FILTERS: Filter[] = ['all', 'ai', 'full-stack', 'systems', 'mobile'];

function Visual({ p, big }: { p: Project; big?: boolean }) {
  if (p.images.length > 0) {
    return (
      <div className="relative aspect-video w-full overflow-hidden border border-term-border bg-term-bg">
        <img
          src={p.images[0]}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-top opacity-80 transition duration-300 group-hover:scale-[1.03] group-hover:opacity-100"
        />
        {p.images.length > 1 && (
          <span className="absolute bottom-2 right-2 border border-term-border bg-term-bg/90 px-1.5 text-xs text-term-muted">
            +{p.images.length - 1} shots
          </span>
        )}
      </div>
    );
  }
  return (
    <Pipeline
      steps={p.pipeline}
      variant={big ? 'feature' : 'compact'}
      footer={
        big ? (
          <p className="border-t border-term-border pt-4 text-sm text-term-primary">
            <span className="text-term-secondary">result: </span>
            {p.result}
          </p>
        ) : undefined
      }
    />
  );
}

function Card({ p, big }: { p: Project; big?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => openCase(p.slug)}
      data-slug={p.slug}
      aria-label={`Open case file: ${p.name}`}
      className={`project-card group flex h-full w-full flex-col border border-term-border bg-term-bg text-left transition-colors duration-150 hover:border-term-primary focus-visible:border-term-primary focus:outline-none ${
        big ? 'md:flex-row' : ''
      }`}
    >
      {big && (
        <div className="min-w-0 p-3 md:flex md:w-1/2 md:p-4">
          <Visual p={p} big />
        </div>
      )}
      <div className={`flex min-w-0 flex-1 flex-col p-4 ${big ? 'pt-1 md:p-6 md:pl-2' : 'sm:p-5'}`}>
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
          <StatusBadge status={p.status} />
          <span className="text-term-muted">{p.period}</span>
        </div>
        <h3 className={`text-glow font-bold uppercase text-term-primary ${big ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
          {p.name}
        </h3>
        <p className={`mt-2 text-term-primary ${big ? 'md:text-lg' : ''}`}>{p.plain}</p>
        {p.metric && (
          <p className="mt-3 flex items-baseline gap-2">
            <span className="text-glow text-xl font-bold text-term-primary">{p.metric.value}</span>
            <span className="text-xs text-term-muted">{p.metric.label}</span>
          </p>
        )}
        <p className="mt-3 text-sm text-term-muted">
          <span className="text-term-secondary">for:</span> {p.audience}
        </p>
        <span className="mt-auto pt-4 text-sm text-term-primary">
          <span className="card-cta inline-block border-b border-transparent group-hover:border-term-primary">
            &gt; open case file
          </span>
          <span aria-hidden="true" className="ml-1 inline-block transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </button>
  );
}

export function Projects() {
  const reduced = usePrefersReducedMotion();
  const [filter, setFilter] = useState<Filter>('all');
  const [showAll, setShowAll] = useState(false);
  const PREVIEW = 3;

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: projects.length, ai: 0, 'full-stack': 0, systems: 0, mobile: 0 };
    for (const p of projects) for (const cat of p.categories) c[cat] += 1;
    return c;
  }, []);

  const featured = filter === 'all' ? projects.filter((p) => p.featured) : [];
  const matching = projects.filter((p) =>
    filter === 'all' ? !p.featured : p.categories.includes(filter as Category),
  );
  const collapsed = filter === 'all' && !showAll && matching.length > PREVIEW;
  const rest = collapsed ? matching.slice(0, PREVIEW) : matching;
  const hidden = matching.length - rest.length;

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
      <SectionHeader
        id="projects"
        command="ls ~/projects"
        title="things i've built"
        hint="Each card opens the full story: the problem, what I built, how it works and how it turned out. Start with the three at the top."
      />

      <div role="group" aria-label="Filter projects by kind" className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              title={FILTER_HINT[f]}
              onClick={() => setFilter(f)}
              className={`border px-3 py-1 text-sm transition-colors duration-100 focus:outline-none focus-visible:ring-1 focus-visible:ring-term-primary ${
                active
                  ? 'border-term-primary bg-term-primary text-term-bg'
                  : 'border-term-border text-term-muted hover:border-term-primary hover:text-term-primary'
              }`}
            >
              {f === 'all' ? 'all' : CATEGORY_LABELS[f]}
              <span className={active ? 'ml-1.5 opacity-70' : 'ml-1.5 text-term-muted'}>{counts[f]}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="-mt-5 mb-8 text-sm text-term-muted">
        {FILTER_HINT[filter]}
      </p>

      {featured.length > 0 && (
        <div className="mb-6 grid gap-6">
          {featured.map((p) => (
            <ScrollReveal key={p.slug}>
              <Card p={p} big />
            </ScrollReveal>
          ))}
        </div>
      )}

      <motion.div layout={!reduced} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {rest.map((p) => (
            <motion.div
              key={p.slug}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="h-full"
            >
              <Card p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filter === 'all' && matching.length > PREVIEW && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => {
              const opening = !showAll;
              setShowAll(opening);
              if (opening) {
                const next = matching[PREVIEW]?.slug;
                window.setTimeout(() => document.querySelector<HTMLElement>(`[data-slug="${next}"]`)?.focus(), 60);
              }
            }}
            className="border border-term-primary px-4 py-2 text-term-primary transition-colors hover:bg-term-primary hover:text-term-bg focus-visible:bg-term-primary focus-visible:text-term-bg"
          >
            {showAll ? '[ show fewer ]' : `[ show ${hidden} more projects ]`}
          </button>
        </div>
      )}

      <Achievements />
    </section>
  );
}
