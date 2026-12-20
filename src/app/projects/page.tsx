'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ProjectsHeader } from '@/components/projects/ProjectsHeader';
import { ProjectsFilterBar } from '@/components/projects/ProjectsFilterBar';
import { ProjectListingGrid } from '@/components/projects/ProjectListingGrid';
import { PROJECTS_DATA } from '@/data/projectsData';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const isAll = (cat: string) => !cat || cat.toLowerCase().startsWith('all');

  const filteredProjects = isAll(selectedCategory)
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );

  const samplePrompts = [
    'What is Ledgerly?',
    'What tech stack do you use?',
    'What are your future plans?',
    'Tell me about GiftEmotion',
    'What are your hobbies?',
  ];

  return (
    <div className="flex flex-col gap-6 md:gap-8 py-2">
      {/* Page Header */}
      <ProjectsHeader />

      {/* Category Filter Pills */}
      <ProjectsFilterBar
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Project Cards Grid */}
      <ProjectListingGrid projects={filteredProjects} />

      {/* Bottom Floating AI Chat Bar (Matching Reference) */}
      <div className="mt-8 pt-4 flex flex-col gap-3">
        <div className="bg-white border border-indigo-100 rounded-3xl p-4 sm:p-5 flex items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-neutral-900">
                Ask me anything about Atharv...
              </span>
              <span className="text-xs text-neutral-500 font-medium">
                Discover my journey, projects, tech stack, goals and more.
              </span>
            </div>
          </div>

          <Link
            href="/ai-chat"
            className="w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shrink-0 transition-colors shadow-xs"
            aria-label="Open AI Chat"
          >
            <ArrowRight className="w-4.5 h-4.5" />
          </Link>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar select-none">
          {samplePrompts.map((prompt) => (
            <Link
              key={prompt}
              href={`/ai-chat?query=${encodeURIComponent(prompt)}`}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-indigo-50/70 text-indigo-700 hover:bg-indigo-100 border border-indigo-100/80 transition-colors shrink-0"
            >
              {prompt}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

