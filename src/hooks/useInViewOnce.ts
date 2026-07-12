import { useCallback, useRef, useState } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export function useInViewOnce<T extends Element>() {
  const reduced = usePrefersReducedMotion();
  const [inView, setInView] = useState(reduced);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const ref = useCallback(
    (node: T | null) => {
      observerRef.current?.disconnect();
      if (!node || reduced || inView) return;
      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setInView(true);
            observerRef.current?.disconnect();
          }
        },
        { threshold: 0.2 },
      );
      observerRef.current.observe(node);
    },
    [reduced, inView],
  );

  return { ref, inView };
}
