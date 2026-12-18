import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
import { profile } from '../data/profile';
import { Snapshots } from '../components/Snapshots';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-16">
      <SectionHeader id="about" command="whoami" title="about me" />
      <ScrollReveal>
        <TerminalWindow title="about.txt">
          <p className="text-lg leading-relaxed text-term-primary">
            {profile.bio}
            <span aria-hidden="true" className="ml-1 inline-block animate-blink">
              _
            </span>
          </p>
          <dl className="mt-6 grid gap-4 border-t border-term-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {profile.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs uppercase tracking-widest text-term-secondary">{f.label}</dt>
                <dd className="mt-1 text-term-primary">{f.value}</dd>
              </div>
            ))}
          </dl>
        </TerminalWindow>
      </ScrollReveal>
      <Snapshots />
    </section>
  );
}
