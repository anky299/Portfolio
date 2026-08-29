import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: 'sky' | 'cyan' | 'indigo' | 'violet' | 'emerald' | 'slate' | 'outline' | 'indicator';
  size?: 'sm' | 'md';
}

export function Badge({
  children,
  variant = 'sky',
  size = 'md',
  className,
  ...props
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center font-mono-code rounded-md font-medium tracking-wide transition-colors';

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
  };

  const variantStyles = {
    sky: 'bg-sky-500/10 text-sky-300 border border-sky-500/25',
    cyan: 'bg-sky-500/10 text-sky-300 border border-sky-500/25',
    indigo: 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/25',
    violet: 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/25',
    emerald: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/25',
    slate: 'bg-slate-800/80 text-slate-300 border border-slate-700/60',
    outline: 'bg-transparent text-slate-400 border border-slate-700',
    indicator: 'bg-slate-900/90 text-slate-200 border border-sky-500/30 font-semibold',
  };

  return (
    <span className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)} {...props}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-75" />
      {children}
    </span>
  );
}
