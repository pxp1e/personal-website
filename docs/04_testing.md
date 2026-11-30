# 4. Testing, security and quality

## 4.1 How tests were run
- **Automated (T01-T15):** `tests/run_tests.py`, Playwright (Python) with headless Chromium against `python3 -m http.server 8081`. Command: `python3 tests/run_tests.py http://localhost:8081`. Output: `evidence/tests_local_output.txt`, `tests/results.json`.
- **Live (L1-L11):** on https://mariya-ganibek.free.nf in Google Chrome on macOS, with checks run in the browser console (fetch status codes, axe-core 4.10.2 loaded from cdnjs into each page). Output: `evidence/tests_live_output.txt`.
- **Manual (M1-M2):** user test with another person and owner review of translations, see 4.6.

## 4.2 Test results
| ID | Test | Type | Result |
|---|---|---|---|
| T01 | Navigation: 5 links on every page, current page marked, no console errors | Automated | PASS |
| T02 | Language switch on every main page changes `html lang` and pressed state (15 switches) | Automated | PASS |
| T03 | Language kept between pages and on a plain URL | Automated | PASS |
| T04 | Page title and meta description translated in each language | Automated | PASS |
| T05 | No horizontal scroll at 360, 390, 768, 1280, 1920 px (25 combinations) | Automated | PASS |
| T06 | Mobile menu opens and closes, `aria-expanded` updates | Automated | PASS |
| T07 | Every internal link and asset returns 200; mailto link present | Automated | PASS |
| T08 | Form: 3 error messages in each language; focus to first invalid field | Automated | PASS |
| T09 | Form: max 1000 characters (maxlength + validator); valid input shows status; 0 POST requests | Automated | PASS |
| T10 | Skip link first and jumps to main; one h1 per page; decorative SVG hidden | Automated | PASS |
| T11 | Unknown URL returns 404; custom page links to `/index.html` | Automated | PASS |
| T12 | Reduced motion: animations off, role text shown in full | Automated | PASS |
| T13 | Bad saved language falls back; no-JS message in 3 languages | Automated | PASS |
| T14 | UTF-8; Kazakh letters render | Automated | PASS |
| T15 | Pause animations stops motion, `aria-pressed`, remembered | Automated | PASS |
| L1 | Live: all 5 pages return 200 | Live | PASS |
| L2 | Live: unknown URL gives 404 with custom page | Live | PASS |
| L3 | Live: HTTPS; http redirects to https | Live | PASS |
| L4 | Live: CSS and JS assets return 200 | Live | PASS |
| L5 | Live: switch to KK sets `lang=kk`, translated title, kept on next page | Live | PASS |
| L6 | Live: UTF-8, Kazakh headings render | Live | PASS |
| L7 | Live: axe-core scan, 6 pages x 3 languages | Live | FAIL (D1, D2), then PASS after fix: 0 violations in 18 runs |
| L8 | Live: Pause animations button present | Live | PASS |
| L9 | Live: 404 page link resolves to `/index.html?lang=en` | Live | PASS |
| L10 | Live: cookies in browser are only the host's `__test` cookie | Live | PASS (privacy text corrected, D3) |
| L11 | Live: 360 and 390 px, 5 pages x 3 languages: no horizontal scroll, menu button shown | Live | PASS |
| M1 | Manual user test with another person on a phone (iPhone 16) | Manual | PASS, see 4.6 |
| M2 | Owner review of Kazakh and Russian texts | Manual | PASS |

Totals: 15/15 automated PASS, 11/11 live PASS after fixes, 2/2 manual PASS.

## 4.3 Requirements traceability
| AC | Requirement | Design element | Code | Tests | Result |
|---|---|---|---|---|---|
| AC-01 | FR-01, FR-03 | Sitemap, header nav | `header()`, `render.education`, content `education` | T01, T07, L1, M1 | PASS |
| AC-02 | FR-06, FR-07 | DD-01, DD-04, sequence diagram | `pickLang()`, `apply()`, `.lang-btn` | T02, T04, T14, L5, L6 | PASS |
| AC-03 | FR-06 | DD-04 | `storageSet()`, `withLang()` | T03, L5 | PASS |
| AC-04 | NFR-01 | Mobile wireframes | CSS `@media (max-width: 800px)`, `.menu-btn` | T05, T06, L11, M1 | PASS |
| AC-05 | FR-08 | DD-02 | `validateContact()`, `wireForm()` | T08, M1 | PASS |
| AC-06 | FR-08, NFR-05 | DD-02 | `maxlength="1000"`, `errTooLong`, `mailto:` | T09 | PASS |
| AC-07 | NFR-03 | Skip link, heading structure | `.skip`, `h1`, `h2.section-label`, `sr-only` | T10, L7 | PASS |
| AC-08 | NFR-03 | DD-05 | CSS reduced motion, `isReduced()` | T12 | PASS |
| AC-09 | FR-11 | DD-05 | `.motion-btn`, `.motion-off` | T15, L8 | PASS |
| AC-10 | FR-10 | 404 page | `.htaccess`, `404.html`, `render.notFound` | T11, L2, L9 | PASS |
| AC-11 | FR-09, NFR-04 | Storage approach | content `contact.privacy`, footer link | L10, T07 | PASS |
| AC-12 | NFR-05, NFR-08 | Hosting | InfinityFree HTTPS, `.htaccess` UTF-8 | L1, L3, L4, L6 | PASS |

## 4.4 Defects and corrections
| ID | Found by | Defect | Fix | Commit | Re-test |
|---|---|---|---|---|---|
| D1 | axe-core on live site | `aria-label` on a `<p>` with hidden typed text (aria-prohibited-attr, serious) | Role text in an `sr-only` span, typed text `aria-hidden` | 454adaf | L7 PASS |
| D2 | axe-core on live site | Heading order skipped h2 on Activities | Section labels changed to `h2`, timeline items `h3` | 454adaf | L7 PASS |
| D3 | Agentic review R3, checked in DevTools | Privacy statement said "no cookies", but the host sets `__test` | Honest wording in 3 languages | 454adaf | L10 PASS |
| D4 | Agentic review R4 | Relative links on the 404 page led to another 404 under nested paths | Root-absolute links | 454adaf | T11, L9 PASS |
| D5 | Review R9 | `maxlength` 1200 but validator limit 1000 | `maxlength="1000"` | 454adaf | T09 PASS |
| D6 | Review R7 | Input border contrast 1.36:1, focus only by color | Border `#6a6a74`, outline on focus | 454adaf | T10 |
| D7 | Screenshot at 390 px | Decorative orb caused horizontal scroll | `overflow-x: clip` on html, body | iteration 2 | T05 PASS |
| D8 | Owner | AI invented a "Smart Campus" project | Removed, real projects added | f1f066a | Owner check |
| D9 | Live re-scan | Browser kept the old release from cache | `?v=` query on CSS/JS | ce98aa1 | L7, L8 PASS |
| D10 | Review R9 | Test suite wrote results with a relative path | `Path(__file__).parent` | 454adaf | Suite runs from any folder |

## 4.5 Security and dependability review
| Area | Status | Evidence |
|---|---|---|
| HTTPS | InfinityFree certificate; http redirects to https | L3 |
| Input validation | Name 2+ characters, e-mail pattern, message 10-1000 characters, in 3 languages; nothing sent to a server | T08, T09 |
| Output encoding / XSS | Every content value passes `esc()`; the mailto URL uses `encodeURIComponent` | Code review, agentic review "checked and OK" |
| Secret handling | No passwords, tokens or keys in files or git history | `git log -p --all` searched for password, secret, token, api key, private key: 0 results |
| Authentication | Not used (no private content), so no login page and no threat model needed | Exclusions in 1.5 |
| Graceful failure | No-JS message, storage errors caught, bad language value ignored, custom 404 | T11, T13 |
| Backup of source | GitHub repository `pxp1e/personal-website`, release tag `v1.0`, local clone | Repository |
| Security headers | Not added: links list is empty and all values are escaped, and the free host's support for `mod_headers` is uncertain (review R8 rejected, see AI evidence) | - |

## 4.6 Manual user test (M1)
Tester: Zhansaya, a friend of the owner (not involved in the project), 30 Nov 2026, on her own iPhone 16, live site https://mariya-ganibek.free.nf.

| # | Task for the tester | Expected |
|---|---|---|
| 1 | Open the site and say who it is about | Understands in under 10 s |
| 2 | Switch the site to Kazakh, then to Russian | All text changes, same page |
| 3 | Find which school Mariya finished | Education page, School No. 4 «Daryn» |
| 4 | Find what prize the Komektez project received | Activities or Projects page |
| 5 | Open the menu on the phone and go to Contact | Menu opens and closes |
| 6 | Send the form empty, then fill it correctly | Errors in the chosen language, then e-mail app opens |
| 7 | Stop the animations | Pause button in the footer works |
| 8 | Open a wrong address, e.g. /abc | Custom 404 page with link home |

Result: the tester completed the test on the iPhone. Her test message, written in the contact form, opened in her e-mail app, was sent and arrived in the owner's Gmail inbox, which confirms the mailto flow end to end on iOS. No defects were reported.

M2: the owner read the Kazakh version of every page and found the text correct.
