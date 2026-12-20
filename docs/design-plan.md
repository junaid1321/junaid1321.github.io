# Design Plan

## 1. Sitemap (Single-Page Layout with Modular Sections)
All 12 required modules live on `index.html` with smooth anchor navigation and clear section IDs:
1. `#home` — Home & Professional Identity
2. `#about` — About Me
3. `#pathway` — Career Pathway (Back-End Developer)
4. `#skills` — Skills & Competencies
5. `#education` — Education & Learning Achievements
6. `#projects` — Project Gallery (filterable cards)
7. `#case-studies` — Project Case Studies (13-point breakdowns inside expandable `<details>` panels or modals)
8. `#roadmap` — Career Roadmap (6–12 months)
9. `#resume` — Resume & Professional Profiles
10. `#journal` — Learning Journal (3+ original entries)
11. `#contact` — Contact (validated demonstration form + manual email placeholder)
12. Header / Mobile Drawer / Back-to-Top / Footer — Navigation & Site Utilities

## 2. Visual Direction & Color Palette
Dark developer theme with high contrast (WCAG AA friendly) and clean monospace accents:
- **Background:** `#0d1117` (primary), `#161b22` (cards / surfaces)
- **Borders:** `#30363d`
- **Primary Text:** `#e6edf3`
- **Muted Text:** `#8b949e`
- **Accent:** `#58a6ff` (links, active nav, buttons, focus rings)
- **Success / Status:** `#3fb950` (completed / live), `#d29922` (in progress)
- **Error:** `#f85149` (form validation errors)
- **Identity Mark:** Clean `JB` or `J` SVG monogram inside the header/hero

## 3. Typography
- **Headings & Body:** System sans-serif (`Inter`, `Segoe UI`, system-ui, sans-serif)
- **Code / Tags / Repo Labels:** Monospace (`JetBrains Mono`, `Consolas`, monospace)
- **Scale:**
  - `H1` (Hero Name/Headline): `clamp(2rem, 5vw, 3.25rem)`
  - `H2` (Section Titles): `clamp(1.5rem, 3vw, 2rem)`
  - `Body`: `1rem` (`line-height: 1.6`)

## 4. Responsive Layout & Breakpoints
- **Mobile (`~360px`):** Single-column stacked layout, collapsible hamburger menu, full-width buttons and cards, zero horizontal overflow.
- **Tablet (`~768px`):** 2-column grid for project cards and skill groups, compact top nav or drawer.
- **Desktop (`~1280px`):** Max container width `1100px` centered, horizontal sticky nav, 2–3 column grids for skills/projects/journal cards.

## 5. Wireframe Sketches
- Rough sketches for Mobile (`360px`), Tablet (`768px`), and Desktop (`1280px`) to be saved in `assets/img/` (e.g., `wireframe-desktop.png`, `wireframe-mobile.png`) before final submission.
