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
- No cookies, analytics or trackers, no external libraries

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
```
Content is separated from presentation: to change a text, edit only the `content-*.js` file for that language.

## Run locally
```
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy (InfinityFree)
Upload all files (keep the folders) into `htdocs` with the InfinityFree File Manager or FTP.

## Tech
HTML, CSS, vanilla JavaScript. Hosting: InfinityFree (free plan, HTTPS).
