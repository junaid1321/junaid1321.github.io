# Testing Report — Junaid Portfolio (`https://junaid1321.github.io/`)

**Student:** Junaid (BS Computer Science, UMT Lahore)  
**Pathway:** Aspiring Back-End Developer  
**Date:** December 24, 2026  

## 1. Test Environment
* **Live URL:** `https://junaid1321.github.io/`
* **Desktop Browser:** Brave (Windows 11) — ~1280 px viewport
* **Mobile Browser:** Google Chrome (Android, Samsung Galaxy A15) — ~360 px viewport
* **Responsive Breakpoints Checked:** ~360 px (mobile), ~768 px (tablet), ~1280 px (desktop)

## 2. Test Cases & Results

| ID | Test Area | Steps / Check | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| TC-01 | Live Deployment (FR-18, NFR-13) | Open `https://junaid1321.github.io/` over HTTPS on desktop & mobile | Page loads with no broken assets or 404s | Pass |
| TC-02 | Resume PDF (FR-11) | Click "Download Resume (PDF)" in Hero and Resume sections | Opens valid 2-page PDF (`Junaid_-_Resume.pdf`) | Pass |
| TC-03 | Project Evidence & Links (FR-09, FR-12) | Open all 9 case-study screenshots, Codecademy proof, GitHub, and LinkedIn links | All internal assets and external profiles load accurately | Pass |
| TC-04 | Project Gallery Filters (FR-08, FR-17) | Click `ALL`, `SQL / DATABASE`, `PYTHON`, `CLI / SYSTEMS` | Cards filter correctly; empty state displays if no match | Pass |
| TC-05 | Mobile Navigation (FR-16) | Tap `Menu` on mobile, click a section link, and press `Escape` on keyboard | Menu opens/closes cleanly; `Escape` closes and returns focus | Pass |
| TC-06 | Scroll-Spy & Utilities (FR-16) | Scroll through sections; click `Back to top ↑` | Active nav link updates; page scrolls smoothly to `#home` | Pass |
| TC-07 | Contact Form Validation (FR-14, FR-15) | Submit empty/invalid inputs, then valid inputs | Field errors show, typed text is preserved, honest demo notice appears | Pass |
| TC-08 | Accessibility (NFR-04) | Press `Tab` on load; inspect labels, contrast, and focus outlines | Skip link appears on focus and jumps to `#main-content` | Pass |
| TC-09 | Responsiveness (NFR-01) | Inspect layout on Brave desktop & Chrome mobile | Grids stack cleanly with no horizontal overflow | Pass |

## 3. Known Limitations
* **Demonstration Contact Form:** Because the site is statically hosted on GitHub Pages without a backend, the form validates input client-side and explicitly notes that messages are not sent. Visitors are directed to `junaid.avais1590@gmail.com`.
* **CLI Filter Behavior:** `space-sync` carries `data-category="python cli"`. Filtering strictly by `CLI / SYSTEMS` triggers the empty-state reset prompt rather than matching multi-tag entries as a standalone CLI-only project.
* **Cross-Device Serif Rendering:** `"Times New Roman"` and the hero `::first-letter` drop cap can render slightly differently on Android devices where Times New Roman is not installed locally.

## 4. Conclusion
All core functional requirements (FR-01 to FR-18), responsive layouts, external links, and downloadable artifacts passed verification on both Brave (desktop) and Chrome (mobile). No critical errors remain for deployment.
