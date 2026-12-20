'use client';

import React from 'react';
import { TechStackItem } from '@/types';
import { IconResolver } from '@/components/common/IconResolver';

export interface ProjectTechStackGridProps {
  techStack: TechStackItem[];
}

export const ProjectTechStackGrid: React.FC<ProjectTechStackGridProps> = ({ techStack }) => {
  if (!techStack || techStack.length === 0) return null;

  return (
    <div className="bg-white border border-neutral-200/80 rounded-2xl p-5 shadow-2xs flex flex-col gap-3">
      <h3 className="text-sm font-bold text-text-primary border-b border-neutral-100 pb-2">
        Tech Stack
      </h3>

      <div className="grid grid-cols-3 gap-2">
        {techStack.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-neutral-50 border border-neutral-100/90 text-center gap-1.5 hover:bg-indigo-50/50 hover:border-indigo-100 transition-colors group"
          >
            <div className="w-7 h-7 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-indigo-600 shadow-2xs group-hover:scale-110 transition-transform">
              <IconResolver name={item.iconName} className="w-4 h-4 text-indigo-600" />
            </div>
            <span className="text-[10px] font-bold text-neutral-700 truncate w-full">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
