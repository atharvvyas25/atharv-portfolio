import React from 'react';
import { HomeHero } from '@/components/home/HomeHero';
import { HomeStats } from '@/components/home/HomeStats';
import { AskAtharvCard } from '@/components/home/AskAtharvCard';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';
import { WidgetsRow } from '@/components/home/WidgetsRow';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6 md:gap-8 py-2">
      {/* 1. Hero Section (Desktop Card + Mobile 2x2 Quick Nav) */}
      <HomeHero />

      {/* 2. Summary Statistics Row */}
      <HomeStats />

      {/* 3. AI Query Prompt Banner & Suggested Pills */}
      <AskAtharvCard />

      {/* 4. Featured Projects Section */}
      <FeaturedProjects />

      {/* 5. Bottom Widgets: Quote, Currently Learning, Open To */}
      <WidgetsRow />
    </div>
  );
}
