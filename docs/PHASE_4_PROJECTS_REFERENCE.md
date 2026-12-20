# Phase 4 Projects Reference Discovery — projects.png

## 1. Reference Selection
- **Selected File:** `/design-reference/projects.png`
- **Availability:** Desktop Layout & Mobile Layout
- **Page Route:** `/projects`
- **Page Title:** `Projects ✨`
- **Subtitle:** "A collection of web apps, tools, and digital products I've built."

---

## 2. Visual & Structural Specifications

### Desktop Layout (≥ 1024px)
- **Application Shell:** Integrated inside `AppShell` with persistent left sidebar (~240px) and topbar header (`⌘K` search trigger input).
- **Page Header:**
  - Top Badge: `MY WORK` (small uppercase slate tracking badge).
  - Main Title: `Projects ✨` (28px font-bold text-text-primary with spark doodle `✨`).
  - Subtitle: "A collection of web apps, tools, and digital products I've built."
  - Right Stat Badge: `6+ Total Projects` (soft background badge).
- **Filter Bar Container:**
  - Category Filter Pills: `All Projects` (Active, solid purple `#7C3AED` or dark `#1E1E22`), `Web App`, `AI Powered`, `E-commerce`, `Tools & Experiments`.
- **Project Cards Grid:**
  - 3 Columns x 2 Rows grid structure (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`).
  - Card Structure:
    - Pure white card background (`#FFFFFF`), rounded radius (`radius-xl` / `20px`), subtle border (`border-neutral-200/80`), soft shadow (`shadow-card`).
    - Top row: App Icon (40px x 40px rounded container), Title, Subtitle, and external link icon (`↗` or `🐙`).
    - Description paragraph (2-3 lines of pitch description).
    - Technology Stack Badges: Pastel tag pills (`React`, `Node.js`, `MongoDB`, `TypeScript`, `Python`, `GenAI`).
    - Bottom Action Row: `View Case Study →` button link navigating to `/projects/:slug`.

### Mobile Layout (< 1024px)
- Integrated inside `AppShell` with `MobileHeader` and floating 5-tab `BottomNavigation`.
- Top header `Projects ✨` with mobile title scale.
- Horizontal scrollable filter pill bar (`no-scrollbar`).
- Single-column vertical stack of project cards with touch targets ≥ 44px.

---

## 3. Projects Catalog Data Model

| Project Slug | Title | Category | Tags | Primary Link |
|---|---|---|---|---|
| `ledgerly` | Ledgerly | Web App | React, Node.js, MongoDB, Charts, Tailwind CSS | `/projects/ledgerly` |
| `repli` | Repli AI | AI Powered | React, Python, Firebase, Health | `/projects/repli` |
| `giftemotion` | GiftEmotion | E-commerce | Shopify, Liquid, Marketing | `/projects/giftemotion` |
| `portfolio` | Portfolio Website | Web App | Next.js, TypeScript, Tailwind CSS, GSAP, GenAI | `/projects/portfolio` |
| `genai-tools` | GenAI Tools & Experiments | AI Powered | Python, OpenAI API, Gemini API, Prompt Engineering | `/projects/genai-tools` |
| `system-lab` | System Architecture Lab | Tools & Experiments | Node.js, Redis, Docker, System Design | `/projects/system-lab` |
