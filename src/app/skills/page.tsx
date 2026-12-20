'use client';

import React, { useState, useEffect, useRef } from 'react';
import { SkillsHeader } from '@/components/skills/SkillsHeader';
import { SkillsStatsRow } from '@/components/skills/SkillsStatsRow';
import { SkillsFilterTabs } from '@/components/skills/SkillsFilterTabs';
import { SkillGroupCard } from '@/components/skills/SkillGroupCard';
import { LearningNextCard } from '@/components/skills/LearningNextCard';
import { SkillsAskAIBanner } from '@/components/skills/SkillsAskAIBanner';
import { SKILL_CATEGORIES, SkillFilterType } from '@/data/skillsData';
import { gsap } from 'gsap';

export default function SkillsPage() {
  const [activeTab, setActiveTab] = useState<SkillFilterType>('all');
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  // Filter categories according to active tab
  const displayedCategories = SKILL_CATEGORIES.filter((category) => {
    if (activeTab === 'all') return true;
    return category.categoryType === activeTab;
  });

  // GSAP subtle stagger animation on tab change
  useEffect(() => {
    if (!cardsContainerRef.current) return;
    const cards = cardsContainerRef.current.querySelectorAll('.skill-group-card');
    
    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.35, stagger: 0.06, ease: 'power2.out' }
    );
  }, [activeTab]);

  return (
    <div className="flex flex-col gap-6 md:gap-8 py-2">
      {/* 1. Header with Title & Doodle */}
      <SkillsHeader />

      {/* 2. Summary Stats Cards */}
      <SkillsStatsRow />

      {/* 3. Category Filter Tabs & Download Resume CTA */}
      <SkillsFilterTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* 4. Skills Responsive Grid (2 columns on desktop, 1 on mobile) */}
      <div
        ref={cardsContainerRef}
        className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6"
      >
        {displayedCategories.map((cat) => (
          <SkillGroupCard key={cat.id} category={cat} />
        ))}
        {/* Always display Learning Next card for continuous development visibility */}
        <LearningNextCard />
      </div>

      {/* 5. Bottom AI Query Banner */}
      <div className="mt-4">
        <SkillsAskAIBanner />
      </div>
    </div>
  );
}
