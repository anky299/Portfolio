'use client';

import React, { useRef, useEffect } from 'react';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';

export function JourneyDigitalPath() {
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
      canvas.height = canvas.parentElement?.clientHeight || 800;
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

    // Particle nodes traveling down the vertical journey path
    const particles = Array.from({ length: 25 }, () => ({
      y: Math.random() * (canvas.height || 800),
      speed: Math.random() * 1.2 + 0.6,
      size: Math.random() * 2 + 1.5,
      alpha: Math.random() * 0.7 + 0.3,
    }));

    let time = 0;

    const render = () => {
      if (isVisible && !prefersReducedMotion) {
        time += 0.015;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const w = canvas.width;
        const h = canvas.height;
        const pathX = window.innerWidth < 640 ? 30 : 60;

        // Draw vertical glowing telemetry guide path
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.15)';
        ctx.lineWidth = 2;
        ctx.moveTo(pathX, 0);
        ctx.lineTo(pathX, h);
        ctx.stroke();

        // Draw traveling pulse nodes along journey path
        particles.forEach((p) => {
          p.y += p.speed;
          if (p.y > h) p.y = 0;

          ctx.beginPath();
          ctx.arc(pathX, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = '#38bdf8';
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#38bdf8';
          ctx.fill();
          ctx.shadowBlur = 0;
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
      <div className="absolute top-1/4 left-0 w-[450px] h-[450px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none" />
      <canvas ref={canvasRef} className="w-full h-full opacity-60" />
    </div>
  );
}
