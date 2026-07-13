import { NavBar } from './components/NavBar';
import { ParticleNetwork } from './components/ParticleNetwork';
import { FallingDots } from './components/FallingDots';
import { NoiseOverlay } from './components/NoiseOverlay';
import { CRTOverlay } from './components/CRTOverlay';
import { ScrollProgress } from './components/ScrollProgress';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';
import { useScrollMotion } from './hooks/useScrollMotion';

export default function App() {
  useScrollMotion();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[60] focus:bg-term-primary focus:px-2 focus:py-1 focus:text-term-bg"
      >
        skip to content
      </a>
      <ParticleNetwork count={170} />
      <FallingDots count={180} />
      <NoiseOverlay />
      <CRTOverlay />
      <NavBar />
      <ScrollProgress />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <footer className="border-t border-term-border px-4 py-6 text-center text-sm text-term-muted">
        <span aria-hidden="true">[ EOF ]</span> · built with react + vite · ©{' '}
        {new Date().getFullYear()} sourish kumar
      </footer>
    </>
  );
}
