'use client';

import React, { useRef, useEffect } from 'react';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';

export function FooterDigitalHorizon() {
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
      canvas.height = canvas.parentElement?.clientHeight || 200;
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
        time += 0.01;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const w = canvas.width;
        const h = canvas.height;

        // Draw perspective grid moving slowly toward dark horizon
        const lines = 12;
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';

        for (let i = 0; i <= lines; i++) {
          const x = (i / lines) * w;
          ctx.beginPath();
          ctx.moveTo(x, h);
          ctx.lineTo(w / 2, 0);
          ctx.stroke();
        }

        // Horizontal grid lines moving down
        const hLines = 6;
        for (let j = 0; j < hLines; j++) {
          const yProgress = ((j + (time * 0.4) % 1) / hLines);
          const y = h - yProgress * h;
          const alpha = yProgress * 0.2;

          ctx.beginPath();
          ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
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
      <canvas ref={canvasRef} className="w-full h-full opacity-50" />
    </div>
  );
}
