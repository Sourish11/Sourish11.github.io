import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface LoopVideoProps {
  video: { mp4: string; webm: string; poster: string; caption: string };
  className?: string;
}

/** A short muted loop. Under reduced motion it waits on its poster with controls instead of autoplaying. */
export function LoopVideo({ video, className = '' }: LoopVideoProps) {
  const reduced = usePrefersReducedMotion();
  return (
    <video
      className={`h-full w-full bg-black object-cover ${className}`.trim()}
      poster={video.poster}
      muted
      loop
      playsInline
      autoPlay={!reduced}
      controls={reduced}
      preload="metadata"
      aria-label={video.caption}
    >
      <source src={video.webm} type="video/webm" />
      <source src={video.mp4} type="video/mp4" />
    </video>
  );
}
