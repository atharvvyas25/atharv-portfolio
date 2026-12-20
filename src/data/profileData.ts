import { Profile } from '@/types';

export const PROFILE_DATA: Profile = {
  name: 'Atharv Vyas',
  headline: 'FULL STACK DEVELOPER & E-COMMERCE OPERATIONS MANAGER',
  subhead: 'Turning ideas into real, useful products.',
  bio: 'Full Stack Developer & E-commerce Operations Manager from Indore, Madhya Pradesh. 2+ years of hands-on experience in e-commerce, business operations, digital product development, and modern web architectures.',
  avatarUrl: '/assets/avatar/atharv-profile.png',
  avatar3dUrl: '/assets/avatar/atharv-3d-character.png',
  location: 'Indore, Madhya Pradesh, India',
  experienceYears: 2,
  projectsBuiltCount: 6,
  skillsCount: 10,
  coffeeCount: '∞',
  resumePdfUrl: '/assets/resume.pdf',
  socialLinks: [
    {
      platform: 'Email',
      label: 'Send a Message',
      value: 'vyats25@gmail.com',
      url: 'mailto:vyats25@gmail.com',
      iconName: 'Mail',
    },
    {
      platform: 'LinkedIn',
      label: 'LinkedIn',
      value: 'Connect with me',
      url: 'https://www.linkedin.com/in/atharv-vyas-a95347231/',
      iconName: 'Linkedin',
    },
    {
      platform: 'GitHub',
      label: 'GitHub',
      value: 'Check out my code',
      url: 'https://github.com/atharvvyas25',
      iconName: 'Github',
    },
    {
      platform: 'Instagram',
      label: 'Instagram',
      value: '@atharvvyas25',
      url: 'https://instagram.com/atharvvyas25',
      iconName: 'Instagram',
    },
  ],
  currentlyLearning: [
    'GenAI & AI Tools',
    'System Design',
    'Building in Public',
  ],
  openTo: [
    { title: 'Collaboration', iconName: 'Users' },
    { title: 'Interesting Projects', iconName: 'Briefcase' },
    { title: 'Good Conversations', iconName: 'MessageSquare' },
  ],
};

export const HOME_SUGGESTED_QUESTIONS = [
  'What does Atharv do?',
  'Which technologies does he know?',
  'Tell me about his e-commerce experience',
  'Tell me about his projects',
  'What are his future goals?',
  'What are his hobbies?',
];
