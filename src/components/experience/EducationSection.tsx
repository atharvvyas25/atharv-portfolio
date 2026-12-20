'use client';

import React from 'react';
import { Card } from '@/components/common/Card';
import { EDUCATION_HISTORY, CAREER_MILESTONES } from '@/data/experienceData';
import { GraduationCap, Award, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const EducationSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
      {/* Education Card (2 cols) */}
      <div className="lg:col-span-2">
        <Card variant="default" padding="md" radius="xl" className="h-full">
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-neutral-100 pb-3">
              <div className="p-2 rounded-xl bg-purple-100/70 text-brand-purple">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-text-primary tracking-tight font-sans">
                  Education & Academic Foundation
                </h3>
                <p className="text-xs text-text-muted">
                  Computer Applications &amp; Software Foundation
                </p>
              </div>
            </div>

            {EDUCATION_HISTORY.map((edu) => (
              <div key={edu.id} className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h4 className="text-base font-bold text-text-primary">
                    {edu.degree}
                  </h4>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 self-start sm:self-auto">
                    {edu.grade}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-text-secondary font-medium">
                  <span className="text-brand-purple font-semibold">{edu.institution}</span>
                  <span className="flex items-center gap-1 font-mono text-text-muted">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.period}
                  </span>
                  <span className="flex items-center gap-1 text-text-muted">
                    <MapPin className="w-3.5 h-3.5" />
                    {edu.location}
                  </span>
                </div>

                <ul className="space-y-1.5 pt-1">
                  {edu.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-text-secondary">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-purple shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Key Milestones (1 col) */}
      <div className="lg:col-span-1">
        <Card variant="default" padding="md" radius="xl" className="h-full bg-gradient-to-br from-white to-purple-50/20">
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-neutral-100 pb-3">
              <div className="p-2 rounded-xl bg-pastel-peach-bg text-pastel-peach-text">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-text-primary tracking-tight font-sans">
                  Key Milestones
                </h3>
                <p className="text-xs text-text-muted">Path highlights</p>
              </div>
            </div>

            <div className="space-y-3">
              {CAREER_MILESTONES.map((m) => (
                <div key={m.year} className="p-2.5 rounded-xl bg-white border border-neutral-200/60 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold font-mono text-brand-purple">
                      {m.year}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-app-subtle text-text-secondary">
                      {m.tag}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-text-primary mt-1">
                    {m.title}
                  </h4>
                  <p className="text-[11px] text-text-secondary mt-0.5 leading-snug">
                    {m.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
