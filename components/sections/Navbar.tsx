'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/utils';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navItems = [
  { number: '01', label: 'HOME', href: '#top' },
  { number: '02', label: 'ABOUT', href: '#about' },
  { number: '03', label: 'SKILLS', href: '#skills' },
  { number: '04', label: 'PROJECTS', href: '#projects' },
  { number: '05', label: 'JOURNEY', href: '#journey' },
  { number: '06', label: 'CONTACT', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
          scrolled
            ? 'bg-[#030712]/80 backdrop-blur-xl border-b border-slate-800/80 py-4 shadow-lg shadow-black/40'
            : 'bg-transparent py-6'
        )}
      >
        <Container className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 font-heading font-bold text-slate-100 hover:text-sky-400 transition-colors tracking-tight text-base sm:text-lg"
          >
            <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 group-hover:scale-125 transition-transform" />
            <span>ANKIT GOSWAMI</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative inline-flex items-center gap-1.5 font-mono-code text-xs text-slate-400 hover:text-slate-100 transition-colors py-1"
              >
                <span className="text-[10px] text-sky-400/70 group-hover:text-sky-400 transition-colors">
                  {item.number}
                </span>
                <span className="tracking-wider">{item.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-sky-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-mono-code text-slate-200 hover:text-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-4 h-4 text-sky-400" />
            <span>MENU</span>
          </button>
        </Container>
      </motion.header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#030712]/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 md:hidden overflow-y-auto"
          >
            {/* Overlay Header */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-6">
              <a
                href="#top"
                onClick={() => setMobileMenuOpen(false)}
                className="font-heading font-bold text-slate-100 text-lg tracking-tight flex items-center gap-2"
              >
                <span className="w-2.5 h-2.5 rounded-sm bg-sky-500" />
                <span>ANKIT GOSWAMI</span>
              </a>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
                aria-label="Close Navigation Menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Large Numbered Navigation Items */}
            <div className="my-auto py-10 space-y-4">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="group flex items-baseline gap-4 py-3 border-b border-slate-900 hover:border-slate-800 transition-colors"
                >
                  <span className="font-mono-code text-sm text-sky-400 font-bold">
                    {item.number}
                  </span>
                  <span className="font-heading text-3xl sm:text-4xl font-bold text-slate-200 group-hover:text-sky-400 transition-colors tracking-tight">
                    {item.label}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-slate-600 group-hover:text-sky-400 ml-auto opacity-0 group-hover:opacity-100 transition-all" />
                </motion.a>
              ))}
            </div>

            {/* Mobile Footer Telemetry */}
            <div className="pt-6 border-t border-slate-800/80 font-mono-code text-xs text-slate-500 flex justify-between items-center">
              <span>CS STUDENT & DEVELOPER</span>
              <span className="text-sky-400">ANKIT.DEV</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
