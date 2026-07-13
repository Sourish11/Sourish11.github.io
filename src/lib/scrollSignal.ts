import { accentAt, rgbTriplet, type Rgb } from './accent';

export interface MotionState {
  p: number;
  velocity: number;
  accentRgb: Rgb;
}

export const scrollSignal: MotionState = { p: 0, velocity: 0, accentRgb: [51, 255, 0] };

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
  root.style.setProperty('--parallax-dots', `${parallaxOffsets(state.p).dots}px`);
}

export function startScrollMotion(root: HTMLElement = document.documentElement): () => void {
  let raf = 0;
  let running = true;

  const tick = () => {
    if (!running) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const p = progressFrom(window.scrollY, maxScroll);
    scrollSignal.velocity = stepVelocity(scrollSignal.velocity, p - scrollSignal.p);
    scrollSignal.p = p;
    scrollSignal.accentRgb = accentAt(p);
    applyMotionVars(root, scrollSignal);
    raf = window.requestAnimationFrame(tick);
  };

  raf = window.requestAnimationFrame(tick);

  return () => {
    running = false;
    window.cancelAnimationFrame(raf);
  };
}
