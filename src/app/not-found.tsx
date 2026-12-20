import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Home, ArrowRight, Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] py-12 text-center">
      <Card
        variant="default"
        padding="lg"
        radius="xl"
        className="max-w-md w-full flex flex-col items-center gap-5 shadow-card"
      >
        <div className="relative w-28 h-28 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-50 p-2 border border-purple-200 flex items-center justify-center">
          <Image
            src="/assets/avatar/atharv-3d-character.png"
            alt="Atharv Character"
            width={90}
            height={90}
            className="object-contain"
          />
        </div>

        <div className="space-y-1.5">
          <Badge label="404 — ROUTE NOT FOUND" variant="red" size="sm" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight font-sans">
            Lost in the Stack? <span className="text-pastel-red-text font-caveat text-3xl font-bold">✨</span>
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            The page you are looking for doesn&apos;t exist, was moved, or got lost in deployment.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full pt-1">
          <Link
            href="/"
            className="w-full sm:w-1/2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-brand-dark hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold transition-all shadow-xs"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/projects"
            className="w-full sm:w-1/2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-neutral-50 text-text-primary text-xs sm:text-sm font-semibold border border-neutral-300 transition-all shadow-xs"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4 text-text-muted" />
          </Link>
        </div>
      </Card>
    </div>
  );
}
