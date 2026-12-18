import { useEffect, useRef, useState } from 'react';

const GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789SOURISH';
const DURATION = 6000;

/** The `matrix` shell command: six seconds of digital rain over the page, then it fades away. */
export function MatrixRain() {
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const start = () => setOn(true);
    window.addEventListener('matrix', start);
    return () => window.removeEventListener('matrix', start);
  }, []);

  useEffect(() => {
    if (!on) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      setOn(false);
      return;
    }
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);
    const size = 16;
    const drops = Array.from({ length: Math.ceil(w / size) }, () => Math.random() * -40);
    let raf = 0;
    let last = 0;
    const t0 = performance.now();
    const color = getComputedStyle(document.documentElement).getPropertyValue('--term-primary-rgb').trim() || '51 255 0';
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 45) return;
      last = t;
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      ctx.fillRect(0, 0, w, h);
      ctx.font = `${size}px "JetBrains Mono", monospace`;
      drops.forEach((y, i) => {
        const ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        ctx.fillStyle = Math.random() > 0.96 ? '#fff' : `rgb(${color.split(' ').join(',')})`;
        ctx.fillText(ch, i * size, y * size);
        drops[i] = y * size > h && Math.random() > 0.97 ? 0 : y + 1;
      });
      if (t - t0 > DURATION) {
        cancelAnimationFrame(raf);
        setOn(false);
      }
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [on]);

  if (!on) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="matrix-rain pointer-events-none fixed inset-0 z-[65] opacity-80"
    />
  );
}
