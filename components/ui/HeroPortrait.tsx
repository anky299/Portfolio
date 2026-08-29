'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';
import { ShieldCheck, Cpu, Terminal, Sparkles, Activity } from 'lucide-react';

export function HeroPortrait() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Mouse tilt physics for 3D card tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 250,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 250,
    damping: 25,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || prefersReducedMotion) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const x = (e.clientX - rect.left) / width - 0.5;
    const y = (e.clientY - rect.top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] mx-auto py-4"
    >
      {/* 1. Atmospheric Soft Radial Glow Behind Portrait */}
      <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/25 via-indigo-500/15 to-purple-500/20 blur-3xl rounded-full scale-110 pointer-events-none opacity-80 animate-pulse" />

      {/* 2. Rotating Orbital Futuristic Data Rings */}
      <svg className="absolute -inset-6 w-[calc(100%+48px)] h-[calc(100%+48px)] pointer-events-none z-0 opacity-40">
        <circle
          cx="50%"
          cy="50%"
          r="48%"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="1"
          strokeDasharray="6 12"
          className="animate-[spin_40s_linear_infinite]"
        />
        <circle
          cx="50%"
          cy="50%"
          r="44%"
          fill="none"
          stroke="#818cf8"
          strokeWidth="0.8"
          strokeDasharray="20 40"
          className="animate-[spin_25s_linear_infinite_reverse]"
        />
      </svg>

      {/* 3. Main Interactive Tilt Container */}
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative z-10 rounded-2xl bg-gradient-to-b from-slate-900/90 via-[#070c18]/90 to-[#030712]/95 border border-sky-500/30 p-3 sm:p-4 backdrop-blur-xl shadow-[0_0_40px_rgba(14,165,233,0.15)] group transition-shadow duration-500 hover:shadow-[0_0_50px_rgba(14,165,233,0.25)] hover:border-sky-400/50"
      >
        {/* HUD Corner Tech Brackets */}
        <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-sky-400 z-20 pointer-events-none" />
        <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-sky-400 z-20 pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-sky-400 z-20 pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-sky-400 z-20 pointer-events-none" />

        {/* Top Telemetry Header Bar */}
        <div className="flex items-center justify-between px-3 py-1.5 mb-2 rounded-lg bg-slate-950/80 border border-slate-800/80 font-mono-code text-[11px] text-sky-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold tracking-wider text-slate-300">SYS.ID //</span>
            <span className="text-sky-300">ANKIT.GOSWAMI</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-slate-400 uppercase">
            <Activity className="w-3 h-3 text-sky-400 animate-pulse" />
            <span>ONLINE</span>
          </div>
        </div>

        {/* Inner Portrait Frame with Glass Panel & Layered Border */}
        <div className="relative rounded-xl overflow-hidden border border-slate-700/60 bg-slate-950/70 aspect-[4/5] sm:aspect-[4/5] flex items-center justify-center">
          {/* Futuristic Overlay Grid Line Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf80d_1px,transparent_1px),linear-gradient(to_bottom,#38bdf80d_1px,transparent_1px)] bg-[size:16px_16px] z-10 pointer-events-none opacity-40" />

          {/* Actual Personal Photo Image */}
          <img
            src="/assets/ankit-photo.png"
            alt="Ankit Goswami - Personal Portrait"
            className="w-full h-full object-cover object-top filter brightness-[1.03] contrast-[1.02] transition-transform duration-700 group-hover:scale-[1.03]"
          />

          {/* Bottom Gradient Overlay for Natural Integration */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#030712] via-[#030712]/60 to-transparent z-10 pointer-events-none" />

          {/* Subtle Scanline Animation */}
          <div className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-b from-transparent via-sky-400/10 to-transparent h-20 -translate-y-full animate-[scan_6s_linear_infinite]" />

          {/* Integrated Floating Badges inside Frame Bottom */}
          <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2 font-mono-code text-[11px]">
            <div className="px-2.5 py-1 rounded-md bg-slate-950/90 border border-sky-500/40 text-sky-300 backdrop-blur-md flex items-center gap-1.5 shadow-md">
              <Cpu className="w-3.5 h-3.5 text-sky-400" />
              <span>SOFTWARE DEV</span>
            </div>
            <div className="px-2.5 py-1 rounded-md bg-slate-950/90 border border-indigo-500/40 text-indigo-300 backdrop-blur-md flex items-center gap-1.5 shadow-md">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
              <span>CS STUDENT</span>
            </div>
          </div>
        </div>

        {/* Bottom Floating Telemetry Bar */}
        <div className="mt-2 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800/80 flex items-center justify-between font-mono-code text-[10px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>NEURAL NODE: ACTIVE</span>
          </span>
          <span className="text-sky-400 font-semibold">LOC: INDIA</span>
        </div>
      </motion.div>

      {/* 4. Subtle Floating Particles Around Portrait Frame */}
      <div className="absolute -top-3 -right-3 w-3 h-3 rounded-full bg-sky-400/60 blur-[1px] animate-bounce pointer-events-none" />
      <div className="absolute -bottom-2 -left-2 w-2.5 h-2.5 rounded-full bg-indigo-400/60 blur-[1px] animate-pulse pointer-events-none" />
    </motion.div>
  );
}
