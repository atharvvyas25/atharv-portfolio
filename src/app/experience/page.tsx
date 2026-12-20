'use client';

import React, { useEffect, useRef } from 'react';
import { ExperienceHeader } from '@/components/experience/ExperienceHeader';
import { TimelineItem } from '@/components/experience/TimelineItem';
import { EducationSection } from '@/components/experience/EducationSection';
import { ExperienceAskAIBanner } from '@/components/experience/ExperienceAskAIBanner';
import { WORK_EXPERIENCES } from '@/data/experienceData';
import { gsap } from 'gsap';

export default function ExperiencePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const cards = containerRef.current.querySelectorAll('.timeline-card');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      cards,
      { opacity: 0, x: -16 },
      { opacity: 1, x: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }
    );
  }, []);

  return (
    <div className="flex flex-col gap-6 md:gap-8 py-2">
      {/* 1. Header */}
      <ExperienceHeader />

      {/* 2. Timeline List */}
      <div ref={containerRef} className="pt-2">
        <h2 className="text-xl font-extrabold text-text-primary tracking-tight font-sans mb-4">
          Professional Roles & Contributions
        </h2>
        {WORK_EXPERIENCES.map((exp, index) => (
          <TimelineItem
            key={exp.id}
            experience={exp}
            isLast={index === WORK_EXPERIENCES.length - 1}
          />
        ))}
      </div>

      {/* 3. Education & Milestones Section */}
      <div className="pt-2">
        <EducationSection />
      </div>

      {/* 4. Ask AI Banner */}
      <div className="mt-4">
        <ExperienceAskAIBanner />
      </div>
    </div>
  );
}
