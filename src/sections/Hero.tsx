import { useState } from 'react';
import { Typewriter } from '../components/Typewriter';
import { BracketButton } from '../components/BracketButton';
import { IconButton } from '../components/IconButton';
import { resolveIcon } from '../lib/icons';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import avatar from '../assets/github-avatar.png';

const ASCII = String.raw`
 ___  ___  _   _ ____  ___ ____  _   _
/ __|/ _ \| | | |  _ \|_ _/ ___|| | | |
\__ \ (_) | |_| | |_) || |\___ \| |_| |
|___/\___/ \__,_|_.__/|___|____/ \__,_|
`;

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const [nameDone, setNameDone] = useState(reduced);
  return (
    <section
      id="hero"
      className="mx-auto flex min-h-screen max-w-6xl scroll-mt-20 flex-col items-center justify-center gap-10 px-4 py-24 md:flex-row md:justify-between md:gap-12"
    >
      <div className="order-2 flex w-full flex-col gap-6 md:order-1 md:flex-1">
        <pre
          aria-hidden="true"
          className="text-glow overflow-x-auto text-[0.5rem] leading-tight text-term-primary sm:text-xs md:text-sm"
        >
          {ASCII}
        </pre>
        <h1 className="text-glow text-2xl font-bold uppercase text-term-primary sm:text-4xl">
          <Typewriter text={profile.name} onDone={() => setNameDone(true)} />
          <span className="ml-1 inline-block animate-blink" aria-hidden="true">
            █
          </span>
        </h1>
        {nameDone && (
          <p className="text-lg text-term-secondary sm:text-xl">
            <span className="text-term-muted">$ </span>
            <Typewriter text={profile.taglines.join('  //  ')} speed={35} />
          </p>
        )}
        <div className="flex flex-wrap gap-3 pt-4">
          <BracketButton href="#projects">VIEW PROJECTS</BracketButton>
          <IconButton icon={resolveIcon('GitHub')} href={profile.links.github} external>
            GITHUB
          </IconButton>
        </div>
      </div>
      <img
        src={avatar}
        alt="Sourish Kumar"
        className="order-1 aspect-square w-48 shrink-0 rounded-[50%] object-cover ring-2 ring-term-primary shadow-[0_0_28px_rgba(51,255,0,0.45)] sm:w-64 md:order-2 md:w-72 lg:w-80"
      />
    </section>
  );
}
