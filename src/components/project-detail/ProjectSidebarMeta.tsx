'use client';

import React from 'react';
import { Calendar, User, Tag, Globe } from 'lucide-react';

export interface ProjectSidebarMetaProps {
  year: string;
  projectType: string;
  category: string;
  liveUrl?: string;
}

export const ProjectSidebarMeta: React.FC<ProjectSidebarMetaProps> = ({
  year,
  projectType,
  category,
  liveUrl,
}) => {
  return (
    <div className="bg-white border border-neutral-200/80 rounded-2xl p-5 shadow-2xs flex flex-col gap-4">
      <h3 className="text-sm font-bold text-text-primary border-b border-neutral-100 pb-2">
        Project Info
      </h3>

      <div className="flex flex-col gap-3 text-xs">
        {/* Year */}
        <div className="flex items-center gap-2 text-text-secondary font-medium">
          <Calendar className="w-4 h-4 text-neutral-400 shrink-0" />
          <span>{year}</span>
        </div>

        {/* Project Type / Role */}
        <div className="flex items-center gap-2 text-text-secondary font-medium">
          <User className="w-4 h-4 text-neutral-400 shrink-0" />
          <span>{projectType}</span>
        </div>

        {/* Category */}
        <div className="flex items-center gap-2 text-text-secondary font-medium">
          <Tag className="w-4 h-4 text-neutral-400 shrink-0" />
          <span>{category}</span>
        </div>

        {/* Live URL Link */}
        {liveUrl && (
          <div className="flex items-center gap-2 truncate pt-1 border-t border-neutral-100">
            <Globe className="w-4 h-4 text-indigo-500 shrink-0" />
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 font-bold hover:underline truncate"
            >
              {liveUrl.replace(/^https?:\/\//, '')}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
