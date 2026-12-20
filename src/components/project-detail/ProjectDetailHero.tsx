'use client';

import React from 'react';
import { Project } from '@/types';
import { ExternalLink, Github, Activity, Dumbbell, Gift, Shirt, Code2, Beaker, Sparkles } from 'lucide-react';

export interface ProjectDetailHeroProps {
  project: Project;
}

export const ProjectDetailHero: React.FC<ProjectDetailHeroProps> = ({ project }) => {
  // Theme color resolver for icon box
  const getIconStyle = (id: string) => {
    switch (id) {
      case 'ledgerly':
        return { icon: <Activity className="w-7 h-7 text-emerald-600" />, bg: 'bg-emerald-100 border-emerald-200' };
      case 'repli':
        return { icon: <Dumbbell className="w-7 h-7 text-indigo-600" />, bg: 'bg-indigo-100 border-indigo-200' };
      case 'giftemotion':
        return { icon: <Gift className="w-7 h-7 text-red-600" />, bg: 'bg-red-100 border-red-200' };
      case 'primestyle':
        return { icon: <Shirt className="w-7 h-7 text-neutral-800" />, bg: 'bg-neutral-100 border-neutral-200' };
      case 'portfolio':
        return { icon: <Code2 className="w-7 h-7 text-purple-600" />, bg: 'bg-purple-100 border-purple-200' };
      case 'ai-experiments':
        return { icon: <Beaker className="w-7 h-7 text-blue-600" />, bg: 'bg-blue-100 border-blue-200' };
      default:
        return { icon: <Sparkles className="w-7 h-7 text-purple-600" />, bg: 'bg-purple-100 border-purple-200' };
    }
  };

  const iconStyle = getIconStyle(project.id);

  return (
    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 py-4">
      {/* Left Column: Icon + Identity */}
      <div className="flex flex-col gap-4 max-w-2xl">
        <div className="flex items-start gap-4">
          <div className={`w-16 h-16 rounded-3xl ${iconStyle.bg} border flex items-center justify-center shrink-0 shadow-sm`}>
            {iconStyle.icon}
          </div>
          <div className="flex flex-col">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
              {project.title}
            </h1>
            <span className="text-sm sm:text-base font-semibold text-text-secondary">
              {project.subtitle}
            </span>
          </div>
        </div>

        {/* Tagline */}
        <div className="text-base font-bold text-neutral-800 border-l-3 border-indigo-500 pl-3 py-0.5">
          {project.tagline}
        </div>

        {/* Long Description */}
        <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
          {project.longDescription || project.description}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex items-center gap-2 flex-wrap pt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Right Column: Header Action Buttons */}
      <div className="flex sm:flex-row lg:flex-col items-center gap-3 shrink-0 self-start w-full sm:w-auto">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-neutral-900 text-white hover:bg-neutral-800 transition-all duration-200 shadow-xs active:scale-95"
          >
            <span>Visit Live App</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-white text-neutral-800 border border-neutral-300 hover:bg-neutral-50 transition-all duration-200 shadow-xs active:scale-95"
          >
            <Github className="w-4 h-4 text-neutral-700" />
            <span>View Source</span>
          </a>
        )}
      </div>
    </div>
  );
};
