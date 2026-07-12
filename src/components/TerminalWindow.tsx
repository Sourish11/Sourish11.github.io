import type { ReactNode } from 'react';

interface TerminalWindowProps {
  title: string;
  className?: string;
  children: ReactNode;
}

export function TerminalWindow({ title, className = '', children }: TerminalWindowProps) {
  return (
    <div className={`border border-term-border bg-term-bg ${className}`.trim()}>
      <div className="flex items-center gap-2 border-b border-term-border bg-term-primary px-3 py-1 text-term-bg">
        <span aria-hidden="true">●</span>
        <span className="font-bold uppercase tracking-wider">{title}</span>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}
