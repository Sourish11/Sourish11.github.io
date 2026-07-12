import { useState } from 'react';
import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { IconButton } from '../components/IconButton';
import { Toast } from '../components/Toast';
import { profile } from '../data/profile';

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
    <div id="contact" className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16">
      <ScrollReveal>
        <TerminalWindow title="contact --connect">
          <p className="mb-4 text-term-primary">
            <span className="text-term-muted">$ </span>echo "let&apos;s build something"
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
    </div>
  );
}
