'use client';

import React from 'react';
import { Badge } from '@/components/common/Badge';

export const ConnectHeader: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-neutral-200/60">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge label="LET'S CONNECT" variant="purple" size="sm" />
          <span className="text-xs font-mono text-text-muted">Open to Opportunities</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight font-sans">
          Let&apos;s Build Something Amazing Together <span className="text-brand-purple font-caveat text-4xl sm:text-5xl font-bold">✨</span>
        </h1>
        <p className="text-sm sm:text-base text-text-secondary max-w-2xl font-sans">
          I&apos;m always open to exciting engineering roles, collaborations, freelance projects, or just a good conversation about software and product ideas.
        </p>
      </div>

      <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-pastel-purple-light border border-purple-200/80 rounded-2xl rotate-1 shadow-xs">
        <span className="text-base">🤝</span>
        <span className="font-caveat text-lg font-bold text-brand-purple leading-none">
          Same Page? Let&apos;s Go!
        </span>
      </div>
    </div>
  );
};
