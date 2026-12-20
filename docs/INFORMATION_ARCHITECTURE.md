# Information Architecture (IA) — Atharv Personal Portfolio

## 1. Overview
The Information Architecture of the Atharv Portfolio is designed around a clean, predictable, non-hierarchical shallow navigation model. Visitors can access all primary content nodes within 1 click from either the desktop persistent left sidebar or the mobile floating bottom navigation bar.

---

## 2. Sitemap & Canonical Public Routes

```
Atharv Portfolio Root ( / )
├── Home ( / ) [Renders Mobile Intro Splash on first mobile load]
├── Projects Listing ( /projects )
│   ├── Ledgerly Detail ( /projects/ledgerly )
│   ├── Repli Detail ( /projects/repli )
│   ├── GiftEmotion Detail ( /projects/giftemotion )
│   └── Dynamic Project Slugs ( /projects/:slug )
├── Skills Visualizer ( /skills )
├── Experience Timeline ( /experience )
├── About Me ( /about )
├── Hobbies & Interests ( /interests )
├── Atharv AI Chat ( /ai-chat )
├── Let's Connect ( /connect )
└── 404 Not Found ( /404 )
```

---

## 3. Route Structure & Mapping

| Path | Component View | Layout Shell | Primary Purpose |
|---|---|---|---|
| `/` | `HomePage` | Desktop standard / Mobile tab | Overview dashboard, featured projects, AI query widget |
| `/projects` | `ProjectsPage` | Desktop standard / Mobile tab | Complete project repository, multi-category filters |
| `/projects/:slug` | `ProjectDetailPage` | Desktop standard / Mobile back-header | Deep-dive case studies, screenshots, feature list, stack breakdown |
| `/skills` | `SkillsPage` | Desktop standard / Mobile tab | Tech, tool, and soft skill proficiency breakdown |
| `/experience` | `ExperiencePage` | Desktop standard / Mobile tab | Career journey, education, and milestone timeline |
| `/about` | `AboutPage` | Desktop standard / Mobile tab | Bio, developer philosophy, background story |
| `/interests` | `InterestsPage` | Desktop standard / Mobile tab | Personal passions, side projects, coffee, travel, music |
| `/ai-chat` | `AIChatPage` | Desktop 3-column / Mobile full-chat | Interactive conversational interface with topic side panel |
| `/connect` | `ConnectPage` | Desktop modal/page / Mobile sub-screen | Contact options (Email, LinkedIn, GitHub, Instagram) |
| `/404` | `NotFoundPage` | Desktop minimal / Mobile minimal | Graceful route recovery |

---

## 4. Navigation Hierarchy & Contexts

### Desktop Navigation (Viewport ≥ 1024px)
- **Primary Persistent Component:** `Sidebar` (Left-hand fixed panel, 240px wide).
- **Navigation Options:**
  - **Brand Logo:** `Atharv ✨` (Clicking redirects to `/`)
  - **Primary Menu Items:**
    - `Home` (`/`) — Icon: 🏠 Home
    - `Projects` (`/projects`) — Icon: 📁 Projects
    - `Skills` (`/skills`) — Icon: 🎓 Skills
    - `Experience` (`/experience`) — Icon: 📄 Experience
    - `About` (`/about`) — Icon: 👤 About
    - `Interests` (`/interests`) — Icon: 🤍 Interests
    - `AI Chat` (`/ai-chat`) — Icon: 💬 AI Chat
  - **Utility Footer:** `Settings ⚙️` button & Decorative plant branding card ("Learn Build Grow Repeat.").
- **Top Utility Header:**
  - **Search Input:** Global `⌘K` search trigger (`Search projects, skills, or anything...`).
  - **Right Controls:** Notification Bell indicator 🔔, User Profile pill dropdown `A` ("Good Morning, Atharv").

### Mobile Navigation (Viewport < 768px)
- **Primary Persistent Component:** `BottomNavigation` (Floating pill bottom bar).
- **Mobile Top Header (`MobileHeader`):**
  - Left: Hamburger Menu `☰` / Back button `←` on detail screens.
  - Center: `Atharv ✨` Logo.
  - Right: Notification Bell 🔔, Profile Circle `A`.
- **Mobile Bottom Navigation Tabs (5 Core Items):**
  1. `Home` (`/`) — Active icon highlight
  2. `Projects` (`/projects`)
  3. `Skills` (`/skills`)
  4. `Chat` (`/ai-chat`)
  5. `Profile` (`/connect` or `/about`)

---

## 5. Page & Content Relationships

```
                        +----------------------+
                        |      Home Page       |
                        |         (/)          |
                        +----------+-----------+
                                   |
         +-------------------------+-------------------------+
         |                         |                         |
         v                         v                         v
+------------------+     +------------------+     +------------------+
|  Projects Page   |     |   Skills Page    |     |   AI Chat Page   |
|   (/projects)    |     |    (/skills)     |     |    (/ai-chat)    |
+--------+---------+     +------------------+     +--------+---------+
         |                                                 |
         v                                                 v
+------------------+                              +------------------+
|  Project Detail  | <--------------------------- | Suggested Topics |
| (/projects/:slug)|   (References project data)  | (Context Queries)|
+------------------+                              +------------------+
```

### Data Flow & Entity Relationships
1. **Projects Entity:** Links directly to `Skills` (tags like React, Node.js), `AI Knowledge` (project case studies fed into Atharv AI context), and `Connect` (Live URL and Source Code repositories).
2. **Skills Entity:** Grouped by category (`Frontend`, `Backend`, `Tools`, `Soft Skills`, `Other`). References projects where each skill was utilized.
3. **AI Knowledge Entity:** Aggregates data from `Profile`, `Projects`, `Skills`, `Experience`, and `Interests` to answer user questions contextually.
