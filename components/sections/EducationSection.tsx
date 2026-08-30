'use client';

import React, { useState, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { educationData } from '@/data/education';
import { certificationsData, CertificationRecord } from '@/data/certifications';
import { achievementsData } from '@/data/achievements';
import { CertModal } from '@/components/ui/CertModal';
import { JourneyDigitalPath } from '@/components/visuals/JourneyDigitalPath';
import { CertificationsHologram } from '@/components/visuals/CertificationsHologram';
import { AchievementsChamber } from '@/components/visuals/AchievementsChamber';
import { GraduationCap, Award, Trophy, MapPin, Calendar, CheckCircle2, ArrowRight, Eye, ExternalLink } from 'lucide-react';

export function EducationSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationRecord | null>(null);

  const timelineContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineContainerRef,
    offset: ['start 70%', 'end 50%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const webathon = achievementsData[0];

  return (
    <section id="journey" className="py-24 relative scroll-mt-20 overflow-hidden bg-[#030712]">
      {/* SECTION 05 ENVIRONMENT: Living Digital Journey Path */}
      <JourneyDigitalPath />

      <Container className="relative z-10">
        {/* Section Header */}
        <SectionHeader
          index="05"
          title="MY JOURNEY"
          description="Academic timeline, verified certifications, and hackathon accomplishments."
        />

        {/* 1. EDUCATION ELEGANT VERTICAL TIMELINE */}
        <div ref={timelineContainerRef} className="mb-20 space-y-8">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
            <div className="flex items-center gap-2 font-mono-code text-xs text-sky-400 font-semibold uppercase tracking-wider">
              <GraduationCap className="w-4 h-4 text-sky-400" />
              <span>ACADEMIC TIMELINE & EDUCATION</span>
            </div>
            <span className="font-mono-code text-[10px] text-slate-500 uppercase">2022 — PRESENT</span>
          </div>

          <div className="relative border-l-2 border-slate-800/60 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
            {/* Animated Progressive Glowing Line Overlay */}
            <motion.div
              style={{ scaleY }}
              className="absolute left-[-2px] top-0 w-[2px] h-full bg-gradient-to-b from-sky-400 via-indigo-500 to-emerald-400 origin-top shadow-[0_0_12px_rgba(56,189,248,0.8)]"
            />

            {/* NOW / ACTIVE STAGE INDICATOR NODE */}
            <div className="relative">
              <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-sky-500 border-4 border-[#030712] shadow-[0_0_15px_rgba(14,165,233,0.8)] animate-pulse" />
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-sky-500/10 border border-sky-500/30 text-sky-300 font-mono-code text-xs font-bold mb-3">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                <span>NOW // ACTIVE STAGE</span>
              </div>
            </div>

            {/* EDUCATION RECORDS */}
            {educationData.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Timeline Node Point */}
                <span
                  className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full border-4 border-[#030712] transition-all duration-300 ${
                    edu.active
                      ? 'bg-sky-400 shadow-[0_0_14px_rgba(14,165,233,0.8)] scale-110'
                      : 'bg-slate-700 group-hover:bg-sky-400 group-hover:scale-110'
                  }`}
                />

                <Card
                  variant={edu.active ? 'telemetry' : 'glass'}
                  glowColor="sky"
                  className="p-6 sm:p-8"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-code text-xs font-bold px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-sky-400">
                        {edu.year}
                      </span>
                      <div>
                        <h3 className="font-heading text-xl font-bold text-slate-100">{edu.degree}</h3>
                        <p className="text-xs font-mono-code text-sky-400">{edu.fieldOfStudy}</p>
                      </div>
                    </div>

                    <Badge
                      variant={edu.gradeType === 'CGPA' ? 'indicator' : 'sky'}
                      size="md"
                    >
                      {edu.gradeType}: {edu.grade}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono-code text-slate-400 mb-4 pb-4 border-b border-slate-800/80">
                    <span className="flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-slate-500" />
                      <span>{edu.institution}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>{edu.location}</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-500 ml-auto">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{edu.period}</span>
                    </span>
                  </div>

                  <ul className="space-y-1.5 font-sans text-xs sm:text-sm text-slate-300">
                    {edu.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-sky-400 font-mono-code font-bold mt-0.5">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. CERTIFICATIONS ARCHIVE GRID */}
        <div id="certifications" className="mb-20 space-y-6 pt-12 border-t border-slate-800/80 relative">
          {/* SECTION 06 ENVIRONMENT: Holographic Knowledge Archive */}
          <CertificationsHologram />

          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-2 font-mono-code text-xs text-indigo-400 font-semibold uppercase tracking-wider">
              <Award className="w-4 h-4 text-indigo-400" />
              <span>VERIFIED CERTIFICATIONS ARCHIVE</span>
            </div>
            <span className="font-mono-code text-[10px] text-slate-500 uppercase">CREDENTIAL RECORDS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            {certificationsData.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full flex"
              >
                <Card variant="glass" glowColor="indigo" className="p-6 flex flex-col justify-between w-full">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h4 className="font-heading text-lg font-bold text-slate-100">{cert.title}</h4>
                        <p className="text-xs font-mono-code text-indigo-400 mt-0.5">{cert.issuer}</p>
                      </div>
                      <Badge variant="indigo" size="sm">
                        {cert.issueDate}
                      </Badge>
                    </div>

                    <p className="text-xs text-slate-400 font-sans leading-relaxed mb-4">
                      {cert.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {cert.skillsCovered.map((skill) => (
                        <Badge key={skill} variant="slate" size="sm">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-code text-[10px] text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>VERIFIED RECORD</span>
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      {cert.certificateUrl && (
                        <a
                          href={cert.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`View ${cert.title} certificate`}
                        >
                          <Button
                            variant="glow"
                            size="sm"
                            icon={<ExternalLink className="w-3.5 h-3.5" />}
                          >
                            View Certificate ↗
                          </Button>
                        </a>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedCert(cert)}
                        icon={<Eye className="w-3.5 h-3.5" />}
                      >
                        DETAILS
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. HACKATHON ACHIEVEMENT GRAPHIC (WEBATHON 2.0) */}
        <motion.div
          id="achievements"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="pt-12 border-t border-slate-800/80 relative"
        >
          {/* SECTION 07 ENVIRONMENT: Digital Milestone Chamber */}
          <AchievementsChamber />
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 font-mono-code text-xs text-emerald-400 font-semibold uppercase tracking-wider">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>HACKATHON RECOGNITION & ACHIEVEMENT</span>
            </div>
            <span className="font-mono-code text-[10px] text-slate-500 uppercase">COMPETITIVE MILESTONE</span>
          </div>

          <Card variant="telemetry" className="p-8 border-emerald-500/30">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Achievement Narrative (7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3 font-mono-code text-xs text-emerald-400">
                  <Badge variant="emerald">{webathon.category}</Badge>
                  <span>{webathon.organiser}</span>
                </div>

                <h3 className="font-heading text-3xl font-extrabold text-slate-100 tracking-tight">
                  {webathon.title}
                </h3>

                <p className="text-slate-300 text-sm font-sans leading-relaxed">
                  {webathon.description}
                </p>

                <ul className="space-y-1.5 font-sans text-xs text-slate-300 pt-2">
                  {webathon.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-mono-code">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 100 TEAMS -> TOP 20 -> WEBATHON 2.0 Visual Flow Graphic (5 cols) */}
              <div className="lg:col-span-5 p-6 rounded-xl bg-slate-950/90 border border-slate-800 universe-grid">
                <div className="flex flex-col items-center justify-center space-y-4 text-center font-mono-code">
                  {/* Step 1: 100 Teams */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="p-3 rounded-lg bg-slate-900 border border-slate-800 w-full max-w-[220px]"
                  >
                    <div className="text-xs text-slate-400">COMPETITION BASE</div>
                    <div className="text-2xl font-bold text-slate-200">100 TEAMS</div>
                  </motion.div>

                  <ArrowRight className="w-5 h-5 text-emerald-400 rotate-90" />

                  {/* Step 2: TOP 20 Finale */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 w-full max-w-[240px] shadow-[0_0_20px_rgba(16,185,129,0.15)]"
                  >
                    <div className="text-xs text-emerald-400 font-bold uppercase">FINALIST RESULT</div>
                    <div className="font-heading text-3xl font-extrabold text-emerald-300">TOP 20</div>
                    <div className="text-[10px] text-emerald-400/80">FINALE SELECTION</div>
                  </motion.div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Certificate Inspection Modal */}
        <CertModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
      </Container>
    </section>
  );
}

