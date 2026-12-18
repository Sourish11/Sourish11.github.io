import { useState } from 'react';
import { Typewriter } from '../components/Typewriter';
import { BracketButton } from '../components/BracketButton';
import { IconButton } from '../components/IconButton';
import { CountUp } from '../components/CountUp';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import avatar from '../assets/github-avatar.png';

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
          <img
            src={avatar}
            alt=""
            className="aspect-square w-16 rounded-[50%] object-cover ring-2 ring-term-primary glow-avatar md:hidden"
          />
          <h1 aria-label={profile.name} className="text-glow text-4xl font-bold uppercase text-term-primary sm:text-5xl lg:text-6xl">
            <span aria-hidden="true">
              <Typewriter text={profile.name} onDone={() => setNameDone(true)} />
            </span>
            <span className="ml-1 inline-block animate-blink" aria-hidden="true">
              █
            </span>
          </h1>
          <a
            href="#achievements"
            className="inline-flex w-fit items-center gap-2 border border-term-secondary/60 px-2 py-0.5 text-sm text-term-secondary hover:bg-term-secondary hover:text-term-bg"
          >
            <span aria-hidden="true">★</span> 1st of 50+ teams<span className="max-sm:hidden">&nbsp;· Revolution UC 2026</span>
          </a>
          <p className="max-w-xl text-xl leading-snug text-term-primary sm:text-2xl">{profile.intro}</p>
          <p aria-label={profile.taglines.join(', ')} className="min-h-[1.5rem] text-sm text-term-muted sm:text-base">
            <span className="text-term-muted">$ </span>
            <span aria-hidden="true">{nameDone && <Typewriter text={profile.taglines.join('  //  ')} speed={35} />}</span>
          </p>
          <p className="flex max-w-xl items-start gap-2 text-sm text-term-primary/80 max-sm:hidden">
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
              onClick={() => window.dispatchEvent(new Event('open-tour'))}
              className="tour-cta border border-term-secondary bg-term-secondary px-3 py-1 font-bold text-term-bg transition-colors hover:bg-transparent hover:text-term-secondary focus-visible:bg-transparent focus-visible:text-term-secondary"
            >
              ▶ 30-second tour
            </button>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-shell'))}
              className="max-sm:hidden border border-dashed border-term-primary/50 px-3 py-1 text-term-primary/80 transition-colors hover:border-term-primary hover:text-term-primary focus-visible:border-term-primary focus-visible:text-term-primary focus:outline-none"
            >
              &gt;_ explore by typing <span className="text-term-muted">(optional)</span>
            </button>
          </div>
        </div>
        <img
          src={avatar}
          alt="Sourish Kumar"
          className="order-1 hidden aspect-square shrink-0 md:block rounded-[50%] object-cover ring-2 ring-term-primary glow-avatar sm:w-56 md:order-2 md:w-72 lg:w-80"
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
