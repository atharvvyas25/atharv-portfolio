'use client';

import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Sparkles, ArrowRight, MessageSquare } from 'lucide-react';

export const ConnectQuoteCard: React.FC = () => {
  return (
    <div className="space-y-4">
      {/* 1. Signature Quote Card */}
      <Card
        variant="subtle"
        padding="lg"
        radius="xl"
        className="bg-pastel-purple-light/80 border border-purple-200/70"
      >
        <div className="space-y-2">
          <p className="font-caveat text-xl sm:text-2xl text-brand-purple font-bold leading-relaxed">
            “ Good people build great things. Let&apos;s connect! ”
          </p>
          <div className="flex items-center justify-between text-xs text-text-secondary pt-1">
            <span className="font-mono text-[11px] text-text-muted">— Atharv Vyas</span>
            <span className="font-caveat text-sm font-bold text-brand-purple">
              Ideas to Impact ✨
            </span>
          </div>
        </div>
      </Card>

      {/* 2. Ask AI Quick Card */}
      <Card variant="default" padding="md" radius="xl" className="bg-[#0F172A] text-white shadow-card">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-purple-500/20 text-purple-300">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider">
              Ask Atharv AI
            </span>
          </div>
          <h4 className="text-sm font-bold text-white">
            Have questions before reaching out?
          </h4>
          <p className="text-xs text-neutral-400">
            Ask our AI companion about Atharv’s engineering timeline, tech stack compatibility, or rate card.
          </p>
          <Link
            href="/ai-chat?query=How%20can%20I%20collaborate%20with%20Atharv%20or%20hire%20him%3F"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-300 hover:text-white transition-colors pt-1"
          >
            <span>Ask in AI Chat</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </Card>
    </div>
  );
};
