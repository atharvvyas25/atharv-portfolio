# Architecture Decision Records (ADR) — Atharv Portfolio

## ADR-001: Web Framework Selection — Next.js 14+ (App Router) vs Vite React SPA
- **Status:** Approved
- **Context:** The portfolio requires optimal Search Engine Optimization (SEO) for personal branding, instant initial page load performance, and server-side secret protection for the Atharv AI LLM integration endpoint.
- **Alternatives Considered:**
  1. *Vite + React SPA:* Fast dev setup, but client-rendered single page applications suffer from poor initial search engine indexing for dynamic project pages and expose API keys unless an external server function is deployed separately.
  2. *Astro:* Excellent SSG, but less seamless for highly stateful client-side React applications like the Atharv AI chat interface.
- **Decision:** Select **Next.js 14+ (App Router with TypeScript)**.
- **Consequences:** Provides built-in Static Site Generation (SSG) for all portfolio pages, zero-config Vercel deployment, and `/api/chat` Route Handlers for secure AI secret management.

---

## ADR-002: Design Token & Styling Strategy — CSS Variables + Tailwind CSS
- **Status:** Approved
- **Context:** The reference UI specifications dictate a strict warm porcelain palette (`#FAF7F2`), glassmorphism header cards, custom pill radii (`radius-xl`), and vibrant pastel category badges.
- **Alternatives Considered:**
  1. *Plain CSS Modules:* Functional but leads to repetitive style boilerplate across card components.
  2. *Styled Components / CSS-in-JS:* Increases JavaScript bundle size and incurs runtime style injection overhead.
- **Decision:** Use **Tailwind CSS extended with custom CSS variable tokens**.
- **Consequences:** Enables rapid utility-first development while guaranteeing 100% adherence to the defined design system.

---

## ADR-003: Mobile Bottom Navigation Tab Mapping vs Desktop Sidebar
- **Status:** Approved / Resolved Visual Conflict
- **Context:** Reference image `input_file_1.png` (Desktop Sidebar) lists 7 navigation routes (`Home`, `Projects`, `Skills`, `Experience`, `About`, `Interests`, `AI Chat`), whereas mobile reference images (`input_file_0.png`, `input_file_1.png`) show a 4 or 5-item bottom bar (`Home`, `Projects`, `Skills`, `Chat`, `Profile`).
- **Alternatives Considered:**
  1. *Include all 7 routes in mobile bottom nav:* Clutters mobile UI and violates minimum touch target sizes.
  2. *Use a hamburger drawer exclusively on mobile:* Adds navigation friction for core pages.
- **Decision:** Implement a dual-navigation model:
  - **Desktop (≥ 1024px):** Persistent sidebar with all 7 primary routes.
  - **Mobile (< 768px):** Floating bottom navigation pill bar with 5 primary tabs: `Home` (`/`), `Projects` (`/projects`), `Skills` (`/skills`), `Chat` (`/ai-chat`), and `Profile` (`/connect`).
  - Mobile top header hamburger menu provides access to secondary routes (`/experience`, `/about`, `/interests`).

---

## ADR-004: Phase 1 AI Architecture — Context-Injected LLM API vs Full Vector RAG
- **Status:** Approved
- **Context:** Atharv AI must answer questions about Atharv's profile, skills, projects, and goals accurately without hallucinations.
- **Alternatives Considered:**
  1. *Vector Database RAG (Pinecone + Embeddings):* Over-engineered for V1 portfolio data size (~50-100KB total text data). Adds database latency and monthly infrastructure cost.
  2. *Pure Client-Side Rule Engine:* Simple, but lacks natural conversational capabilities and context understanding.
- **Decision:** Implement **Phase 1 Structured Context Injection**:
  - Store Atharv's verified facts and QA pairs in `src/data/aiKnowledge.ts`.
  - Next.js API route `/api/chat` injects this structured context into the System Prompt for Gemini 1.5 Flash / OpenAI API.
  - Plan RAG upgrade for Phase 2 when long-form blog content and commit histories are added.

---

## ADR-005: Data Layer Architecture — Static TypeScript Data Modules
- **Status:** Approved
- **Context:** The portfolio content (projects, skills, bio, timeline) needs to be decoupled from presentation components while remaining lightweight and fast.
- **Alternatives Considered:**
  1. *Headless CMS (Sanity / Contentful):* Unnecessary API fetch overhead and CMS subscription complexity for a personal portfolio.
  2. *Markdown / MDX Files:* Good for blog posts, but less structured for complex typed cards (e.g. key feature grids, progress bar percentages).
- **Decision:** Store data in strongly-typed **TypeScript constant modules** (`src/data/*.ts`).
- **Consequences:** Guarantees strict compile-time type checking, zero runtime fetch latency, and seamless SSG pre-rendering.

---

## ADR-006: Icon System Strategy — Lucide React
- **Status:** Approved (Phase 1)
- **Context:** The design system requires clean, consistent linear icons for navigation items (Home, Folder, BarChart, FileText, User, Heart, MessageSquare, Settings, Bell, Search).
- **Alternatives Considered:**
  1. *FontAwesome / Heroicons:* Inconsistent icon weights relative to reference specifications.
  2. *Custom inline SVGs:* Unnecessary code bloat for common UI control icons.
- **Decision:** Select **Lucide React** (`lucide-react`) as the single icon library system and wrap dynamic navigation icons in `@/components/common/IconResolver.tsx`.
- **Consequences:** Ensures uniform icon scale, stroke width (1.75px / 2px), and bundle tree-shaking.

---

## ADR-007: Single Source of Truth Navigation Configuration
- **Status:** Approved (Phase 1)
- **Context:** Navigation metadata must be shared across Desktop Sidebar, Mobile Header, Mobile Bottom Nav, and Mobile Navigation Drawer without duplicating route arrays.
- **Decision:** Centralize all route metadata, icons, and badges in `@/config/navigation.ts`.
- **Consequences:** Modifying or extending a route in future phases automatically updates all navigation shell components consistently.

---

## ADR-008: Global Search Architecture & Mobile Search Trigger
- **Status:** Approved (Phase 2)
- **Context:** The application topbar features a search input trigger (`⌘K`). Search must operate fast across client-side portfolio entities (Projects, Skills, Pages, Topics) with keyboard navigation and full mobile accessibility.
- **Decision:**
  1. Use **Fuse.js** client-side fuzzy search engine configured in `@/lib/search.ts` indexing typed portfolio items in `@/data/searchData.ts`.
  2. Implement global keyboard shortcut (`Cmd+K` / `Ctrl+K`) guarded against text input fields.
  3. Expose a dedicated Search icon button in the mobile header and search button inside the mobile drawer to open the unified `SearchModal` surface on mobile devices.
- **Consequences:** Delivers instant (< 5ms) fuzzy search matching with zero server request overhead while remaining completely responsive.

---

## ADR-009: GSAP Motion System & Animation Architecture
- **Status:** Approved (Phase 3 Finalization)
- **Context:** The portfolio requires restrained, high-fidelity UI animation for component entrances, grid staggers, and interactive micro-effects without layout thrashing or accessibility issues.
- **Decision:**
  1. Standardize on **GSAP (GreenSock Animation Platform)** with `ScrollTrigger` as the single motion engine.
  2. Scope all React component animations using `gsap.context()` inside `useEffect` for clean lifecycle cleanup on unmount.
  3. Enforce strict `prefers-reduced-motion` checks across all animation helpers (`@/lib/animations/gsap.ts`).
- **Consequences:** Eliminates memory leaks, guarantees GPU-accelerated motion (`transform`, `opacity`), and preserves 100% accessibility compliance.



