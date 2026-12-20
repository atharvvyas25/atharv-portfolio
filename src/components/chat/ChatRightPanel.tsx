'use client';

import React from 'react';
import Image from 'next/image';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { CHAT_QUICK_TOPICS } from '@/data/aiKnowledge';
import { Sparkles, Bot, Lightbulb, ChevronRight } from 'lucide-react';

interface ChatRightPanelProps {
  onSelectTopic: (query: string) => void;
}

export const ChatRightPanel: React.FC<ChatRightPanelProps> = ({ onSelectTopic }) => {
  return (
    <div className="space-y-4">
      {/* 1. Status Card */}
      <Card variant="default" padding="md" radius="xl" className="shadow-card">
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-50 p-1 border border-purple-200 flex items-center justify-center shrink-0">
            <Image
              src="/assets/avatar/atharv-3d-character.png"
              alt="Atharv AI Avatar"
              width={40}
              height={40}
              className="object-contain"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm font-bold text-text-primary">Atharv AI</h3>
              <Badge label="v1.0" variant="purple" size="sm" />
            </div>
            <p className="text-xs text-text-secondary mt-0.5">
              Always here to talk about Atharv
            </p>
          </div>
        </div>
      </Card>

      {/* 2. Quick Topics List */}
      <Card variant="default" padding="md" radius="xl" className="shadow-card">
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-text-primary uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-brand-purple" />
            <span>Explore Topics</span>
          </div>

          <div className="space-y-1.5">
            {CHAT_QUICK_TOPICS.map((topic) => (
              <button
                key={topic.label}
                onClick={() => onSelectTopic(topic.query)}
                className="w-full flex items-center justify-between p-2 rounded-xl text-left text-xs text-text-secondary hover:text-brand-purple hover:bg-neutral-50 transition-colors group"
              >
                <span className="font-medium">{topic.label}</span>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-brand-purple group-hover:translate-x-0.5 transition-all" />
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* 3. Motto Quote Card */}
      <Card
        variant="subtle"
        padding="md"
        radius="xl"
        className="bg-pastel-purple-light/50 border border-purple-100"
      >
        <p className="font-caveat text-base text-brand-purple font-bold leading-snug">
          “ Turning questions into meaningful conversations. ”
        </p>
        <p className="text-[11px] text-text-muted mt-1 font-mono">
          — Atharv AI Companion
        </p>
      </Card>

      {/* 4. Lightbulb Hint */}
      <Card variant="default" padding="sm" radius="lg" className="border-amber-200/60 bg-amber-50/40">
        <div className="flex items-start gap-2.5">
          <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-xs text-text-secondary leading-snug">
            <strong className="text-text-primary font-semibold">Pro tip:</strong> You can ask technical questions like <span className="text-brand-purple">&quot;How does Ledgerly handle analytics?&quot;</span> or <span className="text-brand-purple">&quot;What is Atharv&apos;s GitHub?&quot;</span>
          </p>
        </div>
      </Card>
    </div>
  );
};
