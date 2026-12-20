'use client';

import React from 'react';
import { Card } from '@/components/common/Card';
import { Sparkles, MapPin, GraduationCap, Code2, Globe2, Coffee, Dumbbell } from 'lucide-react';

const QUICK_FACTS = [
  { icon: <MapPin className="w-4 h-4 text-rose-500" />, label: 'Location', value: 'Indore, MP, India (Open to Remote)' },
  { icon: <GraduationCap className="w-4 h-4 text-brand-purple" />, label: 'Education', value: 'BCA (2024) – Vishisht School of Mgt' },
  { icon: <Code2 className="w-4 h-4 text-emerald-600" />, label: 'Core Focus', value: 'Full Stack Dev & E-commerce Operations' },
  { icon: <Globe2 className="w-4 h-4 text-blue-500" />, label: 'Languages', value: 'English (Fluent), Hindi (Native)' },
  { icon: <Coffee className="w-4 h-4 text-amber-600" />, label: 'Coffee Habit', value: 'Medium roast pour-over & espresso (∞)' },
  { icon: <Dumbbell className="w-4 h-4 text-indigo-500" />, label: 'Downtime', value: 'Calisthenics, Lo-Fi music, indie hacking' },
];

export const AboutQuickFacts: React.FC = () => {
  return (
    <Card variant="default" padding="md" radius="xl" className="bg-gradient-to-br from-white to-neutral-50/50">
      <div className="space-y-3">
        <div className="flex items-center gap-2 border-b border-neutral-100 pb-2.5">
          <div className="p-1.5 rounded-lg bg-pastel-blue-bg text-pastel-blue-text">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-base font-bold text-text-primary font-sans">
              Quick Facts & Snapshot
            </h4>
            <p className="text-xs text-text-muted">A fast look at my background and setup</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
          {QUICK_FACTS.map((fact) => (
            <div
              key={fact.label}
              className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-neutral-200/60 shadow-xs"
            >
              <div className="p-1.5 rounded-lg bg-neutral-100/70 shrink-0 mt-0.5">
                {fact.icon}
              </div>
              <div>
                <span className="text-[11px] font-semibold text-text-muted uppercase tracking-wider block">
                  {fact.label}
                </span>
                <span className="text-xs font-medium text-text-primary block mt-0.5">
                  {fact.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
