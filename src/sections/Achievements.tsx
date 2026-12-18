import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { ImageCarousel } from '../components/ImageCarousel';
import { achievements } from '../data/achievements';
import { SectionHeader } from '../components/SectionHeader';

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16">
      <SectionHeader id="achievements" command="achievements --list" title="awards" />
      <ScrollReveal>
        <TerminalWindow title="trophies.log">
          <ul className="space-y-8">
            {achievements.map((a, i) => (
              <ScrollReveal as="li" key={a.slug} delay={i * 0.08}>
                <div className="flex flex-col gap-4 md:flex-row">
                  <div className="md:w-2/5">
                    <ImageCarousel images={a.images} label={a.slug} />
                  </div>
                  <div className="md:flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="font-bold uppercase text-term-primary">{a.title}</h3>
                      <span className="text-sm text-term-secondary">{a.date}</span>
                    </div>
                    <div className="text-sm text-term-muted">{a.event}</div>
                    <p className="mt-2 text-term-primary">{a.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-term-secondary">
                      {a.tags.map((t) => (
                        <span key={t}>[{t}]</span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </ul>
        </TerminalWindow>
      </ScrollReveal>
    </section>
  );
}
