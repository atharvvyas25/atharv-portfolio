# Responsive Specification — Atharv Portfolio

## 1. Breakpoint Matrix

| Breakpoint Target | Viewport Width | Device Class | Primary Layout Behavior |
|---|---|---|---|
| `xs` | 360px | Small Mobile (e.g. Galaxy S series) | Single column, compressed padding (12px), compact text scale |
| `sm` | 390px - 430px | Standard Mobile (iPhone 14/15, Pixel) | Reference mobile design, 16px card padding, floating bottom nav bar |
| `md` | 768px | Tablet Portrait | Single column container with expanded margins, hamburger mobile top header |
| `lg` | 1024px | Tablet Landscape / Small Laptop | Collapsible left sidebar (200px), 2-column grid containers |
| `xl` | 1280px | Standard Desktop | Full 3-column shell: Persistent sidebar (240px) + Main content + Top utility header |
| `2xl` | 1440px+ | Large Desktop / Ultra-wide | Max-width content canvas (1400px centered), full side panels |

---

## 2. Structural Desktop vs Mobile Transformation Rules

The mobile experience is **not** a scaled-down desktop view. It features distinct UI patterns tailored for touch interaction and smaller viewports.

### 2.1 Navigation Structure Transformation
- **Desktop (≥ 1024px):** Fixed left sidebar (`Sidebar`, width 240px) containing full vertical navigation menu, brand logo, utility widgets, and settings button.
- **Mobile (< 768px):** Left sidebar is hidden. Replaced by:
  1. `MobileHeader`: Fixed top bar with logo, notifications bell, and user profile avatar.
  2. `BottomNavigation`: Fixed floating pill tab bar at the bottom of the screen (`Home`, `Projects`, `Skills`, `Chat`, `Profile`).

### 2.2 Home Page Grid Transformation
- **Desktop:** Hero card features side-by-side split layout (Text + CTAs on left, 3D Character Illustration on right). Summary stats row renders as 4 horizontal columns. Featured projects render as a 3-column horizontal grid + 1 "More Projects" card.
- **Mobile:** Mobile Intro/Splash screen available as mobile-exclusive landing option. Mobile Home renders single-column stack: Profile title top right avatar, 2x2 grid of quick nav category cards, lavender quote banner, AI quick bar, vertical stack of featured project items.

### 2.3 Skills Visualizer Grid Transformation
- **Desktop:** 2-Column x 3-Row layout of skill category cards (`Frontend`, `Backend`, `Tools`, `Other`, `Soft Skills`, `Learning Next`).
- **Mobile:** Horizontal scrollable category pill bar (`Tech`, `Other`, `Tools`, `Soft Skills`) with single active category stacked cards view.

### 2.4 AI Chat UI Transformation
- **Desktop:** 3-Column Layout: Persistent Left Sidebar + Center Chat Stream (Flex-1) + Right Topic Sidebar Panel (320px wide with popular questions, quick topic shortcuts, quote card, lightbulb hint card).
- **Mobile:** Full-screen chat interface without right panel. Suggested question pills render directly above sticky bottom chat input.

### 2.5 Project Detail Transformation
- **Desktop:** Split layout: Left column contains app icon, title, description, live/github buttons, tabs, feature grid, and screenshot gallery. Right panel (320px) contains Project Info metadata, quote card, tech stack icons, and related project cards.
- **Mobile:** Single vertical stack. Action buttons (`Visit Live App ↗`, `Source Code 🐙`) expand to full width. Sticky bottom AI prompt bar.
