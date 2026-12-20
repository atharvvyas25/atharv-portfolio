'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Project } from '@/types';
import { ArrowUpRight, Github, Sparkles, Activity, Dumbbell, Gift, Shirt, Code2, Beaker, ChevronRight } from 'lucide-react';
import { caveat } from '@/lib/fonts';
import { gsap, MOTION_TOKENS, prefersReducedMotion } from '@/lib/animations/gsap';

export interface ProjectListingGridProps {
  projects: Project[];
}

export const ProjectListingGrid: React.FC<ProjectListingGridProps> = ({ projects }) => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-catalog-card',
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: MOTION_TOKENS.duration.normal,
          stagger: 0.05,
          ease: MOTION_TOKENS.ease.smooth,
          clearProps: 'opacity,transform',
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [projects]);

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-3 bg-white border border-neutral-200/80 rounded-2xl p-8">
        <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
          <Sparkles className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-text-primary">No projects match the selected category</h3>
        <p className="text-xs text-text-muted max-w-sm">
          Try selecting a different filter category or reset to &quot;All (6)&quot;.
        </p>
      </div>
    );
  }

  // Icon Resolver for Project Cards
  const getProjectIcon = (id: string) => {
    switch (id) {
      case 'ledgerly':
        return { icon: <Activity className="w-5 h-5 text-emerald-700" />, bg: 'bg-emerald-100' };
      case 'repli':
        return { icon: <Dumbbell className="w-5 h-5 text-indigo-700" />, bg: 'bg-indigo-100' };
      case 'giftemotion':
        return { icon: <Gift className="w-5 h-5 text-red-600" />, bg: 'bg-red-100' };
      case 'primestyle':
        return { icon: <Shirt className="w-5 h-5 text-neutral-800" />, bg: 'bg-neutral-100' };
      case 'portfolio':
        return { icon: <Code2 className="w-5 h-5 text-purple-700" />, bg: 'bg-purple-100' };
      case 'ai-experiments':
        return { icon: <Beaker className="w-5 h-5 text-blue-700" />, bg: 'bg-blue-100' };
      default:
        return { icon: <Sparkles className="w-5 h-5 text-purple-700" />, bg: 'bg-purple-100' };
    }
  };

  return (
    <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => {
        const iconStyle = getProjectIcon(project.id);

        return (
          <Card
            key={project.id}
            variant="interactive"
            padding="md"
            className="project-catalog-card h-full flex flex-col justify-between bg-white border-neutral-200/80 rounded-3xl shadow-xs hover:shadow-card hover:-translate-y-1 transition-shadow duration-200 group overflow-hidden"
          >
            <div className="flex flex-col gap-3">
              {/* Top Row: Icon, Title & Arrow Link */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-2xl ${iconStyle.bg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-2xs`}>
                    {iconStyle.icon}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <h3 className="text-lg font-bold text-text-primary group-hover:text-purple-600 transition-colors truncate">
                      {project.title}
                    </h3>
                    <span className="text-xs font-medium text-text-muted line-clamp-1">
                      {project.subtitle}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 rounded-full text-text-muted hover:text-text-primary hover:bg-neutral-100 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View ${project.title} details`}
                    className="p-1.5 rounded-full text-text-muted group-hover:text-purple-600 hover:bg-neutral-100 transition-colors"
                  >
                    <ArrowUpRight className="w-4.5 h-4.5" />
                  </Link>
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-600 border border-blue-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Card Visual Preview Container Matching reference */}
              <div className="mt-2 rounded-2xl overflow-hidden min-h-[140px] flex items-center justify-center relative">
                {project.id === 'ledgerly' && (
                  <div className="w-full bg-[#ECFDF5] border border-emerald-100 rounded-2xl p-4 flex items-center justify-between gap-2">
                    <div className="bg-white rounded-xl p-3 border border-emerald-100 shadow-xs flex-1">
                      <span className="text-[10px] uppercase font-bold text-neutral-400">Total Balance</span>
                      <div className="text-sm font-extrabold text-neutral-800">₹ 24,850</div>
                      <span className="text-[10px] text-emerald-600 font-bold">↑ 12% this month</span>
                    </div>
                    <div className="bg-white rounded-xl p-3 border border-emerald-100 shadow-xs w-28 text-[10px] font-semibold text-neutral-600 space-y-1">
                      <div className="font-bold text-neutral-800 border-b pb-0.5">Expenses</div>
                      <div className="flex justify-between"><span>🟡 Food</span><span>38%</span></div>
                      <div className="flex justify-between"><span>🟢 Shopping</span><span>22%</span></div>
                    </div>
                  </div>
                )}

                {project.id === 'repli' && (
                  <div className="w-full bg-[#F0FDF4] border border-emerald-100 rounded-2xl p-4 flex items-center justify-between">
                    <div className={`${caveat.className} text-sm font-bold text-emerald-800 leading-tight`}>
                      Small<br />Steps<br /><span className="text-indigo-600">Big Results ↗</span>
                    </div>
                    <div className="bg-white border border-neutral-200 rounded-xl p-2.5 shadow-sm text-[10px] w-32 space-y-1">
                      <div className="font-bold text-neutral-800">Today Let&apos;s Move! 💪</div>
                      <div className="bg-indigo-600 text-white rounded-md py-1 text-center font-bold text-[9px]">
                        Start Workout
                      </div>
                    </div>
                  </div>
                )}

                {project.id === 'giftemotion' && (
                  <div className="w-full bg-[#FEF2F2] border border-red-100 rounded-2xl p-4 flex items-center justify-between">
                    <div className={`${caveat.className} text-sm font-bold text-red-700 leading-tight`}>
                      Little Names<br />Big Emotions ❤️
                    </div>
                    <div className="bg-white border border-red-100 rounded-xl p-3 shadow-xs text-center text-xs font-bold text-neutral-700 w-32">
                      👕 <span className="text-red-500">Your Name</span> Here
                    </div>
                  </div>
                )}

                {project.id === 'primestyle' && (
                  <div className="w-full bg-[#FFFBEB] border border-amber-100 rounded-2xl p-4 flex items-center justify-between">
                    <div className={`${caveat.className} text-sm font-bold text-amber-800 leading-tight`}>
                      Wear Your<br />Identity ✨
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-14 bg-white border border-neutral-200 rounded-lg flex items-center justify-center text-lg shadow-2xs">
                        👔
                      </div>
                      <div className="w-12 h-14 bg-neutral-900 text-white rounded-lg flex items-center justify-center text-lg shadow-2xs">
                        👕
                      </div>
                    </div>
                  </div>
                )}

                {project.id === 'portfolio' && (
                  <div className="w-full bg-[#0F172A] rounded-2xl p-4 text-white flex flex-col justify-between min-h-[140px]">
                    <span className="font-playful text-sm font-bold text-purple-300 tracking-normal">Hi, I&apos;m Atharv 👋</span>
                    <div className="text-xs font-extrabold text-slate-100">Developer • Creator • Problem Solver</div>
                    <div className="inline-flex items-center gap-1 text-[10px] text-purple-300 font-semibold pt-2">
                      <span>Let&apos;s Connect</span>
                      <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                )}

                {project.id === 'ai-experiments' && (
                  <div className="w-full bg-[#0B0F19] rounded-2xl p-4 text-white flex items-center justify-between min-h-[140px]">
                    <div className={`${caveat.className} text-base font-bold text-indigo-300`}>
                      Ideas into<br />Intelligence 🪐
                    </div>
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-400 blur-xs opacity-80 animate-pulse" />
                  </div>
                )}
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

