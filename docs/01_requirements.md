# 1. Requirements baseline and Agile plan

## 1.1 Context
A personal website of Mariya Ganibek, 3rd-year Computer Science and Software Engineering student at KBTU (Almaty). Built for TSIS #01 (Software Engineering) with a vibe-coding workflow: Claude (Anthropic) as the AI coding assistant, a GitHub repository and InfinityFree free hosting.

Honest note on order: the first prototype (v0.1) was generated from the brief's required content list and constraints. The requirements below were written down formally with IDs after v0.1 and then used for every later change, test and review.

## 1.2 Target audience and user goals
| Audience | Goal on the site |
|---|---|
| Teacher / KBTU staff | Check education, completed courses, projects and the engineering evidence quickly |
| Recruiters, internship mentors | See skills, projects, plans (Go backend, later DevOps) and how to contact Mariya |
| Classmates, team-mates, school community | Read about achievements, hobbies and activities |
| Kazakh, Russian and English speakers | Read everything in their own language on desktop or phone |

## 1.3 Scope
In scope: 5 pages (Home, Education, Projects, Activities, Contact), custom 404, 3 languages, responsive layout, animations that can be turned off, contact by e-mail without a server-side form, privacy statement, deployment on InfinityFree over HTTPS.

## 1.4 Constraints
- Free InfinityFree hosting and free subdomain (mariya-ganibek.free.nf); nothing bought.
- Static files only (InfinityFree supports PHP, but no server logic is needed).
- Truthful content only; no phone number, home address, ID numbers, grades or documents.
- Deadline 06 Dec 2026; individual work.
- Owner's style rules: plain hyphen instead of long dash, no code comments, no AI-sounding filler text.

## 1.5 Exclusions
- No login / authentication (nothing private is stored on the site, so there is no restricted area).
- No photos of Mariya or other people, no certificates or documents.
- No blog, CMS, database or server-side contact form.
- No analytics, cookies set by the site, or third-party scripts.

## 1.6 Risks
| ID | Risk | Mitigation |
|---|---|---|
| RK-01 | AI invents facts (projects, skills) | Every fact checked with the owner; the invented "Smart Campus" project was removed in v0.2 |
| RK-02 | Oversharing personal data | Content classification (section 2), AGENTS.md rule, review before each deploy |
| RK-03 | Wrong or machine-like Kazakh / Russian text | Owner reviews translations; same structure in all 3 content files |
| RK-04 | Free host limits (ads, cookie, downtime, no headers) | Static site, small size, documented limitations in 04_Demo.txt |
| RK-05 | Animations hurt accessibility | prefers-reduced-motion + Pause button (FR-11) |
| RK-06 | Browser caches an old release after deploy | Version query `?v=` on CSS/JS files |
| RK-07 | Account security (GitHub, InfinityFree) | Passwords never shared with the AI tool or put in the repo; GitHub access through the official GitHub App |

## 1.7 Functional requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The site has 5 main pages (Home, Education, Projects, Activities, Contact) with the same navigation on every page; the current page is marked. | Must |
| FR-02 | Home shows a short introduction, roles, what Mariya does now, future plans and the languages she speaks. | Must |
| FR-03 | Education shows KBTU, the school (faculty), the major, the previous high school, current courses and completed courses with accurate descriptions. | Must |
| FR-04 | Projects shows study and school projects with role and description, and a skills list; links only when safe to publish. | Must |
| FR-05 | Activities shows hobbies (with animated icons), an achievements timeline and extracurricular activities. | Must |
| FR-06 | A language switch (KK / RU / EN) is on every page; it keeps the visitor on the same page and the choice is remembered between pages. | Must |
| FR-07 | All content, navigation labels, buttons, validation messages, page titles and meta descriptions exist in Kazakh, Russian and English. | Must |
| FR-08 | Contact shows the e-mail address and a form (name, e-mail, message) validated in the active language; a valid form opens the visitor's e-mail app and sends nothing to a server. | Must |
| FR-09 | A short privacy statement is on the Contact page and linked from the footer of every page. | Must |
| FR-10 | An unknown URL shows a custom 404 page with a working link home. | Should |
| FR-11 | A "Pause animations" button in the footer stops all motion; the choice is remembered. | Should |

## 1.8 Non-functional requirements
| ID | Category | Requirement and measure |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal scroll at 360, 390, 768, 1280 and 1920 px; menu button on screens up to 800 px. |
| NFR-02 | Usability | Every main page is one click away from any page; switching language does not change the page; labels are the same terms in all languages. |
| NFR-03 | Accessibility | WCAG 2.1 AA intent: correct `lang`, one h1 per page, skip link, visible focus, keyboard use, contrast at least 4.5:1 for text, decorative SVG hidden, reduced motion respected; axe-core reports 0 violations. |
| NFR-04 | Privacy | The site sets no cookies itself, uses no analytics or trackers, has no server-side form and publishes no phone, address, ID numbers, grades or documents. |
| NFR-05 | Security | HTTPS only (http redirects to https); no secrets in the repository; every dynamic value is escaped before insertion; form length limited (1000 characters); external links use rel="noopener noreferrer". |
| NFR-06 | Performance | No runtime libraries, web fonts or images except a small SVG favicon; all text, CSS and JS for a page under 100 KB (measured 71 KB). |
| NFR-07 | Maintainability | Content separated from presentation in `content-kk/ru/en.js` with the same structure; no build step; README.md and AGENTS.md describe structure, commands and rules. |
| NFR-08 | Dependability and compatibility | UTF-8 everywhere; a bad saved language falls back to a valid one; without JavaScript a message in 3 languages is shown; works in current Chrome, Edge, Firefox and Safari. |

## 1.9 User stories and acceptance criteria
| Story | Acceptance criteria (Given / When / Then) | Covers |
|---|---|---|
| US-01 As a teacher, I want to find Mariya's education and courses fast, so that I can check the required content. | AC-01 Given I am on any page, when I click "Education" in the navigation, then I see KBTU, the faculty, the major, the high school, current courses and completed courses. | FR-01, FR-03 |
| US-02 As a Kazakh-speaking visitor, I want to read the site in Kazakh, so that I understand everything. | AC-02 Given I am on any main page, when I press "KK", then all text, the page title, the meta description and `<html lang>` change to Kazakh and I stay on the same page. AC-03 Given I chose a language, when I open another page or come back with a plain URL, then the site is still in that language. | FR-06, FR-07 |
| US-03 As a visitor on a phone, I want the site to fit my screen, so that I can read without zooming or side scrolling. | AC-04 Given a screen 360 to 390 px wide, when I open any page, then there is no horizontal scroll and the Menu button opens and closes the navigation. | NFR-01 |
| US-04 As a recruiter, I want to write to Mariya easily, so that I can offer an internship without my data going to an unknown server. | AC-05 Given the contact form, when I submit it with an empty or wrong field, then I see an error in my language under that field and focus moves to the first wrong field. AC-06 Given valid input, when I submit, then my e-mail app opens with the message, nothing is sent to a server, and more than 1000 characters cannot be entered. | FR-08, NFR-05 |
| US-05 As a keyboard or screen-reader user, I want proper structure, so that I can use the site without a mouse. | AC-07 Given any page, when I press Tab first, then a "Skip to content" link appears and moves focus to the main content; each page has one h1, and an automated axe-core scan finds 0 violations. | NFR-03 |
| US-06 As a visitor sensitive to motion, I want to stop animations, so that the site is comfortable to read. | AC-08 Given my system has "reduce motion" on, when I open the site, then animations are off and the role text is shown in full. AC-09 Given motion is on, when I press "Pause animations", then all motion stops, the button says "Play animations" and the choice is kept on the next page. | FR-11, NFR-03 |
| US-07 As a visitor with an old or wrong link, I want a helpful error page, so that I am not lost. | AC-10 Given an unknown URL, when I open it, then I get HTTP 404 and a custom page with a working link to Home. | FR-10 |
| US-08 As a privacy-aware visitor, I want to know what data the site keeps, so that I can trust it. | AC-11 Given the footer link "Privacy", when I read the statement, then it matches reality: the site sets no cookies itself, the host adds one technical cookie (__test), only the language and motion choice are saved in the browser, and no phone, address or grades are published. | FR-09, NFR-04 |
| US-09 As the teacher, I want the live site to work over HTTPS, so that I can open the submission safely. | AC-12 Given the public URL, when I open it, then it loads over HTTPS, http redirects to https, every page and asset returns 200 and Kazakh letters display correctly. | NFR-05, NFR-08 |

## 1.10 Prioritized backlog
| # | Item | Priority | Iteration | Status |
|---|---|---|---|---|
| B-01 | Page skeleton, navigation, 5 pages + 404 | Must | 1 | Done (v0.1) |
| B-02 | Language switch with ?lang= and localStorage, translated titles | Must | 1 | Done (v0.1) |
| B-03 | Contact form validation in 3 languages, mailto only | Must | 1 | Done (v0.1) |
| B-04 | Real personal content from the owner (plans, hobbies, projects) | Must | 2 | Done (v0.2) |
| B-05 | Modern dark design and animations, animated hobby icons | Should | 2 | Done (v0.2) |
| B-06 | Achievements timeline, school projects | Must | 2 | Done (v0.3) |
| B-07 | School, completed courses, e-mail, skills; no placeholders left | Must | 2 | Done (v0.4) |
| B-08 | Deploy to InfinityFree, HTTPS, custom 404 | Must | 2 | Done (30 Nov) |
| B-09 | README.md, AGENTS.md, remove comments | Must | 3 | Done |
| B-10 | Automated test suite (15 tests) and live checks | Must | 3 | Done |
| B-11 | Agentic code review and fixes (a11y, privacy text, 404 links, pause button) | Must | 3 | Done (v1.0) |
| B-12 | Cache busting for new releases | Should | 3 | Done |
| B-13 | Manual user test with another person | Must | 3 | Pending (owner) |
| B-14 | Owner review of Kazakh text | Must | 3 | Pending (owner) |
| B-15 | Public professional links (GitHub profile, LinkedIn) | Could | later | Not started |
| B-16 | Photos, more languages | Could | later | Not planned |

## 1.11 Iterations and what changed
| Iteration | Commits | What was built | What changed after review |
|---|---|---|---|
| 1 - prototype | c146870 (v0.1) | 5 pages, 3 languages, form validation, placeholders marked TODO | Owner: "make it modern with animations, add hobby animations"; the AI had invented a "Smart Campus" project, which the owner rejected as untrue |
| 2 - real content and design | f1f066a, d021360, 470f91b, 7e12252, 7aca032 (v0.2-v0.4) | Dark modern design, typing roles, counters, marquee, scroll reveal, animated hobby icons, achievements timeline, real projects, school and courses | Owner corrected names (Komektez, Innofest); Smart Campus replaced with Student Board; all TODO placeholders filled; deployed to InfinityFree |
| 3 - quality and release | 9683cde, 7d43a40, 454adaf, ce98aa1, v1.0 release commit | README, AGENTS.md, test suite, agentic review, axe scan, fixes, cache busting, docs | Owner asked to remove code comments; review found 2 accessibility defects, a false "no cookies" claim and broken 404 links, all fixed and re-tested live (0 axe violations) |

## 1.12 Teacher supervision checkpoints
| Checkpoint | Date | Teacher feedback | Change made |
|---|---|---|---|
| #01 Requirements approval | (fill in) | (fill in) | (fill in) |
| #02 Design approval | (fill in) | (fill in) | (fill in) |
| #03 Prototype review | (fill in) | (fill in) | (fill in) |
| #04 Quality review | (fill in) | (fill in) | (fill in) |
| #05 Launch review | (fill in) | (fill in) | (fill in) |
