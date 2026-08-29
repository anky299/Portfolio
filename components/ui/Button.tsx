'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glow' | 'telemetry';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  iconPosition = 'right',
  className,
  ...props
}: ButtonProps) {
  const baseStyles = 'relative inline-flex items-center justify-center font-mono-code text-xs font-semibold tracking-wide transition-all duration-200 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500/40 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden';

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-[11px] gap-1.5',
    md: 'px-4.5 py-2.5 text-xs gap-2',
    lg: 'px-6 py-3.5 text-sm gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold shadow-md shadow-sky-500/15 border border-sky-400/30',
    secondary: 'bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-md shadow-indigo-600/15 border border-indigo-400/30',
    outline: 'bg-slate-900/60 hover:bg-slate-800/80 text-sky-400 hover:text-sky-300 border border-slate-700/80 hover:border-sky-500/40 backdrop-blur-md',
    ghost: 'bg-transparent hover:bg-slate-800/40 text-slate-300 hover:text-white border border-transparent',
    glow: 'bg-slate-950 text-sky-300 border border-sky-500/30 hover:border-sky-400/60 shadow-[0_0_12px_rgba(14,165,233,0.15)] hover:shadow-[0_0_20px_rgba(14,165,233,0.25)] backdrop-blur-xl',
    telemetry: 'bg-slate-900/90 text-slate-200 border border-slate-800 hover:border-indigo-500/40 hover:text-indigo-300',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className="inline-flex items-center">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="inline-flex items-center">{icon}</span>}
    </motion.button>
  );
}
