import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface FireworksCelebrationProps {
  active: boolean;
  remainingSeconds: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  twinkle: boolean;
}

const CELEBRATION_COLORS = [
  '#4285F4', // Google Blue
  '#EA4335', // Google Red
  '#FBBC05', // Championship Gold
  '#34A853', // Emerald Green
  '#137333', // Deep Champion Green
  '#FF8F00', // Warm Amber Spark
  '#FFFFFF', // Bright White Flash
];

export const FireworksCelebration: React.FC<FireworksCelebrationProps> = ({
  active,
  remainingSeconds,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const rockets: Rocket[] = [];
    const particles: Particle[] = [];

    const spawnBurst = (cx: number, cy: number, baseColor?: string) => {
      const primaryColor =
        baseColor || CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)];
      const secondaryColor =
        CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)];
      const count = 58 + Math.floor(Math.random() * 28);

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 2.1 + Math.random() * 4.9;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.01 + Math.random() * 0.011,
          color: i % 3 === 0 ? secondaryColor : primaryColor,
          size: 1.8 + Math.random() * 2.1,
          twinkle: Math.random() > 0.45,
        });
      }

      // Inner bright core ring
      for (let j = 0; j < 18; j++) {
        const angle = (Math.PI * 2 * j) / 18;
        const speed = 1.1 + Math.random() * 1.4;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.018,
          color: '#FBBC05',
          size: 2.2,
          twinkle: true,
        });
      }
    };

    const launchRocket = () => {
      const startX = width * (0.12 + Math.random() * 0.76);
      const targetY = height * (0.14 + Math.random() * 0.34);
      const color = CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)];
      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(8.5 + Math.random() * 3.5),
        targetY,
        color,
        trail: [],
      });
    };

    // Immediate opening salvo across left, center, and right
    spawnBurst(width * 0.22, height * 0.24, '#34A853');
    spawnBurst(width * 0.5, height * 0.19, '#FBBC05');
    spawnBurst(width * 0.78, height * 0.25, '#4285F4');

    let frameId = 0;
    let lastLaunch = performance.now();

    const loop = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (now - lastLaunch > 520 + Math.random() * 450) {
        launchRocket();
        if (Math.random() > 0.52) {
          launchRocket();
        }
        lastLaunch = now;
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 7) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.08;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          ctx.globalAlpha = ((t + 1) / r.trail.length) * 0.55;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = 1;
        ctx.fillStyle = '#FBBC05';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          spawnBurst(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.vy += 0.055;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle && Math.random() > 0.72 ? 0.45 : 1;
        ctx.globalAlpha = Math.max(0, p.alpha * flicker);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [active, prefersReducedMotion]);

  if (!active) return null;

  const fadeOpacity = remainingSeconds <= 2 ? Math.max(0, remainingSeconds / 2) : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 transition-opacity duration-500"
      style={{ opacity: fadeOpacity }}
    >
      {!prefersReducedMotion && (
        <canvas ref={canvasRef} className="h-full w-full block" />
      )}
    </div>
  );
};
