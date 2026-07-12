import { renderHook, act } from '@testing-library/react';
import { useScrollProgress } from './useScrollProgress';

describe('useScrollProgress', () => {
  beforeEach(() => {
    // Reset all window properties to defaults
    Object.defineProperty(window, 'innerHeight', {
      value: 800,
      configurable: true,
    });
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      value: 2000,
      configurable: true,
    });
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      configurable: true,
      writable: true,
    });
  });

  test('normal mid-scroll value maps to expected integer percent', () => {
    // scrollHeight: 2000, innerHeight: 800, max: 1200
    // scrollY: 600 => (600 / 1200) * 100 = 50%
    Object.defineProperty(window, 'scrollY', {
      value: 600,
      configurable: true,
      writable: true,
    });

    const { result } = renderHook(() => useScrollProgress());

    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });

    expect(result.current).toBe(50);
  });

  test('negative scrollY (overscroll) clamps to 0', () => {
    // scrollHeight: 2000, innerHeight: 800, max: 1200
    // scrollY: -50 => negative value should clamp to 0, not produce negative percent
    Object.defineProperty(window, 'scrollY', {
      value: -50,
      configurable: true,
      writable: true,
    });

    const { result } = renderHook(() => useScrollProgress());

    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });

    expect(result.current).toBe(0);
  });

  test('non-scrollable page (scrollHeight <= innerHeight) returns 0', () => {
    // scrollHeight: 600, innerHeight: 800, max: -200 (negative, not scrollable)
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      value: 600,
      configurable: true,
    });
    Object.defineProperty(window, 'scrollY', {
      value: 0,
      configurable: true,
      writable: true,
    });

    const { result } = renderHook(() => useScrollProgress());

    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });

    expect(result.current).toBe(0);
  });
});
