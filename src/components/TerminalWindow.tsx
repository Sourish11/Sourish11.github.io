import type { ReactNode } from 'react';

interface TerminalWindowProps {
  title: string;
  className?: string;
  children: ReactNode;
}

/** A framed panel with a quiet terminal title bar (decorative; sections carry the real heading). */
export function TerminalWindow({ title, className = '', children }: TerminalWindowProps) {
  return (
    <div className={`border border-term-border bg-term-bg ${className}`.trim()}>
      <div aria-hidden="true" className="flex items-center gap-2 border-b border-term-border px-3 py-1.5 text-xs text-term-muted">
        <span className="flex gap-1.5">
          <span className="h-2 w-2 rounded-[50%] bg-term-primary/70" />
          <span className="h-2 w-2 rounded-[50%] bg-term-secondary/70" />
          <span className="h-2 w-2 rounded-[50%] bg-term-muted/70" />
        </span>
        <span className="ml-2 tracking-wider">{title}</span>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}
