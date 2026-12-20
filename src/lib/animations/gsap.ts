import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register plugins on client side safely
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const MOTION_TOKENS = {
  duration: {
    fast: 0.2,
    normal: 0.4,
    slow: 0.7,
  },
  ease: {
    standard: 'power2.out',
    smooth: 'power3.out',
    emphasized: 'back.out(1.4)',
    soft: 'power1.out',
  },
  stagger: {
    small: 0.05,
    medium: 0.1,
  },
};

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export { gsap, ScrollTrigger };
