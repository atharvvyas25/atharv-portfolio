'use client';

import React from 'react';
import { Card } from '@/components/common/Card';
import { SKILL_STATS } from '@/data/skillsData';
import { Code2, FolderGit2, Clock, Sparkles } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-5 h-5 text-brand-purple" />,
  FolderGit2: <FolderGit2 className="w-5 h-5 text-pastel-green-text" />,
  Clock: <Clock className="w-5 h-5 text-pastel-peach-text" />,
  Sparkles: <Sparkles className="w-5 h-5 text-pastel-blue-text" />,
};

export const SkillsStatsRow: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
      {SKILL_STATS.map((stat) => (
        <Card
          key={stat.label}
          variant="default"
          padding="sm"
          radius="lg"
          className="hover:-translate-y-0.5 transition-transform"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-app-subtle shrink-0">
              {iconMap[stat.icon] || <Sparkles className="w-5 h-5 text-brand-purple" />}
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold text-text-primary tracking-tight font-sans">
                {stat.value}
              </p>
              <p className="text-xs text-text-secondary font-medium font-sans mt-0.5">
                {stat.label}
              </p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
