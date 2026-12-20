import { gsap, MOTION_TOKENS, prefersReducedMotion } from './gsap';

export function animateStaggerChildren(
  container: string | Element,
  childSelector: string,
  options?: {
    stagger?: number;
    y?: number;
    delay?: number;
    duration?: number;
    scrollTrigger?: boolean;
  }
) {
  if (prefersReducedMotion()) {
    const parentEl = typeof container === 'string' ? document.querySelector(container) : container;
    if (parentEl) {
      const children = parentEl.querySelectorAll(childSelector);
      gsap.set(children, { opacity: 1, y: 0 });
    }
    return;
  }

  const parentEl = typeof container === 'string' ? document.querySelector(container) : container;
  if (!parentEl) return;

  const children = parentEl.querySelectorAll(childSelector);
  if (!children.length) return;

  const staggerAmount = options?.stagger ?? MOTION_TOKENS.stagger.medium;
  const yOffset = options?.y ?? 15;
  const duration = options?.duration ?? MOTION_TOKENS.duration.normal;
  const delay = options?.delay ?? 0;

  const animationVars: gsap.TweenVars = {
    opacity: 0,
    y: yOffset,
    duration,
    delay,
    stagger: staggerAmount,
    ease: MOTION_TOKENS.ease.smooth,
  };

  if (options?.scrollTrigger) {
    animationVars.scrollTrigger = {
      trigger: parentEl,
      start: 'top 85%',
      toggleActions: 'play none none none',
    };
  }

  return gsap.from(children, animationVars);
}
