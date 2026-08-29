'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [cursorType, setCursorType] = useState<'default' | 'hover' | 'view'>('default');
  const [isPointer, setIsPointer] = useState<boolean>(false);

  // Position motion values
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring physics for smooth follower motion
  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const followerX = useSpring(cursorX, springConfig);
  const followerY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only enable custom cursor on fine pointer devices (desktop mouse)
    if (typeof window === 'undefined') return;
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice || prefersReducedMotion) {
      setIsPointer(false);
      return;
    }
    setIsPointer(true);

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const viewElement = target.closest('[data-cursor="view"]');
      if (viewElement) {
        setCursorType('view');
        return;
      }

      const clickableElement = target.closest('button, a, input, textarea, [role="button"]');
      if (clickableElement) {
        setCursorType('hover');
        return;
      }

      setCursorType('default');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, prefersReducedMotion]);

  if (!isPointer || prefersReducedMotion) return null;

  return (
    <>
      {/* Central Cursor Dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
        }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-sky-400 pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(56,189,248,0.8)]"
      />

      {/* Follower Outer Ring */}
      <motion.div
        style={{
          x: followerX,
          y: followerY,
        }}
        animate={{
          scale: cursorType === 'view' ? 2.5 : cursorType === 'hover' ? 1.5 : 1,
          borderColor: cursorType === 'view' ? 'rgba(56, 189, 248, 0.8)' : cursorType === 'hover' ? 'rgba(129, 140, 248, 0.8)' : 'rgba(255, 255, 255, 0.25)',
          backgroundColor: cursorType === 'view' ? 'rgba(14, 165, 233, 0.15)' : 'rgba(0, 0, 0, 0)',
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white/20 pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center backdrop-blur-[1px]"
      >
        {cursorType === 'view' && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-mono-code text-[8px] font-bold text-sky-300 uppercase tracking-tighter"
          >
            VIEW
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
