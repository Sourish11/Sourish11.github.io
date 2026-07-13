import { describe, it, expect } from 'vitest';
import { interpolateRgb, accentAt, secondaryAt, rgbTriplet, dimRgb, type Rgb } from './accent';

describe('interpolateRgb', () => {
  it('returns endpoints at t=0 and t=1', () => {
    const a: Rgb = [0, 0, 0];
    const b: Rgb = [100, 200, 50];
    expect(interpolateRgb(a, b, 0)).toEqual([0, 0, 0]);
    expect(interpolateRgb(a, b, 1)).toEqual([100, 200, 50]);
  });
  it('lerps and rounds at the midpoint', () => {
    expect(interpolateRgb([0, 0, 0], [10, 20, 31], 0.5)).toEqual([5, 10, 16]);
  });
  it('clamps t outside 0..1', () => {
    expect(interpolateRgb([0, 0, 0], [100, 100, 100], -1)).toEqual([0, 0, 0]);
    expect(interpolateRgb([0, 0, 0], [100, 100, 100], 2)).toEqual([100, 100, 100]);
  });
});

describe('accentAt', () => {
  it('hits the exact route stops', () => {
    expect(accentAt(0)).toEqual([51, 255, 0]);
    expect(accentAt(1 / 3)).toEqual([34, 224, 255]);
    expect(accentAt(2 / 3)).toEqual([255, 176, 0]);
    expect(accentAt(1)).toEqual([255, 77, 216]);
  });
  it('clamps p and stays green below 0', () => {
    expect(accentAt(-0.5)).toEqual([51, 255, 0]);
    expect(accentAt(5)).toEqual([255, 77, 216]);
  });
  it('interpolates between stops (green→cyan halfway)', () => {
    const mid = accentAt(1 / 6);
    expect(mid).toEqual([
      Math.round((51 + 34) / 2),
      Math.round((255 + 224) / 2),
      Math.round((0 + 255) / 2),
    ]);
  });
});

describe('rgbTriplet', () => {
  it('formats as a space-separated triplet', () => {
    expect(rgbTriplet([51, 255, 0])).toBe('51 255 0');
  });
});

describe('secondaryAt', () => {
  it('starts amber and is always offset from the primary route', () => {
    expect(secondaryAt(0)).toEqual([255, 176, 0]); // amber at rest (hero tagline)
    expect(secondaryAt(2 / 3)).toEqual([51, 255, 0]); // green while primary is amber
    // never converges with the primary accent at any stop
    for (const p of [0, 1 / 3, 2 / 3, 1]) {
      expect(secondaryAt(p)).not.toEqual(accentAt(p));
    }
  });
});

describe('dimRgb', () => {
  it('scales each channel and rounds', () => {
    expect(dimRgb([51, 255, 0], 0.4)).toEqual([20, 102, 0]);
  });
  it('returns black at factor 0 and the same color at factor 1', () => {
    expect(dimRgb([255, 77, 216], 0)).toEqual([0, 0, 0]);
    expect(dimRgb([255, 77, 216], 1)).toEqual([255, 77, 216]);
  });
});
