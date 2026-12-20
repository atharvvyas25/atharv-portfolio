'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { MapPin, Briefcase, GraduationCap, ArrowRight, Mail } from 'lucide-react';

export const AboutHeroCard: React.FC = () => {
  return (
    <Card variant="default" padding="lg" radius="xl" className="about-hero-card">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Bio Narrative */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge label="FULL STACK DEVELOPER & E-COMMERCE OPS" variant="purple" size="sm" />
            <span className="flex items-center gap-1 text-xs text-text-muted font-medium">
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
              Indore, Madhya Pradesh, India
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight font-sans">
            I build digital products and scale e-commerce operations with engineering craft.
          </h2>

          <div className="space-y-3 text-sm sm:text-base text-text-secondary leading-relaxed font-sans">
            <p>
              I am a Full Stack Developer &amp; E-commerce Operations Manager from Indore with 2+ years of experience spanning digital product engineering, business operations, and brand scaling. At <strong>Fadiction Clothing Co.</strong>, I drive end-to-end e-commerce and logistics operations for the <strong>GiftEmotion</strong> brand.
            </p>
            <p>
              Simultaneously, I architect modern web applications with React, Next.js, TypeScript, and Node.js—from personal finance platforms like <strong>Ledgerly</strong> to AI companions like <strong>Repli</strong>. I hold a Bachelor of Computer Applications (BCA, 2024) from Vishisht School of Management, Indore, combining strong software foundations with practical commercial operations.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/connect"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-dark hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold shadow-xs transition-all"
            >
              <Mail className="w-4 h-4 text-brand-purple-light" />
              <span>Get in Touch</span>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-neutral-50 text-text-primary text-xs sm:text-sm font-semibold border border-neutral-300 shadow-xs transition-all"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 text-text-muted" />
            </Link>
          </div>
        </div>

        {/* Right Column: 3D Character Illustration */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center">
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-3xl bg-gradient-to-b from-purple-100/60 to-purple-50/20 p-4 border border-purple-200/50 shadow-sm flex items-center justify-center">
            <Image
              src="/assets/avatar/atharv-3d-character.png"
              alt="Atharv Vyas 3D Character Illustration"
              width={240}
              height={240}
              className="object-contain drop-shadow-md hover:scale-105 transition-transform duration-300"
              priority
            />
            {/* Doodle Caption */}
            <div className="absolute -bottom-3 px-3 py-1 bg-white border border-neutral-200 rounded-full shadow-xs text-center">
              <span className="font-caveat text-sm font-bold text-brand-purple">
                Same Person, Different Ideas ✨
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
