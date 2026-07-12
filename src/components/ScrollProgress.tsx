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
      className="fixed right-0 top-0 z-40 h-full w-1 bg-term-border/30"
    >
      <div
        aria-hidden="true"
        className="w-full bg-term-primary shadow-[0_0_10px_rgba(51,255,0,0.6)] transition-[height] duration-150 ease-out motion-reduce:transition-none"
        style={{ height: `${progress}%` }}
      />
    </div>
  );
}
