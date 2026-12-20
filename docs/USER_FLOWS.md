# User Flows Specification — Atharv Personal Portfolio

## 1. Overview
This document models the end-to-end user journeys across desktop and mobile form factors. Each flow details user triggers, UI transitions, system responses, and fallback branches.

---

## 2. Core User Journey Flowcharts

### 2.1 First Visit Journey (Mobile vs Desktop)

#### Mobile First Visit (Includes Splash / Intro Screen)
```
[User Opens Site on Mobile]
          │
          ▼
┌───────────────────────────────────┐
│     Mobile Intro/Splash View      │
│  "Atharv - Build Design Solve"    │
│   3D Character Illustration       │
└─────────────────┬─────────────────┘
                  │
          User Clicks "Get Started →"
                  │
                  ▼
┌───────────────────────────────────┐
│          Mobile Home View         │
│     "Hey, I'm Atharv 👋"          │
└───────────────────────────────────┘
```

#### Desktop First Visit
```
[User Opens Site on Desktop]
          │
          ▼
┌───────────────────────────────────┐
│        Desktop Home Page          │
│   Sidebar + Hero Banner           │
│   Featured Projects + Stats       │
└───────────────────────────────────┘
```

---

### 2.2 Home → Projects → Project Detail Flow

```
[Home Page View]
       │
       ├─────────────────────────────────┐
       │ Click "View My Work →"          │ Click Featured Project Card
       ▼                                 ▼
┌───────────────────────┐     ┌───────────────────────┐
│   Projects Listing    │     │ Project Detail Page   │
│  (/projects)          │     │ (/projects/ledgerly)  │
└──────────┬────────────┘     └───────────────────────┘
           │
  Click Specific Project
           │
           ▼
┌───────────────────────┐
│ Project Detail Page   │
│ - Key Features        │
│ - Tech Stack          │
│ - Screenshots Gallery │
│ - Live / Source Links │
└───────────────────────┘
```

---

### 2.3 AI Chat Journey & Suggested Questions

```
[User Opens AI Chat (/ai-chat)]
               │
               ▼
┌───────────────────────────────────────────────┐
│         Atharv AI Chat Window                 │
│ Initial Greeting: "Hi there! I'm Atharv AI..." │
└──────────────────────┬────────────────────────┘
                       │
         ┌─────────────┴─────────────┐
         │                           │
         ▼                           ▼
[Types Custom Prompt]     [Clicks Suggested Question Pill]
"What does Atharv do?"    (e.g., "What are his main skills?")
         │                           │
         └─────────────┬─────────────┘
                       │
                       ▼
┌───────────────────────────────────────────────┐
│         System Appends Message                │
│    Shows Typing Indicator (...)               │
└──────────────────────┬────────────────────────┘
                       │
                       ▼
┌───────────────────────────────────────────────┐
│    Displays Structured Markdown Response      │
│    Renders Follow-up Suggested Question Pills │
└───────────────────────────────────────────────┘
```

---

### 2.4 Command-K Global Search Flow

```
[User Presses '⌘K' or Clicks Header Search Bar]
                       │
                       ▼
┌───────────────────────────────────────────────┐
│          Global Search Modal Opens            │
│   Input: "Search projects, skills, or..."     │
└──────────────────────┬────────────────────────┘
                       │
       User Types Query (e.g., "React")
                       │
                       ▼
┌───────────────────────────────────────────────┐
│       Instant Search Results Rendered         │
│  - Projects: Ledgerly, Portfolio              │
│  - Skills: React.js (Frontend 90%)            │
│  - Pages: Skills (/skills)                    │
└──────────────────────┬────────────────────────┘
                       │
         User Press 'Enter' or Clicks Item
                       │
                       ▼
┌───────────────────────────────────────────────┐
│       Navigates to Selected Target Route      │
│       Modal Automatically Closes              │
└───────────────────────────────────────────────┘
```

---

## 3. Step-by-Step Flow Specifications

### Flow 1: Home → Skills Visualizer
1. **User Action:** Clicks `Skills` in Desktop Sidebar or Mobile Quick Nav Pill (`🎓 Skills`).
2. **System Response:** Route switches to `/skills` with tab selection default to `Tech Skills`.
3. **UI Animation:** Skill progress bars animate smooth width transitions (0% → 90% React.js, 0% → 85% Node.js).
4. **User Options:** 
   - Switch category tab (`Other Skills`, `Tools`, `Soft Skills`).
   - Click `↓ Download Resume` to trigger PDF download.
   - Click bottom AI prompt pill: "What tech stack do you use?" to open pre-filled AI Chat.

### Flow 2: Project Detail → External Links
1. **User Action:** User views project detail page (e.g. `/projects/ledgerly`).
2. **Primary Actions Available:**
   - Click `Visit Live App ↗` button -> Opens `https://ledgerly.app` in new browser tab with `rel="noopener noreferrer"`.
   - Click `View Source 🐙` button -> Opens GitHub repository link in new tab.
3. **Secondary Navigation:** Click related project card at bottom right sidebar to navigate to another case study.

### Flow 3: Let's Connect & Contact Channels
1. **User Action:** Clicks `Connect` in navigation or home CTA.
2. **System Response:** Renders `/connect` view with options:
   - `Send a Message` (`atharvvyas25@gmail.com`) -> Triggers `mailto:` handler or inline copy feedback.
   - `LinkedIn` (`Connect with me`) -> External link to LinkedIn profile.
   - `GitHub` (`Check out my code`) -> External link to GitHub profile.
   - `Instagram` (`See what I'm up to`) -> External link to Instagram.
