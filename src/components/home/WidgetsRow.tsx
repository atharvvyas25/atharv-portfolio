'use client';

import React, { useEffect, useRef } from 'react';
import { Card } from '@/components/common/Card';
import { caveat } from '@/lib/fonts';
import { PROFILE_DATA } from '@/data/profileData';
import { CheckCircle2, Users, Briefcase, MessageSquare, Sparkles } from 'lucide-react';
import { gsap, MOTION_TOKENS, prefersReducedMotion } from '@/lib/animations/gsap';

export const WidgetsRow: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.widget-card', {
        opacity: 0,
        y: 16,
        duration: MOTION_TOKENS.duration.normal,
        stagger: MOTION_TOKENS.stagger.medium,
        ease: MOTION_TOKENS.ease.smooth,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* 1. Quote Card */}
      <Card variant="default" padding="md" className="widget-card bg-brand-purple-light/70 border-brand-purple/20 flex flex-col justify-between shadow-xs">
        <div className="flex flex-col gap-2">
          <span className="text-2xl text-brand-purple font-serif font-bold">“</span>
          <p className={`${caveat.className} text-xl sm:text-2xl font-bold text-text-primary leading-tight`}>
            Good people build great things.
          </p>
        </div>
        <div className="flex items-center justify-end mt-4">
          <span className="text-xs font-semibold text-brand-purple">
            — Atharv
          </span>
        </div>
      </Card>

      {/* 2. Currently Learning Card */}
      <Card variant="default" padding="md" className="widget-card bg-white border-neutral-200/80 shadow-xs flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-text-primary">Currently Learning</h3>
          <Sparkles className="w-4 h-4 text-brand-purple" />
        </div>
        <ul className="flex flex-col gap-2.5">
          {PROFILE_DATA.currentlyLearning.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-xs font-medium text-text-secondary">
              <CheckCircle2 className="w-4 h-4 text-brand-purple shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* 3. Open To Card */}
      <Card variant="default" padding="md" className="widget-card bg-white border-neutral-200/80 shadow-xs flex flex-col justify-between gap-3">
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-bold text-text-primary">Open to</h3>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-pastel-green-bg border border-emerald-200/40">
              <Users className="w-4 h-4 text-pastel-green-text" />
              <span className="text-[10px] font-semibold text-text-primary leading-tight">
                Collaboration
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-pastel-peach-bg border border-amber-200/40">
              <Briefcase className="w-4 h-4 text-pastel-peach-text" />
              <span className="text-[10px] font-semibold text-text-primary leading-tight">
                Projects
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-pastel-blue-bg border border-blue-200/40">
              <MessageSquare className="w-4 h-4 text-pastel-blue-text" />
              <span className="text-[10px] font-semibold text-text-primary leading-tight">
                Conversations
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-neutral-100">
          <span className={`${caveat.className} text-sm font-bold text-text-muted`}>
            Ideas to Impact
          </span>
          <span className="text-xs text-brand-purple">⤵</span>
        </div>
      </Card>
    </section>
  );
};
