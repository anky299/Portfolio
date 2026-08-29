'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface NavLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}

export function NavLink({
  href,
  children,
  active = false,
  className,
  ...props
}: NavLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        'group relative inline-flex items-center gap-1.5 font-mono-code text-xs tracking-wide transition-colors duration-200 py-1 px-2.5 rounded-md',
        active
          ? 'text-sky-400 font-semibold bg-sky-500/10 border border-sky-500/20'
          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40',
        className
      )}
      {...props}
    >
      <span className={cn(
        'w-1 h-1 rounded-full transition-all duration-300',
        active ? 'bg-sky-400 scale-125' : 'bg-slate-600 group-hover:bg-sky-400 group-hover:scale-125'
      )} />
      <span>{children}</span>
    </a>
  );
}
