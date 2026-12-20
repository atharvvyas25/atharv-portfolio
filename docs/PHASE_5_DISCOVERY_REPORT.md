# PHASE 5 — PROJECT DETAIL DISCOVERY & SPECIFICATION REPORT

## 1. Reference Discovery Summary
- **Primary Visual Reference:** `design-reference/proj interface.png` (Desktop & Mobile Ledgerly Case Study)
- **Secondary Visual Reference:** `design-reference/ChatGPT Image Sep 7, 2026, 11_33_59 PM.png` (Mobile Repli Case Study)
- **Discovery Status:** **Reference Verified & Documented** in `docs/PHASE_5_PROJECT_DETAIL_REFERENCE.md`.

---

## 2. Page Structure & Information Architecture
- **Route:** `/projects/[slug]` (Next.js App Router dynamic route)
- **Layout Architecture:** Two-column split layout on Desktop (68% Main / 32% Sidebar), collapsing into a single stacked column on Mobile.
- **Section Order:**
  1. Breadcrumb navigation (`Projects > [Project Title]`)
  2. Hero Identity Block (App icon, title, subtitle, tagline, long copy, tech pills, CTAs)
  3. Hero Visual Graphic Banner (3D Laptop + Mobile mockup container + handwritten doodle)
  4. In-Page Sub-Navigation Tabs (`Overview`, `Features`, `Tech Stack`, `Screenshots`, `My Learnings`)
  5. Key Features Section (2x3 grid of 6 feature cards)
  6. Screenshots Gallery Section (4 screenshot preview cards)
  7. Right Sidebar Panel (Project Info, Motto Quote, 2x3 Tech Stack Grid, Related Projects, Ask AI Assistant banner)

---

## 3. Content Matrix & Data Requirements
- **Data Source:** `src/data/projectsData.ts` & `src/types/index.ts`.
- **Content Matrix Summary:**
  - All 6 projects (`ledgerly`, `repli`, `giftemotion`, `primestyle`, `portfolio`, `ai-experiments`) have basic metadata, taglines, long copy, and category definitions.
  - Data structures support full 6-item feature arrays, 2x3 tech stack grids, 4 screenshot items, quote mottos, and related project links.

---

## 4. Component Requirements
- Documented in `docs/PHASE_5_PROJECT_DETAIL_COMPONENTS.md`.
- Reusable component tree:
  - `ProjectDetailHeader`
  - `ProjectDetailHero`
  - `ProjectDetailVisualBanner`
  - `ProjectSubNav`
  - `ProjectFeaturesGrid`
  - `ProjectScreenshotsGallery`
  - `ProjectSidebarMeta`
  - `ProjectQuoteCard`
  - `ProjectTechStackGrid`
  - `ProjectRelatedProjects`
  - `ProjectAskAIBanner`

---

## 5. Responsive Specification
- **Desktop (1440px / 1280px / 1024px):** Two-column split layout with sticky right sidebar.
- **Tablet (768px):** Main hero & feature cards expand; sidebar stacks underneath main content column.
- **Mobile (430px / 390px / 360px):** Single vertical column; sub-nav bar becomes horizontally scrollable; touch targets meet 44px minimum height.

---

## 6. Motion Specification
- Documented in `docs/PHASE_5_PROJECT_DETAIL_MOTION.md`.
- Integrates existing GSAP engine (`src/lib/animations/gsap.ts`).
- Entrances: Staggered hero entrance (`opacity: 0, y: 20`), visual banner scale reveal (`scale: 0.96`), and ScrollTrigger feature card staggered reveals (`stagger: 0.08s`).
- Full support for `prefersReducedMotion()`.

---

## 7. Accessibility & SEO Requirements
- **Accessibility:**
  - Semantic heading hierarchy (`<h1>` for Project Title, `<h2>` for sections, `<h3>` for cards).
  - Visible focus outlines (`focus-visible:ring-2 focus-visible:ring-brand-purple`).
  - High-contrast text overlays and screen-reader accessible links (`aria-label`).
- **SEO:**
  - Dynamic `generateMetadata()` for Next.js App Router:
    - Page Title: `${project.title} — ${project.subtitle} | Atharv Portfolio`
    - Meta Description: `${project.description}`
    - Open Graph Image & Canonical URL targeting `/projects/${project.slug}`.

---

## 8. Missing Content & Assets
- Documented in `docs/PHASE_5_PROJECT_CONTENT_GAPS.md`.
- **Classification:** 0 P0 blockers. Minor content refinements (populating 6-item feature arrays and screenshot UI mockups for all projects) will be executed during dataset preparation.

---

## 9. Recommended Implementation Order (Phase 5 Execution Plan)
1. **Step 1:** Enhance `src/data/projectsData.ts` with complete 6-item features, tech stack items, quote mottos, and screenshot mockups for all 6 projects.
2. **Step 2:** Build reusable project detail components in `src/components/project-detail/`.
3. **Step 3:** Assemble dynamic case study route page `src/app/projects/[slug]/page.tsx` with dynamic `generateMetadata()`.
4. **Step 4:** Integrate GSAP motion reveals and test responsive viewports (360px to 1440px+).
5. **Step 5:** Run `npm run build` validation and perform visual QA comparison against `proj interface.png`.

---

## 10. FINAL STATUS

**READY FOR IMPLEMENTATION**
