'use client';

import React, { useEffect, useRef } from 'react';
import { InterestsHeader } from '@/components/interests/InterestsHeader';
import { InterestCard } from '@/components/interests/InterestCard';
import { InterestsAskAIBanner } from '@/components/interests/InterestsAskAIBanner';
import { INTERESTS_DATA } from '@/data/interestsData';
import { gsap } from 'gsap';

export default function InterestsPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const cards = containerRef.current.querySelectorAll('.interest-card');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }
    );
  }, []);

  return (
    <div className="flex flex-col gap-6 md:gap-8 py-2">
      {/* 1. Header */}
      <InterestsHeader />

      {/* 2. Interests Grid */}
      <div
        ref={containerRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {INTERESTS_DATA.map((interest) => (
          <InterestCard key={interest.id} interest={interest} />
        ))}
      </div>

      {/* 3. Ask AI Banner */}
      <div className="mt-4">
        <InterestsAskAIBanner />
      </div>
    </div>
  );
}
