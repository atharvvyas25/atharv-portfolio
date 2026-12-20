export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Independent' | 'Academic';
  description: string;
  keyAchievements: string[];
  skillsUsed: string[];
  badgeVariant: 'purple' | 'green' | 'peach' | 'blue';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  grade?: string;
  highlights: string[];
}

export interface MilestoneItem {
  year: string;
  title: string;
  description: string;
  tag: string;
}

export const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'E-commerce & Operations Manager',
    company: 'Fadiction Clothing Co. (GiftEmotion)',
    period: '2023 – Present',
    location: 'Indore, MP, India',
    type: 'Full-time',
    badgeVariant: 'purple',
    description:
      'Managing end-to-end e-commerce brand operations, inventory supply chains, catalog optimizations, and digital product workflows, with primary operational leadership over the GiftEmotion personalized apparel brand.',
    keyAchievements: [
      'Spearheaded digital operations, store UX, and product fulfillment pipelines for GiftEmotion brand under Fadiction Clothing Co.',
      'Streamlined inventory and order fulfillment workflows, cutting turnaround times and improving dispatch accuracy.',
      'Designed high-converting e-commerce catalog structures, digital marketing funnels, and customer retention systems.',
      'Integrated e-commerce analytics to monitor conversion metrics, customer lifetime value, and logistics efficiency.',
    ],
    skillsUsed: ['E-commerce Operations', 'Shopify & Liquid', 'Inventory Management', 'Digital Marketing', 'Data Analytics', 'Customer Experience'],
  },
  {
    id: 'exp-2',
    role: 'Independent Developer & Project Builder',
    company: 'Independent Products & Ventures',
    period: '2022 – Present',
    location: 'Indore, India • Remote',
    type: 'Independent',
    badgeVariant: 'green',
    description:
      'Architecting, designing, and launching digital products and web applications. Blending modern full-stack web engineering with business acumen to build intuitive, high-performance digital solutions.',
    keyAchievements: [
      'Engineered and launched 6+ full-stack web products including Ledgerly (personal finance tracker) and Repli (AI fitness companion).',
      'Built reactive, modular user interfaces with Next.js 14, React 18, and Tailwind CSS achieving sub-second page loads and Lighthouse scores > 95.',
      'Designed scalable REST APIs and flexible MongoDB document schemas with robust validation.',
      'Implemented custom conversational AI architectures with context injection, streaming completions, and graceful fallbacks.',
    ],
    skillsUsed: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'GenAI'],
  },
  {
    id: 'exp-3',
    role: 'Frontend Developer & Technical Associate',
    company: 'Project Collaborations & Freelance',
    period: '2022 – 2023',
    location: 'Indore, India',
    type: 'Contract',
    badgeVariant: 'peach',
    description:
      'Developed responsive client web portals, conversion-focused landing pages, and interactive component libraries.',
    keyAchievements: [
      'Translated high-fidelity Figma designs into pixel-perfect, accessible React components with clean component architecture.',
      'Optimized client bundle sizes and web asset pipelines, reducing average page load times by over 35%.',
      'Ensured WCAG 2.1 AA accessibility compliance across interactive form components and store checkout flows.',
    ],
    skillsUsed: ['JavaScript (ES6+)', 'React.js', 'Tailwind CSS', 'Figma to Code', 'Git', 'REST APIs'],
  },
];

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Vishisht School of Management, Indore',
    period: '2021 – 2024',
    location: 'Indore, MP, India',
    grade: 'Graduated Class of 2024',
    highlights: [
      'Core Coursework: Database Management Systems, Web Development, Object-Oriented Programming, Computer Networks, Software Engineering, Business Information Systems.',
      'Academic Focus: Software engineering methodologies, business application workflows, and full-stack product development.',
    ],
  },
];

export const CAREER_MILESTONES: MilestoneItem[] = [
  {
    year: '2026',
    title: 'Product-Grade Portfolio & AI Integration',
    description: 'Released Atharv Portfolio featuring tactile UI design, Fuse.js search, and Atharv AI companion.',
    tag: 'Product Launch',
  },
  {
    year: '2024',
    title: 'Bachelor of Computer Applications (BCA) Graduated',
    description: 'Graduated from Vishisht School of Management, Indore with computer applications and software foundation.',
    tag: 'Education',
  },
  {
    year: '2023',
    title: 'E-commerce & Operations Manager at Fadiction Clothing Co.',
    description: 'Led operations for GiftEmotion brand, streamlining catalog, fulfillment, and digital store workflows.',
    tag: 'Career Role',
  },
  {
    year: '2022',
    title: 'First Full-Stack SaaS Shipped',
    description: 'Architected and deployed Ledgerly, serving users with personal finance tracking and visual analytics.',
    tag: 'Milestone',
  },
];
