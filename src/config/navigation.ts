export interface NavItem {
  id: string;
  label: string;
  href: string;
  iconName: 'Home' | 'Folder' | 'BarChart3' | 'FileText' | 'User' | 'Heart' | 'MessageSquare' | 'Sparkles';
  badge?: string;
  isExternal?: boolean;
}

export const DESKTOP_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/', iconName: 'Home' },
  { id: 'projects', label: 'Projects', href: '/projects', iconName: 'Folder' },
  { id: 'skills', label: 'Skills', href: '/skills', iconName: 'BarChart3' },
  { id: 'experience', label: 'Experience', href: '/experience', iconName: 'FileText' },
  { id: 'about', label: 'About', href: '/about', iconName: 'User' },
  { id: 'interests', label: 'Interests', href: '/interests', iconName: 'Heart' },
  { id: 'ai-chat', label: 'AI Chat', href: '/ai-chat', iconName: 'MessageSquare' },
];

export const MOBILE_BOTTOM_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/', iconName: 'Home' },
  { id: 'projects', label: 'Projects', href: '/projects', iconName: 'Folder' },
  { id: 'skills', label: 'Skills', href: '/skills', iconName: 'BarChart3' },
  { id: 'chat', label: 'Chat', href: '/ai-chat', iconName: 'MessageSquare' },
  { id: 'profile', label: 'Profile', href: '/connect', iconName: 'User' },
];
