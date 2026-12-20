'use client';

import React from 'react';
import { Badge } from '@/components/common/Badge';
import { Briefcase } from 'lucide-react';

export const ExperienceHeader: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-neutral-200/60">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge label="CAREER & JOURNEY" variant="red" size="sm" />
          <span className="text-xs font-mono text-text-muted">2+ Years Experience</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight font-sans">
          Experience <span className="text-pastel-red-text font-caveat text-4xl sm:text-5xl font-bold">📄</span>
        </h1>
        <p className="text-sm sm:text-base text-text-secondary max-w-2xl font-sans">
          My path as a software developer, product creator, and engineering problem solver.
        </p>
      </div>

      {/* Availability Status Badge */}
      <div className="flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-200/80 rounded-full self-start md:self-auto shadow-xs">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs font-semibold text-emerald-800">
          Open to Exciting Engineering Roles
        </span>
      </div>
    </div>
  );
};
