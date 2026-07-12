import { TerminalWindow } from '../components/TerminalWindow';
import { ScrollReveal } from '../components/ScrollReveal';
import { Typewriter } from '../components/Typewriter';
import { useInViewOnce } from '../hooks/useInViewOnce';
import { profile } from '../data/profile';

export function About() {
  const { ref, inView } = useInViewOnce<HTMLDivElement>();
  return (
    <div id="about" ref={ref} className="mx-auto max-w-4xl scroll-mt-20 px-4 py-16">
      <ScrollReveal>
        <TerminalWindow title="about --verbose">
          <p className="leading-relaxed text-term-primary">
            {inView ? <Typewriter text={profile.bio} speed={12} /> : ''}
          </p>
        </TerminalWindow>
      </ScrollReveal>
    </div>
  );
}
