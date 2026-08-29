'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { softSkillsData } from '@/data/skills';
import { Brain, Users, Clock, Compass } from 'lucide-react';

const softSkillIconMap: Record<string, React.ReactNode> = {
  Brain: <Brain className="w-5 h-5 text-sky-400" />,
  Users: <Users className="w-5 h-5 text-indigo-400" />,
  Clock: <Clock className="w-5 h-5 text-emerald-400" />,
  Compass: <Compass className="w-5 h-5 text-amber-400" />,
};

export function SoftSkillsGrid() {
  return (
    <div className="space-y-6 pt-12 border-t border-slate-800/80">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2 font-mono-code text-xs text-sky-400 font-semibold uppercase tracking-wider">
          <span className="text-sky-500">//</span>
          <span>BEHAVIORAL COMPETENCIES & SOFT SKILLS</span>
        </div>
        <span className="font-mono-code text-[10px] text-slate-500 uppercase">COLLABORATION & ENGINE</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {softSkillsData.map((skill, index) => (
          <motion.div
            key={skill.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="group relative p-6 rounded-xl bg-[#070b14]/80 border border-slate-800/90 hover:border-sky-500/40 backdrop-blur-md transition-all duration-300"
          >
            {/* Top Icon & Category Tag */}
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-sky-500/30 transition-colors">
                {softSkillIconMap[skill.iconName]}
              </div>
              <span className="font-mono-code text-[10px] text-slate-500 uppercase">SOFT.0{index + 1}</span>
            </div>

            {/* Skill Name */}
            <h4 className="font-heading text-lg font-bold text-slate-100 mb-1">
              {skill.name}
            </h4>

            {/* Tagline */}
            <div className="font-mono-code text-xs text-sky-400/90 font-medium mb-3">
              {skill.tagline}
            </div>

            {/* Description */}
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              {skill.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
