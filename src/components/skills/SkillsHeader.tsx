'use client';

import React from 'react';
import { Badge } from '@/components/common/Badge';

export const SkillsHeader: React.FC = () => {
  return (
    <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-neutral-200/60">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge label="MY SKILLS" variant="purple" size="sm" />
          <span className="text-xs font-mono text-text-muted">Interactive Stack Matrix</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight font-sans">
          Skills <span className="text-brand-purple font-caveat text-4xl sm:text-5xl font-bold">✨</span>
        </h1>
        <p className="text-sm sm:text-base text-text-secondary max-w-2xl font-sans">
          Tools, technologies, and abilities I use to turn ideas into real, scalable products.
        </p>
      </div>

      {/* Hand-drawn style doodle sticker */}
      <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-pastel-peach-bg/80 border border-pastel-peach-text/20 rounded-2xl rotate-1 shadow-xs">
        <span className="text-base">🚀</span>
        <span className="font-caveat text-lg font-bold text-pastel-peach-text leading-none">
          Better Skills, Brighter Tomorrow
        </span>
      </div>
    </div>
  );
};
