import { gsap, MOTION_TOKENS, prefersReducedMotion } from './gsap';

export function animatePageEntrance(container: string | Element) {
  if (prefersReducedMotion()) {
    gsap.set(container, { opacity: 1 });
    return;
  }

  return gsap.fromTo(
    container,
    { opacity: 0, y: 8 },
    {
      opacity: 1,
      y: 0,
      duration: MOTION_TOKENS.duration.fast,
      ease: MOTION_TOKENS.ease.standard,
    }
  );
}
