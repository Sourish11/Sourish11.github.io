import { useEffect } from 'react';
import { startScrollMotion } from '../lib/scrollSignal';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export function useScrollMotion(): void {
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const stop = startScrollMotion();
    return stop;
  }, [reduced]);
}
