import type { Status } from '../data/projects';

const STYLE: Record<Status, string> = {
  BUILDING: 'text-term-secondary border-term-secondary/60',
  LIVE: 'text-term-primary border-term-primary/60',
  SHIPPED: 'text-term-primary/80 border-term-border',
  PITCHED: 'text-term-secondary border-term-secondary/60',
  DAILY: 'text-term-primary border-term-primary/60',
};

export function StatusBadge({ status }: { status: Status }) {
  const pulse = status === 'BUILDING' || status === 'LIVE' || status === 'DAILY';
  return (
    <span className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-xs tracking-widest ${STYLE[status]}`}>
      <span aria-hidden="true" className={pulse ? 'status-dot' : ''}>
        ●
      </span>
      {status}
    </span>
  );
}
