# Development Reflection — Junaid Portfolio

**Student:** Junaid (BS Computer Science, UMT Lahore)  
**Pathway:** Aspiring Back-End Developer  
**Live URL:** `https://junaid1321.github.io/`  
**Date:** December 24, 2026  

## 1. Overview & Personal Ownership
I built this portfolio individually using semantic HTML5, CSS3, and vanilla JavaScript to present my back-end development focus alongside verifiable work from `tech-internship-portal`, `GameBoxd`, and `space-sync`. Rather than relying on a pre-built template or claiming industry employment I do not have, I structured each module around coursework, group collaboration (such as **SchedPulse**), and documented artifacts.

## 2. Key Technical Decisions
* **Vanilla Stack & GitHub Pages:** Keeping the site free of heavy front-end frameworks made deployment straightforward, kept asset loading predictable, and ensured I could explain every line of `css/styles.css` and `js/nav.js` during my viva.
* **Editorial Contrast on a Dark Theme:** Pairing a dark emerald-accented palette with a serif wordmark and drop-cap styling gave the portfolio a recognizable identity while keeping body copy readable.
* **Honest Interactive States:** The contact form performs client-side validation while explicitly stating that no messages are transmitted over the static host, and the Learning Journal reflects actual work periods (`Jun 2026` for `TechInternshipDB`, `Nov 2026` for responsive navigation, and December updates).

## 3. Challenges Encountered & Resolutions
* **Caching & Cross-Device Verification:** Browser caching initially hid CSS updates on secondary views; testing in incognito/private tabs and verifying both Brave on desktop and Chrome on mobile confirmed the live deployment.
* **Filter & Layout Edge Cases:** Aligning utility spacing (`.mt-1`, `.mt-2`), accessibility controls (skip link, `Escape` menu dismissal, ARIA states), and empty-state feedback forced tighter checks between markup and script behavior.

## 4. What I Would Improve Next
* Add dedicated automated tests or a small backend service for real form handling and API demonstrations.
* Expand `space-sync` and `GameBoxd` with unit test suites and clearer standalone tagging if additional CLI-only projects are added.
* Standardize cross-device typography fallbacks so display accents render identically across desktop and mobile operating systems.

## 5. AI Assistance Note
AI tools were used iteratively during drafting, code review, and documentation formatting; all final edits, repository commits, live browser checks, and viva explanations are my own.
