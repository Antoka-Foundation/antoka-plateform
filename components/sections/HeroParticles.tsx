'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

export function HeroParticles({ size = 720 }: { size?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = size;
    let height = size;
    let dpr = 1;
    let particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999, active: false, lastMove: 0 };
    let raf = 0;
    let t = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      width = size;
      height = size;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(1500, Math.max(350, Math.floor((width * height) / 350)));
      const cx = width / 2;
      const cy = height / 2;
      const maxR = Math.min(width, height) * 0.5;
      particles = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.pow(Math.random(), 2) * maxR;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        return {
          x,
          y,
          baseX: x,
          baseY: y,
          size: Math.random() * 1.4 + 0.6,
          alpha: Math.random() * 0.3 + 0.12,
          twinkleSpeed: 0.4 + Math.random() * 1.4,
          twinkleOffset: Math.random() * Math.PI * 2,
        };
      });
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
      mouse.lastMove = performance.now();
    };

    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      mouse.active = false;
    };

    const draw = () => {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      const influence = 170;
      for (const p of particles) {
        const twinkle = 0.75 + 0.25 * Math.sin(t * p.twinkleSpeed + p.twinkleOffset);

        const driftX = Math.sin(t * 0.6 + p.baseX * 0.01) * 6;
        const driftY = Math.cos(t * 0.5 + p.baseY * 0.01) * 6;
        const targetX = p.baseX + driftX;
        const targetY = p.baseY + driftY;

        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);

        const moving = mouse.active && performance.now() - mouse.lastMove < 400;
        if (moving && dist < influence && dist > 0.001) {
          const proximity = 1 - dist / influence;
          const pull = 1.4 + proximity * 2.6;
          p.x += (dx / dist) * pull;
          p.y += (dy / dist) * pull;
          p.x += (targetX - p.x) * 0.1;
          p.y += (targetY - p.y) * 0.1;
        } else {
          p.x += (targetX - p.x) * 0.12;
          p.y += (targetY - p.y) * 0.12;
        }

        const glow = moving && dist < influence ? 1 - dist / influence : 0;
        ctx.globalAlpha = Math.min(0.85, p.alpha * twinkle + glow * 0.4);
        ctx.fillStyle = '#C9A227';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size + glow * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(draw);
    };

    const renderOnce = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = '#C9A227';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    resize();
    requestAnimationFrame(resize);
    setTimeout(resize, 120);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    if (reduceMotion) {
      renderOnce();
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="block pointer-events-none"
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}
