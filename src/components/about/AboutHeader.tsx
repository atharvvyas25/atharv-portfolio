'use client';

import React from 'react';
import { Badge } from '@/components/common/Badge';

export const AboutHeader: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-neutral-200/60">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge label="ABOUT ME" variant="green" size="sm" />
          <span className="text-xs font-mono text-text-muted">The Developer & The Person</span>
        </div>
        <h1 className="font-playful text-4xl sm:text-5xl font-bold text-text-primary tracking-normal">
          Hey, I&apos;m Atharv <span className="text-pastel-green-text text-4xl sm:text-5xl font-bold">👋</span>
        </h1>
        <p className="text-sm sm:text-base text-text-secondary max-w-2xl font-sans">
          Full Stack Developer &amp; E-commerce Operations Manager based in Indore, India.
        </p>
      </div>

      {/* Quote pill */}
      <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200/80 rounded-2xl -rotate-1 shadow-xs">
        <span className="text-base">🌱</span>
        <span className="font-caveat text-lg font-bold text-emerald-800 leading-none">
          Turning ideas into real, useful products
        </span>
      </div>
    </div>
  );
};
