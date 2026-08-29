'use client';

import React, { useRef, useEffect } from 'react';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';

export function AboutFlowingEnergy() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let isVisible = true;

    // Resize canvas
    const handleResize = () => {
      if (!canvas) return;
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || 600;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Pause when section is offscreen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    // Particle streams following waves
    const particleCount = window.innerWidth < 768 ? 35 : 75;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * (canvas.width || 800),
      waveIndex: Math.floor(Math.random() * 4),
      speed: Math.random() * 1.5 + 0.5,
      size: Math.random() * 2 + 1,
      alpha: Math.random() * 0.7 + 0.3,
      color: Math.random() > 0.4 ? '#38bdf8' : Math.random() > 0.5 ? '#818cf8' : '#06b6d4',
    }));

    let time = 0;

    const render = () => {
      if (isVisible && !prefersReducedMotion) {
        time += 0.012;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const w = canvas.width;
        const h = canvas.height;

        // Draw multiple flowing wave ribbons
        const waves = [
          { yBase: h * 0.35, amplitude: 35, frequency: 0.004, speed: 0.8, color: 'rgba(56, 189, 248, 0.18)' },
          { yBase: h * 0.50, amplitude: 50, frequency: 0.003, speed: 1.1, color: 'rgba(99, 102, 241, 0.15)' },
          { yBase: h * 0.65, amplitude: 40, frequency: 0.005, speed: 0.9, color: 'rgba(6, 182, 212, 0.16)' },
          { yBase: h * 0.80, amplitude: 30, frequency: 0.0035, speed: 0.7, color: 'rgba(168, 85, 247, 0.12)' },
        ];

        waves.forEach((wave, wIdx) => {
          ctx.beginPath();
          ctx.lineWidth = wIdx === 1 ? 2.5 : 1.5;
          ctx.strokeStyle = wave.color;

          for (let x = 0; x <= w; x += 10) {
            const y = wave.yBase + Math.sin(x * wave.frequency + time * wave.speed + wIdx) * wave.amplitude + Math.cos(x * 0.002 + time * 0.5) * 15;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        });

        // Draw flowing particles along wave vectors
        particles.forEach((p) => {
          p.x += p.speed;
          if (p.x > w) p.x = 0;

          const wave = waves[p.waveIndex % waves.length];
          const y = wave.yBase + Math.sin(p.x * wave.frequency + time * wave.speed + p.waveIndex) * wave.amplitude + Math.cos(p.x * 0.002 + time * 0.5) * 15;

          ctx.beginPath();
          ctx.arc(p.x, y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha;
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.color;
          ctx.fill();
          ctx.shadowBlur = 0;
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
      {/* Background Soft Atmospheric Radial Gradients */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Canvas Flowing Wave Streams */}
      <canvas ref={canvasRef} className="w-full h-full opacity-70" />
    </div>
  );
}
