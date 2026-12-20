'use client';

import React from 'react';
import { Badge } from '@/components/common/Badge';
import { RotateCcw } from 'lucide-react';

interface ChatHeaderProps {
  onReset: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ onReset }) => {
  return (
    <div className="flex items-center justify-between pb-3 border-b border-neutral-200/60">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Badge label="AI COMPANION" variant="purple" size="sm" />
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-semibold text-emerald-800">Online</span>
          </div>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight font-sans">
          <span className="font-playful text-3xl sm:text-4xl font-bold text-brand-purple tracking-normal">Atharv</span> AI <span className="text-brand-purple font-caveat text-3xl sm:text-4xl font-bold">✨</span>
        </h1>
        <p className="text-xs sm:text-sm text-text-secondary font-sans">
          Ask me anything about Atharv’s software projects, tech stack, experience, and background.
        </p>
      </div>

      <button
        onClick={onReset}
        title="Reset Conversation"
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-neutral-100 text-xs font-semibold text-text-secondary border border-neutral-200/80 shadow-xs transition-colors shrink-0"
      >
        <RotateCcw className="w-3.5 h-3.5 text-brand-purple" />
        <span className="hidden sm:inline">New Chat</span>
      </button>
    </div>
  );
};
