'use client';

import React from 'react';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { ExperienceItem as ExperienceItemType } from '@/data/experienceData';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';

interface TimelineItemProps {
  experience: ExperienceItemType;
  isLast?: boolean;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
  experience,
  isLast = false,
}) => {
  return (
    <div className="relative pl-6 sm:pl-8 group">
      {/* Vertical Timeline Stem */}
      {!isLast && (
        <div className="absolute left-[11px] sm:left-[15px] top-6 bottom-0 w-0.5 bg-neutral-200 group-hover:bg-brand-purple/40 transition-colors" />
      )}

      {/* Timeline Bullet Node */}
      <div className="absolute left-0 sm:left-1 top-2 w-6 h-6 rounded-full bg-white border-2 border-brand-purple flex items-center justify-center shadow-xs">
        <div className="w-2 h-2 rounded-full bg-brand-purple" />
      </div>

      {/* Content Card */}
      <Card
        variant="default"
        padding="md"
        radius="xl"
        className="timeline-card mb-6 hover:border-neutral-300 transition-all shadow-card"
      >
        <div className="space-y-4">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-100 pb-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg sm:text-xl font-bold text-text-primary tracking-tight font-sans">
                  {experience.role}
                </h3>
                <Badge
                  label={experience.type}
                  variant={experience.badgeVariant}
                  size="sm"
                />
              </div>
              <p className="text-sm font-semibold text-brand-purple mt-0.5">
                {experience.company}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-text-muted">
              <span className="flex items-center gap-1 font-mono">
                <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                {experience.period}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                {experience.location}
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            {experience.description}
          </p>

          {/* Key Achievements */}
          <div className="space-y-2 pt-1">
            <p className="text-xs font-bold text-text-primary uppercase tracking-wider">
              Key Deliverables & Impact:
            </p>
            <ul className="space-y-1.5">
              {experience.keyAchievements.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-text-secondary leading-normal"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Tags */}
          <div className="pt-2 flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-text-muted mr-1">Stack:</span>
            {experience.skillsUsed.map((skill) => (
              <span
                key={skill}
                className="text-xs px-2.5 py-0.5 rounded-md bg-app-subtle text-text-secondary font-mono border border-neutral-200/60"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};
