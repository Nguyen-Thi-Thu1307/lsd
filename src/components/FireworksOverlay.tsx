import React, { useEffect, useRef, useState } from 'react';

interface FireworksOverlayProps {
  triggerKey: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
}

const FIREWORK_COLORS = [
  '#f59e0b', // gold
  '#ef4444', // crimson
  '#10b981', // emerald
  '#38bdf8', // sky
  '#f43f5e', // rose
  '#a855f7', // violet
  '#fde047', // bright yellow
];

/**
 * Full-viewport pointer-events-none HTML5 canvas that launches celebratory
 * firework bursts whenever `triggerKey` increments (> 0).
 */
export const FireworksOverlay: React.FC<FireworksOverlayProps> = ({
  triggerKey,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (triggerKey <= 0) return;

    setVisible(true);

    const spawnBurst = (cxRatio: number, cyRatio: number, count: number) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const cx = width * cxRatio;
      const cy = height * cyRatio;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 2.4 + Math.random() * 5.6;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          radius: 2 + Math.random() * 2.4,
          color:
            FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
          alpha: 1,
          decay: 0.014 + Math.random() * 0.012,
          gravity: 0.075,
        });
      }
    };

    spawnBurst(0.28 + Math.random() * 0.14, 0.26 + Math.random() * 0.12, 42);
    const t1 = window.setTimeout(() => {
      spawnBurst(0.56 + Math.random() * 0.18, 0.22 + Math.random() * 0.14, 44);
    }, 160);
    const t2 = window.setTimeout(() => {
      spawnBurst(0.42 + Math.random() * 0.16, 0.34 + Math.random() * 0.14, 38);
    }, 320);
    timersRef.current.push(t1, t2);
  }, [triggerKey]);

  useEffect(() => {
    if (!visible) return;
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
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const nextParticles: Particle[] = [];
      for (const p of particlesRef.current) {
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha > 0.02) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          nextParticles.push(p);
        }
      }

      particlesRef.current = nextParticles;

      if (nextParticles.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        setVisible(false);
      }
    };

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [visible, triggerKey]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  if (!visible) return null;

  return (
    <canvas
      ref={canvasRef}
      data-testid="fireworks-overlay"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
};
