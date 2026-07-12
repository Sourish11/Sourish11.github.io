import type { ReactNode } from 'react';

interface IconButtonProps {
  icon?: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  className?: string;
  children: ReactNode;
}

const BASE =
  'inline-flex items-center gap-2 border border-term-border px-3 py-1 text-term-primary transition-colors duration-100 hover:bg-term-primary hover:text-term-bg focus-visible:bg-term-primary focus-visible:text-term-bg focus:outline-none active:translate-y-px';

export function IconButton({ icon, href, onClick, external, className = '', children }: IconButtonProps) {
  const cls = `${BASE} ${className}`.trim();
  const inner = (
    <>
      {icon && <img src={icon} alt="" aria-hidden="true" className="h-4 w-4 object-contain" />}
      <span>[ {children} ]</span>
    </>
  );
  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls} {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
