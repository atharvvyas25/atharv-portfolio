'use client';

import React from 'react';
import Link from 'next/link';
import { PROJECTS_DATA } from '@/data/projectsData';
import { ChevronRight, Dumbbell, Gift, Shirt, Code2, Beaker, Activity } from 'lucide-react';

export interface ProjectRelatedProjectsProps {
  currentSlug: string;
  relatedSlugs?: string[];
}

export const ProjectRelatedProjects: React.FC<ProjectRelatedProjectsProps> = ({
  currentSlug,
  relatedSlugs = [],
}) => {
  // Resolve related project objects
  const relatedProjects = PROJECTS_DATA.filter(
    (p) => p.slug !== currentSlug && (relatedSlugs.includes(p.slug) || relatedSlugs.length === 0)
  ).slice(0, 3);

  if (relatedProjects.length === 0) return null;

  const getIcon = (id: string) => {
    switch (id) {
      case 'ledgerly':
        return <Activity className="w-4 h-4 text-emerald-600" />;
      case 'repli':
        return <Dumbbell className="w-4 h-4 text-indigo-600" />;
      case 'giftemotion':
        return <Gift className="w-4 h-4 text-red-600" />;
      case 'primestyle':
        return <Shirt className="w-4 h-4 text-amber-600" />;
      case 'portfolio':
        return <Code2 className="w-4 h-4 text-purple-600" />;
      case 'ai-experiments':
        return <Beaker className="w-4 h-4 text-blue-600" />;
      default:
        return <Code2 className="w-4 h-4 text-indigo-600" />;
    }
  };

  return (
    <div className="bg-white border border-neutral-200/80 rounded-2xl p-5 shadow-2xs flex flex-col gap-3">
      <h3 className="text-sm font-bold text-text-primary border-b border-neutral-100 pb-2">
        Related Projects
      </h3>

      <div className="flex flex-col gap-2">
        {relatedProjects.map((proj) => (
          <Link
            key={proj.id}
            href={`/projects/${proj.slug}`}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-neutral-50 border border-transparent hover:border-neutral-200/80 transition-all group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                {getIcon(proj.id)}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-text-primary group-hover:text-indigo-600 transition-colors truncate">
                  {proj.title}
                </span>
                <span className="text-[11px] text-text-muted truncate">
                  {proj.subtitle}
                </span>
              </div>
            </div>

            <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  );
};
