# 5. AI workflow and agentic review

## 5.1 Vibe-coding platform and tools
- **Platform:** Claude (Anthropic), claude.ai app, agent mode with a cloud workspace. Configured model: `claude-opus-5-5`.
- **Browser agent:** Claude in Chrome (used to create the hosting account pages, upload files in the InfinityFree File Manager, create the GitHub repository and run live checks).
- **Review agent:** a separate Claude sub-agent (general-purpose, read-only) for the code review.
- No paid subscription was bought for this project.

## 5.2 AI-use record
| # | Date | Phase | Prompt summary | Output used | Problems found | Changes made | Verification |
|---|---|---|---|---|---|---|---|
| 1 | 29-30 Nov 2026 | Planning | Brief PDF attached: "Can you do this"; then "No, make the site, I will give you more information" | Plan, file structure, v0.1 (5 pages, 3 languages, form validation, TODO placeholders) | Invented "Smart Campus" testing project | Placeholders kept for unknown facts | Owner read the pages; commit c146870 |
| 2 | 30 Nov | Implementation | "Add animations, modern style, hobby animations. What project? I don't do any testing project" + real plans and hobbies | v0.2: dark design, typing roles, counters, marquee, reveal, animated hobby icons; Smart Campus removed | Orb caused horizontal scroll at 390 px | `overflow-x: clip` | Screenshots at 1280 and 390 px, GIF of animations |
| 3 | 30 Nov | Implementation | Achievements (hackathon 3rd place, Innofest, Komektez, KBTU), school, courses, e-mail | v0.3 and v0.4: timeline, school projects, courses, contact | Misspelt names (Komektes, Inofest) | Corrected by owner: Komektez, Innofest | Owner check; commits 470f91b, 7e12252 |
| 4 | 30 Nov | Deployment | "I registered" (InfinityFree); chosen subdomain mariya-ganibek.free.nf | Account and site created, files uploaded via File Manager, HTTPS checked | Upload tool could not send local files | Owner uploaded the first zip; later releases built in the browser from GitHub files | Live checks L1-L6, `deploy_log.md` |
| 5 | 30 Nov | Refactoring | "You didn't use comments and long dashes, did you?" | All code comments removed; long dash search returned 0 | - | Commit 7d43a40 | grep for comments and long dash: 0 |
| 6 | 30 Nov | Testing | Write and run tests for the requirements; run axe on the live site | 15 Playwright tests, live axe scan | axe: D1, D2; test path bug | Fixed in 454adaf | 15/15 PASS, live re-scan 0 violations |
| 7 | 30 Nov | Review | Read-only agentic review against requirements, security, accessibility, maintainability (full prompt in 03_AI_Evidence) | Findings R1-R9 | R3 and R6 uncertain | Each finding verified (5.3) | Code, Playwright, DevTools on live site |
| 8 | 30 Nov | Debugging | Live re-scan still showed old defects after deploy | Diagnosis: browser cache of old HTML; `?v=` cache busting | - | ce98aa1 | Re-scan with fresh HTML: 0 violations |
| 9 | 30 Nov | Documentation | "Do everything" (remaining deliverables) | docs/, diagrams, wireframes, report, AI evidence, demo file, presentation | Unused TODO helper code left in `main.js` | Removed | Tests re-run 15/15 PASS |

## 5.3 Agentic review decisions
| Finding | Summary | Decision | Reason and evidence |
|---|---|---|---|
| R1 | `aria-label` on `<p>` hides role text from screen readers | Accepted | Confirmed by axe (D1); fixed with `sr-only` span; live re-scan 0 violations |
| R2 | Heading order on Activities | Accepted | Confirmed by axe (D2) and heading dump; fixed |
| R3 | "No cookies" claim may be false because of the host | Accepted | Checked `document.cookie` on the live site: `__test=...` present; text corrected in 3 languages |
| R4 | Relative links break on the 404 page under nested paths | Accepted | Reproduced locally; root-absolute links; T11, L9 |
| R5 | No way to stop infinite animations (WCAG 2.2.2) | Corrected | Agent proposed stopping the typing after one cycle; instead a Pause animations button was added that stops all motion and is remembered (keeps the effect the owner wanted, gives control to the visitor); T15 |
| R6 | Course count "6" typed by hand may be wrong | Corrected | Count now computed from the course list (`c.education.courses.length`), so it can never disagree with the list; the course list itself is confirmed by the owner |
| R7 | Low contrast of input borders, focus by color only | Accepted | Border `#6a6a74` (above 3:1), focus outline |
| R8 | Add CSP and security headers, filter `javascript:` URLs | Rejected | The links list is empty and every value is escaped; there is no user content shown on the page; inline `style` attributes would need `unsafe-inline`; support for `mod_headers` on the free plan is uncertain and a wrong header could break the site. Risk judged low; listed as a future improvement |
| R9 | maxlength mismatch, reduced-motion read once, test path, tests not committed | Accepted | maxlength 1000, test path fixed, tests committed |

Totals: 6 accepted (R1, R2, R3, R4, R7, R9), 2 corrected (R5, R6), 1 rejected (R8).

## 5.4 Context engineering
The review agent got the repository path, a repository map (every file and its role), the FR and NFR list, known axe results, an output format (ID, file:line, evidence, severity, fix, verification), a read-only rule and a word limit. Implementation prompts included the brief, the owner's real facts and her style rules (plain hyphen, no comments, truthful content). AGENTS.md keeps these rules in the repository for any future AI assistant.
