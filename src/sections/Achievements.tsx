import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { ImageCarousel } from '../components/ImageCarousel';
import { achievements } from '../data/achievements';
import { openCase } from '../hooks/useHashRoute';

export function Achievements() {
  return (
    <div id="achievements" className="mt-12 scroll-mt-20">
      <p aria-hidden="true" className="text-sm text-term-muted">$ achievements --list</p>
      <h3 className="text-glow mb-6 mt-1 text-2xl font-bold uppercase tracking-wide text-term-primary">wins along the way</h3>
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
                      <h4 className="font-bold uppercase text-term-primary">{a.title}</h4>
                      <span className="text-sm text-term-secondary">{a.date}</span>
                    </div>
                    <div className="text-sm text-term-muted">{a.event}</div>
                    <p className="mt-2 text-term-primary">{a.description}</p>
                    {a.caseSlug && (
                      <button
                        type="button"
                        onClick={() => openCase(a.caseSlug!)}
                        className="mt-3 text-sm text-term-secondary underline-offset-4 hover:underline"
                      >
                        &gt; read the {a.caseSlug} case file →
                      </button>
                    )}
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
    </div>
  );
}
