import { accentAt, secondaryAt, dimRgb, mutedRgb, rgbTriplet, type Rgb } from './accent';

export interface MotionState {
  p: number;
  velocity: number;
  accentRgb: Rgb;
  secondaryRgb: Rgb;
}

export const scrollSignal: MotionState = {
  p: 0,
  velocity: 0,
  accentRgb: [51, 255, 0],
  secondaryRgb: [255, 176, 0],
};

export function progressFrom(scrollY: number, maxScroll: number): number {
  if (maxScroll <= 0) return 0;
  const r = scrollY / maxScroll;
  return r < 0 ? 0 : r > 1 ? 1 : r;
}

export function stepVelocity(prev: number, deltaP: number, smoothing = 0.2): number {
  const target = Math.abs(deltaP);
  const next = prev + (target - prev) * smoothing;
  return next < 0.0001 ? 0 : next;
}

export function parallaxOffsets(p: number): { dots: number } {
  return { dots: p * 60 };
}

export function applyMotionVars(root: HTMLElement, state: MotionState): void {
  root.style.setProperty('--term-primary-rgb', rgbTriplet(state.accentRgb));
  root.style.setProperty('--term-secondary-rgb', rgbTriplet(state.secondaryRgb));
  // Dimmed accent for chrome (borders, dividers, muted text) so frames travel too.
  root.style.setProperty('--term-border-rgb', rgbTriplet(dimRgb(state.accentRgb, 0.4)));
  root.style.setProperty('--term-muted-rgb', rgbTriplet(mutedRgb(state.accentRgb)));
  root.style.setProperty('--parallax-dots', `${parallaxOffsets(state.p).dots}px`);
}

export function startScrollMotion(root: HTMLElement = document.documentElement): () => void {
  let raf = 0;
  let running = false;
  let settleFrames = 0;

  const update = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const p = progressFrom(window.scrollY, maxScroll);
    scrollSignal.velocity = stepVelocity(scrollSignal.velocity, p - scrollSignal.p);
    scrollSignal.p = p;
    scrollSignal.accentRgb = accentAt(p);
    scrollSignal.secondaryRgb = secondaryAt(p);
    applyMotionVars(root, scrollSignal);
  };

  const tick = () => {
    update();
    if (scrollSignal.velocity > 0) {
      settleFrames = 0;
      raf = window.requestAnimationFrame(tick);
    } else if (settleFrames < 1) {
      settleFrames++; // one extra frame to write the settled (crisp) state
      raf = window.requestAnimationFrame(tick);
    } else {
      running = false;
    }
  };

  const ensureRunning = () => {
    if (running) return;
    running = true;
    settleFrames = 0;
    raf = window.requestAnimationFrame(tick);
  };

  const onScroll = () => ensureRunning();
  const onResize = () => ensureRunning();

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  update(); // initial paint so CSS vars are set on load

  return () => {
    running = false;
    window.cancelAnimationFrame(raf);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
  };
}
