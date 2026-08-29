'use client';

import React, { useRef, useEffect } from 'react';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';

interface Projects3DLandscapeProps {
  activeProjectId?: string | null;
}

export function Projects3DLandscape({ activeProjectId }: Projects3DLandscapeProps) {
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
      canvas.height = canvas.parentElement?.clientHeight || 700;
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
        time += 0.015;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const w = canvas.width;
        const h = canvas.height;

        // Draw 3D wireframe terrain perspective grid
        const cols = window.innerWidth < 768 ? 16 : 28;
        const rows = 18;
        const horizonY = h * 0.4;

        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';

        // Perspective longitudinal lines
        for (let c = 0; c <= cols; c++) {
          const xStart = (c / cols) * w;
          const xEnd = (c / cols - 0.5) * (w * 2.2) + w / 2;

          ctx.beginPath();
          ctx.moveTo(xStart, h);
          ctx.lineTo(xEnd, horizonY);
          ctx.stroke();
        }

        // Horizontal perspective terrain waves
        for (let r = 0; r < rows; r++) {
          const progress = r / rows;
          const y = h - Math.pow(progress, 1.8) * (h - horizonY);
          const alpha = (1 - progress) * 0.25;

          ctx.beginPath();
          ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;

          for (let x = 0; x <= w; x += 15) {
            const waveHeight = Math.sin(x * 0.008 + time * 1.5 + r * 0.4) * (15 * (1 - progress));
            const yPos = y + waveHeight;
            if (x === 0) ctx.moveTo(x, yPos);
            else ctx.lineTo(x, yPos);
          }
          ctx.stroke();
        }

        // Project-Specific Dynamic Overlay Elements
        if (activeProjectId === 'roomsync') {
          // Synchronized audio waveform data streams
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
          ctx.lineWidth = 2;
          for (let x = 0; x < w; x += 8) {
            const y = h * 0.65 + Math.sin(x * 0.02 + time * 3) * 25 * Math.sin(x * 0.005);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        } else if (activeProjectId === 'habitflow') {
          // Streak progress data pillars
          const pillarCount = 8;
          for (let i = 0; i < pillarCount; i++) {
            const px = (i + 1) * (w / (pillarCount + 1));
            const pHeight = 40 + Math.sin(time * 2 + i) * 20;
            ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
            ctx.fillRect(px - 10, h * 0.7 - pHeight, 20, pHeight);
            ctx.strokeStyle = 'rgba(16, 185, 129, 0.6)';
            ctx.strokeRect(px - 10, h * 0.7 - pHeight, 20, pHeight);
          }
        } else if (activeProjectId === 'weatherwatcher') {
          // Atmospheric weather stream rings
          ctx.beginPath();
          ctx.arc(w * 0.75, h * 0.45, 80 + Math.sin(time * 1.5) * 10, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
          ctx.lineWidth = 1.5;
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
  }, [activeProjectId, prefersReducedMotion]);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute top-1/4 left-1/3 w-[550px] h-[550px] bg-sky-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[160px] pointer-events-none" />
      <canvas ref={canvasRef} className="w-full h-full opacity-60" />
    </div>
  );
}
