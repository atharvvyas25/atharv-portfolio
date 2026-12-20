# Testing Strategy — Atharv Portfolio

## 1. Quality Assurance Overview
The testing strategy guarantees visual accuracy, functional correctness, performance regression protection, accessibility compliance, and AI response safety across all supported screen breakpoints.

---

## 2. Testing Pyramid & Tooling

```
            ▲
           / \        E2E & Visual Regression (Playwright)
          /   \       Route transitions, ⌘K search, Mobile tab bar, Visual diffs
         /-----\
        /       \     Integration & AI Testing (Vitest + RTL)
       /         \    Chat stream handling, Project filters, Skill progress render
      /-----------\
     /             \  Unit Tests (Vitest)
    /               \ Data transformers, Search fuzzy index, Utility functions
   -------------------
```

---

## 3. Test Suites & Execution Details

### 3.1 Unit Testing (Vitest)
- **Scope:** Static data validation, data transformers, search indexing algorithms.
- **Coverage Targets:**
  - Verify all static JSON/TS data arrays (`projectsData`, `skillsData`, `aiKnowledge`) satisfy structural schemas.
  - Test Fuse.js search query utility returns exact matches for project names and stack keywords.
  - Test AI system prompt builder correctly formats context blocks.

### 3.2 Component & Integration Testing (React Testing Library)
- **Scope:** Interactive components (`Button`, `Card`, `ProjectFilter`, `SkillProgress`, `ChatInput`, `SearchModal`).
- **Key Test Cases:**
  - `SearchModal`: Verify pressing `⌘K` toggles search dialog open; typing "React" filters results list; clicking result triggers route callback.
  - `ProjectFilter`: Verify clicking "Node.js" filter tab renders only Node.js-tagged project cards.
  - `SkillProgress`: Verify progress bar `aria-valuenow` matches skill percentage prop.
  - `ChatInput`: Verify submitting a prompt triggers `onSend` callback and clears input field.

### 3.3 AI Response & Mock Testing
- **Scope:** API route handler (`/api/chat`) and AI Chat UI state.
- **Test Strategy:**
  - Mock Gemini API responses using Vitest MSW (Mock Service Worker).
  - Test streaming response rendering in `MessageBubble`.
  - Verify hallucination boundary fallback triggers when an unhandled context query is processed.

### 3.4 Accessibility Testing (axe-core & Pa11y)
- **Automated Audit:** Run `@axe-core/playwright` during CI pipeline build on all route paths (`/`, `/projects`, `/skills`, `/ai-chat`, `/connect`).
- **Checklist:** Zero critical or serious accessibility violations. Verified color contrast, heading hierarchy, aria-labels, and focus trap.

### 3.5 End-to-End & Responsive Visual Regression Testing (Playwright)
- **Viewport Matrix:** Test E2E flows across 390px (Mobile), 768px (Tablet), 1440px (Desktop).
- **Visual Diffs:** Compare rendered pages against reference visual baseline screenshots.

### 3.6 Production Build Verification
- **Command:** `npm run build`
- **Criteria:** TypeScript type check passes without errors (`tsc --noEmit`), zero lint warnings (`eslint`), static route generation succeeds for all static pages.
