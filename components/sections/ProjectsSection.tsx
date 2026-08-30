'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { projectsData, DetailedProject } from '@/data/projects';
import { RoomSyncVisual, HabitFlowVisual, WeatherWatcherVisual } from '@/components/ui/ProjectVisuals';
import { ProjectModal } from '@/components/ui/ProjectModal';
import { Projects3DLandscape } from '@/components/visuals/Projects3DLandscape';
import { Layers, ArrowRight, Sparkles, FolderGit2, Github, ExternalLink } from 'lucide-react';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<DetailedProject | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  const roomSync = projectsData.find((p) => p.id === 'roomsync') || projectsData[0];
  const habitFlow = projectsData.find((p) => p.id === 'habitflow') || projectsData[1];
  const weatherWatcher = projectsData.find((p) => p.id === 'weatherwatcher') || projectsData[2];

  const renderVisual = (visualType: string, isHovered: boolean) => {
    switch (visualType) {
      case 'roomsync':
        return <RoomSyncVisual active={isHovered} />;
      case 'habitflow':
        return <HabitFlowVisual active={isHovered} />;
      case 'weatherwatcher':
        return <WeatherWatcherVisual active={isHovered} />;
      default:
        return <RoomSyncVisual active={isHovered} />;
    }
  };

  return (
    <section id="projects" className="py-24 relative scroll-mt-20 overflow-hidden bg-[#030712]">
      {/* SECTION 04 ENVIRONMENT: 3D Digital Data Landscape */}
      <Projects3DLandscape activeProjectId={hoveredProjectId} />

      <Container className="relative z-10">
        {/* Section Header */}
        <SectionHeader
          index="04"
          title="THINGS I'VE BUILT"
          description="Projects driven by curiosity, experimentation and real-world problems."
        />

        {/* Projects Showcase Container */}
        <div className="space-y-16">
          {/* FEATURED PROJECT 01 — SyncRoom (Full-width Asymmetrical Hero Layout) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setHoveredProjectId(roomSync.id)}
            onMouseLeave={() => setHoveredProjectId(null)}
          >
            <Card
              variant="interactive"
              glowColor="sky"
              data-cursor="view"
              onClick={() => setSelectedProject(roomSync)}
              className="group cursor-pointer p-8 sm:p-10 border-sky-500/30 bg-[#070b14]/90 shadow-[0_0_30px_rgba(14,165,233,0.1)] hover:shadow-[0_0_45px_rgba(14,165,233,0.2)] transition-shadow duration-500"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Content Column (7 cols) */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center justify-between">
                    <motion.div
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      className="flex items-center gap-2 font-mono-code text-xs text-sky-400"
                    >
                      <Sparkles className="w-4 h-4 text-sky-400" />
                      <span className="font-bold">FEATURED SYSTEM // 01</span>
                    </motion.div>
                    <Badge variant="sky">{roomSync.subtitle}</Badge>
                  </div>

                  <motion.h3
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-100 group-hover:text-sky-300 transition-colors tracking-tight"
                  >
                    {roomSync.title}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-slate-300 text-base leading-relaxed font-sans"
                  >
                    {roomSync.tagline}
                  </motion.p>

                  {/* Architecture Highlights */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2"
                  >
                    <div className="flex items-center gap-2 font-mono-code text-xs text-sky-400 font-semibold">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Architecture Highlights:</span>
                    </div>
                    <ul className="space-y-1">
                      {roomSync.architectureHighlights.map((highlight, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 font-sans">
                          <span className="text-sky-400 font-mono-code">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Tech Badges & Action Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/80">
                    <div className="flex flex-wrap gap-2">
                      {roomSync.technologies.slice(0, 6).map((tech) => (
                        <Badge key={tech} variant="slate" size="sm">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {roomSync.githubUrl && (
                        <a
                          href={roomSync.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`View ${roomSync.title} GitHub repository`}
                        >
                          <Button variant="outline" size="sm" icon={<Github className="w-3.5 h-3.5" />}>
                            GitHub
                          </Button>
                        </a>
                      )}
                      {roomSync.liveUrl && (
                        <a
                          href={roomSync.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`View ${roomSync.title} live demo`}
                        >
                          <Button variant="glow" size="sm" icon={<ExternalLink className="w-3.5 h-3.5" />}>
                            Live Demo
                          </Button>
                        </a>
                      )}
                      <Button
                        variant="primary"
                        size="sm"
                        icon={<ArrowRight className="w-3.5 h-3.5" />}
                      >
                        INSPECT PROJECT
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Right Interactive Visual Concept Column (5 cols) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="lg:col-span-5 h-full"
                >
                  {renderVisual('roomsync', hoveredProjectId === roomSync.id)}
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* SECONDARY PROJECTS GRID (2 Columns: HabbitFlow & Weather Anomaly Detector) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* PROJECT 02 — HabbitFlow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              onMouseEnter={() => setHoveredProjectId(habitFlow.id)}
              onMouseLeave={() => setHoveredProjectId(null)}
            >
              <Card
                variant="interactive"
                glowColor="emerald"
                data-cursor="view"
                onClick={() => setSelectedProject(habitFlow)}
                className="group cursor-pointer p-6 sm:p-8 h-full flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono-code text-xs text-emerald-400">
                      <FolderGit2 className="w-4 h-4" />
                      <span className="font-bold">PROJECT // 02</span>
                    </div>
                    <Badge variant="emerald">{habitFlow.subtitle}</Badge>
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-slate-100 group-hover:text-emerald-300 transition-colors">
                    {habitFlow.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed font-sans">
                    {habitFlow.tagline}
                  </p>

                  {/* Interactive Visual Graphic */}
                  <div className="h-56">
                    {renderVisual('habitflow', hoveredProjectId === habitFlow.id)}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {habitFlow.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="slate" size="sm">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {habitFlow.githubUrl && (
                      <a
                        href={habitFlow.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`View ${habitFlow.title} GitHub repository`}
                      >
                        <Button variant="outline" size="sm" icon={<Github className="w-3.5 h-3.5" />}>
                          GitHub
                        </Button>
                      </a>
                    )}
                    {habitFlow.liveUrl && (
                      <a
                        href={habitFlow.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`View ${habitFlow.title} live demo`}
                      >
                        <Button variant="glow" size="sm" icon={<ExternalLink className="w-3.5 h-3.5" />}>
                          Live Demo
                        </Button>
                      </a>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      icon={<ArrowRight className="w-3.5 h-3.5" />}
                    >
                      INSPECT
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* PROJECT 03 — Weather Anomaly Detector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              onMouseEnter={() => setHoveredProjectId(weatherWatcher.id)}
              onMouseLeave={() => setHoveredProjectId(null)}
            >
              <Card
                variant="interactive"
                glowColor="sky"
                data-cursor="view"
                onClick={() => setSelectedProject(weatherWatcher)}
                className="group cursor-pointer p-6 sm:p-8 h-full flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-mono-code text-xs text-sky-400">
                      <FolderGit2 className="w-4 h-4" />
                      <span className="font-bold">PROJECT // 03</span>
                    </div>
                    <Badge variant="sky">{weatherWatcher.subtitle}</Badge>
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-slate-100 group-hover:text-sky-300 transition-colors">
                    {weatherWatcher.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed font-sans">
                    {weatherWatcher.tagline}
                  </p>

                  {/* Interactive Visual Graphic */}
                  <div className="h-56">
                    {renderVisual('weatherwatcher', hoveredProjectId === weatherWatcher.id)}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {weatherWatcher.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="slate" size="sm">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {weatherWatcher.githubUrl && (
                      <a
                        href={weatherWatcher.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`View ${weatherWatcher.title} GitHub repository`}
                      >
                        <Button variant="outline" size="sm" icon={<Github className="w-3.5 h-3.5" />}>
                          GitHub
                        </Button>
                      </a>
                    )}
                    {weatherWatcher.liveUrl && (
                      <a
                        href={weatherWatcher.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`View ${weatherWatcher.title} live demo`}
                      >
                        <Button variant="glow" size="sm" icon={<ExternalLink className="w-3.5 h-3.5" />}>
                          Live Demo
                        </Button>
                      </a>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      icon={<ArrowRight className="w-3.5 h-3.5" />}
                    >
                      INSPECT
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Detailed Modal Inspection Window */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </Container>
    </section>
  );
}
