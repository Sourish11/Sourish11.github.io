import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { useScrollMotion } from './useScrollMotion';

afterEach(cleanup);

function Probe() {
  useScrollMotion();
  return null;
}

describe('useScrollMotion', () => {
  it('sets the accent CSS var when motion is allowed', () => {
    vi.stubGlobal('matchMedia', (q: string) => ({
      matches: false,
      media: q,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      onchange: null,
      dispatchEvent: () => false,
    }));
    render(<Probe />);
    // driver runs one rAF tick synchronously enough to set the var; force a frame
    return new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        expect(
          document.documentElement.style.getPropertyValue('--term-primary-rgb'),
        ).not.toBe('');
        resolve();
      });
    });
  });

  it('does nothing under reduced motion', () => {
    document.documentElement.style.removeProperty('--term-primary-rgb');
    vi.stubGlobal('matchMedia', (q: string) => ({
      matches: true,
      media: q,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      onchange: null,
      dispatchEvent: () => false,
    }));
    render(<Probe />);
    expect(
      document.documentElement.style.getPropertyValue('--term-primary-rgb'),
    ).toBe('');
  });
});
