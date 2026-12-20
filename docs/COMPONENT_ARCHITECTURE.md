# Component Architecture — Atharv Portfolio

## 1. Component Hierarchy Overview
The component tree follows a modular design system hierarchy. Components are split into layout containers, universal primitives, domain-specific modules (Projects, Skills, Chat), and utility overlays.

```
AppShell
 ├── Sidebar (Desktop persistent)
 ├── MobileHeader (Mobile top bar)
 ├── Topbar (Desktop top utility header)
 ├── PageContainer (Main scroll region)
 │    ├── [Page View Components]
 │    │    ├── HomePage / ProjectsPage / ProjectDetailPage
 │    │    ├── SkillsPage / AIChatPage / ConnectPage
 ├── BottomNavigation (Mobile persistent floating pill bar)
 └── SearchModal (⌘K Command Palette Overlay)
```

---

## 2. Component Inventory & Specifications

### 2.1 Layout Components

#### `AppShell`
- **Purpose:** Root layout wrapper handling viewport responsive switching (Desktop Sidebar vs Mobile Header/BottomNav).
- **Props:** `children: React.ReactNode`
- **State:** Controls search modal context and drawer navigation states.

#### `Sidebar`
- **Purpose:** Left navigation panel on desktop viewports (≥ 1024px).
- **Sub-components:** `BrandLogo`, `NavList`, `NavItem`, `BrandingWidget`, `SettingsButton`.
- **Props:** `activeRoute: string`

#### `Topbar`
- **Purpose:** Top utility bar containing global search input and profile dropdown.
- **Sub-components:** `SearchTrigger`, `NotificationBell`, `ProfileDropdown`.

#### `MobileHeader`
- **Purpose:** Top bar on mobile devices (< 768px).
- **Sub-components:** `IconButton` (Back / Hamburger), `BrandLogo`, `ProfileAvatar`.

#### `BottomNavigation`
- **Purpose:** Fixed floating pill navigation bar at bottom of mobile viewports.
- **Tabs:** Home (`/`), Projects (`/projects`), Skills (`/skills`), Chat (`/ai-chat`), Profile (`/connect`).

---

### 2.2 Common / Primitive Components

#### `Button`
- **Variants:** `primary` (Solid Black Pill), `secondary` (Outlined Pill), `ghost`, `purple` (Action Pill).
- **Props:** `variant`, `size`, `icon`, `children`, `onClick`, `href`, `disabled`.

#### `Badge`
- **Variants:** `pastel-green`, `pastel-peach`, `pastel-red`, `pastel-blue`, `pastel-purple`, `dark`.
- **Props:** `variant`, `label`, `icon`.

#### `Card`
- **Purpose:** Generic white surface container with custom padding and rounded radius options.
- **Props:** `variant` (`default`, `interactive`, `glass`), `radius` (`md`, `lg`, `xl`), `className`, `children`.

#### `SectionHeader`
- **Purpose:** Standardized section header with title, optional badge, and right link.
- **Props:** `title`, `subtitle`, `badge`, `actionLinkText`, `actionLinkHref`.

#### `SearchModal` (`⌘K`)
- **Purpose:** Global command palette dialog overlay for instant fuzzy search across site pages, projects, and skills.

---

### 2.3 Projects Domain Components

#### `ProjectCard`
- **Purpose:** Grid item card displaying project thumbnail/icon, title, pitch, tags, and action arrow.
- **Props:** `project: ProjectEntity`

#### `ProjectGrid`
- **Purpose:** Responsive CSS Grid wrapper for project listing.
- **Props:** `projects: ProjectEntity[]`, `columns: 1 | 2 | 3`

#### `ProjectFilter`
- **Purpose:** Horizontal pill filter bar for filtering projects by tag.
- **Props:** `categories: string[]`, `selectedCategory: string`, `onSelect: (cat: string) => void`

#### `ProjectHero`
- **Purpose:** Case study header component featuring app icon, title, description, stack tags, live/github CTA buttons, and device mockup image.

#### `ProjectFeatures`
- **Purpose:** Grid of key feature cards with icons and descriptions.
- **Props:** `features: ProjectFeature[]`

#### `ScreenshotGallery`
- **Purpose:** Image gallery with lightbox / preview carousel for project screenshots.

#### `TechStack`
- **Purpose:** Icon grid displaying technology dependencies.

#### `RelatedProjects`
- **Purpose:** Cards carousel/list linking to alternative case studies.

---

### 2.4 Skills Domain Components

#### `SkillProgress`
- **Purpose:** Animated progress bar displaying technology name, percentage label, and colored fill track.
- **Props:** `name: string`, `percentage: number`, `variant: 'purple' | 'green' | 'orange' | 'pink' | 'blue'`

#### `SkillGroup`
- **Purpose:** Card container grouping progress bars under a category header (e.g. Frontend Development).
- **Props:** `categoryTitle: string`, `scoreBadge: string`, `skills: SkillItem[]`

#### `SkillCard`
- **Purpose:** Individual summary stat card on Skills page top row.

---

### 2.5 Chat Domain Components

#### `ChatWindow`
- **Purpose:** Main conversation message history container with auto-scroll to bottom.

#### `MessageBubble`
- **Purpose:** Renders individual message (User purple pill vs AI Avatar markdown response).
- **Props:** `role: 'user' | 'assistant'`, `content: string`, `timestamp: string`

#### `ChatInput`
- **Purpose:** Rounded input bar with attachment icon, input text field, and purple send button.
- **Props:** `onSend: (text: string) => void`, `isGenerating: boolean`

#### `SuggestedQuestions`
- **Purpose:** Horizontal scrollable row of prompt pills.
- **Props:** `questions: string[]`, `onSelect: (q: string) => void`

#### `ChatRightPanel`
- **Purpose:** Desktop side panel displaying Atharv AI avatar status, Quick Topics list, quote card, and lightbulb hint card.
