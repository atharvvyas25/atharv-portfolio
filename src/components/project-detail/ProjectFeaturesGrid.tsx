'use client';

import React from 'react';
import { ProjectFeature } from '@/types';
import { Card } from '@/components/common/Card';
import { IconResolver } from '@/components/common/IconResolver';

export interface ProjectFeaturesGridProps {
  features: ProjectFeature[];
}

export const ProjectFeaturesGrid: React.FC<ProjectFeaturesGridProps> = ({ features }) => {
  if (!features || features.length === 0) return null;

  const getColorVariant = (variant: ProjectFeature['colorVariant']) => {
    switch (variant) {
      case 'green':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'purple':
        return 'bg-indigo-100 text-indigo-700 border-indigo-200';
      case 'peach':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'red':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'blue':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-neutral-100 text-neutral-800 border-neutral-200';
    }
  };

  return (
    <div className="flex flex-col gap-4 py-4" id="features">
      <h2 className="text-xl font-bold text-text-primary tracking-tight">Key Features</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((feature) => (
          <Card
            key={feature.id}
            variant="default"
            padding="md"
            className="feature-card-item h-full flex flex-col gap-3 bg-white border border-neutral-200/80 rounded-2xl shadow-2xs hover:shadow-xs transition-shadow"
          >
            <div className={`w-10 h-10 rounded-xl ${getColorVariant(feature.colorVariant)} border flex items-center justify-center shrink-0`}>
              <IconResolver name={feature.iconName} className="w-5 h-5" />
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-bold text-text-primary">
                {feature.title}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
