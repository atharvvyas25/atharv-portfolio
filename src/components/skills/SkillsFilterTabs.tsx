'use client';

import React from 'react';
import { Download } from 'lucide-react';
import { SKILL_FILTER_TABS, SkillFilterType } from '@/data/skillsData';

interface SkillsFilterTabsProps {
  activeTab: SkillFilterType;
  onTabChange: (tab: SkillFilterType) => void;
}

export const SkillsFilterTabs: React.FC<SkillsFilterTabsProps> = ({
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
      {/* Scrollable pill buttons on mobile, row on desktop */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
        {SKILL_FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-brand-dark text-white shadow-xs'
                  : 'bg-white text-text-secondary hover:text-text-primary hover:bg-neutral-100 border border-neutral-200/80'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Download Resume Action */}
      <a
        href="/assets/resume/Atharv_Vyas_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        download
        className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-xs sm:text-sm font-semibold text-text-primary bg-white hover:bg-neutral-50 border border-neutral-300 rounded-full shadow-xs hover:shadow-sm transition-all self-start sm:self-auto shrink-0"
      >
        <Download className="w-3.5 h-3.5 text-brand-purple" />
        <span>Download Resume</span>
      </a>
    </div>
  );
};
