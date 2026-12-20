'use client';

import React from 'react';

export interface ProjectSubNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const SUB_NAV_TABS = ['Overview', 'Features', 'Tech Stack', 'Screenshots', 'My Learnings'];

export const ProjectSubNav: React.FC<ProjectSubNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex items-center gap-2 border-b border-neutral-200/80 overflow-x-auto pb-1 no-scrollbar select-none my-4">
      {SUB_NAV_TABS.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            className={`px-4 py-2 text-xs font-bold transition-all duration-200 shrink-0 border-b-2 -mb-px active:scale-95 ${
              isActive
                ? 'border-indigo-600 text-indigo-600 font-extrabold'
                : 'border-transparent text-text-muted hover:text-text-primary hover:border-neutral-300'
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
};
