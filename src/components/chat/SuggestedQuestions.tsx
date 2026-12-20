'use client';

import React from 'react';
import { CHAT_SUGGESTED_PILLS } from '@/data/aiKnowledge';
import { MessageSquarePlus } from 'lucide-react';

interface SuggestedQuestionsProps {
  onSelectPrompt: (prompt: string) => void;
  disabled?: boolean;
}

export const SuggestedQuestions: React.FC<SuggestedQuestionsProps> = ({
  onSelectPrompt,
  disabled = false,
}) => {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-none">
      <div className="flex items-center gap-1 text-xs text-text-muted font-medium shrink-0 pl-1">
        <MessageSquarePlus className="w-3.5 h-3.5 text-brand-purple" />
        <span className="hidden sm:inline">Try:</span>
      </div>

      {CHAT_SUGGESTED_PILLS.map((pill) => (
        <button
          key={pill}
          disabled={disabled}
          onClick={() => onSelectPrompt(pill)}
          className="text-xs px-3 py-1 rounded-full bg-white hover:bg-neutral-100 text-text-secondary hover:text-brand-purple border border-neutral-200/80 shadow-xs whitespace-nowrap transition-colors shrink-0 disabled:opacity-50"
        >
          {pill}
        </button>
      ))}
    </div>
  );
};
