import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { BracketButton } from '../components/BracketButton';
import { profile } from '../data/profile';

export function Contact() {
  return (
    <div id="contact" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16">
      <ScrollReveal>
        <TerminalWindow title="contact --connect">
          <p className="mb-4 text-term-primary">
            <span className="text-term-muted">$ </span>echo "let&apos;s build something"
          </p>
          <div className="flex flex-wrap gap-3">
            <BracketButton href={profile.links.github} external>
              GITHUB
            </BracketButton>
            <BracketButton href={profile.links.linkedin} external>
              LINKEDIN
            </BracketButton>
            <BracketButton href={`mailto:${profile.links.email}`}>EMAIL</BracketButton>
          </div>
        </TerminalWindow>
      </ScrollReveal>
    </div>
  );
}
