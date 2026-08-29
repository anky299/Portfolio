'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface SectionHeaderProps {
  index: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  index,
  title,
  description,
  align = 'left',
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={cn('mb-12', align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-3xl', className)}
    >
      <div className={cn('inline-flex items-center gap-2 font-mono-code text-xs text-sky-400 font-semibold uppercase tracking-widest mb-3', align === 'center' && 'justify-center')}>
        <span className="text-sky-500">//</span>
        <span>{index}</span>
        <span className="w-10 h-[1px] bg-gradient-to-r from-sky-500/50 to-transparent" />
      </div>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-100 font-heading">
        {title}
      </h2>

      {description && (
        <p className="mt-3.5 text-base sm:text-lg text-slate-400 leading-relaxed font-sans">
          {description}
        </p>
      )}
    </motion.div>
  );
}
