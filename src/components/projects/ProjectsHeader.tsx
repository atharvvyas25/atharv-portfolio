'use client';

import React from 'react';
import { caveat } from '@/lib/fonts';

export const ProjectsHeader: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 py-2 pb-2">
      {/* Title & Description */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
          MY WORK
        </span>
        <div className="flex items-center gap-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-text-primary tracking-tight">
            Projects
          </h1>
          {/* Blue Radiating Dash Doodle */}
          <svg className="w-8 h-8 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 3v3M18.36 5.64l-2.12 2.12M21 12h-3" />
          </svg>
        </div>
        <p className="text-base sm:text-lg text-text-secondary font-medium">
          Ideas turned into real products.
        </p>
      </div>

      {/* Right Desktop Header Banner Box */}
      <div className="hidden lg:flex items-center justify-between bg-[#F2EAFA] border border-[#E9D5FF] rounded-3xl p-5 pl-7 max-w-lg w-full relative overflow-hidden shadow-xs">
        {/* Handwritten text */}
        <div className={`${caveat.className} text-xl text-neutral-800 font-bold leading-snug select-none`}>
          Build<br />
          Experiment<br />
          Learn<br />
          <span className="underline decoration-purple-400 decoration-wavy">Repeat.</span>
        </div>

        {/* Laptop & Plant Illustration Container */}
        <div className="flex items-center gap-3 relative z-10">
          {/* Mockup Laptop Display */}
          <div className="bg-white border border-neutral-300 rounded-xl p-3 shadow-md w-36 text-center text-xs font-semibold text-neutral-700 leading-tight">
            <span className="text-purple-600 font-bold">Good</span><br />
            Ideas<br />
            Real<br />
            Products ✨
          </div>
          {/* Potted Plant Mockup */}
          <div className="w-12 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-xl shadow-xs border border-emerald-200">
            🪴
          </div>
        </div>
      </div>
    </div>
  );
};

