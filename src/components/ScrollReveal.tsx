import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li';
  from?: 'up' | 'left';
}

export function ScrollReveal({
  children,
  className,
  as = 'div',
  from = 'up',
}: ScrollRevealProps) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | HTMLLIElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.95', 'start 0.55'],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], from === 'left' ? [0, 0] : [14, 0]);
  const x = useTransform(scrollYProgress, [0, 1], from === 'left' ? [-18, 0] : [0, 0]);

  if (reduced) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  const MotionTag = as === 'li' ? motion.li : motion.div;
  return (
    <MotionTag
      // `ref` is typed as the union of both element types to support the polymorphic
      // `as` prop, but the `motion.li | motion.div` union prop type wants an
      // intersection; both branches share the same underlying DOM behavior at runtime.
      ref={ref as never}
      className={className}
      style={{ opacity, x, y }}
    >
      {children}
    </MotionTag>
  );
}
