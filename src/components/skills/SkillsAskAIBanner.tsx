'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

const SUGGESTED_QUESTIONS = [
  'What are Atharv’s core frontend skills?',
  'Does Atharv know backend & database design?',
  'What tools does he use daily?',
  'How does Atharv approach continuous learning?',
];

export const SkillsAskAIBanner: React.FC = () => {
  return (
    <div className="rounded-2xl bg-[#0F172A] text-white p-5 sm:p-6 shadow-card">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-purple-500/20 text-purple-300">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider">
              Atharv AI Companion
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white">
            Want to know more about Atharv’s engineering skills?
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400">
            Ask our interactive AI companion anything about his stack, experience, and architecture decisions.
          </p>
        </div>

        <Link
          href="/ai-chat?query=What%20are%20Atharv%27s%20core%20skills%20and%20stack%3F"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-brand-purple hover:bg-purple-700 text-white text-xs sm:text-sm font-semibold transition-all shrink-0 shadow-sm"
        >
          <span>Ask Atharv AI</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Suggested Pills */}
      <div className="flex flex-wrap items-center gap-2 pt-4 mt-4 border-t border-neutral-800">
        <span className="text-xs text-neutral-400 font-medium">Quick queries:</span>
        {SUGGESTED_QUESTIONS.map((question) => (
          <Link
            key={question}
            href={`/ai-chat?query=${encodeURIComponent(question)}`}
            className="text-xs px-3 py-1 rounded-full bg-neutral-800/80 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors border border-neutral-700/60"
          >
            {question}
          </Link>
        ))}
      </div>
    </div>
  );
};
