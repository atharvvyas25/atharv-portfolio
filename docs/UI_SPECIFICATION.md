# UI Specification — Atharv Portfolio

## 1. Overview
This document provides complete visual and structural UI specifications for every screen identified from the reference images. Implementation engineers must follow these exact layout, hierarchy, and component relationships.

---

## 2. Screen-by-Screen UI Specifications

### 2.1 Mobile Intro / Splash Screen
- **Reference Image:** `input_file_0.png` (Screen 1) / `ChatGPT Image Sep 7, 2026, 11_33_59 PM.png`
- **Device Context:** Mobile Viewport (390px x 844px portrait).
- **Background:** `#FAF6F0` (Warm light cream).
- **Layout Structure:** Single vertical flex column with top padding `44px` (status bar area) and bottom fixed CTA container.
- **Header:** Title `Atharv` in 36px brush script font with accent blue/purple spark doodle `✨`.
- **Tagline:** "Build Design Solve Repeat." (handwritten cursive stack, 18px).
- **Center Graphic Container:**
  - 3D Animated Avatar character sitting on stack of books ("IDEAS", "CODE", "COFFEE", "A BETTER ME").
  - Potted plant on books. Coffee cup labeled "Good Things Take Time".
  - Doodle text annotations with arrows: "Ideas to Impact" (top left), "Code Create Learn Grow" (right side).
- **Bottom CTA Section:**
  - Solid dark black pill button `Get Started →` (height 52px, width 100%, background `#1E1E22`, white text 16px bold).
  - Footer label: "A portfolio by Atharv Vyas" (12px muted text `#8E8E93`, centered).

---

### 2.2 Mobile Home Screen
- **Reference Image:** `input_file_0.png` (Screen 2) & `input_file_2.png` (Mobile panel) / `home.png`
- **Device Context:** Mobile Viewport (390px x 844px).
- **Background:** `#FAF7F2`.
- **Top Header Bar:**
  - Left: "Hey, I'm Atharv 👋" (24px bold primary title) + Subtitle "Full Stack Developer & Problem Solver" (14px neutral gray).
  - Right: Circular Avatar `A` with dark background (40px x 40px).
- **Quick Nav Category Grid (2x2 Grid):**
  - 4 rounded square cards (height 80px, radius 16px, background colors specified below):
    1. `</>` Projects (Lavender `#EEECFF` bg, purple icon)
    2. `🎓` Skills (Peach `#FFF3E0` bg, brown icon)
    3. `📄` Experience (Pink `#FFEAEA` bg, red icon)
    4. `👤` About (Mint `#E8F5E9` bg, green icon)
- **Quote Banner Card:**
  - Background `#EEECFF` (Light lavender), radius 16px, inner padding 16px.
  - Text: "“ Turning ideas into real, useful products. ”" (handwritten style, 15px).
- **AI Query Quick Bar:**
  - White input pill: `✨ Ask me anything about Atharv...` + purple send button `→`.
- **Featured Projects Section:**
  - Header: "Featured Projects" (18px bold) + "See All →" link (14px purple).
  - Project Cards (Vertical Stack):
    - Card 1: `Ledgerly` (Green app icon box, subtitle "Personal finance tracker with insights", chevron `>`).
    - Card 2: `Repli` (Purple dumbbell app icon box, subtitle "AI-powered fitness planner for everyone", chevron `>`).
    - Card 3: `GiftEmotion` (Red gift app icon box, subtitle "Personalized kids apparel & gifting platform", chevron `>`).
- **Floating Bottom Navigation Bar:**
  - Height 64px, background `#FFFFFF`, radius 9999px pill, shadow `shadow-floating`.
  - 4 Tab Items: `Home` (Active lavender pill highlight), `Projects`, `Skills`, `Profile`.

---

### 2.3 Desktop Home Screen
- **Reference Image:** `input_file_2.png` / `home.png`
- **Device Context:** Desktop Viewport (1440px x 900px+).
- **Layout Grid:** 3-Column shell: Left Sidebar (240px fixed), Main Content Area (flex-1), Top Header Bar (full width top).
- **Sidebar Navigation:**
  - Logo: `Atharv ✨` (22px brush script).
  - Nav Items: `Home` (Active, lavender `#ECE6FF` bg, purple text), `Projects`, `Skills`, `Experience`, `About`, `Interests`, `AI Chat`.
  - Bottom Card: Plant graphic + "Let's build a better tomorrow." annotation + `⚙️ Settings` button.
- **Top Header Bar:**
  - Search Input: `🔍 Search anything about Atharv...` with shortcut badge `⌘K`.
  - Right items: Notification bell icon with red notification dot 🔔, User dropdown `A` ("Good Morning, Atharv").
- **Hero Card (Main Canvas Top):**
  - Card Container: White `#FFFFFF`, radius 24px, inner padding 32px.
  - Left content: Badge `DEVELOPER • CREATOR • PROBLEM SOLVER` (12px uppercase slate), Title `Hey, I'm Atharv 👋` (36px brush title), Subtitle "Turning ideas into real, useful products.", CTAs: `View My Work →` (Solid black pill) and `More About Me` (Outline pill).
  - Right content: 3D character illustration holding laptop on stack of books + doodle annotation: "Same Person Different Ideas".
- **Summary Stats Cards (Row of 4):**
  - `📁 Projects 6+`, `</> Skills 10+`, `📊 Experience 3+ Years`, `☕ Coffee ∞`.
- **AI Prompt Banner Card:**
  - Full width white container with lavender inner card: `✨ Ask me anything about Atharv...`, send button `→`, suggested question pills below (`What does Atharv do?`, `Which technologies does he know?`, `Tell me about his projects`, `What are his future goals?`, `What are his hobbies?`).
- **Featured Projects Grid:**
  - 3 Horizontal Project Cards + 1 `+ More Projects` card.
  - Card details: App icon, Title, description, stack tags (`React`, `Node.js`, `MongoDB`), external arrow link `↗`.
- **Bottom Row Widgets:**
  - Left Card: Quote "“ Good people build great things. ” — Atharv".
  - Center Card: `Currently Learning` bullet checklist.
  - Right Card: `Open to` (Collaboration, Interesting Projects, Good Conversations) + doodle arrow "Ideas to Impact".

---

### 2.4 Desktop Skills Screen
- **Reference Image:** `input_file_1.png` / `skills.png`
- **Device Context:** Desktop Viewport (1440px x 900px).
- **Header:** `MY SKILLS` badge, Title `Skills ✨`, Subtitle "Tools, technologies and abilities I use to turn ideas into real products.", Doodle graphic top right ("Better Skills Brighter Tomorrow").
- **Summary Stats Cards Row:**
  - 4 cards: `10+ Technical Skills`, `6+ Projects Built`, `3+ Years Hands-on Experience`, `Always Learning`.
- **Tab Bar + Action:**
  - Filter Tabs: `Tech Skills` (Active underline), `Other Skills`, `Tools`, `Soft Skills`.
  - Right CTA: `↓ Download Resume` (Outline pill button).
- **Skill Grids (2 Columns x 3 Rows):**
  - Section 1: `Frontend Development` (Badge `90%`): Progress bars for React.js (90%), JavaScript (85%), HTML5 (90%), CSS3 (85%), Tailwind CSS (80%). Color: Purple progress fill.
  - Section 2: `Backend Development` (Badge `80%`): Progress bars for Node.js (85%), Express.js (80%), MongoDB (80%), Python (70%), MySQL (70%). Color: Green progress fill.
  - Section 3: `Tools & Platforms` (Badge `75%`): Git & GitHub (85%), VS Code (90%), Figma (75%), Postman (70%), Vercel / Netlify (70%). Color: Orange progress fill.
  - Section 4: `Other Skills` (Badge `70%`): Generative AI (75%), System Design (65%), Data Structures (C++) (70%), Cloud Basics (AWS) (60%), Linux Basics (60%). Color: Pink progress fill.
  - Section 5: `Soft Skills` (Badge `85%`): Problem Solving (90%), Communication (80%), Time Management (85%), Adaptability (80%), Continuous Learning (90%). Color: Blue progress fill.
  - Section 6: `Learning Next`: Arrow list items (Advanced System Design, DevOps & CI/CD, Cloud (AWS), AI/ML Integration, Building Scalable Products).
- **Bottom AI Query Bar:**
  - `✨ Ask me anything about Atharv...` + send button `→` + suggested pills.

---

### 2.5 Desktop AI Chat Screen
- **Reference Image:** `input_file_3.png` / `ai.png`
- **Device Context:** Desktop Viewport (1440px x 900px).
- **Header:** `✨ Atharv AI` Title, Subtitle "Ask me anything about Atharv".
- **Center Chat Container (Flex-1):**
  - Banner doodle: "Same Person Different Perspective".
  - Message Stream: Avatar bubbles for AI, purple pill bubbles for User queries.
  - Suggested Question Pills: Scrollable pill bar above input.
  - Chat Input pill: Sparkle icon, text input, paperclip attachment, purple send circle `🚀`.
  - Microtext footer: "Answers are based on Atharv's public portfolio and shared information."
- **Right Side Info Panel (320px wide):**
  - Atharv AI Status Card: Avatar image + `Atharv AI 🟢` ("Always here to talk about Atharv").
  - Quick Topics List: About Atharv, Education & Background, Skills & Tech Stack, Projects, Experience, Interests & Hobbies, Goals & Aspirations, Personal Life.
  - Quote Card: "“ Turning questions into meaningful conversations. ” — Atharv AI".
  - Popular Questions List: Bulleted list with chat bubble icons.
  - Lightbulb Hint Card: "Try asking something different. You might be surprised!".

---

### 2.6 Desktop Project Detail Screen ("Ledgerly")
- **Reference Image:** `input_file_4.png` / `proj interface.png` & `projects.png`
- **Device Context:** Desktop Viewport (1440px x 900px).
- **Breadcrumb:** `Projects > Ledgerly`
- **Hero Card:**
  - Left: Large green app icon with bar chart graphic, Title `Ledgerly`, Subtitle `Personal Finance Tracker`, Description paragraph, Stack Tags (`React`, `Node.js`, `MongoDB`, `Charts`, `Tailwind CSS`), Action Buttons `Visit Live App ↗` (Solid black pill) and `View Source 🐙` (Outline pill).
  - Right Visual: Mockup graphics of desktop & mobile screens (`₹ 24,850`, financial graphs) + doodle "Small Steps Big Results".
- **Content Navigation Tabs:** `Overview` (Active), `Features`, `Tech Stack`, `Screenshots`, `My Learnings`.
- **Key Features Grid (3 Columns x 2 Rows):**
  - Track Income & Expenses, Visual Analytics, Set Financial Goals, Multiple Categories, Secure & Private, Responsive Design.
- **Screenshots Section:**
  - 4 screen thumbnails: Dashboard, Expense Tracking, Goals, Analytics.
- **Right Metadata Sidebar Panel:**
  - Project Info Card: Year `2024`, Type `Personal Project`, Platform `Web Application`, URL `https://ledgerly.app`.
  - Quote Card: "“ A small step towards financial freedom. ” — Atharv".
  - Tech Stack Card: Stack icon grid.
  - Related Projects: Cards for Repli, GiftEmotion, Portfolio Website.
  - Bottom Mini AI Card.

---

### 2.7 Mobile Connect Screen
- **Reference Image:** `input_file_0.png` (Screen 4)
- **Device Context:** Mobile Viewport (390px x 844px).
- **Header:** Back arrow `←`, `...` options.
- **Badge:** `LET'S CONNECT` (Lavender pill).
- **Title:** "Let's Build Something Amazing Together" (Playful bold typography).
- **Subtitle:** "I'm always open to exciting opportunities, collaborations or just a good conversation about tech, ideas or life."
- **Action Cards Stack:**
  - Card 1: `Send a Message` (`atharvvyas25@gmail.com`, telegram/paper plane icon, right arrow `>`).
  - Card 2: `LinkedIn` (`Connect with me`, LinkedIn icon, right arrow `>`).
  - Card 3: `GitHub` (`Check out my code`, GitHub icon, right arrow `>`).
  - Card 4: `Instagram` (`See what I'm up to`, Instagram icon, right arrow `>`).
- **Quote Card:** Lavender background: "“ Good people build great things. Let's connect! ”" + doodle text "Same Page? Let's Go!".
