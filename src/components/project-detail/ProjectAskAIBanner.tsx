'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

export interface ProjectAskAIBannerProps {
  projectTitle: string;
}

export const ProjectAskAIBanner: React.FC<ProjectAskAIBannerProps> = ({ projectTitle }) => {
  const targetQuery = encodeURIComponent(`Tell me more about ${projectTitle} and Atharv's role in it`);

  return (
    <Link
      href={`/ai-chat?query=${targetQuery}`}
      className="bg-[#0F172A] rounded-2xl p-5 text-white flex flex-col gap-3 shadow-md hover:bg-[#1E293B] transition-colors group block relative overflow-hidden"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-indigo-400">
          <Sparkles className="w-4.5 h-4.5" />
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
            Ask AI Assistant
          </span>
        </div>
        <ArrowRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform" />
      </div>

      <div className="flex flex-col gap-1">
        <h4 className="text-sm font-bold text-slate-100 group-hover:text-indigo-200 transition-colors">
          Ask me anything about {projectTitle}...
        </h4>
        <p className="text-xs text-slate-400 leading-relaxed">
          Discover implementation details, tech stack rationale, and development journey.
        </p>
      </div>
    </Link>
  );
};
