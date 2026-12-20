export interface SkillItem {
  name: string;
  percentage: number;
  iconName?: string;
}

export interface SkillCategoryGroup {
  id: string;
  categoryTitle: string;
  categoryType: 'tech' | 'tools' | 'other' | 'soft';
  proficiencyScore: string;
  colorVariant: 'purple' | 'green' | 'peach' | 'red' | 'blue';
  description: string;
  skills: SkillItem[];
}

export interface LearningGoal {
  id: string;
  title: string;
  status: 'in-progress' | 'planned';
}

export interface SkillStat {
  value: string;
  label: string;
  icon: string;
}

export const SKILL_STATS: SkillStat[] = [
  { value: '10+', label: 'Technical Skills', icon: 'Code2' },
  { value: '6+', label: 'Projects Built', icon: 'FolderGit2' },
  { value: '2+ Years', label: 'E-com & Dev Experience', icon: 'Clock' },
  { value: 'Always', label: 'Learning & Improving', icon: 'Sparkles' },
];

export const SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    id: 'frontend',
    categoryTitle: 'Frontend Development',
    categoryType: 'tech',
    proficiencyScore: '90%',
    colorVariant: 'purple',
    description: 'Crafting responsive, pixel-perfect, accessible, and tactile web interfaces.',
    skills: [
      { name: 'React.js', percentage: 90 },
      { name: 'Next.js', percentage: 85 },
      { name: 'JavaScript (ES6+)', percentage: 85 },
      { name: 'TypeScript', percentage: 80 },
      { name: 'HTML5 & Semantic Markup', percentage: 90 },
      { name: 'CSS3 & Modern Layouts', percentage: 85 },
      { name: 'Tailwind CSS', percentage: 90 },
    ],
  },
  {
    id: 'backend',
    categoryTitle: 'Backend Development',
    categoryType: 'tech',
    proficiencyScore: '80%',
    colorVariant: 'green',
    description: 'Engineering robust server APIs, microservices, and database models.',
    skills: [
      { name: 'Node.js', percentage: 85 },
      { name: 'Express.js', percentage: 80 },
      { name: 'MongoDB & Mongoose', percentage: 80 },
      { name: 'RESTful API Architecture', percentage: 85 },
      { name: 'Python', percentage: 70 },
      { name: 'MySQL / Relational DBs', percentage: 70 },
    ],
  },
  {
    id: 'tools',
    categoryTitle: 'Tools & Platforms',
    categoryType: 'tools',
    proficiencyScore: '75%',
    colorVariant: 'peach',
    description: 'Daily developer tooling, version control, UI design, and cloud deployments.',
    skills: [
      { name: 'Git & GitHub', percentage: 85 },
      { name: 'VS Code', percentage: 90 },
      { name: 'Figma to Code', percentage: 75 },
      { name: 'Postman & API Testing', percentage: 70 },
      { name: 'Vercel / Netlify Deployment', percentage: 75 },
      { name: 'Linux Terminal & CLI', percentage: 65 },
    ],
  },
  {
    id: 'other',
    categoryTitle: 'Other Technical Skills',
    categoryType: 'other',
    proficiencyScore: '70%',
    colorVariant: 'red',
    description: 'Algorithmic foundations, system engineering, and emerging AI technologies.',
    skills: [
      { name: 'Generative AI & LLM APIs', percentage: 75 },
      { name: 'System Design Fundamentals', percentage: 65 },
      { name: 'Data Structures & Algorithms (C++)', percentage: 70 },
      { name: 'Cloud Basics (AWS)', percentage: 60 },
      { name: 'Linux Shell & Environment', percentage: 60 },
    ],
  },
  {
    id: 'soft-skills',
    categoryTitle: 'Soft Skills & Mindset',
    categoryType: 'soft',
    proficiencyScore: '85%',
    colorVariant: 'blue',
    description: 'Collaboration, product thinking, communication, and high agency problem solving.',
    skills: [
      { name: 'Problem Solving & Agency', percentage: 90 },
      { name: 'Product Mindset & UX Empathy', percentage: 85 },
      { name: 'Clear Technical Communication', percentage: 80 },
      { name: 'Time Management & Focus', percentage: 85 },
      { name: 'Adaptability & Continuous Learning', percentage: 90 },
    ],
  },
];

export const LEARNING_NEXT: LearningGoal[] = [
  { id: '1', title: 'Advanced Scalable System Design & Architecture', status: 'in-progress' },
  { id: '2', title: 'DevOps, Docker Containers & CI/CD Pipelines', status: 'in-progress' },
  { id: '3', title: 'Cloud Infrastructure Deep Dive (AWS Solutions)', status: 'planned' },
  { id: '4', title: 'Multi-Agent AI Systems & Tool Use Architectures', status: 'in-progress' },
  { id: '5', title: 'Building End-to-End Scalable Micro-SaaS Products', status: 'planned' },
];

export const SKILL_FILTER_TABS = [
  { id: 'all', label: 'All Skills' },
  { id: 'tech', label: 'Tech Skills' },
  { id: 'tools', label: 'Tools' },
  { id: 'other', label: 'Other Skills' },
  { id: 'soft', label: 'Soft Skills' },
] as const;

export type SkillFilterType = (typeof SKILL_FILTER_TABS)[number]['id'];
