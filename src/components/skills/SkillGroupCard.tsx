'use client';

import React from 'react';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { SkillCategoryGroup } from '@/data/skillsData';

interface SkillGroupCardProps {
  category: SkillCategoryGroup;
}

const colorMap = {
  purple: {
    badge: 'purple' as const,
    barFill: 'bg-[#7C3AED]',
    barTrack: 'bg-purple-100/70',
    dot: 'bg-[#7C3AED]',
  },
  green: {
    badge: 'green' as const,
    barFill: 'bg-[#1E8E3E]',
    barTrack: 'bg-emerald-100/70',
    dot: 'bg-[#1E8E3E]',
  },
  peach: {
    badge: 'peach' as const,
    barFill: 'bg-[#FB8C00]',
    barTrack: 'bg-amber-100/70',
    dot: 'bg-[#FB8C00]',
  },
  red: {
    badge: 'red' as const,
    barFill: 'bg-[#E53935]',
    barTrack: 'bg-rose-100/70',
    dot: 'bg-[#E53935]',
  },
  blue: {
    badge: 'blue' as const,
    barFill: 'bg-[#1A73E8]',
    barTrack: 'bg-blue-100/70',
    dot: 'bg-[#1A73E8]',
  },
};

export const SkillGroupCard: React.FC<SkillGroupCardProps> = ({ category }) => {
  const scheme = colorMap[category.colorVariant] || colorMap.purple;

  return (
    <Card variant="default" padding="md" radius="xl" className="skill-group-card flex flex-col justify-between h-full">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-text-primary tracking-tight font-sans">
              {category.categoryTitle}
            </h3>
            <p className="text-xs text-text-secondary mt-0.5 line-clamp-2">
              {category.description}
            </p>
          </div>
          <Badge label={category.proficiencyScore} variant={scheme.badge} size="sm" />
        </div>

        {/* Skill Bars List */}
        <div className="space-y-3 pt-2">
          {category.skills.map((skill) => (
            <div key={skill.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 font-medium text-text-primary">
                  <span className={`w-1.5 h-1.5 rounded-full ${scheme.dot}`} />
                  <span>{skill.name}</span>
                </div>
                <span className="font-mono text-[11px] text-text-muted font-semibold">
                  {skill.percentage}%
                </span>
              </div>
              {/* Progress bar container */}
              <div className={`w-full h-2 rounded-full overflow-hidden ${scheme.barTrack}`}>
                <div
                  className={`h-full rounded-full transition-all duration-1000 ease-out ${scheme.barFill}`}
                  style={{ width: `${skill.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
