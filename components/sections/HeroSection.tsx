'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { HeroPortrait } from '@/components/ui/HeroPortrait';
import { ArrowRight, Download, ChevronDown, MessageSquare } from 'lucide-react';
import { CanvasFallback } from '@/components/ui/CanvasFallback';

// Lazy-load Living Cosmic Orb Canvas to prevent SSR issues and keep initial bundle optimized
const CosmicOrbCanvas = dynamic(
  () => import('@/components/3d/CosmicOrbCanvas').then((mod) => mod.CosmicOrbCanvas),
  {
    ssr: false,
    loading: () => <CanvasFallback />,
  }
);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 overflow-hidden bg-[#030712]"
    >
      {/* 1. Living 3D Cosmic Orb & Deep Space Environment (Strictly scoped to Hero) */}
      <CosmicOrbCanvas heroRef={heroRef} />

      {/* 2. Soft Ambient Left Scrim to ensure 100% typographic clarity */}
      <div className="absolute inset-y-0 left-0 w-full lg:w-3/5 bg-gradient-to-r from-[#030712]/90 via-[#030712]/70 to-transparent pointer-events-none z-[5]" />

      {/* 3. Main Hero Container with Asymmetrical 2-Column Grid */}
      <Container className="relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Main Typographic & Telemetry Content (7 cols on desktop) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Quick Telemetry Initialization Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-900/80 border border-slate-800 backdrop-blur-md mb-6 w-fit font-mono-code text-xs text-sky-400"
            >
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span className="text-slate-400">ANKIT.GOSWAMI //</span>
              <span>INITIALIZING...</span>
            </motion.div>

            {/* Dramatic Typographic Name Headline */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6"
            >
              <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl lg:text-8xl font-extrabold tracking-tighter leading-none text-slate-100 uppercase">
                ANKIT <br />
                <span className="text-gradient-cyan">GOSWAMI</span>
              </h1>
            </motion.div>

            {/* Sub-headline / Role Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-6"
            >
              <p className="font-mono-code text-sm sm:text-base md:text-lg text-sky-400/90 font-semibold tracking-wide uppercase">
                COMPUTER SCIENCE STUDENT <span className="text-slate-600">&</span> SOFTWARE DEVELOPER
              </p>
            </motion.div>

            {/* Authentic Concise Intro */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed mb-8 font-sans"
            >
              Computer Science student passionate about software engineering, data structures, and modern web application development. Dedicated to building clean, scalable systems and interactive digital experiences.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a href="#projects">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  EXPLORE MY WORK →
                </Button>
              </a>

              <a href="/assets/resume.pdf" download="Ankit_Goswami_Resume.pdf">
                <Button
                  variant="outline"
                  size="lg"
                  icon={<Download className="w-4 h-4" />}
                  iconPosition="left"
                >
                  DOWNLOAD CV
                </Button>
              </a>

              <a href="#contact">
                <Button
                  variant="telemetry"
                  size="lg"
                  icon={<MessageSquare className="w-4 h-4 text-sky-400" />}
                  iconPosition="left"
                >
                  LET&apos;S CONNECT
                </Button>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Personal Futuristic Portrait Composition (5 cols on desktop) */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <HeroPortrait />
          </div>
        </div>
      </Container>

      {/* Bottom Scroll Indicator */}
      <Container className="relative z-10 pt-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex items-center justify-between border-t border-slate-800/60 pt-6"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-2 font-mono-code text-xs text-slate-400 hover:text-sky-400 transition-colors group"
          >
            <span className="tracking-widest uppercase font-medium">SCROLL TO EXPLORE</span>
            <ChevronDown className="w-4 h-4 text-sky-400 animate-bounce" />
          </a>

          <div className="hidden sm:flex items-center gap-4 font-mono-code text-xs text-slate-500">
            <span>SYS.STATUS: OPERATIONAL</span>
            <span>•</span>
            <span className="text-sky-400">LOC: INDIA</span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

