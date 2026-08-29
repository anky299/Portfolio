'use client';

import React, { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TechConstellation } from '@/components/ui/TechConstellation';
import { SoftSkillsGrid } from '@/components/ui/SoftSkillsGrid';
import { SkillsNeuralNetwork } from '@/components/visuals/SkillsNeuralNetwork';

export function SkillsSection() {
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);

  return (
    <section id="skills" className="py-24 relative scroll-mt-20 overflow-hidden bg-[#030712]">
      {/* SECTION 03 ENVIRONMENT: Living Neural Technology Network */}
      <SkillsNeuralNetwork activeSkillId={activeSkillId} />

      <Container className="relative z-10">
        {/* Section Header */}
        <SectionHeader
          index="03"
          title="WHAT I WORK WITH"
          description="Interactive technology network constellation and behavioral competencies derived from software engineering practice."
        />

        {/* Interactive Constellation Graph */}
        <TechConstellation onHoverSkill={(id) => setActiveSkillId(id)} />

        {/* Behavioral Soft Skills Module */}
        <SoftSkillsGrid />
      </Container>
    </section>
  );
}
