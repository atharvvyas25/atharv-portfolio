# Product Requirement Document (PRD) — Atharv Personal Portfolio

## 1. Product Overview
**Product Name:** Atharv  
**Product Type:** Interactive Personal Developer Portfolio & Digital Product Showcase  
**Primary Positioning:** Developer • Creator • Problem Solver  
**Primary Message:** "Turning ideas into real, useful products."  

Atharv is a next-generation interactive portfolio web application built to represent Atharv Vyas—a Full Stack Developer and digital product creator. Rather than acting as a standard static resume site, Atharv functions as a personal product experience. It invites visitors to explore featured software projects, analyze interactive technical skill visualizations, review background and experience, and engage directly with an integrated AI assistant ("Atharv AI") to query Atharv's background, codebases, and philosophy in real time.

---

## 2. Product Vision
To redefine the digital portfolio into an immersive, highly tactile, product-grade web experience that seamlessly combines aesthetic excellence, interactive storytelling, and conversational AI intelligence to communicate technical competence, design sensibility, and problem-solving capability.

---

## 3. Problem Statement
Traditional software engineer portfolios suffer from three major shortcomings:
1. **Generic Aesthetic & Wall of Text:** Standard portfolios look like formatted PDFs or plain dashboards, failing to leave a memorable visual impression on recruiters, founders, or potential collaborators.
2. **Static & Passive Consumption:** Visitors must manually scroll through static bullet points to gather information about experience, stack choices, or project context.
3. **Lack of Personal & Technical Narrative:** Portfolios often fail to explain *why* a project was built, *what* problems were solved, or *how* the developer thinks.

**Solution:** Atharv provides a warm, tactile, card-based interface with micro-interactions, explicit design system tokens, 3D illustrative elements, detailed project breakdowns, and an AI Chat assistant trained on Atharv's exact profile to answer any recruiter or visitor query instantly.

---

## 4. Goals & Non-Goals

### Goals (V1 Scope)
- **Visual Fidelity:** Achieve 100% visual fidelity to the approved reference design system (warm porcelain backgrounds `#FAF7F2`, pill containers, pastel category cards, custom handwritten annotations, and 3D avatar visual anchors).
- **Core Route Coverage:** Deliver high-performance routes for `/`, `/projects`, `/projects/:slug`, `/skills`, `/experience`, `/about`, `/interests`, `/ai-chat`, `/connect`, and `/404`.
- **Interactive AI Assistant:** Implement Atharv AI (Phase 1: Structured JSON Knowledge Base + LLM Integration) capable of answering questions regarding skills, projects, background, and goals with zero hallucinations.
- **Responsive Adaptability:** Deliver native, distinct mobile and desktop navigation and layout patterns (Sidebar on Desktop, Floating Bottom Bar on Mobile).
- **SEO & Performance:** Achieve 95+ Lighthouse scores for Performance, Accessibility, Best Practices, and SEO.

### Non-Goals (Out of V1 Scope)
- **CMS / Admin Panel:** Dynamic editing via a headless CMS or admin interface (content will be stored in structured TypeScript data modules in V1).
- **Full RAG Vector Database:** Vector search via Pinecone/Weaviate (Phase 1 uses structured context injection; RAG is reserved for V2).
- **User Authentication / Accounts:** Visitor account registration or login.
- **E-commerce / Payment Processing:** Direct online payment handling for freelance services (Connect page handles lead collection via direct contact options).

---

## 5. Target Users & Personas

### Primary User Personas
1. **Tech Recruiters & Engineering Hiring Managers:**
   - **Goal:** Quickly evaluate Atharv's technical stack, project depth, experience level (3+ years), and live deployments within 60 seconds.
   - **Needs:** High-level summary stats (10+ skills, 6+ projects), visible GitHub/Live links, download resume CTA, clear stack breakdown.
2. **Product Founders & Potential Collaborators:**
   - **Goal:** Assess product thinking, UX design sensibility, and problem-solving ability for freelance, contract, or co-founder roles.
   - **Needs:** Detailed project case studies ("Ledgerly", "Repli", "GiftEmotion"), key feature lists, screenshots, and direct contact options.
3. **Fellow Developers & Tech Enthusiasts:**
   - **Goal:** Explore code quality, modern tech stack implementations (React, Node.js, GenAI, MongoDB), and test the AI chat experience.
   - **Needs:** Interactive chat interface, source code links, clear architecture.

---

## 6. Page & Feature Inventory (V1)

| Route | Page Name | Primary Objective | Key Features / Components |
|---|---|---|---|
| `/` (Mobile) | Mobile Splash / Intro | Brand introduction & entry point | 3D Character illustration, handwritten typography, "Get Started →" CTA |
| `/` | Home | Overview hero & key showcase | Hero card, stats summary, quick nav pills, AI prompt bar, featured project cards, learning/open-to widgets |
| `/projects` | Projects | Complete portfolio listing | Filterable grid by stack/category, project cards with tags, external live links |
| `/projects/:slug` | Project Detail | Comprehensive case study | Hero banner, app icon, key features, screenshot gallery, tech stack breakdown, related projects, live & GitHub buttons |
| `/skills` | Skills Visualizer | Tech & soft skills breakdown | Category progress bars (Frontend, Backend, Tools, Soft Skills, Other), learning next checklist, resume download |
| `/experience` | Experience | Professional timeline | Career timeline, role deliverables, achievements, company details |
| `/about` | About Me | Personal background & ethos | Personal bio, philosophy, 3D avatar visual anchor, personal milestones |
| `/interests` | Hobbies & Interests | Personality & side passions | Non-tech interests (travel, music, fitness, business ideas), photo/card grid |
| `/ai-chat` | Atharv AI | Conversational portfolio agent | Multi-turn chat UI, suggested prompt pills, topic sidebar panel, popular questions, hint card |
| `/connect` | Let's Connect | Contact & social channels | Interactive contact links (Email, LinkedIn, GitHub, Instagram), quote cards, direct messaging CTA |
| `/404` | Not Found | Page error recovery | Custom 404 illustration, "Back to Home" navigation |

---

## 7. User Stories

### Core Portfolio Navigation
- **US-1.1:** As a recruiter, I want to see a concise summary of Atharv's experience, project count, and key skills on the homepage so I can immediately verify qualification.
- **US-1.2:** As a hiring manager, I want to filter projects by tech stack (e.g., React, Node.js, GenAI) so I can evaluate relevant experience.
- **US-1.3:** As a visitor, I want to click on a project card to view an in-depth case study with live app and source code links.
- **US-1.4:** As a user on a mobile device, I want a sticky bottom navigation bar with quick access to Home, Projects, Skills, Chat, and Profile.

### Skills & Resume
- **US-2.1:** As a recruiter, I want to view categorized skill proficiency bars (Frontend, Backend, Tools, Soft Skills) so I can understand technical strengths.
- **US-2.2:** As a visitor, I want a direct "Download Resume" button on the Skills page so I can save Atharv's resume offline.

### AI Chat Experience
- **US-3.1:** As a visitor, I want to ask Atharv AI questions like "What projects has Atharv built?" or "What are his future goals?" and receive instant, accurate answers.
- **US-3.2:** As a visitor, I want to click suggested question pills (e.g., "Tell me about his projects", "Where is he from?") to auto-populate the chat input.
- **US-3.3:** As a user, I want the AI chat to gracefully handle unknown questions by directing me to contact Atharv directly.

---

## 8. Functional & Non-Functional Requirements

### Functional Requirements
- **FR-1 Layout Persistence:** The App Shell must render a persistent sidebar on desktop (min-width 1024px) and a fixed top bar + bottom navigation bar on mobile (width < 768px).
- **FR-2 Global Search:** Command-K (`⌘K`) hotkey opens a modal search input to filter projects, skills, and site routes instantly.
- **FR-3 Dynamic Routing:** `/projects/:slug` dynamically resolves project data based on slug (e.g. `ledgerly`, `repli`, `gift-emotion`).
- **FR-4 AI Streaming Response:** Atharv AI chat interface must display loading indicator during query execution and render markdown formatted text responses.
- **FR-5 Interactive Visualizer:** Skill progress bars must animate to their target percentage upon entering viewport.

### Non-Functional Requirements
- **NFR-1 Performance:** First Contentful Paint (FCP) < 1.2s; Largest Contentful Paint (LCP) < 2.0s on standard 4G connections.
- **NFR-2 Accessibility:** Full keyboard navigation support (`Tab`, `Enter`, `Escape`, `⌘K`), clear focus indicators, WCAG 2.1 AA color contrast compliance.
- **NFR-3 Responsiveness:** Seamless layout adjustments across 360px, 390px, 430px, 768px, 1024px, 1280px, and 1440px+ viewports without visual overlap or scroll leaks.
- **NFR-4 Data Reliability:** Structured knowledge base fallback ensures Atharv AI never hallucinates incorrect personal facts or non-existent projects.

---

## 9. Success Criteria & Metrics
- **Visual Accuracy:** 100% match with reference design tokens, spacing, font weights, and rounded corner radii.
- **Lighthouse Performance Score:** ≥ 95 on Desktop and Mobile.
- **AI Query Accuracy:** 100% accurate responses for all pre-defined knowledge domain questions.
- **Cross-Browser Compatibility:** Flawless rendering in Chrome, Safari, Firefox, and Edge.

---

## 10. Future Scope (V2+)
- **V2.1 Vector RAG AI Engine:** Integrate Pinecone + OpenAI Embeddings for semantic document retrieval over technical blog posts and detailed architecture docs.
- **V2.2 Dynamic CMS Integration:** Connect Sanity.io or Contentful for real-time project edits without deployment cycles.
- **V2.3 Interactive Playground:** Live code sandbox widgets for featured open-source libraries.
