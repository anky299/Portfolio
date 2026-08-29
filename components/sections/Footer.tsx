'use client';

import React from 'react';
import { Container } from '@/components/ui/Container';
import { FooterDigitalHorizon } from '@/components/visuals/FooterDigitalHorizon';
import { Github, Linkedin, Mail, Terminal } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-slate-800/80 bg-[#030712] relative z-10 font-sans overflow-hidden">
      {/* SECTION 09 ENVIRONMENT: Digital Horizon */}
      <FooterDigitalHorizon />

      <Container className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Tagline */}
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 font-heading font-bold text-slate-100 text-lg">
            <Terminal className="w-4 h-4 text-sky-400" />
            <span>ANKIT GOSWAMI</span>
          </div>
          <p className="font-mono-code text-xs text-slate-400">
            Computer Science Student • Developer • Builder
          </p>
        </div>

        {/* Quick Social Icon Links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/anky299"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-sky-400 hover:border-sky-500/30 transition-colors"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/ankit-goswami"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-sky-400 hover:border-sky-500/30 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:ankitgoswami2004@gmail.com"
            className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-sky-400 hover:border-sky-500/30 transition-colors"
            aria-label="Email Direct"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Copyright */}
        <div className="font-mono-code text-xs text-slate-500 text-center md:text-right">
          © {currentYear} Ankit Goswami. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
