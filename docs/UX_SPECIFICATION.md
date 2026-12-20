# UX Specification — Atharv Personal Portfolio

## 1. UX Design Philosophy
The user experience of the Atharv Portfolio is built around three core principles:
1. **Tactile Warmth & Tactility:** Warm porcelain background tones, soft rounded cards, glassmorphic header accents, and playful handwritten annotations remove the cold, clinical feel of standard tech dashboards.
2. **Contextual AI Integration:** AI assistance is not buried in a widget icon at the bottom corner; it is elevated as a first-class navigation item and inline prompt component.
3. **Frictionless Navigation:** Zero dead-ends. Every project, skill card, and quote card provides immediate pathways to related content, code links, or AI conversational deep-dives.

---

## 2. Screen-by-Screen UX Specifications

### 2.1 Mobile Intro / Splash Screen (`/intro` or Mobile Initial State)
- **Purpose:** Serve as a memorable, visual landing splash screen on mobile devices.
- **User Goal:** Quickly understand who Atharv is and enter the main portfolio experience.
- **Primary Action:** Click `Get Started →` pill button.
- **Secondary Action:** Read initial branding text & handwritten annotations ("Ideas to Impact", "Code Create Learn Grow").
- **Content Hierarchy:**
  1. Header: Brand Logo `Atharv ✨` + Sparkle graphic
  2. Tagline: "Build Design Solve Repeat."
  3. Visual Anchor: 3D character illustration with books, laptop, coffee cup, and doodle arrows
  4. CTA: Solid dark pill button `Get Started →`
  5. Footer: "A portfolio by Atharv Vyas"
- **Loading State:** Instant display (static graphic assets pre-cached or optimized WEBP).
- **Empty / Error State:** N/A (static route).
- **Success State:** Transitions seamlessly with a subtle slide/fade into `/` (Mobile Home).
- **Mobile vs Desktop Behavior:** Mobile exclusive screen (Desktop bypasses intro and loads full Desktop Home).
- **Accessibility:** Button aria-label: `"Get started and enter portfolio"`, full keyboard focus support.

---

### 2.2 Home Page (`/`)
- **Purpose:** Main entry overview showcase highlighting Atharv's positioning, stats, featured projects, and quick AI prompts.
- **User Goal:** Gain an immediate complete snapshot of Atharv's experience, top projects, and skills.
- **Primary Action:** Click `View My Work →` or click featured project card (`Ledgerly`).
- **Secondary Actions:** Click `More About Me`, click quick nav category pills (`Projects`, `Skills`, `Experience`, `About`), click AI prompt pill.
- **Content Hierarchy:**
  1. Header Bar: `⌘K` Search input, Notification icon, User dropdown.
  2. Hero Section: Badge `DEVELOPER • CREATOR • PROBLEM SOLVER`, Title `Hey, I'm Atharv 👋`, Subtitle, CTAs, 3D Character Illustration.
  3. Quick Stats Row: 4 summary cards (`6+ Projects`, `10+ Skills`, `3+ Years Experience`, `∞ Coffee`).
  4. AI Prompt Banner: `✨ Ask me anything about Atharv...` + horizontal pill questions.
  5. Featured Projects Section: Grid of 3 project cards + `+ More Projects` card.
  6. Bottom Widgets: Quote card, `Currently Learning` list, `Open to` collaboration pills.
- **Loading State:** Skeleton shimmer loaders for project cards and stats metrics.
- **Empty State:** N/A.
- **Error State:** Fallback error message card with "Retry loading featured projects" button.
- **Mobile Behavior:** Displays vertical layout with quick nav pills, single-column featured project stack, floating bottom nav bar.
- **Desktop Behavior:** Full 3-column container layout with persistent left sidebar.
- **Accessibility:** `h1` heading for hero title, landmark region `<main>`, focus trap within ⌘K search when active.

---

### 2.3 Projects Listing Page (`/projects`)
- **Purpose:** Full catalog of Atharv's personal software products and technical projects.
- **User Goal:** Filter and locate specific projects by tech stack or category.
- **Primary Action:** Click a project card to open `/projects/:slug`.
- **Secondary Action:** Click filter pill (e.g. `All`, `React`, `Node.js`, `AI`).
- **Content Hierarchy:**
  1. Section Header: Title `Projects`, Subtitle "A collection of web apps, tools, and experiments."
  2. Filter Bar: Pill tab buttons.
  3. Project Grid: Responsive 3-column grid (Desktop) or 1-column list (Mobile).
- **Loading State:** 6 animated skeleton card shimmers.
- **Empty State:** "No projects match the selected filter" with "Reset Filters" CTA.
- **Mobile Behavior:** Single-column scrollable stack with horizontal scroll filter pills.

---

### 2.4 Project Detail Page (`/projects/:slug`)
- **Purpose:** In-depth case study breakdown for a specific software project (e.g., Ledgerly, Repli).
- **User Goal:** Evaluate project scope, architecture, key features, screenshots, and live demo.
- **Primary Action:** Click `Visit Live App ↗` or `View Source 🐙`.
- **Secondary Action:** Switch tabs (`Overview`, `Features`, `Tech Stack`, `Screenshots`, `My Learnings`), view related projects.
- **Content Hierarchy:**
  1. Breadcrumb: `Projects > Project Name`
  2. Hero Banner: App Icon, Title, Pitch, Tags, Live & GitHub CTA buttons, Desktop/Mobile mockup image.
  3. Tab Navigation Bar: `Overview`, `Features`, `Tech Stack`, `Screenshots`, `My Learnings`.
  4. Key Features Grid: 6 feature cards with icons and descriptions.
  5. Screenshot Gallery: Interactive preview thumbnails.
  6. Right Sidebar Panel (Desktop): Project Info metadata, Quote, Tech Stack list, Related Projects card, Mini AI card.
- **Loading State:** Skeleton loader for hero mockup and metadata sidebar.
- **Error State:** 404 Project Not Found view if slug is invalid.

---

### 2.5 Skills Visualizer (`/skills`)
- **Purpose:** Visual matrix of technical stack proficiencies, tools, soft skills, and learning goals.
- **User Goal:** Rapidly verify Atharv's proficiency in Frontend, Backend, AI, and DevOps technologies.
- **Primary Action:** Click `↓ Download Resume` or inspect specific skill category bars.
- **Secondary Action:** Click category filter tabs (`Tech Skills`, `Other Skills`, `Tools`, `Soft Skills`), click bottom AI query pill.
- **Content Hierarchy:**
  1. Title Header: `MY SKILLS`, Subtitle, Doodle illustration ("Better Skills Brighter Tomorrow").
  2. Stats Summary Row: 4 metric cards (`10+ Technical Skills`, `6+ Projects Built`, `3+ Years Experience`, `Always Learning`).
  3. Category Filter Tabs + Resume Download Button.
  4. Skill Grid (2 columns on Desktop): Progress bars with percentage badges for each technology.
  5. Learning Next Card: Checklist of upcoming learning topics with chevron details.
  6. Bottom AI Query Bar.
- **Interaction Behavior:** Smooth animated progress bar fill upon load or tab switch.

---

### 2.6 Atharv AI Chat (`/ai-chat`)
- **Purpose:** Conversational interactive agent capable of answering questions about Atharv's background, portfolio, skills, and availability.
- **User Goal:** Get instant answers to custom or pre-selected questions without manually browsing every page.
- **Primary Action:** Type question into input bar and press `Enter` / Send button `🚀`.
- **Secondary Actions:** Click suggested question pills, click quick topic shortcuts in right side panel.
- **Content Hierarchy:**
  1. Center Chat Container: Header banner, message history (avatar bubbles for AI, purple pills for User), suggested question pills, input text field with attachment and send controls.
  2. Right Topic Panel (Desktop): AI Avatar card (`Atharv AI 🟢`), Quick Topics list (About, Education, Skills, Projects, Experience, Interests, Goals, Personal Life), Quote card, Popular Questions list, Hint card.
- **Loading State:** Animated typing dots (`...`) while AI response is being generated.
- **Error State:** Network error fallback: "Atharv AI is temporarily unavailable. Feel free to contact Atharv directly at atharvvyas25@gmail.com."
- **Mobile Behavior:** Full screen chat interface with suggested pills above sticky bottom chat input.

---

### 2.7 Connect Page (`/connect`)
- **Purpose:** Direct contact gateway and social links listing.
- **User Goal:** Reach out to Atharv for job opportunities, freelance work, or networking.
- **Primary Action:** Click `Send a Message` (`atharvvyas25@gmail.com`).
- **Secondary Actions:** Click `LinkedIn`, `GitHub`, or `Instagram` contact cards.
- **Content Hierarchy:**
  1. Badge: `LET'S CONNECT`
  2. Heading: "Let's Build Something Amazing Together"
  3. Subtitle paragraph
  4. Contact Channel Cards List (Email, LinkedIn, GitHub, Instagram)
  5. Bottom Quote Card: "Good people build great things. Let's connect!" + doodle annotation.
