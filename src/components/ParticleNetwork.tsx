import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { scrollSignal } from '../lib/scrollSignal';
import { zoneParams, clearAlpha } from '../lib/particleField';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface ParticleNetworkProps {
  count?: number;
}

/**
 * Interactive background: drifting node dots connected by straight lines when
 * near each other (thicker the closer they are). The cursor repels nearby
 * nodes, which warps the lines joined to them. Fixed and non-interactive to
 * pointer events (mouse is tracked globally), sits behind content (-z-10).
 * Renders a single static frame under prefers-reduced-motion.
 */
export function ParticleNetwork({ count = 100 }: ParticleNetworkProps) {
  const reduced = usePrefersReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;
    const context = canvasEl.getContext('2d');
    if (!context) return;
    // Bind to non-null-typed locals so the nested render functions keep the
    // narrowing (TS drops control-flow narrowing inside closures).
    const canvas: HTMLCanvasElement = canvasEl;
    const ctx: CanvasRenderingContext2D = context;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    const nodes: Node[] = [];
    const mouse = { x: -9999, y: -9999, active: false };
    const MOUSE_R = 150; // px: repel radius around the cursor

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      nodes.length = 0;
      const n = Math.round(count * Math.min(1, Math.max(0.35, width / 1400)));
      for (let i = 0; i < n; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
        });
      }
    }

    function step() {
      const { connect, swirl } = zoneParams(scrollSignal.p);
      // Named cr/cg/cb (not r/g/b) so they don't collide with the node pair
      // `a`/`b` in the connection loop below — a `b` collision silently made
      // the line stroke an invalid color (black on black).
      const [cr, cg, cb] = scrollSignal.accentRgb;
      // velocity-scaled trail: fill instead of clear when scrolling fast
      const alpha = clearAlpha(scrollSignal.velocity);
      ctx.fillStyle = `rgba(0, 0, 0, ${alpha})`;
      ctx.fillRect(0, 0, width, height);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x <= 0 || n.x >= width) n.vx *= -1;
        if (n.y <= 0 || n.y >= height) n.vy *= -1;
        n.x = Math.max(0, Math.min(width, n.x));
        n.y = Math.max(0, Math.min(height, n.y));

        if (mouse.active) {
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < MOUSE_R && d > 0) {
            const force = (1 - d / MOUSE_R) * 2.6;
            n.x += (dx / d) * force;
            n.y += (dy / d) * force;
          }
        }

        if (swirl > 0) {
          const cx = width / 2;
          const cy = height / 2;
          const ox = n.x - cx;
          const oy = n.y - cy;
          n.x += -oy * swirl * 0.01;
          n.y += ox * swirl * 0.01;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < connect) {
            const t = 1 - d / connect;
            ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${0.04 + t * 0.22})`;
            ctx.lineWidth = 0.4 + t * 2; // thicker as nodes get closer
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const near =
          mouse.active && Math.hypot(n.x - mouse.x, n.y - mouse.y) < MOUSE_R;
        ctx.beginPath();
        ctx.arc(n.x, n.y, near ? 2.6 : 1.5, 0, Math.PI * 2);
        ctx.fillStyle = near ? `rgba(${cr}, ${cg}, ${cb}, 0.95)` : `rgba(${cr}, ${cg}, ${cb}, 0.5)`;
        ctx.fill();
      }
    }

    resize();
    seed();

    if (reduced) return;

    let raf = 0;
    let last = 0;
    const loop = (t: number) => {
      raf = window.requestAnimationFrame(loop);
      if (document.hidden || t - last < 31) return; // ~30 fps is plenty for ambience
      last = t;
      step();
    };
    raf = window.requestAnimationFrame(loop);

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onOut = () => {
      mouse.active = false;
    };
    const onResize = () => {
      resize();
      seed();
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseout', onOut);
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onOut);
      window.removeEventListener('resize', onResize);
    };
  }, [count, reduced]);

  return (
    reduced ? null : (
      <canvas ref={canvasRef} aria-hidden="true" className="particle-canvas pointer-events-none fixed inset-0 -z-10" />
    )
  );
}
