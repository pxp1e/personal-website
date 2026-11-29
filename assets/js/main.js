// Renders the shared layout and the page content from window.SITE_CONTENT.
// Content lives in content-*.js, markup templates live here, styles in style.css.
(function () {
  "use strict";
  var LANGS = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var STORE_KEY = "site-lang";
  var PAGES = [
    { id: "home", href: "index.html" },
    { id: "education", href: "education.html" },
    { id: "projects", href: "projects.html" },
    { id: "activities", href: "activities.html" },
    { id: "contact", href: "contact.html" }
  ];

  // ---------- helpers ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isTodo(s) { return typeof s === "string" && s.indexOf("TODO") === 0; }
  // Text node; unfinished content is marked so it is easy to find before launch.
  function t(s, c) {
    if (isTodo(s)) return '<span class="todo" title="' + esc(c.ui.todo) + '">' + esc(s.replace(/^TODO:\s*/, "")) + "</span>";
    return esc(s);
  }
  function storageGet() { try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; } }
  function storageSet(v) { try { localStorage.setItem(STORE_KEY, v); } catch (e) { /* private mode: language still works via URL */ } }

  function pickLang() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(fromUrl) >= 0) return fromUrl;
    var saved = storageGet();
    if (LANGS.indexOf(saved) >= 0) return saved;
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    if (LANGS.indexOf(nav) >= 0) return nav;
    return DEFAULT_LANG;
  }
  function withLang(href, lang) { return href + "?lang=" + lang; }

  // ---------- layout ----------
  function header(c, lang, page) {
    var links = PAGES.map(function (p) {
      var cur = p.id === page ? ' aria-current="page"' : "";
      return '<li><a href="' + withLang(p.href, lang) + '"' + cur + ">" + esc(c.ui.nav[p.id]) + "</a></li>";
    }).join("");
    var langs = LANGS.map(function (l) {
      var name = window.SITE_CONTENT[l].meta.langName;
      var pressed = l === lang ? "true" : "false";
      return '<button type="button" class="lang-btn" data-lang="' + l + '" lang="' + l + '" aria-pressed="' + pressed + '" title="' + esc(name) + '">' + l.toUpperCase() + "</button>";
    }).join("");
    return '<a class="skip" href="#main">' + esc(c.ui.skip) + "</a>" +
      '<header class="site-header"><div class="wrap header-row">' +
      '<a class="brand" href="' + withLang("index.html", lang) + '">' + esc(c.meta.siteName) + "</a>" +
      '<button type="button" class="menu-btn" aria-expanded="false" aria-controls="site-nav">' + esc(c.ui.menu) + "</button>" +
      '<nav id="site-nav" class="site-nav" aria-label="' + esc(c.ui.menu) + '"><ul>' + links + "</ul></nav>" +
      '<div class="langs" role="group" aria-label="' + esc(c.ui.langLabel) + '">' + langs + "</div>" +
      "</div></header>";
  }
  function footer(c, lang) {
    return '<footer class="site-footer"><div class="wrap footer-row"><p>' + esc(c.ui.footer) + "</p>" +
      '<a href="' + withLang("contact.html", lang) + '#privacy">' + esc(c.ui.privacyLink) + "</a></div></footer>";
  }
  function list(items, c, cls) {
    return '<ul class="' + (cls || "plain") + '">' + items.map(function (x) { return "<li>" + t(x, c) + "</li>"; }).join("") + "</ul>";
  }

  // ---------- pages ----------
  var render = {
    home: function (c, lang) {
      var h = c.home;
      return '<section class="hero reveal"><p class="kicker">' + t(h.kicker, c) + "</p><h1>" + t(h.title, c) + '</h1><p class="lead">' + t(h.lead, c) + "</p>" +
        '<a class="cta" href="' + withLang("projects.html", lang) + '">' + esc(h.cta) + " →</a></section>" +
        '<div class="grid-2">' +
        '<section class="block reveal"><h2>' + esc(h.nowTitle) + "</h2>" + list(h.now, c, "dash") + "</section>" +
        '<section class="block reveal"><h2>' + esc(h.nextTitle) + "</h2><p>" + t(h.next, c) + "</p>" +
        "<h2>" + esc(h.languagesTitle) + '</h2><ul class="plain">' + h.languages.map(function (l) {
          return "<li><strong>" + esc(l.name) + "</strong> <span class=\"muted\">" + esc(l.level) + "</span></li>";
        }).join("") + "</ul></section></div>";
    },
    education: function (c) {
      var e = c.education;
      return '<h1 class="reveal">' + esc(e.title) + "</h1>" +
        '<div class="grid-2">' +
        '<section class="block reveal"><h2>' + esc(e.uniTitle) + "</h2><p><strong>" + t(e.uni.name, c) + "</strong><br>" + t(e.uni.unit, c) + "</p><p>" + t(e.uni.major, c) + '<br><span class="muted">' + t(e.uni.years, c) + "</span></p></section>" +
        '<section class="block reveal"><h2>' + esc(e.schoolTitle) + "</h2><p><strong>" + t(e.school.name, c) + "</strong><br>" + t(e.school.place, c) + '<br><span class="muted">' + t(e.school.years, c) + "</span></p></section>" +
        "</div>" +
        '<section class="reveal"><h2>' + esc(e.coursesTitle) + '</h2><p class="muted">' + esc(e.coursesNote) + '</p><div class="cards">' +
        e.courses.map(function (x) { return '<article class="card"><h3>' + t(x.name, c) + "</h3><p>" + t(x.text, c) + "</p></article>"; }).join("") +
        "</div></section>" +
        '<section class="block reveal"><h2>' + esc(e.completedTitle) + "</h2><p>" + t(e.completed, c) + "</p></section>";
    },
    projects: function (c) {
      var p = c.projects;
      return '<h1 class="reveal">' + esc(p.title) + '</h1><p class="lead reveal">' + esc(p.lead) + "</p>" +
        '<div class="stack">' + p.items.map(function (x) {
          return '<article class="project reveal"><h2>' + t(x.name, c) + '</h2><p class="muted">' + t(x.role, c) + "</p><p>" + t(x.text, c) + '</p><ul class="tags">' +
            x.tags.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul></article>";
        }).join("") + "</div>" +
        '<section class="block reveal"><h2>' + esc(p.skillsTitle) + "</h2>" + list(p.skills, c, "tags") + "</section>";
    },
    activities: function (c) {
      var a = c.activities;
      return '<h1 class="reveal">' + esc(a.title) + "</h1>" +
        '<div class="grid-3">' +
        '<section class="block reveal"><h2>' + esc(a.hobbiesTitle) + "</h2>" + list(a.hobbies, c, "dash") + "</section>" +
        '<section class="block reveal"><h2>' + esc(a.achievementsTitle) + "</h2>" + list(a.achievements, c, "dash") + "</section>" +
        '<section class="block reveal"><h2>' + esc(a.extraTitle) + "</h2>" + list(a.extra, c, "dash") + "</section>" +
        "</div>";
    },
    contact: function (c) {
      var k = c.contact, f = k.form;
      var email = isTodo(k.email) ? t(k.email, c) : '<a href="mailto:' + esc(k.email) + '">' + esc(k.email) + "</a>";
      var links = k.links.length ? '<h2>' + esc(k.linksTitle) + '</h2><ul class="plain">' + k.links.map(function (l) {
        return '<li><a href="' + esc(l.url) + '" rel="noopener noreferrer" target="_blank">' + esc(l.label) + "</a></li>";
      }).join("") + "</ul>" : "";
      return '<h1 class="reveal">' + esc(k.title) + '</h1><p class="lead reveal">' + esc(k.lead) + "</p>" +
        '<div class="grid-2">' +
        '<section class="block reveal"><h2>' + esc(k.emailLabel) + "</h2><p>" + email + "</p>" + links + "</section>" +
        '<section class="block reveal"><h2>' + esc(f.title) + "</h2>" +
        '<form id="contact-form" novalidate>' +
        field("cf-name", "text", f.name, "name", 'autocomplete="name" maxlength="80"') +
        field("cf-email", "email", f.email, "email", 'autocomplete="email" maxlength="120"') +
        '<div class="field"><label for="cf-message">' + esc(f.message) + '</label><textarea id="cf-message" name="message" rows="5" maxlength="1200" aria-describedby="cf-message-err"></textarea><p class="err" id="cf-message-err" aria-live="polite"></p></div>' +
        '<button type="submit" class="cta">' + esc(f.submit) + '</button><p class="form-status" role="status" aria-live="polite"></p></form></section>' +
        "</div>" +
        '<section id="privacy" class="block reveal"><h2>' + esc(k.privacyTitle) + "</h2>" + list(k.privacy, c, "dash") + "</section>";
    },
    notFound: function (c, lang) {
      var n = c.notFound;
      return '<section class="hero"><h1>' + esc(n.title) + '</h1><p class="lead">' + esc(n.text) + '</p><a class="cta" href="' + withLang("index.html", lang) + '">' + esc(n.back) + "</a></section>";
    }
  };
  function field(id, type, label, name, extra) {
    return '<div class="field"><label for="' + id + '">' + esc(label) + '</label><input id="' + id + '" name="' + name + '" type="' + type + '" ' + extra + ' aria-describedby="' + id + '-err"><p class="err" id="' + id + '-err" aria-live="polite"></p></div>';
  }

  // ---------- contact form (validation only, no server) ----------
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function validateContact(v) {
    var e = {};
    if (v.name.trim().length < 2) e.name = "errName";
    if (!EMAIL_RE.test(v.email.trim())) e.email = "errEmail";
    var m = v.message.trim();
    if (m.length < 10) e.message = "errMessage";
    else if (m.length > 1000) e.message = "errTooLong";
    return e;
  }
  window.SiteValidate = validateContact; // exposed for automated tests

  function wireForm(c) {
    var form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = { name: form.name.value, email: form.email.value, message: form.message.value };
      var errs = validateContact(v);
      [["name", "cf-name"], ["email", "cf-email"], ["message", "cf-message"]].forEach(function (p) {
        var input = document.getElementById(p[1]);
        var box = document.getElementById(p[1] + "-err");
        box.textContent = errs[p[0]] ? c.contact.form[errs[p[0]]] : "";
        input.setAttribute("aria-invalid", errs[p[0]] ? "true" : "false");
      });
      var status = form.querySelector(".form-status");
      var firstBad = form.querySelector('[aria-invalid="true"]');
      if (firstBad) { status.textContent = ""; firstBad.focus(); return; }
      status.textContent = c.contact.form.ok;
      var to = isTodo(c.contact.email) ? "" : c.contact.email;
      var body = v.message.trim() + "\n\n" + v.name.trim() + " <" + v.email.trim() + ">";
      location.href = "mailto:" + encodeURIComponent(to) + "?subject=" + encodeURIComponent("Website: " + v.name.trim()) + "&body=" + encodeURIComponent(body);
    });
  }

  // ---------- boot ----------
  function apply(lang) {
    var c = window.SITE_CONTENT[lang];
    var page = document.body.getAttribute("data-page") || "home";
    var meta = c.meta.pages[page] || c.meta.pages.home;
    document.documentElement.lang = lang;
    document.title = meta.title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", meta.description);
    document.getElementById("app").innerHTML = header(c, lang, page) +
      '<main id="main" class="wrap" tabindex="-1">' + render[page](c, lang) + "</main>" + footer(c, lang);
    storageSet(lang);
    var url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url.pathname + url.search + url.hash);

    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var l = b.getAttribute("data-lang");
        apply(l);
        var again = document.querySelector('.lang-btn[data-lang="' + l + '"]');
        if (again) again.focus();
      });
    });
    var menuBtn = document.querySelector(".menu-btn");
    var nav = document.getElementById("site-nav");
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", open ? "false" : "true");
      nav.classList.toggle("open", !open);
    });
    wireForm(c);
    reveal();
  }

  function reveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(function (el) { el.classList.add("shown"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("shown"); io.unobserve(en.target); } });
    }, { threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  apply(pickLang());
})();
