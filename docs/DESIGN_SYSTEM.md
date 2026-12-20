# Design System Specification — Atharv Portfolio

## 1. Design System Philosophy & Aesthetic Direction
The visual system for Atharv is characterized as **Warm Tactile Modern**. It combines the structure of modern web application interfaces with the personality of hand-drawn editorial design and 3D character art.

Key Aesthetic Pillars:
- **Warm Porcelain Palette:** Warm white and cream background tones (`#FAF7F2`, `#FFFBF5`) replace sterile slate/gray backgrounds.
- **Card-Driven Layout:** Content is contained within soft white rounded cards with delicate border strokes (`rgba(0,0,0,0.06)`) and subtle elevation.
- **Playful Handwritten Annotations:** Hand-drawn brush typography and doodle arrows ("Ideas to Impact", "Same Person Different Ideas", "Build Design Solve Repeat") create an approachable, creative tone.
- **Vibrant Pastel Category Tokens:** Purposeful pastel color coding for tech categories, project tags, and section badges.

---

## 2. Color Tokens

### 2.1 Core Neutral Tokens
- `bg-app`: `#FAF7F2` (Primary body background - Warm Porcelain)
- `bg-card`: `#FFFFFF` (Card container background - Pure White)
- `bg-sidebar`: `#F9F6F0` (Sidebar panel background - Light Cream)
- `bg-subtle`: `#F4F0E8` (Subtle inset container background)
- `text-primary`: `#18181B` (Primary heading & body text - Deep Charcoal)
- `text-secondary`: `#52525B` (Secondary descriptions - Neutral Slate)
- `text-muted`: `#8E8E93` (Labels, timestamps, footers - Muted Gray)
- `border-card`: `rgba(0, 0, 0, 0.06)` or `#EFE9DF` (Delicate card border stroke)

### 2.2 Brand & Accent Tokens
- `accent-purple-primary`: `#7C3AED` / `#6C5CE7` (Primary interactive accent, send buttons, active state)
- `accent-purple-light`: `#EEECFF` / `#ECE6FF` (Pastel purple card highlight & active sidebar item background)
- `accent-dark`: `#1E1E22` (Solid dark CTA buttons & headers)
- `accent-dark-hover`: `#2D2D32`

### 2.3 Pastel Category Tokens (Cards & Progress Bars)
- **Green (Finance / Health / Success):**
  - `bg-pastel-green`: `#E8F5E9` / `#E6F4EA`
  - `text-pastel-green`: `#1E8E3E`
  - `bar-pastel-green`: `#34A853`
- **Peach / Orange (Skills / Tools):**
  - `bg-pastel-peach`: `#FFF3E0` / `#FEF7E0`
  - `text-pastel-peach`: `#B06000`
  - `bar-pastel-peach`: `#FB8C00`
- **Red / Pink (Experience / Gifting / Learning):**
  - `bg-pastel-red`: `#FFEAEA` / `#FCE8E6`
  - `text-pastel-red`: `#C5221F`
  - `bar-pastel-red`: `#E53935`
- **Blue (Projects / Soft Skills / Tech):**
  - `bg-pastel-blue`: `#E8F0FE`
  - `text-pastel-blue`: `#1A73E8`
  - `bar-pastel-blue`: `#4285F4`

*Note: Color hex values marked with exact values are extracted from reference images; slight variations across monitors are normalized under IMPLEMENTATION ASSUMPTION.*

---

## 3. Typography Hierarchy

### 3.1 Font Families
- **Primary Sans Font (UI & Body):** `Inter` or `Plus Jakarta Sans` or `Outfit` (Fallback: `system-ui, -apple-system, sans-serif`).
- **Handwritten / Brush Accent Font:** `Caveat` or `Patrick Hand` or `Architects Daughter` (Fallback: `cursive`). Used for doodles, annotations, and main hero brush heading.

### 3.2 Type Scale

| Level | Size (Desktop) | Size (Mobile) | Weight | Line Height | Font Family | Usage |
|---|---|---|---|---|---|---|
| Display / Brush | 40px - 48px | 32px - 36px | Bold (700) | 1.1 | Handwritten Brush | Splash Title, "Hey, I'm Atharv" |
| H1 Page Title | 28px - 32px | 24px - 28px | Bold (700) | 1.2 | Primary Sans | Screen Main Titles ("Skills", "Ledgerly") |
| H2 Section Heading | 20px - 24px | 18px - 20px | SemiBold (600) | 1.3 | Primary Sans | "Featured Projects", "Key Features" |
| H3 Card Title | 16px - 18px | 15px - 16px | SemiBold (600) | 1.4 | Primary Sans | Skill category titles, project names |
| Body Main | 14px - 16px | 14px | Regular (400) | 1.5 | Primary Sans | Paragraph descriptions, chat messages |
| Label / Badge | 12px - 13px | 11px - 12px | Medium (500) | 1.3 | Primary Sans | Tags, stats labels, timestamps |
| Doodle Annotation | 14px - 16px | 12px - 14px | Medium (500) | 1.2 | Handwritten | "Ideas to Impact", "Same Person..." |

---

## 4. Spacing Scale (4px / 8px Grid Base)

- `space-1`: `4px`
- `space-2`: `8px`
- `space-3`: `12px`
- `space-4`: `16px` (Standard card padding on mobile)
- `space-5`: `20px`
- `space-6`: `24px` (Standard card padding on desktop)
- `space-8`: `32px` (Section gap)
- `space-12`: `48px` (Major section vertical separation)

---

## 5. Shape, Border Radius & Elevation Tokens

### Border Radius
- `radius-sm`: `8px` (Badges, tag pills, small inputs)
- `radius-md`: `12px` (Stats cards, small icons)
- `radius-lg`: `16px` (Standard project cards, skill category cards)
- `radius-xl`: `24px` (Hero banner cards, main app containers)
- `radius-full`: `9999px` (Pill buttons, search bars, bottom navigation bar)

### Shadows & Elevation
- `shadow-sm`: `0 2px 4px rgba(0,0,0,0.03)`
- `shadow-card`: `0 4px 12px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.02)`
- `shadow-floating`: `0 12px 32px rgba(0,0,0,0.08)` (Command-K modal, floating bottom nav bar)

---

## 6. Component Specs

### 6.1 Buttons
- **Primary Solid Black Pill:**
  - Background: `#1E1E22`, Text: `#FFFFFF`, Height: `44px` (Mobile) / `48px` (Desktop), Border Radius: `9999px`, Padding: `0 24px`, Font Weight: `600`.
  - Icon: Chevron arrow `→` or external arrow `↗`.
- **Secondary Outlined Pill:**
  - Background: `transparent` or `#FFFFFF`, Border: `1.5px solid #D4D4D8`, Text: `#1E1E22`, Height: `44px`, Radius: `9999px`, Padding: `0 20px`.
- **Purple Action Circle Button:**
  - Background: `#7C3AED`, Shape: Circle (`40px x 40px`), Icon: White send arrow `→` or `🚀`.

### 6.2 Cards & Containers
- Standard Card background: `#FFFFFF`
- Border: `1px solid rgba(0,0,0,0.06)`
- Corner Radius: `16px` to `20px`
- Hover State: Subtle vertical lift (`transform: translateY(-2px)`) + shadow boost (`0 6px 16px rgba(0,0,0,0.06)`).

### 6.3 Inputs & Search Bar
- **Global Search (`⌘K`):**
  - Background: `#FFFFFF`, Height: `42px`, Border Radius: `9999px`, Border: `1px solid #E5E7EB`, Icon: Search glass left, Badge: `⌘K` right.
- **Chat Input Bar:**
  - Background: `#FFFFFF`, Height: `52px`, Border Radius: `9999px`, Padding: `0 16px`, Attachment icon left, Sparkle icon inside, Send button right.

### 6.4 Progress Bars (Skills Visualizer)
- Track Background: `#F3F4F6` (Light neutral gray track, height `8px`, radius `9999px`).
- Fill Bar: Color-coded by category (Purple, Green, Orange, Pink, Blue), smooth CSS transition width `0.8s ease-out`.

---

## 7. Imagery & Illustration Guidelines
1. **3D Avatar Character Art:** Clean 3D cartoon avatar of Atharv (black hoodie, holding laptop, sitting on stacked books) used as the primary visual anchor in hero sections and splash screens.
2. **Potted Plant Elements:** Pastel 3D or stylized potted plant illustrations placed in card corners to reinforce organic warmth.
3. **Handwritten Doodle Annotations:** Black ink SVG brush arrows and text doodles pointing to key visual elements.

---

## 8. Motion & Micro-Interactions
- **Page Transitions:** 200ms ease-in-out opacity fade.
- **Button Hover / Active:** `scale(0.98)` on press.
- **Progress Bar Animation:** Triggered when skill container scrolls into view.
- **Modal Search (⌘K):** Scale fade in (`scale(0.95) → scale(1)` over 150ms).
- **Reduced Motion:** If `prefers-reduced-motion: reduce` is enabled, all scale transitions and width fill animations execute instantly without duration.
