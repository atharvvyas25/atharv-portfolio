'use client';

import React from 'react';
import { Project } from '@/types';
import { caveat } from '@/lib/fonts';
import { ChevronRight } from 'lucide-react';

export interface ProjectDetailVisualBannerProps {
  project: Project;
}

export const ProjectDetailVisualBanner: React.FC<ProjectDetailVisualBannerProps> = ({ project }) => {
  return (
    <div className="w-full my-2 rounded-3xl overflow-hidden shadow-xs border border-neutral-200/80">
      {project.id === 'ledgerly' && (
        <div className="bg-[#ECFDF5] border border-emerald-100 p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative">
          {/* Left Handwritten Doodle */}
          <div className={`${caveat.className} text-2xl sm:text-3xl font-bold text-emerald-900 leading-tight select-none`}>
            Small<br />
            Steps<br />
            <span className="underline decoration-emerald-400 decoration-wavy">Big Results ↗</span>
          </div>

          {/* Right 3D Laptop & Mobile Mockup Graphic */}
          <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10">
            {/* Laptop Mockup Box */}
            <div className="bg-white border border-emerald-200 rounded-2xl p-4 shadow-lg w-64 space-y-2">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-[11px] font-bold text-neutral-400 uppercase">Total Balance</span>
                <span className="text-xs text-emerald-600 font-extrabold">↑ 12% this month</span>
              </div>
              <div className="text-2xl font-black text-neutral-900">₹ 24,850</div>
              <div className="h-12 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center justify-center text-xs font-bold text-emerald-700">
                📈 Monthly Income vs Expense Chart
              </div>
            </div>

            {/* Mobile Mockup Box */}
            <div className="bg-white border border-neutral-300 rounded-2xl p-3 shadow-md w-36 text-center space-y-1">
              <span className="text-[10px] font-bold text-neutral-400">Mobile Sync</span>
              <div className="text-sm font-extrabold text-neutral-800">₹ 8,420</div>
              <div className="bg-emerald-600 text-white rounded-lg py-1 text-[10px] font-bold">
                Savings Goal
              </div>
            </div>
          </div>
        </div>
      )}

      {project.id === 'repli' && (
        <div className="bg-[#F0FDF4] border border-emerald-100 p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative">
          <div className={`${caveat.className} text-2xl sm:text-3xl font-bold text-emerald-900 leading-tight select-none`}>
            Small<br />
            Steps<br />
            <span className="text-indigo-600 underline decoration-indigo-400 decoration-wavy">Big Results 💪</span>
          </div>
          <div className="bg-white border border-neutral-200 rounded-2xl p-5 shadow-lg max-w-md w-full space-y-3">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-xs font-bold text-neutral-800">Today Let&apos;s Move!</span>
              <span className="text-xs font-semibold text-indigo-600">30 min target</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-neutral-600">
              <div className="bg-neutral-50 p-2 rounded-lg border">🏋️ Workout &gt;</div>
              <div className="bg-neutral-50 p-2 rounded-lg border">🥗 Nutrition &gt;</div>
              <div className="bg-neutral-50 p-2 rounded-lg border">📈 Progress &gt;</div>
              <div className="bg-neutral-50 p-2 rounded-lg border">🧠 Mindset &gt;</div>
            </div>
            <div className="bg-indigo-600 text-white rounded-xl py-2 text-center font-bold text-xs shadow-xs">
              Start Workout Now
            </div>
          </div>
        </div>
      )}

      {project.id === 'giftemotion' && (
        <div className="bg-[#FEF2F2] border border-red-100 p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className={`${caveat.className} text-2xl sm:text-3xl font-bold text-red-800 leading-tight select-none`}>
            Little Names<br />
            Big Emotions ❤️
          </div>
          <div className="bg-white border border-red-100 rounded-2xl p-5 shadow-md w-72 text-center space-y-2">
            <div className="text-4xl">👕</div>
            <div className="text-sm font-extrabold text-neutral-800">
              <span className="text-red-500">Your Name</span> Here
            </div>
            <span className="text-xs text-neutral-500 font-medium">Custom Printed Kids Apparel</span>
          </div>
        </div>
      )}

      {project.id === 'primestyle' && (
        <div className="bg-[#FFFBEB] border border-amber-100 p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className={`${caveat.className} text-2xl sm:text-3xl font-bold text-amber-900 leading-tight select-none`}>
            Wear Your<br />
            Identity ✨
          </div>
          <div className="flex items-center gap-4">
            <div className="w-20 h-24 bg-white border border-neutral-200 rounded-xl flex items-center justify-center text-3xl shadow-sm">
              👔
            </div>
            <div className="w-20 h-24 bg-neutral-900 text-white rounded-xl flex items-center justify-center text-3xl shadow-sm">
              👕
            </div>
          </div>
        </div>
      )}

      {project.id === 'portfolio' && (
        <div className="bg-[#0F172A] p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 min-h-[180px]">
          <div className="space-y-1">
            <span className="font-playful text-base font-bold text-purple-300 tracking-normal">Hi, I&apos;m Atharv 👋</span>
            <div className="text-xl sm:text-2xl font-extrabold text-slate-100">Developer • Creator • Problem Solver</div>
            <p className="text-xs text-slate-400 max-w-sm">Turning ideas into real, useful products.</p>
          </div>
          <div className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-full text-xs font-bold transition-colors">
            <span>Explore Portfolio</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      )}

      {project.id === 'ai-experiments' && (
        <div className="bg-[#0B0F19] p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 min-h-[180px]">
          <div className={`${caveat.className} text-2xl sm:text-3xl font-bold text-indigo-300 select-none`}>
            Ideas into<br />
            Intelligence 🪐
          </div>
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-500 to-blue-400 blur-sm opacity-80 animate-pulse" />
        </div>
      )}
    </div>
  );
};
