'use client';

import React, { useEffect, useRef } from 'react';
import { AboutHeader } from '@/components/about/AboutHeader';
import { AboutHeroCard } from '@/components/about/AboutHeroCard';
import { AboutPhilosophy } from '@/components/about/AboutPhilosophy';
import { AboutQuickFacts } from '@/components/about/AboutQuickFacts';
import { AboutAskAIBanner } from '@/components/about/AboutAskAIBanner';
import { gsap } from 'gsap';

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const cards = containerRef.current.querySelectorAll('.about-hero-card, .shadow-card');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }
    );
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col gap-6 md:gap-8 py-2">
      {/* 1. Header */}
      <AboutHeader />

      {/* 2. Hero Bio Card */}
      <AboutHeroCard />

      {/* 3. Core Principles & Philosophy */}
      <AboutPhilosophy />

      {/* 4. Quick Facts & Snapshot */}
      <AboutQuickFacts />

      {/* 5. Ask AI Banner */}
      <div className="mt-2">
        <AboutAskAIBanner />
      </div>
    </div>
  );
}
