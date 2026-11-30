# Personal website - Mariya Ganibek

Live site: **https://mariya-ganibek.free.nf**

Personal website of Mariya Ganibek, Computer Science and Software Engineering student at KBTU.
Built for TSIS 1 (Software Engineering, KBTU) through a documented vibe-coding process with an AI coding assistant (Claude, Anthropic).

## Features
- 5 pages: Home, Education, Projects, Activities (hobbies, achievements), Contact + privacy statement, custom 404
- 3 languages: Kazakh, Russian, English - switch on every page, choice saved in the browser, `?lang=kk|ru|en` links
- Page title, meta description and `<html lang>` change with the language
- Responsive (desktop and phones), keyboard friendly (skip link, focus styles), respects "reduce motion"
- Contact form with validation in 3 languages; it sends nothing to a server, it only opens the visitor's e-mail app
- Pause animations button; animations also stop with the system "reduce motion" setting
- The site sets no cookies itself (the free host adds a technical `__test` cookie), no analytics or trackers, no external libraries

## Structure
```
index.html, education.html, projects.html, activities.html, contact.html, 404.html
assets/css/style.css          design and animations
assets/js/content-kk.js       Kazakh content
assets/js/content-ru.js       Russian content
assets/js/content-en.js       English content
assets/js/main.js             layout, language switcher, rendering, form validation
assets/img/favicon.svg
.htaccess                     custom 404, UTF-8 (Apache / InfinityFree)
tests/run_tests.py            15 automated tests (Playwright)
docs/                         requirements, privacy, design, testing, AI workflow
docs/diagrams/*.mmd           Mermaid sources (sitemap, sequence, components, use cases)
docs/wireframes/              low-fidelity wireframes (desktop, mobile)
```
Content is separated from presentation: to change a text, edit only the `content-*.js` file for that language.

## Run locally
```
python3 -m http.server 8080
# open http://localhost:8080
```

## Tests
```
pip install playwright        # Chromium must be available
python3 -m http.server 8081 &
python3 tests/run_tests.py http://localhost:8081
```
Results are printed and saved to `tests/results.json`.

## Diagrams
```
mmdc -i docs/diagrams/components.mmd -o docs/diagrams/components.png
```

## Deploy (InfinityFree)
Upload the site files (keep the folders; `docs/` and `tests/` are not needed) into `htdocs` with the InfinityFree File Manager or FTP. After a release, raise the `?v=` number in the HTML files so browsers load the new CSS and JS.

## Tech
HTML, CSS, vanilla JavaScript. Hosting: InfinityFree (free plan, HTTPS).

## Release
Submitted release: tag `v1.0`.

## License
Code: MIT (see `LICENSE`). Personal texts belong to Mariya Ganibek.
