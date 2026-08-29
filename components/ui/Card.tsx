'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  variant?: 'glass' | 'interactive' | 'telemetry' | 'minimal';
  glowColor?: 'sky' | 'cyan' | 'indigo' | 'violet' | 'emerald' | 'none';
}

export function Card({
  children,
  variant = 'glass',
  glowColor = 'sky',
  className,
  ...props
}: CardProps) {
  const baseStyles = 'relative rounded-xl overflow-hidden backdrop-blur-xl p-6 transition-all duration-300';

  const variantStyles = {
    glass: 'bg-slate-900/60 border border-slate-800/80 shadow-lg shadow-black/30',
    interactive: 'bg-slate-900/50 hover:bg-slate-900/80 border border-slate-800/90 hover:border-slate-700 shadow-lg hover:-translate-y-1',
    telemetry: 'bg-[#070b14]/90 border border-sky-500/20 shadow-[0_0_15px_rgba(14,165,233,0.04)]',
    minimal: 'bg-slate-950/40 border border-slate-800/50 hover:border-slate-700/70',
  };

  const glowStyles = {
    sky: 'hover:border-sky-500/35 hover:shadow-[0_0_20px_rgba(14,165,233,0.12)]',
    cyan: 'hover:border-sky-500/35 hover:shadow-[0_0_20px_rgba(14,165,233,0.12)]',
    indigo: 'hover:border-indigo-500/35 hover:shadow-[0_0_20px_rgba(99,102,241,0.12)]',
    violet: 'hover:border-indigo-500/35 hover:shadow-[0_0_20px_rgba(99,102,241,0.12)]',
    emerald: 'hover:border-emerald-500/35 hover:shadow-[0_0_20px_rgba(16,185,129,0.12)]',
    none: '',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={cn(baseStyles, variantStyles[variant], glowStyles[glowColor], className)}
      {...props}
    >
      {/* Subtle telemetry corner accent */}
      <div className="absolute top-0 right-0 w-6 h-6 pointer-events-none opacity-30">
        <div className="absolute top-2 right-2 w-1 h-1 bg-sky-400 rounded-full" />
      </div>
      {children}
    </motion.div>
  );
}
