'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DetailedProject } from '@/data/projects';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { X, FolderGit2, AlertCircle, CheckCircle2, Layers, BookOpen, Github, ExternalLink } from 'lucide-react';

interface ProjectModalProps {
  project: DetailedProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {/* Backdrop Backdrop Blur Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#030712]/85 backdrop-blur-xl"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#070b14] border border-slate-800 p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black z-10 space-y-8 text-slate-200"
        >
          {/* Modal Header */}
          <div className="flex items-start justify-between border-b border-slate-800/80 pb-6">
            <div>
              <div className="flex items-center gap-3 font-mono-code text-xs text-sky-400 mb-2">
                <span className="px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20 font-bold">
                  PROJECT {project.number}
                </span>
                <span>{project.category}</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
                {project.title}
              </h2>
              <p className="text-slate-400 text-sm font-mono-code mt-1">{project.subtitle}</p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 hover:border-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500/40 cursor-pointer"
              aria-label="Close Project Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Problem & Solution Breakdown Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* THE PROBLEM */}
            <div className="p-6 rounded-xl bg-slate-950/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 font-mono-code text-xs text-rose-400 font-semibold uppercase">
                <AlertCircle className="w-4 h-4 text-rose-400" />
                <span>THE PROBLEM</span>
              </div>
              <p className="text-sm text-slate-300 font-sans leading-relaxed">
                {project.problem}
              </p>
            </div>

            {/* THE SOLUTION */}
            <div className="p-6 rounded-xl bg-sky-950/20 border border-sky-500/30 space-y-3">
              <div className="flex items-center gap-2 font-mono-code text-xs text-sky-400 font-semibold uppercase">
                <CheckCircle2 className="w-4 h-4 text-sky-400" />
                <span>THE SOLUTION</span>
              </div>
              <p className="text-sm text-slate-200 font-sans leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* KEY FEATURES */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono-code text-xs text-sky-400 font-semibold uppercase">
              <FolderGit2 className="w-4 h-4" />
              <span>KEY FEATURES & CORE CAPABILITIES</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.keyFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-950/40 border border-slate-800/80 text-xs text-slate-300 font-sans">
                  <span className="text-sky-400 font-mono-code font-bold mt-0.5">•</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* TECH STACK */}
          <div className="space-y-3 pt-4 border-t border-slate-800/80">
            <div className="flex items-center gap-2 font-mono-code text-xs text-indigo-400 font-semibold uppercase">
              <Layers className="w-4 h-4" />
              <span>TECH STACK & DEPLOYMENT TOOLS</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="sky" size="md">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* WHAT I LEARNED */}
          <div className="p-6 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 font-mono-code text-xs text-emerald-400 font-semibold uppercase">
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>WHAT I LEARNED & ENGINEERING TAKEAWAYS</span>
            </div>
            <ul className="space-y-2">
              {project.whatILearned.map((takeaway, idx) => (
                <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 font-sans">
                  <span className="text-emerald-400 font-mono-code">•</span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Links or Verification Status */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-800/80">
            <div className="flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} GitHub repository`}
                >
                  <Button variant="primary" size="md" icon={<Github className="w-4 h-4" />}>
                    GitHub
                  </Button>
                </a>
              ) : null}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} live demo`}
                >
                  <Button variant="glow" size="md" icon={<ExternalLink className="w-4 h-4" />}>
                    Live Demo
                  </Button>
                </a>
              ) : null}

              {!project.githubUrl && !project.liveUrl && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 font-mono-code text-xs text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-sky-400" />
                  <span>Academic / Laboratory System Architecture</span>
                </div>
              )}
            </div>

            <Button variant="ghost" size="md" onClick={onClose}>
              CLOSE INSPECTION
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
