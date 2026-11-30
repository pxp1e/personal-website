# Deployment log - 30 Nov 2026
- Host: InfinityFree free plan, account if0_43574623, subdomain mariya-ganibek.free.nf (created 18:40 Almaty)
- Upload: File Manager -> htdocs -> Upload & Unzip (mariya-site.zip = git archive of commit 7aca032), 18:43
- HTTPS: site served over https:// (InfinityFree certificate), verified 18:45
- Checks from the live site (fetch from the browser):
  index 200, education 200, projects 200, activities 200, contact 200,
  /does-not-exist.html 404 -> custom 404 page, style.css 200, main.js 200
- Language switch KK on live site: html lang=kk, title "Қызығушылықтар - Мария Ганибек", choice kept on next page
- Leftover host file: htdocs/index2.html (InfinityFree default page, not linked)
- Update 19:10: commit 7d43a40 (comments removed) deployed via File Manager Upload & Unzip (zip built in the browser from the GitHub repo files). Live check: all pages 200, 404 works, 0 comment lines in served JS/CSS.
- Update 20:05: commit 454adaf (agentic review + axe fixes) and ce98aa1 (cache busting ?v=1.1) deployed the same way. Live re-scan with axe-core: 0 violations on 6 pages x 3 languages. Pause animations button present.
- Update 19:35: release commit 7d59535 (v1.0: docs, unused placeholder code removed, favicon, asset version 1.2) deployed via File Manager Upload & Unzip (13 files extracted). Live: 5 pages 200 with v=1.2, 404 works, cookies only __test, axe 0 violations on 18 page/language runs, mobile check 360/390 px on 30 runs: no overflow, menu button shown. Screenshots in evidence/launch/.
- Tag: pushing the git tag v1.0 was refused by the session's network proxy (HTTP 403); release is identified by commit 7d59535 and archived as release zip. The owner can add the tag in GitHub (Releases > Draft a new release > tag v1.0 on main).
- Update 19:50: commit ad47554 (CSS formatting, asset version 1.3) deployed the same way; all 6 pages 200 with v=1.3. This is the final site release; later commits change only docs.
