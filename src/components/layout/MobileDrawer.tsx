'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, Search } from 'lucide-react';
import { DESKTOP_NAV_ITEMS } from '@/config/navigation';
import { IconResolver } from '@/components/common/IconResolver';
import { IconButton } from '@/components/common/IconButton';
import { caveat } from '@/lib/fonts';
import { useUIStore } from '@/store/useUIStore';

export const MobileDrawer: React.FC = () => {
  const pathname = usePathname();
  const isMobileDrawerOpen = useUIStore((state) => state.isMobileDrawerOpen);
  const closeMobileDrawer = useUIStore((state) => state.closeMobileDrawer);
  const openSearch = useUIStore((state) => state.openSearch);

  // Lock Body Scroll when Drawer is Open
  React.useEffect(() => {
    if (isMobileDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileDrawerOpen]);

  if (!isMobileDrawerOpen) return null;

  const handleOpenSearchFromDrawer = () => {
    closeMobileDrawer();
    openSearch();
  };

  return (
    <div className="lg:hidden fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={closeMobileDrawer}
      />

      {/* Drawer Panel */}
      <aside className="relative flex flex-col w-72 max-w-[80vw] h-full bg-app-sidebar border-r border-neutral-200 p-5 justify-between shadow-2xl z-10 animate-in slide-in-from-left duration-200">
        <div className="flex flex-col gap-5">
          {/* Top Row: Logo & Close */}
          <div className="flex items-center justify-between">
            <Link href="/" onClick={closeMobileDrawer} className="flex items-center gap-1">
              <span className="font-playful text-2xl font-bold text-text-primary tracking-normal">
                Atharv
              </span>
              <span className="text-brand-purple text-lg">✨</span>
            </Link>
            <IconButton
              icon={<X className="w-5 h-5 text-text-primary" />}
              ariaLabel="Close menu"
              variant="ghost"
              size="sm"
              onClick={closeMobileDrawer}
            />
          </div>

          {/* Quick Mobile Search Button */}
          <button
            type="button"
            onClick={handleOpenSearchFromDrawer}
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200/80 text-text-muted hover:text-text-primary text-sm font-medium transition-all shadow-xs text-left"
          >
            <Search className="w-4 h-4 text-brand-purple shrink-0" />
            <span>Search portfolio...</span>
          </button>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Drawer Navigation">
            {DESKTOP_NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={closeMobileDrawer}
                  className={`flex items-center gap-3 px-3.5 py-3 rounded-xl font-medium text-sm transition-all ${
                    isActive
                      ? 'bg-brand-purple-light text-brand-purple font-semibold'
                      : 'text-text-secondary hover:bg-black/5'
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

        {/* Footer Note */}
        <div className="text-xs text-text-muted text-center py-2 border-t border-neutral-200/60">
          Atharv Vyas Portfolio © 2026
        </div>
      </aside>
    </div>
  );
};
