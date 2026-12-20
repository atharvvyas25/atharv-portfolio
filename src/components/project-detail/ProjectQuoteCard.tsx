'use client';

import React from 'react';

export interface ProjectQuoteCardProps {
  quote?: {
    text: string;
    author: string;
  };
}

export const ProjectQuoteCard: React.FC<ProjectQuoteCardProps> = ({ quote }) => {
  if (!quote || !quote.text) return null;

  return (
    <div className="bg-emerald-50/70 border border-emerald-100/90 rounded-2xl p-5 shadow-2xs flex flex-col gap-2 relative overflow-hidden">
      {/* Large Quote Mark Decorative Icon */}
      <span className="text-4xl font-serif text-emerald-300 leading-none select-none absolute top-2 left-3 opacity-60">
        “
      </span>

      <p className="text-xs sm:text-sm font-semibold italic text-emerald-950 leading-relaxed relative z-10 pt-2">
        &quot;{quote.text}&quot;
      </p>

      <span className="text-xs font-bold text-emerald-700 self-end">
        — {quote.author}
      </span>
    </div>
  );
};
