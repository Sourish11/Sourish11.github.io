import type { ReactNode } from 'react';

interface BracketButtonProps {
  href?: string;
  onClick?: () => void;
  external?: boolean;
  className?: string;
  children: ReactNode;
}

const BASE =
  'inline-block border border-term-border px-3 py-1 text-term-primary transition-colors duration-100 hover:bg-term-primary hover:text-term-bg focus-visible:bg-term-primary focus-visible:text-term-bg focus:outline-none active:translate-y-px';

export function BracketButton({ href, onClick, external, className = '', children }: BracketButtonProps) {
  const cls = `${BASE} ${className}`.trim();
  const label = <>[ {children} ]</>;
  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      >
        {label}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {label}
    </button>
  );
}
