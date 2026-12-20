'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronRight } from 'lucide-react';

export interface ProjectDetailHeaderProps {
  projectTitle: string;
  projectCategory: string;
}

export const ProjectDetailHeader: React.FC<ProjectDetailHeaderProps> = ({
  projectTitle,
  projectCategory,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-1 pb-4 border-b border-neutral-200/60">
      {/* Left Breadcrumbs & Back Link */}
      <div className="flex items-center gap-2 text-xs font-semibold text-text-muted">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 hover:text-text-primary transition-colors text-text-secondary"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Projects</span>
        </Link>

        <ChevronRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />

        <span className="text-text-primary font-bold truncate max-w-[200px] sm:max-w-xs">
          {projectTitle}
        </span>
      </div>

      {/* Category Pill Tag */}
      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-neutral-100 text-neutral-700 border border-neutral-200/80 uppercase tracking-wider">
        {projectCategory}
      </span>
    </div>
  );
};
