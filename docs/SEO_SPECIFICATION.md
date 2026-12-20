# SEO Specification — Atharv Portfolio

## 1. Overview
The SEO strategy ensures maximum visibility on search engines for queries relating to Atharv Vyas, Full Stack Developer, React Developer, Node.js Engineer, and featured project names like *Ledgerly* and *Repli*.

---

## 2. Page Meta Tags & Title Mapping

| Route | Page Title | Meta Description |
|---|---|---|
| `/` | Atharv Vyas — Full Stack Developer & Product Builder | Developer, Creator, Problem Solver. Turning ideas into real, useful products. Explore portfolio projects, technical skills, and interactive AI assistant. |
| `/projects` | Software Projects & Apps — Atharv Vyas | Explore web applications, AI tools, and full-stack software products built by Atharv Vyas using React, Node.js, and GenAI. |
| `/projects/ledgerly` | Ledgerly — Personal Finance Tracker | Ledgerly is a simple, privacy-focused personal finance tracker for managing income, expenses, and financial goals. Built by Atharv Vyas. |
| `/projects/repli` | Repli — AI Personal Fitness Companion | Repli creates personalized workout plans based on goals, lifestyle, and available equipment. Built by Atharv Vyas. |
| `/skills` | Technical Skills & Stack — Atharv Vyas | Comprehensive skill matrix of Atharv Vyas including React.js, Node.js, Express, MongoDB, Python, Tailwind CSS, and System Design. |
| `/about` | About Atharv Vyas — Developer & Creator | Learn about Atharv Vyas's background, developer philosophy, experience, and product creation journey. |
| `/ai-chat` | Atharv AI — Interactive Portfolio Assistant | Ask Atharv AI anything about Atharv Vyas's skills, projects, background, and availability in real time. |
| `/connect` | Connect with Atharv Vyas — Email, LinkedIn, GitHub | Get in touch with Atharv Vyas for full-time opportunities, project collaborations, or tech conversations. |

---

## 3. Open Graph (OG) & Social Card Metadata

```html
<!-- Default Open Graph Tags -->
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Atharv Portfolio" />
<meta property="og:title" content="Atharv Vyas — Full Stack Developer & Product Builder" />
<meta property="og:description" content="Turning ideas into real, useful products. Explore featured projects, skill visualizer, and Atharv AI." />
<meta property="og:image" content="https://atharvvyas.com/og-image.png" />
<meta property="og:url" content="https://atharvvyas.com" />

<!-- Twitter Card Tags -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Atharv Vyas — Developer Portfolio" />
<meta name="twitter:description" content="Turning ideas into real, useful products." />
<meta name="twitter:image" content="https://atharvvyas.com/og-image.png" />
```

---

## 4. Structured Data (JSON-LD) Schemas

### 4.1 Person Schema (Root `/`)
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Atharv Vyas",
  "jobTitle": "Full Stack Developer",
  "description": "Full Stack Developer & Problem Solver turning ideas into real, useful products.",
  "url": "https://atharvvyas.com",
  "sameAs": [
    "https://github.com/atharvvyas",
    "https://linkedin.com/in/atharvvyas",
    "https://instagram.com/atharvvyas"
  ],
  "knowsAbout": ["React.js", "Node.js", "JavaScript", "Generative AI", "MongoDB", "Tailwind CSS"]
}
```

### 4.2 SoftwareApplication Schema (Project Detail `/projects/ledgerly`)
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Ledgerly",
  "operatingSystem": "Web",
  "applicationCategory": "FinanceApplication",
  "description": "Personal finance tracker with privacy-focused insights.",
  "author": {
    "@type": "Person",
    "name": "Atharv Vyas"
  }
}
```

---

## 5. Technical SEO File Assets
- `sitemap.xml`: Automatically generated route sitemap listing static pages and dynamic project detail paths.
- `robots.txt`: Allows indexing of all public routes while disallowing `/api/*`.
