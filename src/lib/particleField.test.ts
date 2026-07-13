import { describe, it, expect } from 'vitest';
import { zoneParams, clearAlpha } from './particleField';

describe('zoneParams', () => {
  it('starts at the base connect distance with no swirl', () => {
    const z = zoneParams(0);
    expect(z.connect).toBeCloseTo(165, 0);
    expect(z.swirl).toBe(0);
  });
  it('widens connect distance mid-page', () => {
    expect(zoneParams(0.5).connect).toBeGreaterThan(zoneParams(0).connect);
  });
  it('adds a small bounded swirl toward the bottom', () => {
    const s = zoneParams(1).swirl;
    expect(s).toBeGreaterThan(0);
    expect(s).toBeLessThanOrEqual(0.06);
  });
  it('clamps p', () => {
    expect(zoneParams(-1).swirl).toBe(0);
    expect(zoneParams(9).swirl).toBeLessThanOrEqual(0.06);
  });
});

describe('clearAlpha', () => {
  it('fully clears when idle', () => {
    expect(clearAlpha(0)).toBe(1);
  });
  it('drops with velocity but never below the floor', () => {
    expect(clearAlpha(0.5)).toBeLessThan(1);
    expect(clearAlpha(10)).toBeGreaterThanOrEqual(0.25);
  });
});
