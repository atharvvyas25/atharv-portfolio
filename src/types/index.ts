// Core Data Type Definitions for Atharv Portfolio

export interface Profile {
  name: string;
  headline: string;
  subhead: string;
  bio: string;
  avatarUrl: string;
  avatar3dUrl: string;
  location: string;
  experienceYears: number;
  projectsBuiltCount: number;
  skillsCount: number;
  coffeeCount: string;
  resumePdfUrl: string;
  socialLinks: SocialLink[];
  currentlyLearning: string[];
  openTo: OpenToOption[];
}

export interface SocialLink {
  platform: 'Email' | 'LinkedIn' | 'GitHub' | 'Instagram' | 'Telegram';
  label: string;
  value: string;
  url: string;
  iconName: string;
}

export interface OpenToOption {
  title: string;
  iconName: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  longDescription: string;
  appIconUrl: string;
  heroMockupUrl: string;
  category: 'Web Apps' | 'AI / ML' | 'E-commerce' | 'Personal' | 'Other' | 'Web App' | 'AI Powered' | 'Tools & Experiments';
  tags: string[];
  year: string;
  projectType: 'Personal Project' | 'Client Work' | 'Open Source';
  liveUrl?: string;
  githubUrl?: string;
  isFeatured: boolean;
  features: ProjectFeature[];
  screenshots: ProjectScreenshot[];
  techStack: TechStackItem[];
  quote?: {
    text: string;
    author: string;
  };
  relatedProjectSlugs: string[];
}

export interface ProjectFeature {
  id: string;
  title: string;
  description: string;
  iconName: string;
  colorVariant: 'green' | 'purple' | 'peach' | 'red' | 'blue';
}

export interface ProjectScreenshot {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface TechStackItem {
  name: string;
  iconName: string;
  category: 'frontend' | 'backend' | 'database' | 'styling' | 'ai' | 'tool';
}

export interface SkillCategoryGroup {
  id: string;
  categoryTitle: string;
  proficiencyScore: string;
  colorVariant: 'purple' | 'green' | 'orange' | 'pink' | 'blue';
  skills: SkillItem[];
}

export interface SkillItem {
  name: string;
  percentage: number;
  iconName?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyLogoUrl?: string;
  period: string;
  location: string;
  description: string;
  keyAchievements: string[];
  skillsUsed: string[];
}

export interface AIKnowledgeEntry {
  id: string;
  category: 'profile' | 'projects' | 'skills' | 'experience' | 'interests' | 'goals' | 'contact';
  keywords: string[];
  questionPattern: string;
  answerMarkdown: string;
  suggestedFollowups?: string[];
}
