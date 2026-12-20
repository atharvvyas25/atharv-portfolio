'use client';

import React, { useEffect, useRef } from 'react';
import { ConnectHeader } from '@/components/connect/ConnectHeader';
import { ContactActionCards } from '@/components/connect/ContactActionCard';
import { DirectMessageForm } from '@/components/connect/DirectMessageForm';
import { ConnectQuoteCard } from '@/components/connect/ConnectQuoteCard';
import { gsap } from 'gsap';

export default function ConnectPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const cards = containerRef.current.querySelectorAll('.shadow-card');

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
      {/* 1. Page Header */}
      <ConnectHeader />

      {/* 2. Direct Social Channels & Action Cards */}
      <div className="pt-2">
        <h2 className="text-xl font-extrabold text-text-primary tracking-tight font-sans mb-4">
          Connect Across Channels
        </h2>
        <ContactActionCards />
      </div>

      {/* 3. Direct Message Form & Quote Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
        <div className="lg:col-span-8">
          <DirectMessageForm />
        </div>
        <div className="lg:col-span-4">
          <ConnectQuoteCard />
        </div>
      </div>
    </div>
  );
}
