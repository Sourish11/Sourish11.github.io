import { useScrollProgress } from '../hooks/useScrollProgress';

export function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div
      role="progressbar"
      aria-label="page scroll progress"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      className="fixed right-4 top-1/2 z-[53] hidden h-40 md:block w-2.5 -translate-y-1/2 overflow-hidden rounded-b-[7px] rounded-t-[2px] border border-term-border bg-term-border/20"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full bg-term-primary glow-bar transition-[height] duration-150 ease-out motion-reduce:transition-none"
        style={{ height: `${progress}%` }}
      />
    </div>
  );
}
