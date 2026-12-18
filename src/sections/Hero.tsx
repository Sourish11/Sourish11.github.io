import { useState } from 'react';
import { Typewriter } from '../components/Typewriter';
import { BracketButton } from '../components/BracketButton';
import { IconButton } from '../components/IconButton';
import { CountUp } from '../components/CountUp';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import avatar from '../assets/github-avatar.png';

const ASCII = String.raw`
 ___  ___  _   _ _____  ___ ____  _   _
/ __|/ _ \| | | |  _  \|_ _/ ___|| |_| |
\__ \ (_) | |_| | |_) | | |\___ \|  _  |
|___/\___/ \__,_|_|\__\|___|____/|_| |_|
`;

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const [nameDone, setNameDone] = useState(reduced);
  return (
    <section
      id="hero"
      className="mx-auto flex min-h-[calc(100svh-3rem)] max-w-6xl scroll-mt-20 flex-col justify-center gap-10 px-4 py-16"
    >
      <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between md:gap-12">
        <div className="order-2 flex w-full flex-col gap-5 md:order-1 md:flex-1">
          <pre
            aria-hidden="true"
            className="text-glow hidden overflow-x-auto text-xs leading-tight text-term-primary md:block lg:text-sm"
          >
            {ASCII}
          </pre>
          <h1 className="text-glow text-2xl font-bold uppercase text-term-primary sm:text-4xl">
            <Typewriter text={profile.name} onDone={() => setNameDone(true)} />
            <span className="ml-1 inline-block animate-blink" aria-hidden="true">
              █
            </span>
          </h1>
          <p className="max-w-xl text-xl leading-snug text-term-primary sm:text-2xl">{profile.intro}</p>
          <p className="min-h-[1.75rem] text-term-secondary sm:text-lg">
            <span className="text-term-muted">$ </span>
            {nameDone && <Typewriter text={profile.taglines.join('  //  ')} speed={35} />}
          </p>
          <p className="flex max-w-xl items-start gap-2 text-sm text-term-primary/80">
            <span aria-hidden="true" className="status-dot mt-[0.1rem] text-term-secondary">
              ●
            </span>
            <span>
              <span className="text-term-muted">now: </span>
              {profile.now}
            </span>
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <BracketButton href="#projects" className="hero-cta">
              VIEW PROJECTS
            </BracketButton>
            <IconButton href={profile.links.github} external>
              GITHUB
            </IconButton>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-shell'))}
              className="border border-dashed border-term-primary/50 px-3 py-1 text-term-primary/80 transition-colors hover:border-term-primary hover:text-term-primary focus-visible:border-term-primary focus-visible:text-term-primary focus:outline-none"
            >
              &gt;_ explore by typing <span className="text-term-muted">(optional)</span>
            </button>
          </div>
        </div>
        <img
          src={avatar}
          alt="Sourish Kumar"
          className="order-1 aspect-square w-28 shrink-0 rounded-[50%] object-cover ring-2 ring-term-primary glow-avatar sm:w-56 md:order-2 md:w-72 lg:w-80"
        />
      </div>

      <dl className="grid grid-cols-2 border border-term-border md:grid-cols-4">
        {profile.stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse gap-1 p-4 ${i % 2 === 1 ? 'border-l border-term-border' : ''} ${
              i >= 2 ? 'border-t border-term-border md:border-t-0' : ''
            } ${i === 2 ? 'md:border-l' : ''}`}
          >
            <dt className="text-xs leading-snug text-term-muted sm:text-sm">{s.label}</dt>
            <dd className="text-glow text-3xl font-bold text-term-primary sm:text-4xl">
              <CountUp value={s.value} suffix={s.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
