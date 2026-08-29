'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const validate = () => {
    const newErrors: { name?: string; email?: string; message?: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) newErrors.message = 'Please enter a message.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');

    // Simulate sending sequence ready to be wired to EmailJS / Formspree / Next.js Server Action
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <Card variant="glass" className="p-6 sm:p-8 space-y-6 border-slate-800">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2 font-mono-code text-xs text-sky-400 font-semibold uppercase">
          <Send className="w-4 h-4" />
          <span>DIRECT TRANSMISSION FORM</span>
        </div>
        <span className="font-mono-code text-[10px] text-slate-500">ENCRYPTED TELEMETRY</span>
      </div>

      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="py-8 text-center space-y-4 font-sans"
          >
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="font-heading text-xl font-bold text-slate-100">
              Message Prepared & Formatted!
            </h4>
            <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
              Thank you for reaching out. Your message structure has been processed and is ready for transmission. You can also email directly at{' '}
              <a href="mailto:ankitgoswami2004@gmail.com" className="text-sky-400 underline">
                ankitgoswami2004@gmail.com
              </a>.
            </p>
            <Button variant="outline" size="sm" onClick={() => setStatus('idle')}>
              SEND ANOTHER MESSAGE
            </Button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 font-sans" noValidate>
            {/* Name Field */}
            <div className="space-y-1.5">
              <label htmlFor="form-name" className="block font-mono-code text-xs font-semibold text-slate-300 uppercase">
                YOUR NAME <span className="text-sky-400">*</span>
              </label>
              <input
                id="form-name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Alex Mercer"
                className="w-full px-4 py-3 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-100 placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-400 transition-all font-sans"
              />
              {errors.name && (
                <div className="flex items-center gap-1.5 text-xs text-rose-400 font-mono-code pt-0.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.name}</span>
                </div>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
              <label htmlFor="form-email" className="block font-mono-code text-xs font-semibold text-slate-300 uppercase">
                YOUR EMAIL ADDRESS <span className="text-sky-400">*</span>
              </label>
              <input
                id="form-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. alex@example.com"
                className="w-full px-4 py-3 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-100 placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-400 transition-all font-sans"
              />
              {errors.email && (
                <div className="flex items-center gap-1.5 text-xs text-rose-400 font-mono-code pt-0.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.email}</span>
                </div>
              )}
            </div>

            {/* Message Field */}
            <div className="space-y-1.5">
              <label htmlFor="form-message" className="block font-mono-code text-xs font-semibold text-slate-300 uppercase">
                YOUR MESSAGE <span className="text-sky-400">*</span>
              </label>
              <textarea
                id="form-message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your project, idea, or role opportunity..."
                className="w-full px-4 py-3 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-100 placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-400 transition-all font-sans resize-none"
              />
              {errors.message && (
                <div className="flex items-center gap-1.5 text-xs text-rose-400 font-mono-code pt-0.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.message}</span>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={status === 'loading'}
              className="w-full py-3.5"
              icon={
                status === 'loading' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )
              }
            >
              {status === 'loading' ? 'PROCESSING TRANSMISSION...' : 'SEND MESSAGE →'}
            </Button>
          </form>
        )}
      </AnimatePresence>
    </Card>
  );
}
