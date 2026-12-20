# Data Model Specification — Atharv Portfolio

## 1. Overview
The data architecture decouples presentation logic from content. All portfolio content is defined using strongly-typed TypeScript interfaces and stored in immutably exported arrays and objects.

---

## 2. Core TypeScript Interfaces

```typescript
// 1. Profile Data Model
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
  coffeeCount: string; // e.g. "∞"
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

// 2. Project Data Model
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
  category: 'Web App' | 'AI Powered' | 'Mobile App' | 'E-commerce';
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

// 3. Skills Data Model
export interface SkillCategoryGroup {
  id: string;
  categoryTitle: string;
  proficiencyScore: string; // e.g. "90%"
  colorVariant: 'purple' | 'green' | 'orange' | 'pink' | 'blue';
  skills: SkillItem[];
}

export interface SkillItem {
  name: string;
  percentage: number;
  iconName?: string;
}

export interface LearningGoal {
  id: string;
  title: string;
  isCompleted: boolean;
}

// 4. Experience & Education Data Model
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

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  description?: string;
}

// 5. Interests & Hobbies Data Model
export interface InterestItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  imageUrl?: string;
}

// 6. AI Knowledge Base Data Model
export interface AIKnowledgeEntry {
  id: string;
  category: 'profile' | 'projects' | 'skills' | 'experience' | 'interests' | 'goals' | 'contact';
  keywords: string[];
  questionPattern: string;
  answerMarkdown: string;
  suggestedFollowups?: string[];
}
```
