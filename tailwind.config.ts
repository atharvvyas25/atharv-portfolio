import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        app: {
          bg: '#FAF7F2',
          card: '#FFFFFF',
          sidebar: '#F9F6F0',
          subtle: '#F4F0E8',
        },
        text: {
          primary: '#18181B',
          secondary: '#52525B',
          muted: '#8E8E93',
        },
        brand: {
          purple: '#7C3AED',
          'purple-light': '#EEECFF',
          dark: '#1E1E22',
        },
        pastel: {
          green: {
            bg: '#E8F5E9',
            text: '#1E8E3E',
            bar: '#34A853',
          },
          peach: {
            bg: '#FFF3E0',
            text: '#B06000',
            bar: '#FB8C00',
          },
          red: {
            bg: '#FFEAEA',
            text: '#C5221F',
            bar: '#E53935',
          },
          blue: {
            bg: '#E8F0FE',
            text: '#1A73E8',
            bar: '#4285F4',
          },
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        handwriting: ['var(--font-caveat)', 'Caveat', 'Patrick Hand', 'cursive'],
        caveat: ['var(--font-caveat)', 'Caveat', 'Patrick Hand', 'cursive'],
        playful: ['var(--font-caveat)', 'Caveat', 'Patrick Hand', 'cursive'],
      },
      borderRadius: {
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        full: '9999px',
      },
      boxShadow: {
        card: '0 4px 12px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.02)',
        floating: '0 12px 32px rgba(0, 0, 0, 0.08)',
      },
      screens: {
        xs: '360px',
        mobile: '390px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1440px',
      },
    },
  },
  plugins: [],
};

export default config;
