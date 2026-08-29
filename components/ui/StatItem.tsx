'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { StatItemData } from '@/data/profile';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';

export interface StatItemProps {
  stat: StatItemData;
  index?: number;
  className?: string;
}

export function StatItem({ stat, index = 0, className }: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<string>(
    prefersReducedMotion ? stat.value : (stat.numericValue !== undefined ? '0' : stat.value)
  );

  useEffect(() => {
    if (!isInView || prefersReducedMotion || stat.numericValue === undefined) {
      if (isInView) setDisplayValue(stat.value);
      return;
    }

    let start = 0;
    const target = stat.numericValue;
    const duration = 1200; // 1.2s count up
    const startTime = performance.now();

    const animateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * easeProgress;

      if (Number.isInteger(target)) {
        const intVal = Math.floor(current);
        const formatted = intVal < 10 ? `0${intVal}` : `${intVal}`;
        setDisplayValue(formatted);
      } else {
        setDisplayValue(current.toFixed(2));
      }

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setDisplayValue(stat.value);
      }
    };

    const frameId = requestAnimationFrame(animateCount);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, stat]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'relative group p-6 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-sky-500/40 backdrop-blur-md transition-all duration-300',
        stat.highlight && 'border-sky-500/30 bg-sky-950/10 shadow-[0_0_20px_rgba(14,165,233,0.06)]',
        className
      )}
    >
      {/* Editorial Telemetry Node Marker */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5 font-mono-code text-[10px] text-sky-400 font-semibold tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 group-hover:scale-125 transition-transform" />
          <span>STAT.{index + 1}</span>
        </div>
        <span className="w-6 h-[1px] bg-slate-800 group-hover:bg-sky-500/50 transition-colors" />
      </div>

      {/* Large Metric Value */}
      <div className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 mb-2">
        <span className={cn(stat.highlight ? 'text-gradient-cyan' : 'text-slate-100')}>
          {displayValue}
        </span>
      </div>

      {/* Label & Description */}
      <div className="font-mono-code text-xs font-bold text-sky-400/90 tracking-wider uppercase mb-1">
        {stat.label}
      </div>
      <p className="text-xs text-slate-400 font-sans leading-snug">
        {stat.description}
      </p>
    </motion.div>
  );
}
