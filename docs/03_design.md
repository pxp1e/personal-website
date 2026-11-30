# 3. Software design and UML

## 3.1 Sitemap
Source: `docs/diagrams/sitemap.mmd` (Mermaid), image `sitemap.png`.

Home, Education, Projects, Activities and Contact are all linked from the header of every page (flat structure, one click to any page). The footer links to the privacy statement (`contact.html#privacy`). The 404 page links back to Home. The language switch is part of the header, so it is on every page.

## 3.2 Low-fidelity wireframes
Source: `docs/wireframes/wireframes.html`, images:
- `desktop_home.png` - header (name, navigation, KK/RU/EN), hero with typed role and buttons, 3 counters, marquee, Now / Next / Languages blocks, footer with Pause animations and Privacy.
- `desktop_activities.png` - page title, 4 hobby cards with icons, achievements timeline, extracurricular list.
- `mobile_home.png` - one column; navigation hidden behind a Menu button; language buttons stay visible.
- `mobile_menu_contact.png` - open menu, then the Contact page: e-mail, form fields with error text under each field, privacy statement.

## 3.3 Architecture
A static, client-rendered site with no build step and no server code.

- **HTML shells** (`index.html`, `education.html`, `projects.html`, `activities.html`, `contact.html`, `404.html`): each has `<body data-page="...">`, an empty `<div id="app">`, a `<noscript>` message in 3 languages and the same 5 file includes. Each page is its own URL, so links can be shared and the browser history works.
- **Content layer** (`assets/js/content-kk.js`, `content-ru.js`, `content-en.js`): each file fills `window.SITE_CONTENT[lang]` with the same structure (`meta`, `ui`, `home`, `education`, `projects`, `activities`, `contact`, `notFound`). There is no text in HTML or in `main.js`.
- **Logic layer** (`assets/js/main.js`, one IIFE):
  - `pickLang()` chooses the language;
  - `header()` and `footer()` build the shared layout;
  - `render.home / education / projects / activities / contact / notFound` build each page from the content object;
  - `esc()` escapes every value;
  - `validateContact()` checks the form (also exposed as `window.SiteValidate` for tests);
  - `effects()` and `reveal()` run animations only when motion is allowed.
- **Presentation layer** (`assets/css/style.css`): CSS custom properties for the theme, grid layout, animations, a `@media (max-width: 800px)` mobile layout, `@media (prefers-reduced-motion: reduce)` and a `.motion-off` class.
- **Server config** (`.htaccess`): `AddDefaultCharset UTF-8`, `ErrorDocument 404 /404.html`.

Component diagram: `docs/diagrams/components.mmd`.

## 3.4 Navigation
Header navigation with 5 links on every page; the current page has `aria-current="page"`. Links are root-absolute (`/projects.html?lang=kk`), so they also work from the 404 page served at any path. On screens up to 800 px the list is hidden behind a Menu button (`aria-expanded`, `aria-controls`). A skip link is the first focusable element.

## 3.5 Language switching
Order of choice in `pickLang()`:
1. `?lang=kk|ru|en` in the URL (only these 3 values are accepted);
2. the saved value `site-lang` in localStorage;
3. the browser language (`navigator.language`);
4. English.

Pressing a language button saves the choice, rewrites the URL with `history.replaceState`, renders the page again in the new language, sets `<html lang>`, the `<title>` and the meta description, and returns focus to the pressed button. Every internal link carries `?lang=`, so the language stays when moving between pages. Sequence diagram: `docs/diagrams/sequence_language_switch.mmd`.

## 3.6 Storage
Only two values are stored, both in the visitor's own browser (localStorage): `site-lang` (kk, ru or en) and `site-motion` (on or off). Access is wrapped in try/catch, so the site still works when storage is blocked. Nothing is stored on the server; the contact form does not submit anywhere. The site sets no cookies (the free host adds its own `__test` cookie, see the privacy statement).

## 3.7 Design decisions and trade-offs
| ID | Decision | Alternatives | Why | Trade-off |
|---|---|---|---|---|
| DD-01 | Content in 3 JS files rendered by `main.js`, not 15 static HTML files (5 pages x 3 languages) | Separate HTML per language; PHP includes; a static site generator | One structure for all languages, so translations cannot drift apart; one place to change layout; no build step; works on any static host | Content appears only with JavaScript (a `<noscript>` message is shown instead); search engines see the English shell first |
| DD-02 | Contact form opens the visitor's e-mail app (`mailto:`) instead of posting to a server | PHP `mail()` on InfinityFree; a form service (Formspree) | No visitor data stored by the owner, the host or a third party; nothing to protect from spam or injection on the server; no secrets | Visitor needs an e-mail app; delivery cannot be confirmed by the site |
| DD-03 | No CSS framework and no runtime libraries; hand-written CSS with custom properties | Bootstrap, Tailwind | 71 KB total, no external requests, full control of animations and theme, nothing to license | More CSS to write and maintain by hand |
| DD-04 | Language in the URL (`?lang=`) plus localStorage | Only localStorage; separate folders `/kk/`, `/ru/`, `/en/` | Links can be shared in a chosen language; choice is remembered; still one set of files | URLs carry a query string; the folder approach would be better for search engines |
| DD-05 | Animations optional: `prefers-reduced-motion` and a Pause button | No animations; animations always on | The brief encourages animations; WCAG 2.2.2 needs a way to stop moving content | Extra code and an extra test |

## 3.8 Reuse and licenses
No third-party code runs on the website. All HTML, CSS, JS and SVG icons were written for this project with Claude and are released under the MIT license (`LICENSE`). Tools used only for testing, diagrams or deployment are listed with their licenses in `02_content_privacy.md` (axe-core MPL-2.0, Playwright Apache-2.0, Mermaid CLI MIT, JSZip MIT/GPLv3).
