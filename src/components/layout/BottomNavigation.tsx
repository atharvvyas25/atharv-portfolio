'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MOBILE_BOTTOM_NAV_ITEMS } from '@/config/navigation';
import { IconResolver } from '@/components/common/IconResolver';

export const BottomNavigation: React.FC = () => {
  const pathname = usePathname();

  return (
    <div className="lg:hidden fixed bottom-4 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Mobile Bottom Navigation"
        className="pointer-events-auto flex items-center justify-around w-full max-w-sm h-14 bg-white/95 backdrop-blur-md border border-neutral-200/90 rounded-full px-2 shadow-floating select-none"
      >
        {MOBILE_BOTTOM_NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all duration-200 ${
                isActive
                  ? 'bg-brand-purple-light text-brand-purple font-semibold'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              <IconResolver
                name={item.iconName}
                className={`w-4 h-4 ${isActive ? 'text-brand-purple' : 'text-text-muted'}`}
              />
              <span className="text-[10px] font-medium leading-none mt-1">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};
