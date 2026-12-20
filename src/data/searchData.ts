export interface SearchItem {
  id: string;
  title: string;
  category: 'Project' | 'Skill' | 'Page' | 'Topic';
  description: string;
  href: string;
  iconName: string;
  keywords?: string[];
}

export const SEARCHABLE_ITEMS: SearchItem[] = [
  // Pages
  {
    id: 'page-home',
    title: 'Home Dashboard',
    category: 'Page',
    description: 'Overview showcase, summary stats, featured projects, and quick AI query prompts',
    href: '/',
    iconName: 'Home',
    keywords: ['overview', 'dashboard', 'intro', 'featured', 'stats', 'atharv'],
  },
  {
    id: 'page-projects',
    title: 'Projects Catalog',
    category: 'Page',
    description: 'Full portfolio catalog of web applications, AI companions, and digital tools',
    href: '/projects',
    iconName: 'Folder',
    keywords: ['apps', 'portfolio', 'products', 'work', 'code', 'software'],
  },
  {
    id: 'page-skills',
    title: 'Skills & Stack Visualizer',
    category: 'Page',
    description: 'Interactive matrix of tech proficiencies, backend/frontend stack, and soft skills',
    href: '/skills',
    iconName: 'BarChart3',
    keywords: ['skills', 'tech stack', 'react', 'node', 'tools', 'languages', 'resume'],
  },
  {
    id: 'page-experience',
    title: 'Experience Timeline',
    category: 'Page',
    description: 'Career journey, engineering deliverables, company milestones, and achievements',
    href: '/experience',
    iconName: 'FileText',
    keywords: ['work', 'jobs', 'roles', 'history', 'career', 'timeline'],
  },
  {
    id: 'page-about',
    title: 'About Atharv',
    category: 'Page',
    description: 'Personal bio, developer philosophy, background story, and product mindset',
    href: '/about',
    iconName: 'User',
    keywords: ['bio', 'background', 'philosophy', 'indore', 'profile', 'creator'],
  },
  {
    id: 'page-interests',
    title: 'Hobbies & Interests',
    category: 'Page',
    description: 'Personal side passions, coffee, travel, fitness, music, and business ideas',
    href: '/interests',
    iconName: 'Heart',
    keywords: ['hobbies', 'coffee', 'music', 'travel', 'fitness', 'passions'],
  },
  {
    id: 'page-ai-chat',
    title: 'Atharv AI Chat',
    category: 'Page',
    description: 'Interactive AI assistant to ask questions about Atharv in real time',
    href: '/ai-chat',
    iconName: 'MessageSquare',
    keywords: ['ai', 'chat', 'assistant', 'ask', 'bot', 'gemini', 'interactive'],
  },
  {
    id: 'page-connect',
    title: "Let's Connect",
    category: 'Page',
    description: 'Contact channels (Email, LinkedIn, GitHub, Instagram, Telegram)',
    href: '/connect',
    iconName: 'User',
    keywords: ['contact', 'email', 'linkedin', 'github', 'instagram', 'hire', 'freelance'],
  },

  // Projects
  {
    id: 'project-ledgerly',
    title: 'Ledgerly',
    category: 'Project',
    description: 'Personal finance tracker with privacy-focused spending insights and analytics',
    href: '/projects/ledgerly',
    iconName: 'Folder',
    keywords: ['finance', 'budget', 'expense', 'tracker', 'charts', 'react', 'node', 'mongodb'],
  },
  {
    id: 'project-repli',
    title: 'Repli AI',
    category: 'Project',
    description: 'AI-powered personal workout companion & fitness planner',
    href: '/projects/repli',
    iconName: 'Folder',
    keywords: ['fitness', 'workout', 'ai', 'planner', 'health', 'python', 'firebase', 'react'],
  },
  {
    id: 'project-giftemotion',
    title: 'GiftEmotion',
    category: 'Project',
    description: 'Personalized kids apparel & gifting platform built for custom e-commerce',
    href: '/projects/giftemotion',
    iconName: 'Folder',
    keywords: ['e-commerce', 'gifting', 'shopify', 'liquid', 'kids', 'apparel'],
  },
  {
    id: 'project-primestyle',
    title: 'PrimeStyle',
    category: 'Project',
    description: 'Modern curated fashion showcase with responsive filters and tactile animations',
    href: '/projects/primestyle',
    iconName: 'Folder',
    keywords: ['fashion', 'style', 'e-commerce', 'apparel', 'react', 'catalog'],
  },
  {
    id: 'project-portfolio',
    title: 'Portfolio Website',
    category: 'Project',
    description: 'Interactive tactile developer showcase with dual layout, Fuse.js search, and Atharv AI',
    href: '/projects/portfolio',
    iconName: 'Folder',
    keywords: ['portfolio', 'next.js', 'tailwind', 'gsap', 'fuse.js', 'ai'],
  },
  {
    id: 'project-ai-experiments',
    title: 'AI Experiments',
    category: 'Project',
    description: 'Autonomous tool-calling agents, multimodal LLM pipelines, and prompt engineering',
    href: '/projects/ai-experiments',
    iconName: 'Sparkles',
    keywords: ['ai', 'agents', 'gemini', 'openai', 'llm', 'experiments', 'rag'],
  },

  // Skills
  {
    id: 'skill-react',
    title: 'React.js & Next.js',
    category: 'Skill',
    description: 'Frontend Development (90% Proficiency) — Component architecture, SSG, Hooks, Tailwind',
    href: '/skills',
    iconName: 'BarChart3',
    keywords: ['react', 'next.js', 'frontend', 'javascript', 'typescript', 'jsx', 'ui'],
  },
  {
    id: 'skill-node',
    title: 'Node.js & Express.js',
    category: 'Skill',
    description: 'Backend Development (85% Proficiency) — REST APIs, authentication, middleware',
    href: '/skills',
    iconName: 'BarChart3',
    keywords: ['node', 'express', 'backend', 'api', 'javascript', 'server'],
  },
  {
    id: 'skill-genai',
    title: 'Generative AI & LLM Integration',
    category: 'Skill',
    description: 'Other Skills (75% Proficiency) — Gemini API, OpenAI API, Prompt Engineering, RAG',
    href: '/skills',
    iconName: 'Sparkles',
    keywords: ['ai', 'genai', 'llm', 'gemini', 'openai', 'prompts', 'embeddings'],
  },
  {
    id: 'skill-mongodb',
    title: 'MongoDB & Databases',
    category: 'Skill',
    description: 'Database Systems (80% Proficiency) — NoSQL data modeling, aggregations, queries',
    href: '/skills',
    iconName: 'BarChart3',
    keywords: ['mongodb', 'database', 'nosql', 'sql', 'mysql', 'backend'],
  },
  {
    id: 'skill-system-design',
    title: 'System Design & Architecture',
    category: 'Skill',
    description: 'Technical Architecture (65% Proficiency) — Scalable web applications, caching, APIs',
    href: '/skills',
    iconName: 'BarChart3',
    keywords: ['system design', 'architecture', 'scalability', 'performance'],
  },

  // Topics / FAQ
  {
    id: 'topic-freelance',
    title: 'Open for Freelance & Full-time Roles',
    category: 'Topic',
    description: 'Atharv is open to full-stack developer opportunities, contract work, and product collaborations',
    href: '/connect',
    iconName: 'Sparkles',
    keywords: ['freelance', 'hire', 'job', 'work', 'collaborate', 'contract', 'full-time'],
  },
  {
    id: 'topic-education',
    title: 'Education & Location',
    category: 'Topic',
    description: 'Based in Indore, MP, India — BCA (2024) Vishisht School of Management — 2+ years e-com & dev experience',
    href: '/about',
    iconName: 'User',
    keywords: ['education', 'indore', 'location', 'india', 'bca', 'vishisht', 'degree', 'background'],
  },
];

export const POPULAR_SEARCH_SUGGESTIONS = [
  'Ledgerly finance app',
  'React.js skills',
  'Repli AI fitness',
  'Atharv AI Chat',
  'Contact & Email',
  'Download Resume',
];
