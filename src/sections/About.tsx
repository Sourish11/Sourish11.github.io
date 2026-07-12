import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { profile } from '../data/profile';

export function About() {
  return (
    <div id="about" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16">
      <ScrollReveal>
        <TerminalWindow title="about --verbose">
          <p className="leading-relaxed text-term-primary">{profile.bio}</p>
        </TerminalWindow>
      </ScrollReveal>
    </div>
  );
}
