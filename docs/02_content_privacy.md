# 2. Content, privacy and ethics

## 2.1 Content inventory (all three languages)
Every text item exists in `content-kk.js`, `content-ru.js` and `content-en.js` with the same keys. Source of all facts: Mariya Ganibek (owner), given in the chat with the AI assistant on 29-30 Nov 2026. Wording of the texts: drafted by Claude from the owner's facts, then checked by the owner.

| Page | Content item | KK | RU | EN | Source / owner |
|---|---|---|---|---|---|
| All | Navigation, skip link, menu, footer, Pause/Play animations, Privacy link | yes | yes | yes | Site UI |
| All | Page titles and meta descriptions (6 pages) | yes | yes | yes | Site UI |
| Home | Kicker (Almaty, KBTU, 2024-2028), greeting, 3 roles, 3 counters, marquee words, lead text | yes | yes | yes | Owner |
| Home | Now (3 items), Next (Go backend, later DevOps), languages spoken | yes | yes | yes | Owner |
| Education | KBTU, School of Information Technology and Engineering, major, years | yes | yes | yes | Owner |
| Education | School No. 4 «Daryn» for gifted children, Kyzylorda, graduated 2024 | yes | yes | yes | Owner |
| Education | 6 current courses and 5 completed courses with short descriptions | yes | yes | yes | Owner (course names), descriptions drafted by AI and checked |
| Projects | Student Board, «Komektez», hackathon project, this website; skills list | yes | yes | yes | Owner |
| Activities | 4 hobbies (guitar, reading, vocals, films/Nolan) | yes | yes | yes | Owner |
| Activities | Achievements: Innofest prize from the Nazarbayev Fund (10th grade), hackathon 3rd place and 100,000 tenge (11th grade), admission to KBTU (2024) | yes | yes | yes | Owner |
| Contact | E-mail, form labels, 4 validation messages, success message, privacy statement (4 items) | yes | yes | yes | Owner / site UI |
| 404 | Title, text, link home | yes | yes | yes | Site UI |

### External items, icons and images
| Item | Source | Owner / license |
|---|---|---|
| Hobby icons (guitar, book, microphone, film) | Drawn as inline SVG paths in `main.js` by Claude for this site | Part of this site, MIT license |
| Favicon `assets/img/favicon.svg` | Made for this site | MIT license |
| Photographs | None used | - |
| Certificates, diplomas | None published | - |
| Fonts | System fonts only, nothing downloaded | - |
| Runtime libraries | None | - |
| axe-core 4.10.2 (testing only, loaded from cdnjs in the browser, not part of the site) | Deque Systems | MPL-2.0 |
| Playwright (testing only) | Microsoft | Apache-2.0 |
| JSZip from cdnjs (deploy only, used in the browser to build the upload zip, not part of the site) | Stuart Knightley | MIT or GPLv3 |
| Mermaid CLI (rendering diagrams only) | Mermaid project | MIT |

No information or photograph about another person is published. Team-mates of the hackathon and Komektez projects are not named, so no permission was needed.

## 2.2 Classification of personal details
| Detail | Class | Reason |
|---|---|---|
| Full name | Public | Needed to identify the owner |
| University, faculty, major, years of study | Public | Required by the brief |
| City of study (Almaty) | Public | General, not an address |
| High school name and city (Kyzylorda) | Public | Required by the brief |
| Current and completed course names | Public | Required by the brief |
| Hobbies, favourite films | Public | Owner chose to share |
| Achievements (Innofest, hackathon, admission) | Public | Owner chose to share; prize amount stated by owner |
| Career plans | Public | Required by the brief |
| E-mail ganibek.mariya@gmail.com | Public | Contact method chosen by the owner |
| Languages and levels | Public | Owner chose to share |
| Grades, GPA, transcripts | Omitted | Forbidden by the brief |
| Phone number | Omitted | Forbidden by the brief |
| Home address | Omitted | Forbidden by the brief |
| ID / IIN, student ID | Omitted | Private identifier |
| Date of birth, age | Omitted | Not needed |
| Photos of the owner | Omitted | Owner did not provide; would need an authenticated area if private |
| Names of team-mates | Omitted | No permission asked, not needed |
| Social media accounts | Omitted | Owner did not ask to publish them |
| Hosting and GitHub passwords | Private | Never written in the repo, the report or the chat |

## 2.3 Privacy and ethical risk assessment
| Risk | Assessment | Measures |
|---|---|---|
| Oversharing | Medium. A personal site invites more detail than needed (school, city, prize money). | Only details from the brief's list plus what the owner chose. No phone, address, IDs, grades, photos. Rule in AGENTS.md. |
| Copyright | Low. | No copied text or images; icons drawn for the site; system fonts; film named only by title, no posters. Reused tools listed with licenses above. |
| False claims | High with AI. The first AI version invented a "Smart Campus" testing project. | The owner rejected it; replaced by real projects. Every fact checked with the owner. Course count is computed from the list, not typed. Agentic review flagged unconfirmed claims (R6). |
| Bias in generated text | Medium. AI text tends to be boastful and generic, and translations can sound machine-made. | Plain, factual wording; owner style rules (no long dash, no filler); owner reviews Kazakh and Russian texts. |
| Account security | Medium. | Hosting password created by InfinityFree and kept by the owner; GitHub access through the official GitHub App, no tokens in the repo; no secrets in git history (checked with grep in the review). |
| Third-party data collection | Low. | No analytics or trackers. The free host adds a `__test` cookie for bot protection; this is stated honestly in the privacy statement. |

## 2.4 Contact method
The Contact page shows only an e-mail address. The form does not submit to any server: after validation it opens the visitor's own e-mail app through a `mailto:` link, so neither the owner nor the host stores visitor data. The privacy statement explains this in all three languages.
