import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

const BURST_EVENT = 'axioma-particle-burst';

export function triggerBurst(color = '#F5B749', count = 42, originX?: number, originY?: number) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(BURST_EVENT, {
      detail: { color, count, originX, originY },
    })
  );
}

export const ParticleOverlay: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const tick = () => {
      const list = particlesRef.current;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.vx *= 0.985;
        p.life++;
        p.alpha = Math.max(0, 1 - p.life / p.maxLife);

        if (p.life >= p.maxLife) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (list.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    const handleBurst = (e: Event) => {
      const detail = (e as CustomEvent<{
        color?: string;
        count?: number;
        originX?: number;
        originY?: number;
      }>).detail;
      const cx = detail?.originX ?? window.innerWidth * 0.5;
      const cy = detail?.originY ?? window.innerHeight * 0.42;
      const baseColor = detail?.color ?? '#F5B749';
      const palette = [baseColor, '#F5B749', '#38BDF8', '#2DD4BF', '#F472B6', '#FFFFFF'];
      const count = detail?.count ?? 40;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = 2.5 + Math.random() * 6.5;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.2,
          size: 2 + Math.random() * 3.5,
          color: palette[i % palette.length],
          alpha: 1,
          life: 0,
          maxLife: 45 + Math.random() * 35,
        });
      }

      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    window.addEventListener(BURST_EVENT, handleBurst);
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener(BURST_EVENT, handleBurst);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
      aria-hidden="true"
    />
  );
};
