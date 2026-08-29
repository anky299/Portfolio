'use client';

import React, { useRef, useEffect } from 'react';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';

export function CertificationsHologram() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let isVisible = true;

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || 500;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    // Floating ambient holographic particles
    const particleCount = window.innerWidth < 768 ? 20 : 45;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * (canvas.width || 800),
      y: Math.random() * (canvas.height || 500),
      vy: -(Math.random() * 0.5 + 0.2),
      size: Math.random() * 2 + 1,
      alpha: Math.random() * 0.6 + 0.2,
      color: Math.random() > 0.5 ? '#818cf8' : '#c084fc',
    }));

    let time = 0;

    const render = () => {
      if (isVisible && !prefersReducedMotion) {
        time += 0.015;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const w = canvas.width;
        const h = canvas.height;

        // Draw vertical holographic light beams
        const beamCount = 3;
        for (let i = 0; i < beamCount; i++) {
          const bx = (i + 1) * (w / (beamCount + 1));
          const grad = ctx.createLinearGradient(bx, 0, bx, h);
          grad.addColorStop(0, 'rgba(129, 140, 248, 0)');
          grad.addColorStop(0.5, 'rgba(129, 140, 248, 0.08)');
          grad.addColorStop(1, 'rgba(129, 140, 248, 0)');

          ctx.fillStyle = grad;
          ctx.fillRect(bx - 30, 0, 60, h);
        }

        // Draw floating holographic particles
        particles.forEach((p) => {
          p.y += p.vy;
          if (p.y < 0) p.y = h;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha;
          ctx.fill();
          ctx.globalAlpha = 1.0;
        });
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />
      <canvas ref={canvasRef} className="w-full h-full opacity-60" />
    </div>
  );
}
