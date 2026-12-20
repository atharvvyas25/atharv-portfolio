'use client';

import React from 'react';
import { SearchInput } from '@/components/common/SearchInput';
import { IconButton } from '@/components/common/IconButton';
import { Avatar } from '@/components/common/Avatar';
import { Bell, ChevronDown } from 'lucide-react';

export const Topbar: React.FC = () => {
  return (
    <header className="hidden lg:flex items-center justify-between h-16 px-8 bg-app-bg/80 backdrop-blur-md sticky top-0 z-20 w-full border-b border-neutral-200/40">
      {/* Global Search Input Trigger */}
      <div className="w-96">
        <SearchInput />
      </div>

      {/* Right Controls: Notifications & User Profile */}
      <div className="flex items-center gap-4">
        {/* Notification Icon Button */}
        <IconButton
          icon={<Bell className="w-4 h-4" />}
          ariaLabel="Notifications"
          variant="default"
          size="md"
          hasNotificationDot={true}
        />

        {/* User Profile Pill */}
        <button
          type="button"
          aria-label="User account menu"
          className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-full bg-white border border-neutral-200/80 shadow-xs hover:border-neutral-300 transition-all cursor-pointer"
        >
          <Avatar initials="A" size="sm" />
          <div className="flex flex-col text-left">
            <span className="text-[10px] leading-none text-text-muted font-medium">Good Morning,</span>
            <span className="font-playful text-sm font-bold text-text-primary leading-tight tracking-normal">Atharv</span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-text-muted ml-1" />
        </button>
      </div>
    </header>
  );
};
