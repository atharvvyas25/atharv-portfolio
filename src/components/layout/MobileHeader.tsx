'use client';

import React from 'react';
import Link from 'next/link';
import { Menu, Bell, Search } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { Avatar } from '@/components/common/Avatar';
import { caveat } from '@/lib/fonts';
import { useUIStore } from '@/store/useUIStore';

export const MobileHeader: React.FC = () => {
  const toggleMobileDrawer = useUIStore((state) => state.toggleMobileDrawer);
  const openSearch = useUIStore((state) => state.openSearch);

  return (
    <header className="lg:hidden flex items-center justify-between h-14 px-4 bg-app-bg/90 backdrop-blur-md sticky top-0 z-30 w-full border-b border-neutral-200/50">
      {/* Left: Hamburger Menu Button */}
      <IconButton
        icon={<Menu className="w-5 h-5 text-text-primary" />}
        ariaLabel="Open navigation menu"
        variant="ghost"
        size="md"
        onClick={toggleMobileDrawer}
      />

      {/* Center: Brand Wordmark */}
      <Link href="/" className="flex items-center gap-1 group">
        <span className="font-playful text-2xl font-bold text-text-primary tracking-normal">
          Atharv
        </span>
        <span className="text-brand-purple text-lg">✨</span>
      </Link>

      {/* Right: Search, Notifications & Profile */}
      <div className="flex items-center gap-1 sm:gap-2">
        <IconButton
          icon={<Search className="w-4 h-4 text-text-primary" />}
          ariaLabel="Search portfolio"
          variant="ghost"
          size="sm"
          onClick={openSearch}
        />
        <IconButton
          icon={<Bell className="w-4 h-4 text-text-primary" />}
          ariaLabel="Notifications"
          variant="ghost"
          size="sm"
          hasNotificationDot={true}
        />
        <Link href="/connect" aria-label="Profile">
          <Avatar initials="A" size="sm" />
        </Link>
      </div>
    </header>
  );
};
