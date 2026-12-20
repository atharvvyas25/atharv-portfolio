'use client';

import React from 'react';
import { ProjectScreenshot } from '@/types';
import { Card } from '@/components/common/Card';
import { ArrowRight, LayoutDashboard, BarChart3, Target, PieChart } from 'lucide-react';

export interface ProjectScreenshotsGalleryProps {
  screenshots: ProjectScreenshot[];
  projectTitle: string;
}

export const ProjectScreenshotsGallery: React.FC<ProjectScreenshotsGalleryProps> = ({
  screenshots,
  projectTitle,
}) => {
  if (!screenshots || screenshots.length === 0) return null;

  // Icon resolver for screenshot visual previews
  const getScreenIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <LayoutDashboard className="w-5 h-5 text-indigo-600" />;
      case 1:
        return <BarChart3 className="w-5 h-5 text-emerald-600" />;
      case 2:
        return <Target className="w-5 h-5 text-amber-600" />;
      default:
        return <PieChart className="w-5 h-5 text-purple-600" />;
    }
  };

  return (
    <div className="flex flex-col gap-4 py-4" id="screenshots">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-text-primary tracking-tight">Screenshots</h2>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700 cursor-pointer">
          <span>See All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {screenshots.map((screen, idx) => (
          <Card
            key={screen.id}
            variant="interactive"
            padding="sm"
            className="screenshot-card-item h-full flex flex-col justify-between bg-white border border-neutral-200/80 rounded-2xl shadow-2xs hover:shadow-card transition-all group overflow-hidden"
          >
            {/* Visual UI Preview Box */}
            <div className="w-full bg-neutral-50 border border-neutral-100 rounded-xl p-4 flex flex-col items-center justify-center gap-2 min-h-[120px] group-hover:bg-indigo-50/50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center shadow-2xs group-hover:scale-110 transition-transform">
                {getScreenIcon(idx)}
              </div>
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider text-center">
                {screen.title}
              </span>
            </div>

            {/* Title & Caption */}
            <div className="flex flex-col gap-0.5 p-2">
              <span className="text-xs font-bold text-text-primary truncate">
                {screen.title}
              </span>
              <span className="text-[11px] text-text-muted line-clamp-1">
                {screen.description}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
