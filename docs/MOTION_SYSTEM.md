# Motion System Specification — GSAP Architecture

## 1. Executive Summary
The Atharv Portfolio motion system delivers **intentional, restrained, product-grade animation** built on **GSAP (GreenSock Animation Platform)**. Motion is designed to enhance visual hierarchy, convey tactility, and guide attention without causing distraction, layout shifts, or performance degradation.

---

## 2. Core Motion Principles
1. **Restrained & Intentional:** Animation serves a functional purpose (content entrance, spatial relationship, focus guidance). Zero excessive floating or scroll-jacking.
2. **Performance First:** All animations operate strictly on GPU-accelerated CSS properties (`opacity`, `transform: translate3d/scale`). Expensive layout properties (`width`, `height`, `margin`, `padding`, `top`, `left`) are never animated.
3. **Accessibility First (Reduced Motion):** All animations check `@media (prefers-reduced-motion: reduce)` via `prefersReducedMotion()`. When active, animations complete immediately (`opacity: 1`, `transform: none`) without movement.
4. **React Lifecycle Safety:** All GSAP animations are scoped using `gsap.context()` inside `useEffect` hooks to ensure complete cleanup on component unmount, preventing memory leaks or orphaned `ScrollTrigger` instances.

---

## 3. Motion Tokens

```typescript
export const MOTION_TOKENS = {
  duration: {
    fast: 0.2,    // Micro-interactions (hover, button press, tag focus)
    normal: 0.4,  // Standard card entrances & modal dialog reveals
    slow: 0.7,    // Hero section & major layout transitions
  },
  ease: {
    standard: 'power2.out',       // Clean standard UI transition
    smooth: 'power3.out',         // Organic smooth deceleration
    emphasized: 'back.out(1.4)',  // Subtle spring physics for badges/annotations
    soft: 'power1.out',           // Subdued linear fade
  },
  stagger: {
    small: 0.05,  // Fast sequence (badges, stats metrics)
    medium: 0.1,  // Grid items (project cards, widget list)
  },
};
```

---

## 4. Animation Architecture & File Hierarchy

```
src/lib/animations/
├── gsap.ts             # GSAP instance, ScrollTrigger registration, tokens, reduced-motion helper
├── reveal.ts           # Reusable element entrance animations (fadeInUp, fadeInScale)
├── stagger.ts          # Reusable staggered grid & list animations
└── pageTransition.ts   # Route entrance transition effects
```

---

## 5. Component Animation Guidelines

### 5.1 Hero Section (`HomeHero.tsx`)
- **Desktop:** Title and badge reveal (`duration: 0.4s`), subtitle and CTAs follow naturally, character visual container reveals with subtle scale (`scale: 0.92 -> 1.0`), handwritten annotation rotates lightly into place (`rotate: -5deg -> rotate(3deg)`).
- **Mobile:** Mobile header greeting reveal and 2x2 quick nav grid stagger (`stagger: 0.05s`).

### 5.2 Summary Stats (`HomeStats.tsx`)
- Staggered entrance for the 4 stat cards (`Projects`, `Skills`, `Experience`, `Coffee`) triggered via `ScrollTrigger` when entering viewport (`start: 'top 90%'`).

### 5.3 AI Prompt Card (`AskAtharvCard.tsx`)
- Input banner reveals cleanly; suggested prompt pills stagger horizontally into view.

### 5.4 Featured Projects (`FeaturedProjects.tsx`)
- Grid cards (`Ledgerly`, `Repli`, `GiftEmotion`, `+ More Projects`) stagger smoothly with vertical offset (`y: 18 -> y: 0`). Hover state applies CSS GPU transform (`translateY(-2px)`).

### 5.5 Widgets Row (`WidgetsRow.tsx`)
- 3 widget cards (`Quote Card`, `Currently Learning`, `Open To`) reveal in sequence on scroll.

---

## 6. Future 3D Atharv Character Asset Strategy
When the transparent production PNG asset (`/public/assets/avatar/atharv-3d-character.png`) is supplied, it will receive:
- **Entrance:** Smooth scale fade (`scale: 0.9 -> 1.0`, `opacity: 0 -> 1` over 0.7s `back.out(1.2)`).
- **Idle Micro-Floating:** Optional subtle vertical float (`y: -4px -> 4px` over 3s infinite `yoyo ease-in-out`) strictly disabled if `prefersReducedMotion()` is true.
