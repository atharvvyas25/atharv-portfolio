'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Avatar } from '@/components/common/Avatar';
import { caveat } from '@/lib/fonts';
import { PROFILE_DATA } from '@/data/profileData';
import { ArrowRight, Code2, GraduationCap, FileText, User, Sparkles } from 'lucide-react';
import { gsap, MOTION_TOKENS, prefersReducedMotion } from '@/lib/animations/gsap';

export const HomeHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Desktop Hero Animations
      gsap.from('.hero-badge', {
        opacity: 0,
        y: 10,
        duration: MOTION_TOKENS.duration.fast,
        ease: MOTION_TOKENS.ease.standard,
      });

      gsap.from('.hero-title', {
        opacity: 0,
        y: 15,
        duration: MOTION_TOKENS.duration.normal,
        delay: 0.1,
        ease: MOTION_TOKENS.ease.smooth,
      });

      gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 15,
        duration: MOTION_TOKENS.duration.normal,
        delay: 0.2,
        ease: MOTION_TOKENS.ease.smooth,
      });

      gsap.from('.hero-cta', {
        opacity: 0,
        y: 15,
        duration: MOTION_TOKENS.duration.normal,
        delay: 0.3,
        ease: MOTION_TOKENS.ease.smooth,
      });

      gsap.from('.hero-avatar-box', {
        opacity: 0,
        scale: 0.92,
        duration: MOTION_TOKENS.duration.slow,
        delay: 0.25,
        ease: MOTION_TOKENS.ease.emphasized,
      });

      gsap.from('.hero-annotation', {
        opacity: 0,
        scale: 0.85,
        rotation: -5,
        duration: MOTION_TOKENS.duration.normal,
        delay: 0.45,
        ease: MOTION_TOKENS.ease.emphasized,
      });

      // Mobile Quick Nav Stagger
      gsap.from('.mobile-nav-item', {
        opacity: 0,
        y: 12,
        duration: MOTION_TOKENS.duration.normal,
        stagger: MOTION_TOKENS.stagger.small,
        ease: MOTION_TOKENS.ease.smooth,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="flex flex-col gap-6">
      {/* DESKTOP HERO CONTAINER (≥ 1024px) */}
      <div className="hidden lg:block">
        <Card variant="default" padding="lg" className="relative overflow-hidden bg-white border-neutral-200/80 shadow-card">
          <div className="grid grid-cols-12 gap-8 items-center">
            {/* Left Column: Headline, Bio & CTAs */}
            <div className="col-span-7 flex flex-col gap-4">
              <div className="hero-badge inline-flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                  {PROFILE_DATA.headline}
                </span>
              </div>

              <h1 className={`hero-title font-playful text-5xl xl:text-6xl font-bold text-text-primary leading-tight tracking-normal`}>
                Hey, I&apos;m Atharv 👋
              </h1>

              <p className="hero-subtitle text-base text-text-secondary leading-relaxed max-w-lg">
                {PROFILE_DATA.subhead}
              </p>

              <div className="hero-cta flex items-center gap-3.5 mt-2">
                <Button href="/projects" variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />}>
                  View My Work
                </Button>
                <Button href="/about" variant="outline" size="lg">
                  More About Me
                </Button>
              </div>
            </div>

            {/* Right Column: 3D Character Avatar & Annotation */}
            <div className="col-span-5 relative flex flex-col items-center justify-center min-h-[260px] select-none">
              {/* Doodle Annotation Top Right */}
              <div className="hero-annotation absolute -top-2 right-4 transform rotate-3 z-10 hidden xl:flex items-center gap-1.5 bg-brand-purple-light/80 px-3 py-1.5 rounded-full border border-brand-purple/20">
                <span className={`${caveat.className} text-base font-bold text-brand-purple`}>
                  Same Person, Different Ideas
                </span>
                <Sparkles className="w-3.5 h-3.5 text-brand-purple" />
              </div>

              {/* Character Visual Container */}
              <div className="hero-avatar-box relative w-56 h-56 rounded-3xl bg-gradient-to-b from-amber-50/80 to-amber-100/40 border border-amber-200/60 p-4 flex flex-col items-center justify-center text-center shadow-inner group">
                <div className="w-24 h-24 rounded-full bg-brand-dark flex items-center justify-center text-white text-3xl font-bold mb-3 shadow-md group-hover:scale-105 transition-transform">
                  👨‍💻
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-xs font-bold text-text-primary bg-white px-2.5 py-0.5 rounded-full border border-neutral-200 shadow-2xs">
                    Atharv 3D Avatar
                  </span>
                  <span className={`${caveat.className} text-sm text-text-muted`}>
                    IDEAS • CODE • COFFEE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* MOBILE HERO CONTAINER (< 1024px) */}
      <div className="lg:hidden flex flex-col gap-4">
        {/* Mobile Header Title Block */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex flex-col">
            <h1 className="font-playful text-3xl sm:text-4xl font-bold text-text-primary flex items-center gap-2 tracking-normal">
              Hey, I&apos;m Atharv 👋
            </h1>
            <p className="text-xs font-medium text-text-muted mt-0.5">
              Full Stack Developer &amp; E-commerce Operations Manager
            </p>
          </div>
          <Avatar initials="A" size="lg" />
        </div>

        {/* Quick Nav Category Grid (2x2 Grid) */}
        <div className="grid grid-cols-4 gap-2.5">
          <Link
            href="/projects"
            className="mobile-nav-item flex flex-col items-center justify-center p-3 rounded-2xl bg-brand-purple-light hover:brightness-95 transition-all text-center border border-brand-purple/10 active:scale-95"
          >
            <div className="w-9 h-9 rounded-xl bg-white/80 flex items-center justify-center text-brand-purple mb-1.5 shadow-2xs">
              <Code2 className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-text-primary">Projects</span>
          </Link>

          <Link
            href="/skills"
            className="mobile-nav-item flex flex-col items-center justify-center p-3 rounded-2xl bg-pastel-peach-bg hover:brightness-95 transition-all text-center border border-amber-200/40 active:scale-95"
          >
            <div className="w-9 h-9 rounded-xl bg-white/80 flex items-center justify-center text-pastel-peach-text mb-1.5 shadow-2xs">
              <GraduationCap className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-text-primary">Skills</span>
          </Link>

          <Link
            href="/experience"
            className="mobile-nav-item flex flex-col items-center justify-center p-3 rounded-2xl bg-pastel-red-bg hover:brightness-95 transition-all text-center border border-red-200/40 active:scale-95"
          >
            <div className="w-9 h-9 rounded-xl bg-white/80 flex items-center justify-center text-pastel-red-text mb-1.5 shadow-2xs">
              <FileText className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-text-primary">Experience</span>
          </Link>

          <Link
            href="/about"
            className="mobile-nav-item flex flex-col items-center justify-center p-3 rounded-2xl bg-pastel-green-bg hover:brightness-95 transition-all text-center border border-emerald-200/40 active:scale-95"
          >
            <div className="w-9 h-9 rounded-xl bg-white/80 flex items-center justify-center text-pastel-green-text mb-1.5 shadow-2xs">
              <User className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-text-primary">About</span>
          </Link>
        </div>

        {/* Mobile Quote Banner */}
        <div className="bg-brand-purple-light/80 border border-brand-purple/20 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg text-brand-purple">“</span>
            <span className={`${caveat.className} text-base font-bold text-text-primary leading-tight`}>
              Turning ideas into real, useful products.
            </span>
          </div>
          <span className="text-emerald-600 text-lg shrink-0">🌿</span>
        </div>
      </div>
    </section>
  );
};
