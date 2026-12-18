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
import { Contact } from './sections/Contact';
import { useEffect, useRef, useState } from 'react';
import { Shell } from './components/Shell';
import { Snapshots } from './components/Snapshots';
import { MatrixRain } from './components/MatrixRain';
import { Tour } from './components/Tour';
import { UnlockToast, unlock } from './components/Unlocks';
import { Toast } from './components/Toast';
import { CaseFile } from './components/CaseFile';
import { useCaseRoute } from './hooks/useHashRoute';
import { findProject } from './data/projects';
import { useScrollMotion } from './hooks/useScrollMotion';

export default function App() {
  useScrollMotion();
  // Decorative background starts once the page is idle, so it never competes with first paint.
  const [ambient, setAmbient] = useState(false);
  useEffect(() => {
    const start = () => setAmbient(true);
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) ric(start, { timeout: 1500 });
    else window.setTimeout(start, 600);
  }, []);
  const { slug, open, close } = useCaseRoute();
  const project = slug ? findProject(slug) : undefined;
  const seen = useRef(new Set<string>());
  useEffect(() => {
    // Count case files opened; announce the badge once the dialog closes so it is never hidden behind it.
    if (project) seen.current.add(project.slug);
    else if (seen.current.size >= 5) unlock('deep-diver');
  }, [project]);
  const [missing, setMissing] = useState<string | null>(null);
  useEffect(() => {
    if (!slug || project) return;
    setMissing(slug);
    close();
  }, [slug, project, close]);
  useEffect(() => {
    if (!missing) return;
    const t = window.setTimeout(() => setMissing(null), 3000);
    return () => window.clearTimeout(t);
  }, [missing]);
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[60] focus:bg-term-primary focus:px-2 focus:py-1 focus:text-term-bg"
      >
        skip to content
      </a>
      {ambient && <ParticleNetwork count={120} />}
      {ambient && <FallingDots count={90} />}
      <NoiseOverlay />
      <CRTOverlay />
      <NavBar />
      <ScrollProgress />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Snapshots />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-term-border px-4 py-6 text-center text-sm text-term-muted">
        <span aria-hidden="true">[ EOF ]</span> · built with react + vite · press <kbd>`</kbd> for a shell · ©{' '}
        {new Date().getFullYear()} sourish kumar
      </footer>
      <Shell />
      <MatrixRain />
      <Tour />
      <UnlockToast />
      <CaseFile project={project} onClose={close} onNavigate={open} />
      <Toast message={`no such case file: ${missing ?? ''}. try the projects list.`} show={Boolean(missing)} />
    </>
  );
}
