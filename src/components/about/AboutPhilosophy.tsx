'use client';

import React from 'react';
import { Card } from '@/components/common/Card';
import { Layers, HeartHandshake, Compass, Zap } from 'lucide-react';

const PRINCIPLES = [
  {
    title: 'Product-First Engineering',
    tagline: 'Code is a means, not the end',
    description:
      'I don’t write code just for the sake of writing code. Every function, schema, and API route exists to solve a real human problem and deliver tangible value.',
    icon: <Zap className="w-5 h-5 text-amber-500" />,
    bg: 'bg-amber-50/70',
    border: 'border-amber-200/60',
  },
  {
    title: 'Tactility & Aesthetic Craft',
    tagline: 'Delight in the micro-details',
    description:
      'From 60fps animations and sound typography to satisfying tactile buttons and responsive layouts, craft creates trust and emotional connection.',
    icon: <HeartHandshake className="w-5 h-5 text-rose-500" />,
    bg: 'bg-rose-50/70',
    border: 'border-rose-200/60',
  },
  {
    title: 'High Agency & Ownership',
    tagline: 'From zero to shipped',
    description:
      'I take full ownership from initial whiteboard concept to deployment, monitoring, and iteration. If there is a bottleneck, I learn whatever is necessary to remove it.',
    icon: <Compass className="w-5 h-5 text-brand-purple" />,
    bg: 'bg-purple-50/70',
    border: 'border-purple-200/60',
  },
  {
    title: 'Relentless Curiosity',
    tagline: 'Never stop learning',
    description:
      'The modern web and AI space move at lightning speed. Constantly experimenting with autonomous agents, modern tools, and system architectures keeps my skills sharp.',
    icon: <Layers className="w-5 h-5 text-emerald-600" />,
    bg: 'bg-emerald-50/70',
    border: 'border-emerald-200/60',
  },
];

export const AboutPhilosophy: React.FC = () => {
  return (
    <div className="space-y-4 pt-2">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-extrabold text-text-primary tracking-tight font-sans">
            How I Think & Build
          </h3>
          <p className="text-xs sm:text-sm text-text-secondary mt-0.5">
            Core philosophies guiding my engineering craft and daily decisions.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PRINCIPLES.map((principle) => (
          <Card
            key={principle.title}
            variant="default"
            padding="md"
            radius="xl"
            className="hover:-translate-y-0.5 transition-all shadow-card"
          >
            <div className="flex items-start gap-3.5">
              <div className={`p-2.5 rounded-2xl ${principle.bg} border ${principle.border} shrink-0`}>
                {principle.icon}
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-text-primary font-sans">
                  {principle.title}
                </h4>
                <p className="text-xs font-semibold text-brand-purple font-mono">
                  {principle.tagline}
                </p>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed pt-1">
                  {principle.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
