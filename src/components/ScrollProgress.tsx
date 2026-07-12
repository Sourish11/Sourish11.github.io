import { useScrollProgress } from '../hooks/useScrollProgress';
import { ProgressBar } from './ProgressBar';

export function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div className="fixed bottom-4 right-4 z-40 hidden border border-term-border bg-term-bg/90 px-3 py-1 text-xs sm:flex sm:items-center sm:gap-2">
      <span className="text-term-secondary">LOADING: {String(progress).padStart(3, ' ')}%</span>
      <ProgressBar value={progress} segments={10} />
    </div>
  );
}
