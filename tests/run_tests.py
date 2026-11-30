import json
from pathlib import Path
import sys
import time

from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:8081"
PAGES = ["index", "education", "projects", "activities", "contact"]
LANGS = ["kk", "ru", "en"]
results = []


def record(tid, name, ok, detail):
    results.append({"id": tid, "name": name, "result": "PASS" if ok else "FAIL", "detail": detail})
    print(f"{tid} {'PASS' if ok else 'FAIL'}  {name}  |  {detail}")


def new_page(browser, width=1280, reduced=False):
    ctx = browser.new_context(viewport={"width": width, "height": 900}, reduced_motion="reduce" if reduced else "no-preference")
    page = ctx.new_page()
    page.errors = []
    page.on("pageerror", lambda e: page.errors.append(str(e)))
    page.on("console", lambda m: page.errors.append(m.text) if m.type == "error" else None)
    return ctx, page


with sync_playwright() as p:
    b = p.chromium.launch()

    ctx, pg = new_page(b)
    bad = []
    for name in PAGES:
        pg.goto(f"{BASE}/{name}.html?lang=en")
        pg.wait_for_selector(".site-header")
        links = pg.eval_on_selector_all(".site-nav a", "els => els.map(e => e.getAttribute('href'))")
        current = pg.eval_on_selector(".site-nav a[aria-current=page]", "e => e.getAttribute('href')")
        if len(links) != 5 or not current.startswith('/' + name):
            bad.append(name)
    record("T01", "Navigation: 5 nav links on every page, current page marked", not bad and not pg.errors, f"pages checked {len(PAGES)}, problems {bad or 'none'}, console errors {len(pg.errors)}")
    ctx.close()

    ctx, pg = new_page(b)
    bad = []
    for name in PAGES:
        pg.goto(f"{BASE}/{name}.html?lang=en")
        pg.wait_for_selector(".lang-btn")
        for l in LANGS:
            pg.click(f".lang-btn[data-lang={l}]")
            lang = pg.evaluate("document.documentElement.lang")
            pressed = pg.get_attribute(f".lang-btn[data-lang={l}]", "aria-pressed")
            if lang != l or pressed != "true":
                bad.append(f"{name}/{l}")
    record("T02", "Language switcher works on every main page (html lang + pressed state)", not bad, f"{len(PAGES) * 3} switches, failures {bad or 'none'}")
    ctx.close()

    ctx, pg = new_page(b)
    pg.goto(f"{BASE}/index.html?lang=ru")
    pg.wait_for_selector(".lang-btn")
    pg.click(".lang-btn[data-lang=kk]")
    pg.click(".site-nav a[href^='/projects']")
    pg.wait_for_selector(".project")
    lang = pg.evaluate("document.documentElement.lang")
    pg.goto(f"{BASE}/education.html")
    pg.wait_for_selector(".card")
    lang2 = pg.evaluate("document.documentElement.lang")
    record("T03", "Language choice is kept between pages and on a plain URL (localStorage)", lang == "kk" and lang2 == "kk", f"after nav: {lang}, after plain URL: {lang2}")
    ctx.close()

    ctx, pg = new_page(b)
    titles = {}
    for l in LANGS:
        pg.goto(f"{BASE}/activities.html?lang={l}")
        pg.wait_for_selector(".hobby")
        titles[l] = (pg.title(), pg.get_attribute("meta[name=description]", "content")[:40])
    distinct = len({t[0] for t in titles.values()}) == 3 and len({t[1] for t in titles.values()}) == 3
    record("T04", "Page title and meta description translated for each language", distinct, json.dumps({k: v[0] for k, v in titles.items()}, ensure_ascii=False))
    ctx.close()

    bad = []
    for w in [360, 390, 768, 1280, 1920]:
        ctx, pg = new_page(b, width=w)
        for name in PAGES:
            pg.goto(f"{BASE}/{name}.html?lang=kk")
            pg.wait_for_selector(".site-header")
            if pg.evaluate("document.documentElement.scrollWidth") > w:
                bad.append(f"{name}@{w}")
        ctx.close()
    record("T05", "Responsive: no horizontal scroll at 360, 390, 768, 1280, 1920 px", not bad, f"25 page/width combinations, overflow {bad or 'none'}")

    ctx, pg = new_page(b, width=390)
    pg.goto(f"{BASE}/index.html?lang=en")
    pg.wait_for_selector(".menu-btn")
    hidden_before = not pg.is_visible(".site-nav")
    pg.click(".menu-btn")
    shown = pg.is_visible(".site-nav") and pg.get_attribute(".menu-btn", "aria-expanded") == "true"
    pg.click(".menu-btn")
    hidden_after = not pg.is_visible(".site-nav") and pg.get_attribute(".menu-btn", "aria-expanded") == "false"
    record("T06", "Mobile menu opens and closes, aria-expanded updates", hidden_before and shown and hidden_after, f"closed {hidden_before}, opens {shown}, closes again {hidden_after}")
    ctx.close()

    ctx, pg = new_page(b)
    hrefs = set()
    for name in PAGES:
        pg.goto(f"{BASE}/{name}.html?lang=en")
        pg.wait_for_selector(".site-header")
        for h in pg.eval_on_selector_all("a[href]", "els => els.map(e => e.getAttribute('href'))"):
            hrefs.add(h)
    broken = []
    for h in sorted(hrefs):
        if h.startswith("mailto:") or h.startswith("#"):
            continue
        r = pg.request.get(f"{BASE}/{h.split('#')[0].lstrip('/')}")
        if r.status != 200:
            broken.append(f"{h}:{r.status}")
    assets = ["assets/css/style.css", "assets/js/main.js", "assets/js/content-kk.js", "assets/js/content-ru.js", "assets/js/content-en.js", "assets/img/favicon.svg"]
    for a in assets:
        if pg.request.get(f"{BASE}/{a}").status != 200:
            broken.append(a)
    mail = [h for h in hrefs if h.startswith("mailto:")]
    record("T07", "Links and assets: every internal link and asset returns 200, e-mail link present", not broken and mail == ["mailto:ganibek.mariya@gmail.com"], f"{len(hrefs)} unique links + {len(assets)} assets, broken {broken or 'none'}, mailto {mail}")
    ctx.close()

    ctx, pg = new_page(b)
    msgs = {}
    for l in LANGS:
        pg.goto(f"{BASE}/contact.html?lang={l}")
        pg.wait_for_selector("#contact-form")
        pg.fill("#cf-name", "A")
        pg.fill("#cf-email", "not-an-email")
        pg.fill("#cf-message", "short")
        pg.click("#contact-form button[type=submit]")
        msgs[l] = [pg.inner_text(f"#cf-{f}-err") for f in ["name", "email", "message"]]
        focused = pg.evaluate("document.activeElement.id")
        msgs[l].append(focused)
    ok = all(all(m[:3]) for m in msgs.values()) and len({m[0] for m in msgs.values()}) == 3 and all(m[3] == "cf-name" for m in msgs.values())
    record("T08", "Form validation: 3 error messages in each language, focus moves to first invalid field", ok, json.dumps({k: v[0] for k, v in msgs.items()}, ensure_ascii=False))
    ctx.close()

    ctx, pg = new_page(b)
    pg.goto(f"{BASE}/contact.html?lang=en")
    pg.wait_for_selector("#contact-form")
    pg.fill("#cf-message", "x" * 1001)
    long_msg = pg.input_value("#cf-message")
    too_long = pg.evaluate("window.SiteValidate({name: 'Test', email: 'a@b.cc', message: 'x'.repeat(1001)}).message")
    pg.fill("#cf-name", "Test User")
    pg.fill("#cf-email", "test@example.com")
    pg.fill("#cf-message", "Hello, this is a test message from the automated test.")
    sent = []
    pg.on("request", lambda r: sent.append(r.url) if r.method == "POST" else None)
    pg.click("#contact-form button[type=submit]")
    pg.wait_for_timeout(500)
    status = pg.inner_text(".form-status")
    record("T09", "Form: >1000 characters blocked (maxlength + validator); valid input shows a status message and sends nothing to a server", too_long == 'errTooLong' and bool(status) and len(long_msg) == 1000 and not sent, f"field keeps {len(long_msg)} of 1001 chars, validator on 1001: {too_long}, success status: '{status[:45]}', POST requests: {len(sent)}")
    ctx.close()

    ctx, pg = new_page(b)
    pg.goto(f"{BASE}/index.html?lang=en")
    pg.wait_for_selector(".skip")
    pg.keyboard.press("Tab")
    first = pg.evaluate("document.activeElement.className")
    pg.keyboard.press("Enter")
    after = pg.evaluate("document.activeElement.id")
    imgs_without_alt = pg.evaluate("[...document.images].filter(i => !i.hasAttribute('alt')).length")
    svgs = pg.evaluate("[...document.querySelectorAll('svg')].filter(s => s.getAttribute('aria-hidden') !== 'true').length")
    one_h1 = all(pg.goto(f"{BASE}/{n}.html?lang=en") and pg.wait_for_selector("h1") and pg.evaluate("document.querySelectorAll('h1').length") == 1 for n in PAGES)
    record("T10", "Keyboard and semantics: skip link is first, jumps to main; one h1 per page; decorative SVG hidden", first == "skip" and after == "main" and imgs_without_alt == 0 and svgs == 0 and one_h1, f"first Tab -> .{first}, Enter -> #{after}, one h1 per page {one_h1}")
    ctx.close()

    ctx, pg = new_page(b)
    r = pg.goto(f"{BASE}/no-such-page-xyz.html")
    status = r.status if r else None
    pg.goto(f"{BASE}/404.html?lang=ru")
    pg.wait_for_selector(".site-header")
    h1 = pg.inner_text("h1")
    home = pg.get_attribute("main .cta", "href")
    record("T11", "Error handling: unknown URL returns 404; custom 404 page has a link home", status == 404 and h1 and home.startswith("/index.html"), f"status {status}, 404 page heading '{h1}', link -> {home}")
    ctx.close()

    ctx, pg = new_page(b, reduced=True)
    pg.goto(f"{BASE}/index.html?lang=en")
    pg.wait_for_selector(".typed")
    time.sleep(0.5)
    typed = pg.inner_text(".typed")
    anim = pg.evaluate("getComputedStyle(document.querySelector('.marquee-track')).animationName")
    record("T12", "Reduced motion: animations off, typing text shown in full at once", anim == "none" and typed == "Computer Science student", f"marquee animation '{anim}', role text '{typed}'")
    ctx.close()

    ctx, pg = new_page(b)
    pg.goto(f"{BASE}/index.html?lang=en")
    pg.wait_for_selector(".site-header")
    pg.evaluate("localStorage.setItem('site-lang', 'xx')")
    pg.goto(f"{BASE}/education.html")
    pg.wait_for_selector(".card")
    fallback = pg.evaluate("document.documentElement.lang")
    ctx2 = b.new_context(java_script_enabled=False)
    p2 = ctx2.new_page()
    p2.goto(f"{BASE}/index.html")
    noscript = p2.inner_text("body")
    ctx2.close()
    record("T13", "Graceful failure: bad saved language falls back; without JavaScript a 3-language message is shown", fallback in LANGS and "JavaScript" in noscript, f"bad value -> '{fallback}', no-JS text: '{noscript[:60]}...'")
    ctx.close()

    ctx, pg = new_page(b)
    ok = True
    sample = {}
    for l, word in [("kk", "Қызығушылықтар"), ("ru", "Увлечения"), ("en", "Activities")]:
        pg.goto(f"{BASE}/activities.html?lang={l}")
        pg.wait_for_selector("h1")
        sample[l] = pg.inner_text("h1")
        ok = ok and sample[l] == word
    charset = pg.evaluate("document.characterSet")
    record("T14", "UTF-8 and Kazakh letters (Қ, ғ, ұ, ү, ә, і) render correctly", ok and charset == "UTF-8", f"charset {charset}, headings {json.dumps(sample, ensure_ascii=False)}")
    ctx.close()

    ctx, pg = new_page(b)
    pg.goto(f"{BASE}/index.html?lang=ru")
    pg.wait_for_selector(".motion-btn")
    before = pg.evaluate("getComputedStyle(document.querySelector('.marquee-track')).animationName")
    label_before = pg.inner_text(".motion-btn")
    pg.click(".motion-btn")
    after = pg.evaluate("getComputedStyle(document.querySelector('.marquee-track')).animationName")
    pressed = pg.get_attribute(".motion-btn", "aria-pressed")
    pg.goto(f"{BASE}/activities.html")
    pg.wait_for_selector(".hobby")
    kept = pg.evaluate("document.documentElement.classList.contains('motion-off')")
    record("T15", "Pause animations button stops motion, is announced (aria-pressed) and remembered", before != "none" and after == "none" and pressed == "true" and kept, f"'{label_before}': marquee '{before}' -> '{after}', aria-pressed {pressed}, kept on next page {kept}")
    ctx.close()

    b.close()

passed = sum(r["result"] == "PASS" for r in results)
print(f"\n{passed}/{len(results)} passed  ({BASE})")
json.dump(results, open(Path(__file__).parent / "results.json", "w"), ensure_ascii=False, indent=1)
