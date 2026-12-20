'use client';

import React from 'react';
import { Badge } from '@/components/common/Badge';

export const InterestsHeader: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-neutral-200/60">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge label="BEYOND CODE" variant="peach" size="sm" />
          <span className="text-xs font-mono text-text-muted">Life & Creative Fuel</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight font-sans">
          Interests & Passions <span className="text-pastel-peach-text font-caveat text-4xl sm:text-5xl font-bold">☕</span>
        </h1>
        <p className="text-sm sm:text-base text-text-secondary max-w-2xl font-sans">
          What energizes, inspires, and grounds me when I step away from the keyboard.
        </p>
      </div>

      <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200/80 rounded-2xl rotate-1 shadow-xs">
        <span className="text-base">🎧</span>
        <span className="font-caveat text-lg font-bold text-amber-800 leading-none">
          Good coffee, good beats, great ideas
        </span>
      </div>
    </div>
  );
};
