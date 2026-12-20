'use client';

import React from 'react';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { InterestItem } from '@/data/interestsData';
import { Sparkles, Rocket, Coffee, Dumbbell, Headphones, Compass, Heart } from 'lucide-react';

interface InterestCardProps {
  interest: InterestItem;
}

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-5 h-5 text-brand-purple" />,
  Rocket: <Rocket className="w-5 h-5 text-emerald-600" />,
  Coffee: <Coffee className="w-5 h-5 text-amber-600" />,
  Dumbbell: <Dumbbell className="w-5 h-5 text-blue-600" />,
  Headphones: <Headphones className="w-5 h-5 text-rose-500" />,
  Compass: <Compass className="w-5 h-5 text-purple-600" />,
};

const bgMap = {
  purple: 'bg-purple-100/70 border-purple-200/60',
  green: 'bg-emerald-100/70 border-emerald-200/60',
  peach: 'bg-amber-100/70 border-amber-200/60',
  blue: 'bg-blue-100/70 border-blue-200/60',
  red: 'bg-rose-100/70 border-rose-200/60',
};

export const InterestCard: React.FC<InterestCardProps> = ({ interest }) => {
  const iconBoxClass = bgMap[interest.badgeVariant] || bgMap.purple;

  return (
    <Card
      variant="default"
      padding="md"
      radius="xl"
      className="interest-card flex flex-col justify-between h-full hover:-translate-y-1 transition-all duration-200 shadow-card"
    >
      <div className="space-y-3.5">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div className={`p-2.5 rounded-2xl ${iconBoxClass} border shrink-0`}>
            {iconMap[interest.icon] || <Sparkles className="w-5 h-5 text-brand-purple" />}
          </div>
          <Badge label={interest.category} variant={interest.badgeVariant} size="sm" />
        </div>

        {/* Title & Tagline */}
        <div>
          <h3 className="text-base sm:text-lg font-bold text-text-primary tracking-tight font-sans">
            {interest.title}
          </h3>
          <p className="text-xs font-semibold text-brand-purple font-mono mt-0.5">
            {interest.tagline}
          </p>
        </div>

        {/* Narrative Description */}
        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans">
          {interest.description}
        </p>
      </div>

      {/* Favorite Thing Highlight */}
      <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center gap-2 text-xs">
        <Heart className="w-3.5 h-3.5 text-rose-500 shrink-0 fill-rose-500/20" />
        <span className="text-text-muted font-medium">Favorite:</span>
        <span className="text-text-primary font-medium truncate">
          {interest.favoriteThing}
        </span>
      </div>
    </Card>
  );
};
