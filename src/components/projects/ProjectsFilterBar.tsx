'use client';

import React from 'react';
import { PROJECT_CATEGORIES } from '@/data/projectsData';
import { Plus } from 'lucide-react';

export interface ProjectsFilterBarProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const ProjectsFilterBar: React.FC<ProjectsFilterBarProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const isCategoryActive = (category: string, current: string) => {
    if (category.toLowerCase().startsWith('all') && current.toLowerCase().startsWith('all')) {
      return true;
    }
    return category.toLowerCase() === current.toLowerCase();
  };

  return (
    <div className="flex items-center justify-between gap-4 py-1">
      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar select-none">
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = isCategoryActive(category, selectedCategory);
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 shrink-0 border active:scale-95 ${
                isActive
                  ? 'bg-neutral-900 text-white border-neutral-900 shadow-xs'
                  : 'bg-white text-text-secondary border-neutral-200/90 hover:border-neutral-300 hover:bg-neutral-50'
              }`}
            >
              <span>{category}</span>
            </button>
          );
        })}
      </div>

      {/* Right Action Button: + New Project */}
      <button
        type="button"
        className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-neutral-900 text-white hover:bg-neutral-800 transition-all duration-200 shrink-0 shadow-xs active:scale-95"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>New Project</span>
      </button>
    </div>
  );
};

