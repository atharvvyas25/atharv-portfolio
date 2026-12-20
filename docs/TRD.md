# Technical Requirement Document (TRD) — Atharv Portfolio

## 1. Executive Architecture Summary
The Atharv Portfolio technical architecture is designed to be **lightweight, ultra-fast, search-engine optimized, and highly maintainable**. It prioritizes static site pre-rendering for SEO while delivering an instant single-page application (SPA) user experience for interactive elements such as global search (`⌘K`), client-side skill progress bar animations, and the conversational Atharv AI chat engine.

---

## 2. Technology Stack Selection

### 2.1 Framework Evaluation & Recommendation
- **Recommended Framework:** **Next.js 14+ (App Router)** or **Vite + React (TypeScript)**.
- **Decision:** **Next.js 14+ with App Router (TypeScript)**.
- **Rationale:**
  - **Static Site Generation (SSG):** Pre-renders static HTML for `/`, `/projects`, `/projects/:slug`, `/skills`, `/about`, `/connect`, ensuring instant LCP (< 1.0s) and flawless SEO indexing.
  - **API Route Handlers:** Provides `/api/chat` for secure server-side execution of LLM API requests without exposing API secrets to the client.
  - **Zero-Config Vercel Deployment:** Seamless CI/CD integration.

### 2.2 Styling Strategy
- **Styling Architecture:** **Vanilla CSS / CSS Modules with Native CSS Custom Properties (Variables)** or **Tailwind CSS**.
- **Decision:** **Tailwind CSS + Custom Theme Token Extensions**.
- **Rationale:** Maps directly to the defined Design System tokens (`bg-app`, `bg-card`, `radius-xl`, pastel category utilities), while keeping bundle size negligible via Utility Purging.

### 2.3 State Management
- **Library:** **Zustand** or **React Context API**.
- **Decision:** **Zustand**.
- **Scope:** Lightweight global state store for:
  - Mobile Sidebar / Navigation Drawer open state.
  - Global Search Modal open/close state (`isSearchOpen`).
  - Active Chat Message History (`messages: ChatMessage[]`).
  - Active Filter Selection (`selectedFilter: string`).

---

## 3. Core System Architecture

```
                               ┌──────────────────────────────────┐
                               │           Client Browser         │
                               └────────────────┬─────────────────┘
                                                │
                      ┌─────────────────────────┴─────────────────────────┐
                      │                                                   │
                      ▼                                                   ▼
┌───────────────────────────────────────────┐       ┌───────────────────────────────────────────┐
│           Next.js App Router (SSG)        │       │             Zustand State Store           │
│   Pages & Static Components               │       │  - Search Modal State (isSearchOpen)     │
│   - Header, Sidebar, BottomNav            │       │  - Active Chat Messages                   │
│   - Home, Projects, Skills, ProjectDetail │       │  - Mobile Drawer Navigation State         │
└─────────────────────┬─────────────────────┘       └───────────────────────────────────────────┘
                      │
                      ▼
┌───────────────────────────────────────────┐
│            Local Data Layer               │
│   (TypeScript Static Modules in /data)    │
│   - profile.ts, projects.ts, skills.ts    │
│   - aiKnowledge.ts                        │
└─────────────────────┬─────────────────────┘
                      │
                      ▼ (During AI Query)
┌───────────────────────────────────────────┐
│           Next.js API Route Handler       │
│                /api/chat                  │
└─────────────────────┬─────────────────────┘
                      │
                      ▼ (HTTPS Server-to-Server)
┌───────────────────────────────────────────┐
│        Google Gemini API / OpenAI API     │
│      (Generates Context-Bound Answer)     │
└───────────────────────────────────────────┘
```

---

## 4. API & Data Architecture

### 4.1 Data Storage Model (V1)
- **Architecture:** Zero-database static data architecture.
- **Location:** `src/data/` containing strongly typed JSON / TypeScript constant files:
  - `profileData.ts`: General bio, title, location, quick stats, coffee count, social links.
  - `projectsData.ts`: Catalog of projects with metadata, features, screenshot URLs, tags, links.
  - `skillsData.ts`: Categorized skills array with proficiency percentages and category tags.
  - `experienceData.ts`: Timeline events, roles, companies, achievements.
  - `interestsData.ts`: Personal hobbies, coffee preferences, travel highlights.
  - `aiKnowledge.ts`: Structured facts, QA pairs, system prompt rules, hallucination guards.

### 4.2 AI Integration Architecture (`/api/chat`)
- **Request Flow:**
  1. Client sends POST to `/api/chat` with `{ messages: ChatMessage[] }`.
  2. Server injects `aiKnowledge.ts` context into System Prompt.
  3. Server invokes Gemini API (`gemini-1.5-flash` / `gemini-2.0-flash` or `gpt-4o-mini`).
  4. Response is streamed back to client UI via Server-Sent Events (SSE) or JSON stream.

---

## 5. Client-Side Search Architecture (`⌘K`)
- **Engine:** **Fuse.js** or **FlexSearch** (Client-side lightweight fuzzy search engine).
- **Index Construction:** Built at runtime from `projectsData.ts` and `skillsData.ts`.
- **Performance:** Instant search matching (< 5ms response time) without server requests.

---

## 6. Environment Variables & Security

```env
# AI Integration Secrets
GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_SITE_URL=https://atharvvyas.com

# Analytics & Monitoring (Optional V1)
NEXT_PUBLIC_GA_ID=
```

### Security Measures
- Server-side API key masking (API keys never exposed to client bundle).
- Strict Content Security Policy (CSP) headers.
- Sanitize HTML in markdown responses from AI chat (using `DOMPurify` or `rehype-sanitize`).

---

## 7. Performance & Optimization Strategy
- **Image Optimization:** Next.js `<Image />` component with WebP conversion, responsive `srcSet`, blur placeholders, lazy loading.
- **Font Optimization:** `next/font/google` for self-hosting `Inter` and `Caveat` without external layout shifts (CLS = 0).
- **Bundle Optimization:** Tree-shaking icon packs (`lucide-react`), lazy loading code split heavy modules (Framer Motion, Search modal).
- **Target Metrics:**
  - First Contentful Paint (FCP): < 1.0s
  - Time to Interactive (TTI): < 1.5s
  - Total Blocking Time (TBT): < 50ms
  - Cumulative Layout Shift (CLS): 0.00
