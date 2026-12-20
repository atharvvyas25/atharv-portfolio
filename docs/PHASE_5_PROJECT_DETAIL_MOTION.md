# PHASE 5 — PROJECT DETAIL GSAP MOTION SPECIFICATION

## 1. Foundation & Reusability Rules
- **Core Engine:** GSAP 3 + `gsap.context()` for clean React lifecycle cleanup.
- **Tokens & Timing:** Reuses `MOTION_TOKENS` from `src/lib/animations/gsap.ts`.
- **Accessibility Guarantee:** All motion logic strictly checks `prefersReducedMotion()`. If reduced motion is requested by OS/user, animations bypass gracefully.
- **Scroll-Jacking Prohibition:** No layout manipulation, fixed viewport freezing, or wheel overrides.

---

## 2. Motion Triggers & Animation Timelines

### 1. Hero Entrance Timeline
- **Selector:** `.detail-hero-item` (App icon, title, tagline, description, tags, action buttons).
- **Properties:**
  - `opacity: 0 -> 1`
  - `y: 20 -> 0`
  - `duration: 0.4s`
  - `stagger: 0.06s`
  - `ease: MOTION_TOKENS.ease.smooth`

### 2. Visual Banner Scale Reveal
- **Selector:** `.detail-visual-banner` (3D Mockup container + handwritten doodle).
- **Properties:**
  - `opacity: 0 -> 1`
  - `scale: 0.96 -> 1`
  - `duration: 0.5s`
  - `ease: MOTION_TOKENS.ease.smooth`

### 3. Key Features Stagger Reveal
- **Selector:** `.feature-card-item` (Feature cards 1 to 6).
- **Trigger:** ScrollTrigger when `.feature-card-item` comes into viewport (~80% trigger start).
- **Properties:**
  - `opacity: 0 -> 1`
  - `y: 16 -> 0`
  - `duration: 0.35s`
  - `stagger: 0.08s`
  - `ease: MOTION_TOKENS.ease.smooth`

### 4. Screenshots Gallery Stagger Reveal
- **Selector:** `.screenshot-card-item` (Gallery preview cards 1 to 4).
- **Trigger:** ScrollTrigger when gallery section comes into view.
- **Properties:**
  - `opacity: 0 -> 1`
  - `y: 16 -> 0`
  - `duration: 0.35s`
  - `stagger: 0.08s`
  - `ease: MOTION_TOKENS.ease.smooth`

### 5. Sidebar Fade-In
- **Selector:** `.detail-sidebar-item` (Project Info, Quote, Tech Stack, Related Projects, AI Banner).
- **Properties:**
  - `opacity: 0 -> 1`
  - `x: 12 -> 0` (Subtle slide from right on desktop)
  - `duration: 0.4s`
  - `stagger: 0.08s`
  - `ease: MOTION_TOKENS.ease.smooth`
