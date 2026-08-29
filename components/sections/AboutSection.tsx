'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { StatItem } from '@/components/ui/StatItem';
import { profileData } from '@/data/profile';
import { AboutFlowingEnergy } from '@/components/visuals/AboutFlowingEnergy';
import { Terminal, Cpu, Code2, Network, ShieldCheck, Zap } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-24 relative scroll-mt-20 overflow-hidden bg-[#030712]">
      {/* SECTION 02 ENVIRONMENT: Flowing Digital Energy */}
      <AboutFlowingEnergy />

      <Container className="relative z-10">
        {/* Section Header */}
        <SectionHeader
          index="02"
          title="A LITTLE ABOUT ME"
          description="Computer Science background, technical mindset, and commitment to practical software engineering."
        />

        {/* Narrative & Visual Metadata System Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Main Visual Narrative Panel (8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <Card variant="glass" className="p-8 space-y-6 h-full flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                  <div className="flex items-center gap-2 font-mono-code text-xs text-sky-400 font-semibold uppercase tracking-wider">
                    <Terminal className="w-4 h-4 text-sky-400" />
                    <span>// SYSTEM.BIOGRAPHY</span>
                  </div>
                  <span className="font-mono-code text-[10px] text-slate-500 uppercase">CS.STUDENT.DEV</span>
                </div>

                <div className="space-y-4">
                  <motion.h3
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-2xl sm:text-3xl font-bold font-heading text-slate-100"
                  >
                    Building reliable software through algorithmic clarity & modern web architecture.
                  </motion.h3>

                  {profileData.bio.map((paragraph, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                      className="text-slate-300 text-base leading-relaxed font-sans"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>
              </div>

              {/* Core Capabilities Pills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono-code text-xs"
              >
                <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-slate-950/60 border border-slate-800/90 hover:border-sky-500/40 transition-colors">
                  <Cpu className="w-4 h-4 text-sky-400" />
                  <div>
                    <div className="text-slate-200 font-semibold">CS Fundamentals</div>
                    <div className="text-[10px] text-slate-500">Algorithms & Logic</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-slate-950/60 border border-slate-800/90 hover:border-indigo-500/40 transition-colors">
                  <Code2 className="w-4 h-4 text-indigo-400" />
                  <div>
                    <div className="text-slate-200 font-semibold">Web Systems</div>
                    <div className="text-[10px] text-slate-500">React & Next.js</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-slate-950/60 border border-slate-800/90 hover:border-emerald-500/40 transition-colors">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  <div>
                    <div className="text-slate-200 font-semibold">Practical Software</div>
                    <div className="text-[10px] text-slate-500">Clean Architecture</div>
                  </div>
                </div>
              </motion.div>
            </Card>
          </motion.div>

          {/* Side Telemetry Metadata Cards (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card variant="telemetry" className="p-6">
                <div className="flex items-center gap-2 font-mono-code text-xs text-sky-400 font-semibold uppercase mb-3">
                  <ShieldCheck className="w-4 h-4" />
                  <span>SYS.PARADIGM</span>
                </div>
                <h4 className="font-heading font-semibold text-slate-200 mb-1 text-sm">
                  Clean & Performant Code
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Prioritizing maintainable code structure, clear component hierarchy, and efficient data flow over unnecessary complexity.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <Card variant="telemetry" className="p-6">
                <div className="flex items-center gap-2 font-mono-code text-xs text-indigo-400 font-semibold uppercase mb-3">
                  <Network className="w-4 h-4" />
                  <span>SYS.FOCUS</span>
                </div>
                <h4 className="font-heading font-semibold text-slate-200 mb-1 text-sm">
                  Continuous Learning
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Constantly expanding technical depth in web frameworks, algorithms, and system engineering.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Personal Stats Dashboard Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="pt-8 border-t border-slate-800/80"
        >
          <div className="mb-6 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 font-mono-code text-xs text-sky-400 font-semibold uppercase tracking-wider">
              <span className="text-sky-500">//</span>
              <span>PERSONAL STATS & METRICS</span>
            </div>
            <span className="font-mono-code text-[10px] text-slate-500">VERIFIED ACADEMIC & TECHNICAL RECORDS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {profileData.stats.map((stat, idx) => (
              <StatItem key={stat.id} stat={stat} index={idx} />
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
