'use client';

import React, { useEffect, useRef } from 'react';
import { Card } from '@/components/common/Card';
import { PROFILE_DATA } from '@/data/profileData';
import { Folder, Code2, BarChart3, Coffee } from 'lucide-react';
import { gsap, MOTION_TOKENS, prefersReducedMotion } from '@/lib/animations/gsap';

export const HomeStats: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.stat-card', {
        opacity: 0,
        y: 15,
        duration: MOTION_TOKENS.duration.normal,
        stagger: MOTION_TOKENS.stagger.small,
        ease: MOTION_TOKENS.ease.smooth,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 90%',
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    {
      id: 'projects',
      label: 'Projects',
      value: `${PROFILE_DATA.projectsBuiltCount}+`,
      icon: <Folder className="w-4 h-4 text-brand-purple" />,
      bgColor: 'bg-brand-purple-light',
    },
    {
      id: 'skills',
      label: 'Skills',
      value: `${PROFILE_DATA.skillsCount}+`,
      icon: <Code2 className="w-4 h-4 text-pastel-peach-text" />,
      bgColor: 'bg-pastel-peach-bg',
    },
    {
      id: 'experience',
      label: 'Experience',
      value: `${PROFILE_DATA.experienceYears}+ Years`,
      icon: <BarChart3 className="w-4 h-4 text-pastel-green-text" />,
      bgColor: 'bg-pastel-green-bg',
    },
    {
      id: 'coffee',
      label: 'Coffee',
      value: PROFILE_DATA.coffeeCount,
      icon: <Coffee className="w-4 h-4 text-amber-700" />,
      bgColor: 'bg-amber-100/70',
    },
  ];

  return (
    <section ref={containerRef} className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat) => (
        <Card
          key={stat.id}
          variant="default"
          padding="sm"
          className="stat-card flex items-center gap-3.5 bg-white border-neutral-200/80 shadow-xs hover:border-neutral-300 transition-all"
        >
          <div className={`w-10 h-10 rounded-xl ${stat.bgColor} flex items-center justify-center shrink-0`}>
            {stat.icon}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold text-text-muted leading-tight truncate">
              {stat.label}
            </span>
            <span className="text-base sm:text-lg font-bold text-text-primary leading-tight mt-0.5">
              {stat.value}
            </span>
          </div>
        </Card>
      ))}
    </section>
  );
};
