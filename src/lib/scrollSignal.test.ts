import { describe, it, expect, vi } from 'vitest';
import {
  progressFrom,
  stepVelocity,
  parallaxOffsets,
  applyMotionVars,
  scrollSignal,
  startScrollMotion,
} from './scrollSignal';

describe('progressFrom', () => {
  it('is 0 when there is nothing to scroll', () => {
    expect(progressFrom(0, 0)).toBe(0);
    expect(progressFrom(100, 0)).toBe(0);
  });
  it('is a clamped ratio', () => {
    expect(progressFrom(0, 1000)).toBe(0);
    expect(progressFrom(500, 1000)).toBe(0.5);
    expect(progressFrom(2000, 1000)).toBe(1);
  });
});

describe('stepVelocity', () => {
  it('moves toward the magnitude of deltaP and stays non-negative', () => {
    const v = stepVelocity(0, -0.5, 0.5);
    expect(v).toBeGreaterThan(0);
    expect(v).toBeLessThanOrEqual(0.5);
  });
  it('decays toward 0 when there is no movement', () => {
    const v = stepVelocity(0.4, 0, 0.5);
    expect(v).toBeLessThan(0.4);
    expect(v).toBeGreaterThanOrEqual(0);
  });
});

describe('parallaxOffsets', () => {
  it('grows with p', () => {
    expect(parallaxOffsets(0).dots).toBe(0);
    expect(parallaxOffsets(1).dots).toBeGreaterThan(parallaxOffsets(0).dots);
  });
});

describe('applyMotionVars', () => {
  it('writes the accent triplet and parallax vars on the element', () => {
    const el = document.createElement('div');
    applyMotionVars(el, {
      p: 0,
      velocity: 0,
      accentRgb: [51, 255, 0],
      secondaryRgb: [255, 176, 0],
    });
    expect(el.style.getPropertyValue('--term-primary-rgb')).toBe('51 255 0');
    expect(el.style.getPropertyValue('--term-secondary-rgb')).toBe('255 176 0');
    expect(el.style.getPropertyValue('--term-border-rgb')).toBe('20 102 0');
    expect(el.style.getPropertyValue('--parallax-dots')).toBe('0px');
  });
});

describe('scrollSignal', () => {
  it('exposes a mutable shared state', () => {
    expect(scrollSignal).toHaveProperty('p');
    expect(scrollSignal).toHaveProperty('velocity');
    expect(scrollSignal).toHaveProperty('accentRgb');
  });
});

describe('startScrollMotion driver', () => {
  it('adds passive scroll + resize listeners, paints once, and cleanup removes them', () => {
    const add = vi.spyOn(window, 'addEventListener');
    const remove = vi.spyOn(window, 'removeEventListener');
    const root = document.createElement('div');
    const stop = startScrollMotion(root);
    const added = add.mock.calls.map((c) => c[0]);
    expect(added).toContain('scroll');
    expect(added).toContain('resize');
    expect(root.style.getPropertyValue('--term-primary-rgb')).not.toBe('');
    stop();
    const removed = remove.mock.calls.map((c) => c[0]);
    expect(removed).toContain('scroll');
    expect(removed).toContain('resize');
    add.mockRestore();
    remove.mockRestore();
  });
});
