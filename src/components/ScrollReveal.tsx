import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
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
  delay = 0,
  className,
  as = 'div',
  from = 'up',
}: ScrollRevealProps) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  const MotionTag = as === 'li' ? motion.li : motion.div;
  const hidden = from === 'left' ? { opacity: 0, x: -16 } : { opacity: 0, y: 12 };
  const shown = from === 'left' ? { opacity: 1, x: 0 } : { opacity: 1, y: 0 };
  return (
    <MotionTag
      className={className}
      initial={hidden}
      whileInView={shown}
      viewport={{ margin: '0px 0px -10% 0px' }}
      transition={{ duration: from === 'left' ? 0.35 : 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </MotionTag>
  );
}
