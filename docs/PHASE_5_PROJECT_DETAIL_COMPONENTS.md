# PHASE 5 — PROJECT DETAIL COMPONENT ARCHITECTURE

## 1. Overview & Reusability Principles
The Project Detail Case Study page template (`/projects/[slug]`) will be constructed using modular, reusable components. Each component strictly consumes data from `Project` and `Profile` models without hardcoded project content.

---

## 2. Directory Structure
```
src/
  components/
    project-detail/
      ProjectDetailHeader.tsx       # Breadcrumbs + Top Back Navigation
      ProjectDetailHero.tsx         # Hero Header (Title, Subtitle, Tags, Action Buttons)
      ProjectDetailVisualBanner.tsx # 3D Mockup Container + Doodle Annotations
      ProjectSubNav.tsx             # In-page section tab switcher (Overview, Features, etc.)
      ProjectFeaturesGrid.tsx       # 2x3 Key Features Grid (6 Feature Cards)
      ProjectScreenshotsGallery.tsx # Screenshots gallery section + preview cards
      ProjectSidebarMeta.tsx        # Right Sidebar: Project Info (Year, Role, URL)
      ProjectQuoteCard.tsx          # Right Sidebar: Project Motto / Quote Banner
      ProjectTechStackGrid.tsx      # Right Sidebar: Technical Stack 2x3 Icon Grid
      ProjectRelatedProjects.tsx    # Right Sidebar: Related Projects list
      ProjectAskAIBanner.tsx        # Right Sidebar: Interactive AI Chat callout card
```

---

## 3. Component Specs & Prop Definitions

### 1. `ProjectDetailHeader`
- **File:** `src/components/project-detail/ProjectDetailHeader.tsx`
- **Props:** `{ projectTitle: string; projectCategory: string }`
- **Description:** Renders back link to `/projects` and breadcrumb trail `Projects > {Title}`.

### 2. `ProjectDetailHero`
- **File:** `src/components/project-detail/ProjectDetailHero.tsx`
- **Props:** `{ project: Project }`
- **Description:** Renders app icon square, title, subtitle, tagline, long description copy, tech tags pills, and primary action buttons (`Visit Live App ↗` and `View Source`).

### 3. `ProjectDetailVisualBanner`
- **File:** `src/components/project-detail/ProjectDetailVisualBanner.tsx`
- **Props:** `{ project: Project }`
- **Description:** Renders the theme-colored rounded container (`bg-[#ECFDF5]` for Ledgerly, `bg-[#F0FDF4]` for Repli, etc.), handwritten script doodle text ("Small Steps Big Results"), and 3D device mockup illustrations.

### 4. `ProjectSubNav`
- **File:** `src/components/project-detail/ProjectSubNav.tsx`
- **Props:** `{ activeTab: string; onTabChange: (tab: string) => void }`
- **Description:** Sticky or inline horizontal sub-navigation tabs (`Overview`, `Features`, `Tech Stack`, `Screenshots`, `My Learnings`).

### 5. `ProjectFeaturesGrid`
- **File:** `src/components/project-detail/ProjectFeaturesGrid.tsx`
- **Props:** `{ features: ProjectFeature[] }`
- **Description:** Section header `Key Features` + 2x3 responsive grid of feature cards. Each card displays colored icon box, title, and 1-2 sentence description.

### 6. `ProjectScreenshotsGallery`
- **File:** `src/components/project-detail/ProjectScreenshotsGallery.tsx`
- **Props:** `{ screenshots: ProjectScreenshot[] }`
- **Description:** Section header `Screenshots` + `See All →` link, rendering 4 visual screenshot preview cards with titles and descriptions.

### 7. `ProjectSidebarMeta`
- **File:** `src/components/project-detail/ProjectSidebarMeta.tsx`
- **Props:** `{ year: string; projectType: string; category: string; liveUrl?: string }`
- **Description:** Card displaying project metadata (Year, Role/Type, Category, Live Web Link).

### 8. `ProjectQuoteCard`
- **File:** `src/components/project-detail/ProjectQuoteCard.tsx`
- **Props:** `{ quote?: { text: string; author: string }; themeColor?: string }`
- **Description:** Soft background quote banner with quote mark `“`, italicized motto text, and author attribution.

### 9. `ProjectTechStackGrid`
- **File:** `src/components/project-detail/ProjectTechStackGrid.tsx`
- **Props:** `{ techStack: TechStackItem[] }`
- **Description:** 2x3 icon grid displaying technical tools, framework logos, and labels.

### 10. `ProjectRelatedProjects`
- **File:** `src/components/project-detail/ProjectRelatedProjects.tsx`
- **Props:** `{ currentSlug: string; relatedSlugs: string[] }`
- **Description:** Card displaying 3 related project items with icons, titles, categories, and direct links.

### 11. `ProjectAskAIBanner`
- **File:** `src/components/project-detail/ProjectAskAIBanner.tsx`
- **Props:** `{ projectTitle: string }`
- **Description:** Dark black AI assistant callout card (`bg-[#0F172A]`) linking directly to `/ai-chat?query=Tell me about ${projectTitle}`.
