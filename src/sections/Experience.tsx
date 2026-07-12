import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { experience } from '../data/experience';

export function Experience() {
  return (
    <div id="experience" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16">
      <ScrollReveal>
        <TerminalWindow title="experience --log">
          <ul className="space-y-6">
            {experience.map((e, i) => (
              <ScrollReveal as="li" key={e.org} delay={i * 0.08} from="left">
                <div className="exp-sweep border-l-2 border-term-muted pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="font-bold uppercase text-term-primary">{e.role}</span>
                    <span className="text-sm text-term-secondary">[{e.status}]</span>
                  </div>
                  <div className="text-sm text-term-muted">
                    {e.org} · {e.start} — {e.end}
                  </div>
                  <ul className="mt-2 space-y-1 text-term-primary">
                    {e.bullets.map((b) => (
                      <li key={b}>{'> '}{b}</li>
                    ))}
                  </ul>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-term-secondary">
                    {e.stack.map((s) => (
                      <span key={s}>[{s}]</span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </ul>
        </TerminalWindow>
      </ScrollReveal>
    </div>
  );
}
