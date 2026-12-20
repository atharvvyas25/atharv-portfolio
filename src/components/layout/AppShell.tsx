'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { MobileHeader } from './MobileHeader';
import { BottomNavigation } from './BottomNavigation';
import { MobileDrawer } from './MobileDrawer';
import { SearchModal } from '@/components/common/SearchModal';

export interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-app-bg text-text-primary antialiased selection:bg-brand-purple-light selection:text-brand-purple">
      {/* Desktop Persistent Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen pb-20 lg:pb-8">
        {/* Desktop Topbar */}
        <Topbar />

        {/* Mobile Top Header */}
        <MobileHeader />

        {/* Dynamic Page Content Region */}
        <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Floating Bottom Navigation */}
      <BottomNavigation />

      {/* Mobile Drawer Overlay */}
      <MobileDrawer />

      {/* Global Search Modal Overlay */}
      <SearchModal />
    </div>
  );
};
