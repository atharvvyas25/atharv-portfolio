'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DESKTOP_NAV_ITEMS } from '@/config/navigation';
import { IconResolver } from '@/components/common/IconResolver';
import { caveat } from '@/lib/fonts';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-60 h-screen sticky top-0 bg-app-sidebar border-r border-neutral-200/60 px-4 py-6 justify-between select-none z-30 shrink-0">
      {/* Top Section: Brand & Nav */}
      <div className="flex flex-col gap-6">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-1.5 px-3 py-1 group">
          <span className="font-playful text-3xl font-bold text-text-primary tracking-normal group-hover:text-brand-purple transition-colors">
            Atharv
          </span>
          <span className="text-brand-purple text-xl group-hover:rotate-12 transition-transform">✨</span>
        </Link>

        {/* Primary Navigation List */}
        <nav className="flex flex-col gap-1" aria-label="Desktop Sidebar Navigation">
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-brand-purple-light text-brand-purple font-semibold shadow-xs'
                    : 'text-text-secondary hover:text-text-primary hover:bg-black/5'
                }`}
              >
                <IconResolver
                  name={item.iconName}
                  className={`w-4 h-4 ${isActive ? 'text-brand-purple' : 'text-text-muted'}`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: Branding Card & Settings */}
      <div className="flex flex-col gap-4">
        {/* Decorative Card */}
        <div className="bg-app-card border border-neutral-200/80 rounded-xl p-3.5 flex flex-col gap-2 shadow-card">
          <div className="flex items-center gap-2 text-emerald-600">
            <span className="text-lg">🌱</span>
            <span className={`${caveat.className} text-sm font-semibold text-text-primary`}>
              Let&apos;s build a better tomorrow.
            </span>
          </div>
          <p className="text-[11px] text-text-muted leading-tight">
            Designing and coding digital products with passion.
          </p>
        </div>

        {/* Settings Button */}
        <button
          type="button"
          aria-label="Settings"
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm text-text-secondary hover:text-text-primary hover:bg-black/5 transition-all text-left"
        >
          <IconResolver name="Settings" className="w-4 h-4 text-text-muted" />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
};
