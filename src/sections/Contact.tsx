import { useState } from 'react';
import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { IconButton } from '../components/IconButton';
import { Toast } from '../components/Toast';
import { profile } from '../data/profile';
import { SectionHeader } from '../components/SectionHeader';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email);
    } catch {
      /* clipboard unavailable — still surface the toast */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16">
      <SectionHeader id="contact" command="contact --connect" title="say hello" />
      <ScrollReveal>
        <TerminalWindow title="contact.sh">
          <p className="mb-5 text-lg text-term-primary">
            Hiring, building something, or just curious? I reply to every message.
          </p>
          <div className="flex flex-wrap gap-3">
            <IconButton href={profile.links.github} external>
              GITHUB
            </IconButton>
            <IconButton href={profile.links.linkedin} external>
              LINKEDIN
            </IconButton>
            <IconButton onClick={copyEmail}>
              EMAIL
            </IconButton>
          </div>
        </TerminalWindow>
      </ScrollReveal>
      <Toast message="email copied ✓" show={copied} />
    </section>
  );
}
