'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { FEATURED_PROJECTS } from '@/data/projectsData';
import { ArrowUpRight, ArrowRight, Plus } from 'lucide-react';
import { IconResolver } from '@/components/common/IconResolver';
import { gsap, MOTION_TOKENS, prefersReducedMotion } from '@/lib/animations/gsap';

export const FeaturedProjects: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-card-item', {
        opacity: 0,
        y: 18,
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
    <section ref={containerRef} className="flex flex-col gap-4">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-text-primary">Featured Projects</h2>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-purple hover:underline"
        >
          <span>See All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Projects Grid Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FEATURED_PROJECTS.map((project) => (
          <Link key={project.id} href={`/projects/${project.slug}`} className="project-card-item">
            <Card
              variant="interactive"
              padding="md"
              className="h-full flex flex-col justify-between bg-white border-neutral-200/80 shadow-xs hover:border-neutral-300 group"
            >
              <div className="flex flex-col gap-3">
                {/* Header Row: Icon & Link Arrow */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-app-subtle flex items-center justify-center text-brand-purple group-hover:scale-105 transition-transform">
                    <IconResolver name="Folder" className="w-5 h-5 text-brand-purple" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-brand-purple group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                {/* Title & Description */}
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-bold text-text-primary group-hover:text-brand-purple transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-text-muted line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Bottom Tech Tags */}
              <div className="flex items-center gap-1.5 flex-wrap mt-4 pt-3 border-t border-neutral-100">
                {project.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} label={tag} variant="outline" size="sm" />
                ))}
              </div>
            </Card>
          </Link>
        ))}

        {/* More Projects Action Card */}
        <Link href="/projects" className="project-card-item">
          <Card
            variant="interactive"
            padding="md"
            className="h-full flex flex-col items-center justify-center text-center bg-app-subtle/60 border-dashed border-neutral-300 hover:border-brand-purple/50 group min-h-[160px]"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-text-muted group-hover:text-brand-purple group-hover:scale-110 transition-all shadow-xs mb-2">
              <Plus className="w-5 h-5" />
            </div>
            <span className="text-sm font-bold text-text-primary group-hover:text-brand-purple transition-colors">
              More Projects
            </span>
            <span className="text-xs text-text-muted mt-0.5">
              Exploring new ideas always...
            </span>
          </Card>
        </Link>
      </div>
    </section>
  );
};
