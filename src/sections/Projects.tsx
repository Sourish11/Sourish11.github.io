import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { BracketButton } from '../components/BracketButton';
import { ImageCarousel } from '../components/ImageCarousel';
import { projects } from '../data/projects';

export function Projects() {
  return (
    <div id="projects" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-16">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <ScrollReveal key={p.name} delay={i * 0.08} className="h-full">
            <div className="h-full transition-shadow duration-200 hover:shadow-[0_0_12px_rgba(51,255,0,0.4)]">
              <TerminalWindow title={p.name} className="h-full">
                <ImageCarousel images={p.images} label={p.name} className="mb-4" />
                <p className="min-h-[4.5rem] text-term-primary">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-term-secondary">
                  {p.tags.map((t) => (
                    <span key={t}>[{t}]</span>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.links.map((l) => (
                    <BracketButton key={l.href} href={l.href} external>
                      {l.label}
                    </BracketButton>
                  ))}
                </div>
              </TerminalWindow>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
