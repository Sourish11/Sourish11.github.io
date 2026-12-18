import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { StackChip } from '../components/StackChip';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { experience, type ExperienceEntry } from '../data/experience';
import { SectionHeader } from '../components/SectionHeader';

function Chart({ chart }: { chart: NonNullable<NonNullable<ExperienceEntry['story']>['chart']> }) {
  const max = Math.max(...chart.bars.map((b) => b.value));
  return (
    <figure className="mt-4">
      <div className="space-y-2">
        {chart.bars.map((b, i) => (
          <div key={b.label} className="grid grid-cols-[5.5rem_1fr_2.5rem] items-center gap-3 text-sm">
            <span className="text-term-muted">{b.label}</span>
            <span className="h-3 border border-term-border">
              <motion.span
                className={`block h-full ${i === chart.bars.length - 1 ? 'bg-term-primary' : 'bg-term-muted/50'}`}
                initial={{ width: 0 }}
                animate={{ width: `${(b.value / max) * 100}%` }}
                transition={{ duration: 0.8, delay: 0.15 * i, ease: 'easeOut' }}
              />
            </span>
            <span className="text-right text-term-primary">{b.value}</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-2 text-xs text-term-muted"># {chart.caption}</figcaption>
    </figure>
  );
}

function Entry({ e, i }: { e: ExperienceEntry; i: number }) {
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const storyId = `story-${i}`;
  return (
    <div className="relative pl-8">
      <span
        aria-hidden="true"
        className={`text-glow absolute left-0 top-1 -translate-x-1/2 text-term-primary${
          !reduced && e.status === 'RUNNING' ? ' animate-pulse' : ''
        }`}
      >
        ◆
      </span>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="font-bold uppercase text-term-primary">{e.role}</h3>
        <span className="text-sm text-term-secondary">
          {e.start} — {e.end}
        </span>
      </div>
      <div className="text-sm text-term-muted">{e.org}</div>
      {e.plain && <p className="mt-2 text-term-secondary">{e.plain}</p>}
      <ul className="mt-2 space-y-1.5 text-term-primary">
        {e.bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span aria-hidden="true" className="text-term-muted">
              &gt;
            </span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {e.stack.map((s) => (
          <StackChip key={s} name={s} />
        ))}
        {e.story && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={storyId}
            onClick={() => setOpen((o) => !o)}
            className="ml-auto border border-term-border px-2 py-0.5 text-xs text-term-secondary hover:border-term-secondary focus-visible:border-term-secondary focus:outline-none"
          >
            {open ? '[-] hide story' : `[+] ${e.story.title}`}
            {!open && e.story.chart && (
              <span aria-hidden="true" className="spark ml-2 inline-flex h-4 items-end gap-[3px] align-middle">
                {e.story.chart.bars.map((b, k, all) => (
                  <span
                    key={b.label}
                    className={k === all.length - 1 ? 'w-1.5 bg-term-primary' : 'w-1.5 bg-term-muted/70'}
                    style={{ height: `${Math.max(12, (b.value / Math.max(...all.map((x) => x.value))) * 100)}%` }}
                  />
                ))}
              </span>
            )}
          </button>
        )}
      </div>
      <AnimatePresence initial={false}>
        {e.story && open && (
          <motion.div
            id={storyId}
            key="story"
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 border-l-2 border-term-secondary pl-4">
              <p className="leading-relaxed text-term-primary/90">{e.story.text}</p>
              {e.story.chart && <Chart chart={e.story.chart} />}
              {e.story.photo && (
                <figure className="mt-5">
                  <img src={e.story.photo.src} alt={e.story.photo.alt} loading="lazy" decoding="async" className="max-h-[22rem] w-full border border-term-border object-cover object-[50%_60%]" />
                  <figcaption className="mt-1 text-xs text-term-muted"># {e.story.photo.alt}</figcaption>
                </figure>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Experience() {
  const reduced = usePrefersReducedMotion();
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16">
      <SectionHeader id="experience" command="cat experience.log" title="experience" hint="Where I have worked, and what changed because I was there." />
      <ScrollReveal>
        <TerminalWindow title="experience.log">
          <div className="relative ml-2">
            <span aria-hidden="true" className="absolute bottom-2 left-0 top-2 w-[2px] bg-term-border" />
            {!reduced && (
              <motion.span
                aria-hidden="true"
                className="absolute left-[-1px] h-1/4 w-[3px] bg-gradient-to-b from-transparent via-term-primary to-transparent"
                initial={{ top: '0%', opacity: 0 }}
                whileInView={{ top: ['0%', '100%'], opacity: [0, 1, 0] }}
                viewport={{ once: false, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 1.6, ease: 'easeOut' }}
              />
            )}
            <ol className="space-y-10">
              {experience.map((e, i) => (
                <ScrollReveal as="li" key={e.org} from="left">
                  <Entry e={e} i={i} />
                </ScrollReveal>
              ))}
            </ol>
          </div>
        </TerminalWindow>
      </ScrollReveal>
    </section>
  );
}
