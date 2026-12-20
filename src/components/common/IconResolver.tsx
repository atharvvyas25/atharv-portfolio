import React from 'react';
import {
  Home,
  Folder,
  BarChart3,
  FileText,
  User,
  Heart,
  MessageSquare,
  Sparkles,
  Settings,
  Bell,
  ChevronDown,
  Menu,
  X,
  Search,
  ExternalLink,
  ArrowRight,
  Code2,
  GraduationCap,
  Briefcase,
} from 'lucide-react';

export interface IconResolverProps {
  name: string;
  className?: string;
}

export const IconResolver: React.FC<IconResolverProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'Home':
      return <Home className={className} />;
    case 'Folder':
      return <Folder className={className} />;
    case 'BarChart3':
      return <BarChart3 className={className} />;
    case 'FileText':
      return <FileText className={className} />;
    case 'User':
      return <User className={className} />;
    case 'Heart':
      return <Heart className={className} />;
    case 'MessageSquare':
      return <MessageSquare className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Settings':
      return <Settings className={className} />;
    case 'Bell':
      return <Bell className={className} />;
    case 'ChevronDown':
      return <ChevronDown className={className} />;
    case 'Menu':
      return <Menu className={className} />;
    case 'X':
      return <X className={className} />;
    case 'Search':
      return <Search className={className} />;
    case 'ExternalLink':
      return <ExternalLink className={className} />;
    case 'ArrowRight':
      return <ArrowRight className={className} />;
    case 'Code2':
      return <Code2 className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
    default:
      return <Sparkles className={className} />;
  }
};
