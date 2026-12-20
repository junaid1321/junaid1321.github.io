# Requirements Document

## 1. Mandatory Portfolio Modules (12)
1. **Home and Professional Identity** — Name, "Aspiring Back-End Developer" headline, short intro, monogram visual, CTA buttons, visible resume link, and selected skills/work preview.
2. **About Me** — BSCS background at UMT, interests, strengths, values, motivation, and honest experience statement.
3. **Career Pathway** — Back-End Developer role explanation, responsibilities, target internship opportunities, and current-vs-required skill comparison.
4. **Skills and Competencies** — Categorized skills with descriptive proficiency levels (`foundational understanding`, `practiced in coursework`, `applied independently in a project`), evidence links, and active learning priorities.
5. **Education and Learning Achievements** — UMT BSCS (Oct 2024 – Spring 2028 [VERIFY]), Beaconhouse A-Levels (Aug 2022 – Jun 2024), relevant coursework, Codecademy Learn C++, and CS50 Python (in progress).
6. **Project Gallery** — `tech-internship-portal`, `GameBoxd`, and `space-sync` with cards, category filters, empty-filter state, and links.
7. **Project Case Studies** — 13-point case study for each featured project, including honest limitations.
8. **Career Roadmap** — 6–12 month plan from current Back-End base toward stronger backend/API skills and long-term Cloud Security Engineer specialization.
9. **Resume and Professional Profiles** — Readable summary, downloadable PDF resume (`assets/resume/`), GitHub, and LinkedIn.
10. **Learning Journal** — At least 3 original, dated entries documenting real challenges and fixes.
11. **Contact** — Email placeholder (`[EMAIL_PLACEHOLDER]` until added manually), validated form (name, email, subject, message), error preservation, and clearly labeled demonstration form feedback.
12. **Navigation and Site Utilities** — Responsive header/mobile menu, active-section indicator, back-to-top button, footer, and meaningful page titles.

## 2. Functional Requirements (FR-01 to FR-18)
| ID | Requirement | Target Acceptance |
| --- | --- | --- |
| FR-01 | Display professional identity | Name and Back-End Developer pathway visible in Home |
| FR-02 | Present personal background | Accessible About section with original copy |
| FR-03 | Explain career choice | Role, motivation, responsibilities, and prep covered |
| FR-04 | Organize skills | Categorized current vs. learning goals |
| FR-05 | Connect skills to evidence | Skills link to supporting repos/projects |
| FR-06 | Display education | Accurate UMT/A-Level and training details |
| FR-07 | Present 3+ projects | 3 cards (`tech-internship-portal`, `GameBoxd`, `space-sync`) |
| FR-08 | Filter projects | Category filter updates cards and can reset |
| FR-09 | Open case studies | Each card opens its full 13-point case study |
| FR-10 | Present career roadmap | Timelines, outputs, and status indicators shown |
| FR-11 | Resume download | Link opens/downloads valid PDF from `assets/resume/` |
| FR-12 | Open professional profiles | Working GitHub and LinkedIn links |
| FR-13 | Learning journal | At least 3 original entries displayed |
| FR-14 | Validate contact input | Required-field and email-format validation with field errors |
| FR-15 | Truthful contact feedback | Explicitly states demonstration form does not send messages |
| FR-16 | Responsive navigation | Works on desktop and mobile with pointer and keyboard |
| FR-17 | Interactive states | Clear empty, error, and success/demo states |
| FR-18 | Online access | Published GitHub Pages URL loads site and assets |

## 3. Non-Functional Requirements (NFR-01 to NFR-13)
| ID | Requirement | Expected Standard |
| --- | --- | --- |
| NFR-01 | Responsiveness | No unintended horizontal scroll at ~360px, 768px, and 1280px |
| NFR-02 | Usability | Easy access to pathway, projects, resume, and contact |
| NFR-03 | Visual consistency | Shared colors, type scale, spacing, and button styles |
| NFR-04 | Accessibility | Semantic HTML, alt text, focus rings, labels, contrast, keyboard support |
| NFR-05 | Performance | Optimized assets, minimal dependencies, no major layout shifts |
| NFR-06 | Browser compatibility | Tested in at least 2 modern browsers |
| NFR-07 | Reliability | All links, downloads, filters, and forms work without broken states |
| NFR-08 | Maintainability | Clean folder layout (`css/`, `js/`, `docs/`, `assets/`) |
| NFR-09 | Security | No keys, passwords, or exposed credentials |
| NFR-10 | Privacy | No home address, IDs, or private records; email added manually |
| NFR-11 | Content integrity | Honest claims, original descriptions, no fake achievements |
| NFR-12 | Extendability | Easy to add new projects, skills, and journal entries |
| NFR-13 | Deployment quality | HTTPS on GitHub Pages, working assets, no leftover placeholders in final submission |
