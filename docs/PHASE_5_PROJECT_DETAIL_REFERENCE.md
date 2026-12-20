# PHASE 5 — PROJECT DETAIL REFERENCE SPECIFICATION

## 1. Reference Files Identified
- **Primary Desktop & Mobile Reference:** `design-reference/proj interface.png`
- **Secondary Mobile Alternate Reference:** `design-reference/ChatGPT Image Sep 7, 2026, 11_33_59 PM.png` (Screen 3 - Repli Case Study)

---

## 2. Desktop Reference Breakdown (`proj interface.png`)

### Page Composition & Layout Hierarchy
- **Width & Spacing:** Max-width page container inside `AppShell` main view area (~1280px container max).
- **Two-Column Split Layout:**
  - **Left Main Column (~68% width):** Hero Identity, Action CTAs, Summary, Tech Stack Tags, Hero Graphic Banner, Sub-Nav Bar, Key Features Grid, Screenshots Gallery.
  - **Right Sidebar Column (~32% width):** Project Info Card, Quote / Motto Card, Tech Stack Grid Card, Related Projects Card, Ask AI Assistant Card.

### Detail Sections & Visual Elements

#### 1. Hero Identity Block (Left Main)
- **Breadcrumb:** `Projects > Ledgerly` (Small muted text with chevron separator).
- **App Icon:** Large rounded square icon box (`64x64px`, `bg-[#047857]`) with high-contrast icon.
- **Title & Subtitle:** `Ledgerly` in bold sans typography (`32px/36px`), Subtitle `Personal Finance Tracker`.
- **Tagline:** `Track smarter. Live better.` in medium bold sans.
- **Long Summary:** 2-3 lines of explanatory copy detailing value proposition.
- **Tech Stack Badges:** Horizontal row of rounded outline/light pills (`React`, `Node.js`, `MongoDB`, `Charts`, `Tailwind CSS`).
- **Primary CTAs (Top Right of Hero):**
  - `Visit Live App ↗` (Dark `#18181B` filled pill button with white text and diagonal arrow).
  - `View Source` (White pill button with neutral border, GitHub icon, and text).

#### 2. Hero Visual Graphic Banner
- **Container:** Rounded light mint card container (`bg-[#ECFDF5]`, `border border-emerald-100`).
- **Handwritten Doodle:** `"Small Steps Big Results"` in Caveat/script font with arrow pointing to mockup.
- **Mockup Illustration:** 3D metallic laptop open displaying Ledgerly dashboard (`Total Balance ₹ 24,850`) + mobile phone mockup showing `₹ 8,420` + coffee mug with `"Track Save Repeat"` doodle text.

#### 3. In-Page Sub-Navigation Tabs Bar
- **Tab Pills:** `Overview`, `Features`, `Tech Stack`, `Screenshots`, `My Learnings`.
- **Active Indicator:** Underline or solid active pill tab styling (`Overview` active by default).

#### 4. Key Features Section
- **Header:** `Key Features` (`text-xl font-bold`).
- **2x3 Grid (6 Cards Total):**
  1. `Track Income & Expenses` (Mint icon box, green bar chart icon).
  2. `Visual Analytics` (Purple icon box, pie chart icon).
  3. `Set Financial Goals` (Peach/orange icon box, target icon).
  4. `Multiple Categories` (Red icon box, grid icon).
  5. `Secure & Private` (Blue icon box, lock icon).
  6. `Responsive Design` (Green icon box, laptop icon).

#### 5. Screenshots Gallery Section
- **Header:** `Screenshots`, Right action link: `See All →`.
- **4 Gallery Preview Cards:**
  1. `Dashboard` ("Overview of your finances") — `Total Balance ₹ 24,850 ↑ 12% this month`.
  2. `Expense Tracking` ("Categorize and manage") — `Food 38%`, `Shopping 22%`, `Transport 15%`, `Others 25%`.
  3. `Goals` ("Set and achieve your dreams") — `Buy a Bike 40%`, `Travel to Himalayas 40%`, `New Laptop 75%`.
  4. `Analytics` ("Visual insights") — Monthly Report bar graph (`Jan - Jun`).

---

### Right Sidebar Specifications

1. **Project Info Card:**
   - Bordered white card (`rounded-2xl p-5 border border-neutral-200/80`).
   - Fields:
     - `Year`: `2024`
     - `Role / Type`: `Personal Project`
     - `Category`: `Web Application`
     - `Live URL`: `https://ledgerly.app` (Interactive purple link).

2. **Quote / Motto Card:**
   - Soft mint green card (`bg-emerald-50 border border-emerald-100/80 rounded-2xl p-5`).
   - Quote mark `“` + Quote: `A small step towards financial freedom.` in italic.
   - Author: `— Atharv`.

3. **Tech Stack Grid Card:**
   - Header: `Tech Stack`.
   - 2x3 Grid of technical tool pills with icons (`React`, `Node.js`, `MongoDB`, `Tailwind CSS`, `Chart.js`, `Express.js`).

4. **Related Projects Card:**
   - Header: `Related Projects`.
   - Vertical stack of 3 related project items (`Repli`, `GiftEmotion`, `Portfolio Website`) with icon, title, subtitle, and right chevron `>`.

5. **Ask Atharv AI Banner:**
   - Dark black card (`bg-[#0F172A] rounded-2xl p-5 text-white`) with sparkle icon `✨`.
   - Text: `Ask me anything about Atharv... >`.

---

## 3. Mobile Reference Breakdown

- **Top Bar:** Back button `←`, Project name header, context menu `...`.
- **Single Column Stacking Order:**
  1. App Icon + Title + Subtitle
  2. Tagline + Long Description
  3. Tech Stack Tags
  4. Hero Visual Mockup Banner
  5. Primary CTAs (`Visit Live App ↗`, `Source Code`)
  6. Sub-Nav Bar (Horizontally scrollable)
  7. Key Features List (Vertical stack)
  8. Screenshots Gallery (Horizontal swipe or grid stack)
  9. Project Info Accordion / Card
  10. Related Projects List
  11. Ask AI Assistant Prompt Bar

---

## 4. Visual Attributes & Design Tokens
- **Primary Accent Colors:**
  - Ledgerly: `#047857` (Emerald green), `#ECFDF5` (Mint background container).
  - Repli: `#4F46E5` (Indigo/Purple), `#F0FDF4` (Soft green background container).
  - GiftEmotion: `#DC2626` (Red), `#FEF2F2` (Soft red background container).
  - PrimeStyle: `#D97706` (Amber), `#FFFBEB` (Soft beige background container).
  - Portfolio: `#7C3AED` (Purple), `#0F172A` (Dark slate background container).
  - AI Experiments: `#2563EB` (Blue), `#0B0F19` (Dark cosmic background container).
- **Typography:** Inter (Sans UI text) + Caveat (Handwritten doodles).
- **Border Radius:** `rounded-2xl` (16px) for cards, `rounded-3xl` (24px) for hero containers, `rounded-full` for CTAs and tech pills.
