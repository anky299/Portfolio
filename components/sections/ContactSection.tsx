'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { ContactForm } from '@/components/ui/ContactForm';
import { socialsData } from '@/data/socials';
import { ContactConnectionField } from '@/components/visuals/ContactConnectionField';
import { Mail, Github, Linkedin, Phone, ArrowUpRight, MessageSquare, Terminal } from 'lucide-react';

const socialIconMap: Record<string, React.ReactNode> = {
  Mail: <Mail className="w-5 h-5 text-sky-400" />,
  Github: <Github className="w-5 h-5 text-slate-200" />,
  Linkedin: <Linkedin className="w-5 h-5 text-indigo-400" />,
  Phone: <Phone className="w-5 h-5 text-emerald-400" />,
};

export function ContactSection() {
  return (
    <section id="contact" className="py-24 relative scroll-mt-20 overflow-hidden bg-[#030712]">
      {/* SECTION 08 ENVIRONMENT: Digital Connection Field */}
      <ContactConnectionField />

      <Container className="relative z-10">
        {/* Section Header */}
        <SectionHeader
          index="06"
          title="LET'S BUILD SOMETHING."
          description="Have an idea, opportunity or interesting problem? Let's connect."
        />

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Telemetry Channels & Social Links (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <Card variant="telemetry" className="p-8 space-y-6">
              <div className="flex items-center gap-2 font-mono-code text-xs text-sky-400 font-semibold uppercase">
                <Terminal className="w-4 h-4" />
                <span>// VERIFIED CONTACT CHANNELS</span>
              </div>

              <h3 className="font-heading text-2xl font-bold text-slate-100">
                Direct Channels & Social Profiles
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed font-sans">
                Open for software engineering roles, project collaborations, and technology discussions. Reach out via email, phone, or connect on LinkedIn and GitHub.
              </p>

              {/* Contact Channels List */}
              <div className="space-y-3 pt-2">
                {socialsData.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-sky-500/40 transition-all text-slate-200 hover:text-sky-300 group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-sky-500/30 transition-colors">
                        {socialIconMap[social.iconName]}
                      </div>
                      <div>
                        <div className="font-heading font-semibold text-sm">{social.platform}</div>
                        <div className="text-xs font-mono-code text-slate-400">{social.handle}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                ))}
              </div>

              {/* Status SLA */}
              <div className="p-4 rounded-xl bg-sky-950/20 border border-sky-500/30 flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
                <div className="font-mono-code text-xs">
                  <div className="text-sky-300 font-semibold">DIRECT RESPONSE SLA</div>
                  <div className="text-[11px] text-slate-400">Typically responds within 24 hours</div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right Column: Interactive Contact Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
