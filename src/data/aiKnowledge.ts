export interface AIKnowledgeEntry {
  id: string;
  category: 'profile' | 'projects' | 'skills' | 'experience' | 'interests' | 'goals' | 'contact' | 'education';
  keywords: string[];
  questionPatterns: string[];
  answerMarkdown: string;
  suggestedFollowups: string[];
}

export const AI_KNOWLEDGE_BASE: AIKnowledgeEntry[] = [
  {
    id: 'bio',
    category: 'profile',
    keywords: ['who', 'about', 'atharv', 'intro', 'background', 'story', 'tell me', 'summary', 'operations', 'ecommerce'],
    questionPatterns: ['who is atharv', 'tell me about atharv', 'what does atharv do', 'who are you'],
    answerMarkdown: `**Atharv Vyas** is a **Full Stack Developer & E-commerce Operations Manager** based in Indore, Madhya Pradesh, India.

He bridges technical software engineering with business & operational excellence:
- **Role:** Full Stack Developer & E-commerce Operations Manager at **Fadiction Clothing Co.** (managing the **GiftEmotion** brand operations).
- **Core Philosophy:** "Turning ideas into real, useful products."
- **Focus Areas:** Modern web applications (React, Next.js, Node.js), e-commerce workflows, logistics & inventory operations, and GenAI integrations.
- **Experience:** Over **2+ years** in e-commerce, business operations, and digital product development.
- **Education:** Bachelor of Computer Applications (BCA, 2024) from Vishisht School of Management, Indore.`,
    suggestedFollowups: [
      'What are Atharv’s main skills?',
      'Tell me about his projects',
      'What are his future goals?',
    ],
  },
  {
    id: 'skills',
    category: 'skills',
    keywords: ['skills', 'technologies', 'stack', 'tech', 'languages', 'frontend', 'backend', 'tools', 'react', 'node'],
    questionPatterns: ['what are his skills', 'what tech stack does he know', 'which technologies does he use', 'what skills does atharv have'],
    answerMarkdown: `Atharv possesses a strong, multi-disciplinary tech stack:

- **Frontend (90% proficiency):** React.js, Next.js 14, TypeScript, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, GSAP.
- **Backend & DBs (80% proficiency):** Node.js, Express.js, MongoDB & Mongoose, RESTful API architecture, Python, MySQL.
- **Tools & Workflow (75% proficiency):** Git & GitHub, VS Code, Figma-to-Code, Postman, Vercel, Linux / Bash.
- **Other Specialties:** Generative AI & LLM APIs, System Design, Data Structures & Algorithms (C++).
- **Soft Skills:** Problem-solving agency, product empathy, clear communication, and continuous learning.`,
    suggestedFollowups: [
      'Tell me about his frontend experience',
      'Does Atharv know backend development?',
      'What tools does he use daily?',
    ],
  },
  {
    id: 'projects',
    category: 'projects',
    keywords: ['projects', 'built', 'portfolio', 'work', 'showcase', 'apps', 'products'],
    questionPatterns: ['what projects has atharv built', 'tell me about his projects', 'what has he made', 'show me his work'],
    answerMarkdown: `Atharv has engineered and deployed **6+ featured digital products**:

1. **[Ledgerly](/projects/ledgerly)** — *Personal Finance Tracker & Analytics*
   - Built with React, Node.js, MongoDB, and interactive charts. Helps individuals track income, categorize expenses, and visualize financial growth.
2. **[Repli](/projects/repli)** — *AI-Powered Fitness & Workout Companion*
   - Personalized workout and meal planning leveraging GenAI algorithms and intuitive progress tracking.
3. **[GiftEmotion](/projects/giftemotion)** — *Custom Kids Apparel & Gifting Platform*
   - E-commerce and gifting interface designed for personalized family keepsakes and apparel customization.
4. **[PrimeStyle](/projects/primestyle)** — *Curated Modern Fashion Showcase*
   - High-fashion responsive web portal with smooth animations and dynamic catalog filtering.
5. **[Portfolio Website](/projects/portfolio)** — *Tactile Interactive Product Showcase*
   - Built with Next.js 14, Tailwind CSS, GSAP, Fuse.js search, and Atharv AI.
6. **[AI Experiments](/projects/ai-experiments)** — *Exploration into Autonomous Agents*
   - Sandbox testing LLM tool-calling, multi-modal workflows, and prompt engineering.`,
    suggestedFollowups: [
      'Tell me more about Ledgerly',
      'What is Repli?',
      'Can I visit live apps?',
    ],
  },
  {
    id: 'ledgerly',
    category: 'projects',
    keywords: ['ledgerly', 'finance', 'tracker', 'money', 'budget'],
    questionPatterns: ['what is ledgerly', 'tell me about ledgerly', 'how was ledgerly built'],
    answerMarkdown: `**Ledgerly** is one of Atharv's flagship personal projects:
- **Concept:** A clean, tactile personal finance dashboard that removes the friction from budgeting.
- **Key Features:** Income & expense tracking, multi-category budgeting, visual analytics graphs, secure state persistence, and responsive UI.
- **Tech Stack:** React, Node.js, Express, MongoDB, Tailwind CSS, Chart.js.
- **Case Study:** You can view the complete breakdown on the [Ledgerly Project Page](/projects/ledgerly).`,
    suggestedFollowups: [
      'What is Repli?',
      'What tech stack does he know?',
      'Is Ledgerly open source?',
    ],
  },
  {
    id: 'repli',
    category: 'projects',
    keywords: ['repli', 'fitness', 'workout', 'gym', 'health'],
    questionPatterns: ['what is repli', 'tell me about repli', 'what does repli do'],
    answerMarkdown: `**Repli** is an AI-powered fitness companion engineered by Atharv:
- **Concept:** Takes user fitness targets, available equipment, and schedule constraints to generate dynamic workout and meal plans.
- **Tech Stack:** Next.js, TypeScript, OpenAI/Gemini APIs, Tailwind CSS.
- **Case Study:** Explore details on the [Repli Project Page](/projects/repli).`,
    suggestedFollowups: [
      'Tell me about Ledgerly',
      'What other AI projects has he built?',
      'What are his core skills?',
    ],
  },
  {
    id: 'experience',
    category: 'experience',
    keywords: ['experience', 'work', 'career', 'job', 'roles', 'history', 'background', 'years', 'fadiction', 'giftemotion'],
    questionPatterns: ['what is his experience', 'how many years has atharv worked', 'where has he worked', 'tell me about his career'],
    answerMarkdown: `Atharv has **2+ years** of hands-on experience in e-commerce operations, business management, and digital product development:

- **E-commerce & Operations Manager — Fadiction Clothing Co. (2023 – Present):**
  - Managing end-to-end e-commerce operations, store UX, product catalog management, and fulfillment pipelines for the **GiftEmotion** personalized apparel brand.
  - Streamlining inventory workflows, digital marketing funnels, and logistics turnaround.
- **Independent Developer & Project Builder (2022 – Present):**
  - Architecting, building, and deploying 6+ full-stack web applications from scratch (including Ledgerly and Repli).
  - Designing responsive UI systems in Next.js/React and building scalable REST APIs with MongoDB.
- **Frontend Developer & Technical Associate (2022 – 2023):**
  - Translating Figma prototypes into responsive, accessible web applications and optimizing client load times.`,
    suggestedFollowups: [
      'What is Atharv’s education?',
      'Tell me about his e-commerce experience',
      'Tell me about his projects',
    ],
  },
  {
    id: 'education',
    category: 'education',
    keywords: ['education', 'college', 'degree', 'university', 'bca', 'study', 'graduated', 'vishisht'],
    questionPatterns: ['what is his education', 'which college did atharv go to', 'what degree does he have'],
    answerMarkdown: `Atharv holds a **Bachelor of Computer Applications (BCA)** from **Vishisht School of Management, Indore**:
- **Graduation:** Class of 2024.
- **Core Coursework:** Database Management Systems, Web Development, Object-Oriented Programming, Computer Networks, Software Engineering, Business Information Systems.
- **Foundation:** Blending software development fundamentals with practical commercial and business applications.`,
    suggestedFollowups: [
      'What are his main skills?',
      'What is his professional experience?',
      'Where is Atharv based?',
    ],
  },
  {
    id: 'hobbies',
    category: 'interests',
    keywords: ['hobbies', 'interests', 'free time', 'coffee', 'music', 'fitness', 'passions'],
    questionPatterns: ['what are his hobbies', 'what does he like doing', 'what does atharv do for fun', 'what music does he listen to'],
    answerMarkdown: `Outside of coding, Atharv is passionate about:
- **Specialty Coffee ☕:** Loves pour-over coffee, aeropress brewing, and exploring cozy cafes.
- **Fitness & Calisthenics 🏋️:** Daily workouts and mobility routines to stay physically energized and mentally sharp.
- **Lo-Fi & Ambient Music 🎧:** Atmospheric chillhop soundtracks for coding flow states.
- **Exploring Cities & Travel 🧭:** Wandering new streets, observing architecture, and gathering fresh design ideas.
- **Indie Hacking 🚀:** Brainstorming and prototyping micro-SaaS and product concepts.`,
    suggestedFollowups: [
      'What coffee does Atharv like?',
      'What is his engineering philosophy?',
      'How can I get in touch?',
    ],
  },
  {
    id: 'goals',
    category: 'goals',
    keywords: ['goals', 'future', 'aspirations', 'vision', 'plans', 'roadmap'],
    questionPatterns: ['what are his future goals', 'what does atharv want to build', 'what is his vision'],
    answerMarkdown: `Atharv's future vision is centered on **digital product craftsmanship**:
- **Building Impactful SaaS:** Designing and scaling micro-SaaS tools that solve painful bottlenecks for users.
- **Mastering Agentic AI:** Pushing the frontiers of autonomous tool-calling agents and multimodal interfaces.
- **World-Class Engineering:** Deepening knowledge in scalable distributed systems and cloud infrastructure.
- **Building in Public:** Continuously sharing lessons, open-source code, and product iterations with the developer community.`,
    suggestedFollowups: [
      'What is he currently learning?',
      'What are his main skills?',
      'How to contact Atharv?',
    ],
  },
  {
    id: 'contact',
    category: 'contact',
    keywords: ['contact', 'email', 'hire', 'reach', 'linkedin', 'github', 'call', 'freelance', 'opportunities'],
    questionPatterns: ['how can i contact atharv', 'how to reach atharv', 'is he open to freelance', 'is he looking for a job'],
    answerMarkdown: `Atharv is **actively open to exciting engineering roles, full-time opportunities, and high-impact freelance collaborations**!

You can reach him directly through:
- **Email:** [vyats25@gmail.com](mailto:vyats25@gmail.com)
- **LinkedIn:** [linkedin.com/in/atharv-vyas-a95347231](https://www.linkedin.com/in/atharv-vyas-a95347231/)
- **GitHub:** [github.com/atharvvyas25](https://github.com/atharvvyas25)
- **Instagram:** [@atharvvyas25](https://instagram.com/atharvvyas25)
- **Connect Page:** Visit the interactive [/connect](/connect) page to send a message directly!`,
    suggestedFollowups: [
      'What kind of roles is he open to?',
      'Where is he located?',
      'Tell me about his projects',
    ],
  },
];

export const CHAT_QUICK_TOPICS = [
  { label: 'About Atharv', query: 'Tell me about Atharv Vyas and what he does' },
  { label: 'Skills & Tech Stack', query: 'What are Atharv’s core skills and technologies?' },
  { label: 'E-commerce Experience', query: 'Tell me about Atharv’s e-commerce and operations experience' },
  { label: 'Featured Projects', query: 'What projects has Atharv built?' },
  { label: 'Ledgerly Case Study', query: 'Tell me more about Ledgerly' },
  { label: 'Work Experience', query: 'What is Atharv’s professional experience?' },
  { label: 'Education & Degree', query: 'What is Atharv’s education and background?' },
  { label: 'Hobbies & Passions', query: 'What are Atharv’s hobbies and interests outside code?' },
  { label: 'Hiring & Contact', query: 'How can I contact Atharv or discuss hiring?' },
];

export const CHAT_SUGGESTED_PILLS = [
  'What does Atharv do?',
  'What are his main skills?',
  'Tell me about Ledgerly',
  'What is GiftEmotion?',
  'What are his future goals?',
  'What are his hobbies?',
  'Is Atharv open to hire?',
];

/**
 * Intelligent semantic matcher that returns high-quality answers from knowledge base
 */
export function queryKnowledgeBase(query: string): {
  answer: string;
  followups: string[];
} {
  const normalized = query.toLowerCase().trim();

  // Score each entry
  let bestEntry: AIKnowledgeEntry | null = null;
  let highestScore = 0;

  for (const entry of AI_KNOWLEDGE_BASE) {
    let score = 0;

    // Check exact question patterns
    for (const pattern of entry.questionPatterns) {
      if (normalized.includes(pattern) || pattern.includes(normalized)) {
        score += 10;
      }
    }

    // Check keywords
    for (const keyword of entry.keywords) {
      if (normalized.includes(keyword)) {
        score += 3;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && highestScore >= 3) {
    return {
      answer: bestEntry.answerMarkdown,
      followups: bestEntry.suggestedFollowups,
    };
  }

  // Graceful fallback
  return {
    answer: `I don't have that specific information in my knowledge base yet, but Atharv would love to chat with you directly!\n\nYou can reach out to him at **[vyats25@gmail.com](mailto:vyats25@gmail.com)** or connect on **[LinkedIn](https://www.linkedin.com/in/atharv-vyas-a95347231/)**.`,
    followups: [
      'What are Atharv’s core skills?',
      'Tell me about his projects',
      'How to contact Atharv?',
    ],
  };
}
