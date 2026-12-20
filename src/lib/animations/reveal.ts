import { gsap, MOTION_TOKENS, prefersReducedMotion } from './gsap';

export function animateFadeInUp(
  target: string | Element | Element[],
  options?: {
    y?: number;
    delay?: number;
    duration?: number;
    scrollTrigger?: boolean | object;
  }
) {
  if (prefersReducedMotion()) {
    gsap.set(target, { opacity: 1, y: 0 });
    return;
  }

  const yOffset = options?.y ?? 20;
  const duration = options?.duration ?? MOTION_TOKENS.duration.normal;
  const delay = options?.delay ?? 0;

  const animationConfig: gsap.TweenVars = {
    opacity: 0,
    y: yOffset,
    duration,
    delay,
    ease: MOTION_TOKENS.ease.smooth,
  };

  if (options?.scrollTrigger) {
    animationConfig.scrollTrigger =
      typeof options.scrollTrigger === 'object'
        ? options.scrollTrigger
        : {
            trigger: target as gsap.DOMTarget,
            start: 'top 85%',
            toggleActions: 'play none none none',
          };
  }

  return gsap.from(target, animationConfig);
}

export function animateFadeInScale(
  target: string | Element | Element[],
  options?: {
    scale?: number;
    delay?: number;
    duration?: number;
  }
) {
  if (prefersReducedMotion()) {
    gsap.set(target, { opacity: 1, scale: 1 });
    return;
  }

  const scaleFrom = options?.scale ?? 0.95;
  const duration = options?.duration ?? MOTION_TOKENS.duration.normal;
  const delay = options?.delay ?? 0;

  return gsap.from(target, {
    opacity: 0,
    scale: scaleFrom,
    duration,
    delay,
    ease: MOTION_TOKENS.ease.emphasized,
  });
}
