'use client';

import React, { useRef, useEffect } from 'react';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';

export function AchievementsChamber() {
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
      canvas.height = canvas.parentElement?.clientHeight || 450;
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

    let time = 0;

    const render = () => {
      if (isVisible && !prefersReducedMotion) {
        time += 0.018;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const w = canvas.width;
        const h = canvas.height;
        const cx = w / 2;
        const cy = h / 2;

        // Draw rotating circular energy rings around achievement platform
        const ringCount = 3;
        for (let i = 0; i < ringCount; i++) {
          const r = 80 + i * 40 + Math.sin(time + i) * 6;
          const startAngle = time * (i % 2 === 0 ? 0.8 : -0.8);
          const endAngle = startAngle + Math.PI * 1.4;

          ctx.beginPath();
          ctx.arc(cx, cy, r, startAngle, endAngle);
          ctx.strokeStyle = i === 1 ? 'rgba(16, 185, 129, 0.45)' : 'rgba(251, 191, 36, 0.35)';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // Draw rising milestone telemetry particles
        const particleCount = 20;
        for (let p = 0; p < particleCount; p++) {
          const px = cx + (Math.sin(p * 99 + time) * 160);
          const py = (cy + 100 - ((time * 40 + p * 20) % 200));
          const alpha = 1 - (cy + 100 - py) / 200;

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = p % 2 === 0 ? '#10b981' : '#f59e0b';
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.fill();
          ctx.globalAlpha = 1.0;
        }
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
      <canvas ref={canvasRef} className="w-full h-full opacity-65" />
    </div>
  );
}
