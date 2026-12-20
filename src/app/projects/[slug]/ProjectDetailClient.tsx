'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Project } from '@/types';
import { ProjectDetailHeader } from '@/components/project-detail/ProjectDetailHeader';
import { ProjectDetailHero } from '@/components/project-detail/ProjectDetailHero';
import { ProjectDetailVisualBanner } from '@/components/project-detail/ProjectDetailVisualBanner';
import { ProjectSubNav } from '@/components/project-detail/ProjectSubNav';
import { ProjectFeaturesGrid } from '@/components/project-detail/ProjectFeaturesGrid';
import { ProjectScreenshotsGallery } from '@/components/project-detail/ProjectScreenshotsGallery';
import { ProjectSidebarMeta } from '@/components/project-detail/ProjectSidebarMeta';
import { ProjectQuoteCard } from '@/components/project-detail/ProjectQuoteCard';
import { ProjectTechStackGrid } from '@/components/project-detail/ProjectTechStackGrid';
import { ProjectRelatedProjects } from '@/components/project-detail/ProjectRelatedProjects';
import { ProjectAskAIBanner } from '@/components/project-detail/ProjectAskAIBanner';
import { gsap, MOTION_TOKENS, prefersReducedMotion } from '@/lib/animations/gsap';

export interface ProjectDetailClientProps {
  project: Project;
}

export const ProjectDetailClient: React.FC<ProjectDetailClientProps> = ({ project }) => {
  const [activeTab, setActiveTab] = useState('Overview');
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !pageRef.current) return;

    const ctx = gsap.context(() => {
      // Hero Entrance Timeline
      gsap.from('.detail-hero-block', {
        opacity: 0,
        y: 20,
        duration: MOTION_TOKENS.duration.normal,
        ease: MOTION_TOKENS.ease.smooth,
      });

      // Visual Banner Scale Reveal
      gsap.from('.detail-banner-block', {
        opacity: 0,
        scale: 0.96,
        duration: MOTION_TOKENS.duration.normal,
        delay: 0.1,
        ease: MOTION_TOKENS.ease.smooth,
      });

      // Sidebar Cards Stagger
      gsap.from('.detail-sidebar-block', {
        opacity: 0,
        x: 16,
        duration: MOTION_TOKENS.duration.normal,
        stagger: 0.08,
        delay: 0.15,
        ease: MOTION_TOKENS.ease.smooth,
      });
    }, pageRef);

    return () => ctx.revert();
  }, [project]);

  return (
    <div ref={pageRef} className="flex flex-col gap-6 py-2">
      {/* Top Header & Breadcrumbs */}
      <ProjectDetailHeader
        projectTitle={project.title}
        projectCategory={project.category}
      />

      {/* Main Grid: 8 cols main / 4 cols sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Main Column */}
        <div className="lg:col-span-8 flex flex-col gap-4 min-w-0">
          {/* Hero Section */}
          <div className="detail-hero-block">
            <ProjectDetailHero project={project} />
          </div>

          {/* Visual Banner */}
          <div className="detail-banner-block">
            <ProjectDetailVisualBanner project={project} />
          </div>

          {/* In-Page Sub Navigation Tabs */}
          <ProjectSubNav activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Section: Features */}
          <ProjectFeaturesGrid features={project.features} />

          {/* Section: Screenshots */}
          <ProjectScreenshotsGallery
            screenshots={project.screenshots}
            projectTitle={project.title}
          />
        </div>

        {/* Right Sidebar Column */}
        <div className="lg:col-span-4 flex flex-col gap-5 sticky top-20">
          {/* Sidebar Meta */}
          <div className="detail-sidebar-block">
            <ProjectSidebarMeta
              year={project.year}
              projectType={project.projectType}
              category={project.category}
              liveUrl={project.liveUrl}
            />
          </div>

          {/* Quote Motto */}
          {project.quote && (
            <div className="detail-sidebar-block">
              <ProjectQuoteCard quote={project.quote} />
            </div>
          )}

          {/* Tech Stack Icons Grid */}
          <div className="detail-sidebar-block">
            <ProjectTechStackGrid techStack={project.techStack} />
          </div>

          {/* Related Projects */}
          <div className="detail-sidebar-block">
            <ProjectRelatedProjects
              currentSlug={project.slug}
              relatedSlugs={project.relatedProjectSlugs}
            />
          </div>

          {/* Ask AI Banner */}
          <div className="detail-sidebar-block">
            <ProjectAskAIBanner projectTitle={project.title} />
          </div>
        </div>
      </div>
    </div>
  );
};
