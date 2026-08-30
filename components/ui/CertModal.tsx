'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CertificationRecord } from '@/data/certifications';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { X, Award, Calendar, ShieldCheck, CheckCircle, ExternalLink } from 'lucide-react';

interface CertModalProps {
  cert: CertificationRecord | null;
  onClose: () => void;
}

export function CertModal({ cert, onClose }: CertModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (cert) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#030712]/85 backdrop-blur-xl"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#070b14] border border-slate-800 p-6 sm:p-8 shadow-2xl shadow-black z-10 space-y-6 text-slate-200"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-100">
                  {cert.title}
                </h3>
                <p className="text-xs font-mono-code text-sky-400 mt-0.5">{cert.issuer}</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
              aria-label="Close Certificate Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Details */}
          <div className="space-y-4 font-sans text-sm">
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono-code text-slate-400 p-3 rounded-lg bg-slate-950/60 border border-slate-800">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-sky-400" />
                <span>Issued: {cert.issueDate}</span>
              </span>
              <span className="flex items-center gap-1.5 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Record</span>
              </span>
            </div>

            <p className="text-slate-300 leading-relaxed">
              {cert.description}
            </p>

            <div className="space-y-2 pt-2">
              <div className="text-xs font-mono-code text-slate-400 font-semibold uppercase">
                Skills & Topics Covered:
              </div>
              <div className="flex flex-wrap gap-2">
                {cert.skillsCovered.map((skill) => (
                  <Badge key={skill} variant="sky" size="sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
            {cert.certificateUrl ? (
              <a
                href={cert.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${cert.title} certificate`}
              >
                <Button variant="glow" size="sm" icon={<ExternalLink className="w-3.5 h-3.5" />}>
                  View Certificate ↗
                </Button>
              </a>
            ) : (
              <div />
            )}

            <Button variant="ghost" size="sm" onClick={onClose}>
              CLOSE VIEWER
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
