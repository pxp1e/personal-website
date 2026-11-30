# AGENTS.md - instructions for AI coding assistants

## Project
Static personal website (HTML, CSS, vanilla JS). No build step, no backend, no external libraries.

## Rules
- All visible text lives in `assets/js/content-{kk,ru,en}.js`. Keep the three files in the same structure; a change in one language must be made in all three.
- Only true information about Mariya Ganibek. Do not invent facts, grades, links or achievements.
- Do not add cookies, analytics, trackers, third-party scripts or a server-side form.
- Never publish phone numbers, home address, ID numbers, grades or documents.
- Escape every dynamic value with `esc()` in `main.js`.
- Keep animations optional: they must stop under `prefers-reduced-motion`.
- Do not use the long dash character; use a plain hyphen.

## Checks before a change is accepted
- Open every page in kk, ru and en at 1280 px and 390 px: no console errors, no horizontal scroll.
- Contact form shows the three validation messages in the active language.
- `/does-not-exist.html` shows the custom 404 page.
