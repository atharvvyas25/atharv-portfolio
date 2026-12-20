'use client';

import React from 'react';
import { Card } from '@/components/common/Card';
import { LEARNING_NEXT } from '@/data/skillsData';
import { Sparkles, ArrowRight } from 'lucide-react';

export const LearningNextCard: React.FC = () => {
  return (
    <Card
      variant="default"
      padding="md"
      radius="xl"
      className="skill-group-card flex flex-col justify-between h-full bg-gradient-to-br from-white to-purple-50/40 border-purple-100"
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-brand-purple">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Next Horizon</span>
            </div>
            <h3 className="text-lg font-bold text-text-primary tracking-tight font-sans mt-0.5">
              Learning Next
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Technologies, paradigms, and architectures I am actively researching and building with.
            </p>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-purple-light text-brand-purple">
            2026 Focus
          </span>
        </div>

        {/* Goals List */}
        <div className="space-y-2.5 pt-2">
          {LEARNING_NEXT.map((goal) => (
            <div
              key={goal.id}
              className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/90 border border-neutral-200/60 shadow-xs hover:border-purple-200 transition-colors"
            >
              <div className="flex items-center gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-brand-purple shrink-0" />
                <span className="text-xs font-medium text-text-primary">{goal.title}</span>
              </div>
              <span
                className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md shrink-0 ${
                  goal.status === 'in-progress'
                    ? 'bg-pastel-peach-bg text-pastel-peach-text'
                    : 'bg-neutral-100 text-text-muted'
                }`}
              >
                {goal.status === 'in-progress' ? 'Active' : 'Planned'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quote snippet */}
      <div className="mt-4 pt-3 border-t border-purple-100/60 flex items-center justify-between text-xs">
        <span className="font-caveat text-sm text-text-secondary font-bold">
          “Stay curious. Never stop building.”
        </span>
        <span className="text-[11px] text-text-muted">— Atharv</span>
      </div>
    </Card>
  );
};
