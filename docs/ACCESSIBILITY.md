# Accessibility Specification (a11y) — Atharv Portfolio

## 1. Accessibility Commitment & Standard
The Atharv Portfolio is built to comply strictly with **WCAG 2.1 Level AA** standards. All interactive controls, navigation paths, chat interfaces, and modal overlays are usable via keyboard alone and fully compatible with screen readers (NVDA, VoiceOver, JAWS).

---

## 2. Core Accessibility Requirements

### 2.1 Keyboard Navigation & Focus Management
- **Logical Tab Order:** Focus moves strictly left-to-right, top-to-bottom following standard DOM visual order.
- **Global Search Shortcut (`⌘K` / `Ctrl+K`):** Intercepted globally to open search modal. Traps focus within modal while open; pressing `Escape` closes modal and restores focus to pre-modal element.
- **Visible Focus Rings:** Custom high-contrast focus rings (`outline: 2px solid #7C3AED; outline-offset: 2px`) applied to all focused buttons, links, inputs, and tab controls.
- **Skip Link:** Hidden top-of-page link (`<a href="#main-content" class="sr-only focus:not-sr-only">Skip to main content</a>`) allows keyboard users to bypass persistent navigation headers.

### 2.2 Semantic HTML Structure
- Landmark regions explicitly defined:
  - `<header>` for top headers and desktop utility bar.
  - `<nav aria-label="Main Navigation">` for desktop sidebar and mobile bottom navigation bar.
  - `<main id="main-content">` for primary screen content.
  - `<aside>` for desktop AI chat right panel and project metadata sidebar.
  - `<footer>` for secondary page footers.
- Single `<h1>` per page (e.g. `<h1>Hey, I'm Atharv 👋</h1>` on Home, `<h1>Skills</h1>` on Skills page).

### 2.3 Screen Reader Support (ARIA)
- **Interactive Buttons without Text:** Icon-only buttons must have explicit `aria-label` tags:
  - `<button aria-label="Open search modal">`
  - `<button aria-label="Notifications">`
  - `<button aria-label="Send AI message">`
- **AI Chat Live Region:** Message history container configured with `aria-live="polite"` and `aria-atomic="false"` so screen readers announce newly arrived Atharv AI responses automatically without interrupting user actions.
- **Progress Bars:** Skill proficiency bars use standard HTML progress roles:
  ```html
  <div role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100" aria-label="React.js proficiency">
  ```

### 2.4 Color Contrast Ratios (WCAG AA Compliance)
- Primary text `#18181B` on `#FAF7F2` background: Contrast ratio **14.8:1** (Passes AAA).
- Secondary text `#52525B` on `#FAF7F2` background: Contrast ratio **7.2:1** (Passes AAA).
- White text `#FFFFFF` on `#7C3AED` purple buttons: Contrast ratio **4.8:1** (Passes AA).
- All interactive links and badge text satisfy min **4.5:1** contrast ratio.

### 2.5 Image Alt Attributes & 3D Character Art
- Decorative 3D illustrations, potted plants, and brush doodles include `aria-hidden="true"` or `alt=""` to avoid screen reader clutter.
- Project app icons and screenshot previews provide descriptive `alt` text (e.g., `alt="Ledgerly expense analytics dashboard showing monthly breakdown chart"`).

### 2.6 Motion & Animation Control
- All CSS transitions, smooth scrolling, scale effects, and progress bar animations honor media query `@media (prefers-reduced-motion: reduce)`.
- When reduced motion is requested, animation durations set to `0ms` and progress bars fill instantly without sliding.
