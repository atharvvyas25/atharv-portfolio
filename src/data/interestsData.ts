export interface InterestItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  icon: string;
  badgeVariant: 'purple' | 'green' | 'peach' | 'red' | 'blue';
  favoriteThing: string;
}

export const INTERESTS_DATA: InterestItem[] = [
  {
    id: 'genai',
    title: 'GenAI & Autonomous Agents',
    category: 'Technology & Experimentation',
    tagline: 'Pushing the boundaries of intelligent interfaces',
    description:
      'Constantly testing the newest LLM frameworks, tool-calling pipelines, multimodal agents, and local model optimizations. Passionate about turning complex AI capabilities into natural product UX.',
    icon: 'Sparkles',
    badgeVariant: 'purple',
    favoriteThing: 'Agent tool-use loops & interactive prompt design',
  },
  {
    id: 'indie-hacking',
    title: 'Building Digital Products',
    category: 'Entrepreneurship & Craft',
    tagline: 'From napkin sketch to live URL',
    description:
      'The thrill of having an idea in the shower, designing the database schema that evening, and deploying a functional MVP to users by the weekend. I love the entire product lifecycle.',
    icon: 'Rocket',
    badgeVariant: 'green',
    favoriteThing: 'Zero-to-one product shipping',
  },
  {
    id: 'coffee',
    title: 'Specialty Coffee & Cafes',
    category: 'Lifestyle & Fuel',
    tagline: 'Fueling late-night code sprints',
    description:
      'A great cup of pour-over or aeropress coffee paired with lo-fi beats is my holy grail for deep focus. I love hunting down quiet local coffee shops with great vibes and fast Wi-Fi.',
    icon: 'Coffee',
    badgeVariant: 'peach',
    favoriteThing: 'Medium roast pour-over with citrus notes',
  },
  {
    id: 'fitness',
    title: 'Fitness & Physical Discipline',
    category: 'Health & Wellness',
    tagline: 'Healthy mind, energized body',
    description:
      'Engineering is a marathon of mental focus. Consistent daily workouts, strength training, and mobility keep my energy levels high, stress low, and mental clarity razor-sharp.',
    icon: 'Dumbbell',
    badgeVariant: 'blue',
    favoriteThing: 'Strength workouts & morning mobility routines',
  },
  {
    id: 'music',
    title: 'Lo-Fi & Ambient Soundscapes',
    category: 'Audio & Creative Flow',
    tagline: 'Soundtracks for deep work',
    description:
      'Music sets the frequency for engineering flow states. I curate atmospheric playlists spanning chillhop, ambient synth, and instrumental post-rock for deep focus sessions.',
    icon: 'Headphones',
    badgeVariant: 'red',
    favoriteThing: 'Instrumental chillhop with rain sounds',
  },
  {
    id: 'travel',
    title: 'Exploring New Cities & Cultures',
    category: 'Perspective & Worldview',
    tagline: 'Broadening perspectives beyond the screen',
    description:
      'Traveling resets mental patterns, introduces new design perspectives, and provides genuine appreciation for how different people interact with the physical and digital world.',
    icon: 'Compass',
    badgeVariant: 'purple',
    favoriteThing: 'Wandering historic streets with a camera and notebook',
  },
];
