'use client';

import React, { useRef, useEffect } from 'react';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';

interface SkillsNeuralNetworkProps {
  activeSkillId?: string | null;
}

export function SkillsNeuralNetwork({ activeSkillId }: SkillsNeuralNetworkProps) {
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
      canvas.height = canvas.parentElement?.clientHeight || 600;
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

    // Create neural network nodes
    const nodeCount = window.innerWidth < 768 ? 25 : 55;
    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      id: `node-${i}`,
      x: Math.random() * (canvas.width || 800),
      y: Math.random() * (canvas.height || 600),
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2.5 + 2,
      pulse: Math.random() * Math.PI * 2,
      isHighlighted: activeSkillId ? Math.random() > 0.6 : false,
    }));

    // Data packets traveling between nodes
    const packets = Array.from({ length: 15 }, () => ({
      from: Math.floor(Math.random() * nodeCount),
      to: Math.floor(Math.random() * nodeCount),
      progress: Math.random(),
      speed: Math.random() * 0.015 + 0.008,
    }));

    let time = 0;

    const render = () => {
      if (isVisible && !prefersReducedMotion) {
        time += 0.02;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const w = canvas.width;
        const h = canvas.height;

        // Update node positions
        nodes.forEach((node) => {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0 || node.x > w) node.vx *= -1;
          if (node.y < 0 || node.y > h) node.vy *= -1;
        });

        // Draw connection lines
        const maxDist = 140;
        const maxDistSq = maxDist * maxDist;

        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const distSq = dx * dx + dy * dy;

            if (distSq < maxDistSq) {
              const alpha = (1 - Math.sqrt(distSq) / maxDist) * 0.25;
              const isHighlight = nodes[i].isHighlighted || nodes[j].isHighlighted;

              ctx.beginPath();
              ctx.moveTo(nodes[i].x, nodes[i].y);
              ctx.lineTo(nodes[j].x, nodes[j].y);
              ctx.strokeStyle = isHighlight ? 'rgba(56, 189, 248, 0.6)' : 'rgba(99, 102, 241, ' + alpha + ')';
              ctx.lineWidth = isHighlight ? 1.5 : 0.8;
              ctx.stroke();
            }
          }
        }

        // Draw traveling data packets
        packets.forEach((p) => {
          p.progress += p.speed;
          if (p.progress >= 1) {
            p.from = Math.floor(Math.random() * nodeCount);
            p.to = Math.floor(Math.random() * nodeCount);
            p.progress = 0;
          }

          const nodeA = nodes[p.from];
          const nodeB = nodes[p.to];
          const px = nodeA.x + (nodeB.x - nodeA.x) * p.progress;
          const py = nodeA.y + (nodeB.y - nodeA.y) * p.progress;

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = '#38bdf8';
          ctx.shadowBlur = 6;
          ctx.shadowColor = '#38bdf8';
          ctx.fill();
          ctx.shadowBlur = 0;
        });

        // Draw nodes
        nodes.forEach((node) => {
          const pulseR = node.radius + Math.sin(time * 2 + node.pulse) * 0.8;
          ctx.beginPath();
          ctx.arc(node.x, node.y, pulseR, 0, Math.PI * 2);
          ctx.fillStyle = node.isHighlighted ? '#38bdf8' : '#818cf8';
          ctx.shadowBlur = node.isHighlighted ? 12 : 4;
          ctx.shadowColor = node.isHighlighted ? '#38bdf8' : '#818cf8';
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
  }, [activeSkillId, prefersReducedMotion]);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none" />
      <canvas ref={canvasRef} className="w-full h-full opacity-65" />
    </div>
  );
}
