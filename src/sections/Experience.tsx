import { motion } from 'framer-motion';
import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { StackChip } from '../components/StackChip';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { experience } from '../data/experience';

export function Experience() {
  const reduced = usePrefersReducedMotion();
  return (
    <div id="experience" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16">
      <ScrollReveal>
        <TerminalWindow title="experience --log">
          <div className="relative ml-2">
            {/* shared vertical spine */}
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-0 top-2 w-[2px] bg-term-border"
            />
            {/* scroll-triggered beam traveling down the spine */}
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
            <ol className="space-y-8">
              {experience.map((e, i) => (
                <ScrollReveal as="li" key={e.org} delay={i * 0.08} from="left">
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
                      <span className="font-bold uppercase text-term-primary">{e.role}</span>
                      <span className="text-sm text-term-secondary">[{e.status}]</span>
                    </div>
                    <div className="text-sm text-term-muted">
                      {e.org} · {e.start} — {e.end}
                    </div>
                    <ul className="mt-2 space-y-1 text-term-primary">
                      {e.bullets.map((b) => (
                        <li key={b}>
                          {'> '}
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      {e.stack.map((s) => (
                        <StackChip key={s} name={s} />
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </ol>
          </div>
        </TerminalWindow>
      </ScrollReveal>
    </div>
  );
}
