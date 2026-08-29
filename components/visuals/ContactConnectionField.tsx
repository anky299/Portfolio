'use client';

import React, { useRef, useEffect } from 'react';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';

export function ContactConnectionField() {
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
      canvas.height = canvas.parentElement?.clientHeight || 650;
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

    // Particles traveling inward from left & right toward center
    const particleCount = window.innerWidth < 768 ? 25 : 55;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * (canvas.width || 800),
      y: Math.random() * (canvas.height || 650),
      speed: Math.random() * 0.8 + 0.4,
      size: Math.random() * 2 + 1,
      alpha: Math.random() * 0.7 + 0.3,
      side: Math.random() > 0.5 ? 'left' : 'right',
    }));

    let time = 0;

    const render = () => {
      if (isVisible && !prefersReducedMotion) {
        time += 0.015;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const w = canvas.width;
        const h = canvas.height;
        const cx = w * 0.5;
        const cy = h * 0.5;

        // Draw central glowing connection orb halo
        const orbR = 60 + Math.sin(time * 2) * 8;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orbR * 2);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
        grad.addColorStop(0.5, 'rgba(99, 102, 241, 0.12)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, orbR * 2, 0, Math.PI * 2);
        ctx.fill();

        // Draw converging connection paths from left and right
        const lineCount = 6;
        for (let i = 0; i < lineCount; i++) {
          const yPos = (i + 1) * (h / (lineCount + 1));
          ctx.beginPath();
          ctx.strokeStyle = i % 2 === 0 ? 'rgba(56, 189, 248, 0.18)' : 'rgba(99, 102, 241, 0.15)';
          ctx.lineWidth = 1.5;

          ctx.moveTo(0, yPos);
          ctx.quadraticCurveTo(cx, yPos + Math.sin(time + i) * 30, w, yPos);
          ctx.stroke();
        }

        // Draw particles traveling along connection vectors
        particles.forEach((p) => {
          if (p.side === 'left') {
            p.x += p.speed;
            if (p.x > cx) p.x = 0;
          } else {
            p.x -= p.speed;
            if (p.x < cx) p.x = w;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = '#38bdf8';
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
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] bg-sky-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none" />
      <canvas ref={canvasRef} className="w-full h-full opacity-65" />
    </div>
  );
}
