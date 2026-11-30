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

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isTodo(s) { return typeof s === "string" && s.indexOf("TODO") === 0; }
  function t(s, c) {
    if (isTodo(s)) return '<span class="todo" title="' + esc(c.ui.todo) + '">' + esc(s.replace(/^TODO:\s*/, "")) + "</span>";
    return esc(s);
  }
  function storageGet() { try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; } }
  function motionOff() { try { return localStorage.getItem("site-motion") === "off"; } catch (e) { return false; } }
  function storageSet(v) { try { localStorage.setItem(STORE_KEY, v); } catch (e) {} }

  function pickLang() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(fromUrl) >= 0) return fromUrl;
    var saved = storageGet();
    if (LANGS.indexOf(saved) >= 0) return saved;
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    if (LANGS.indexOf(nav) >= 0) return nav;
    return DEFAULT_LANG;
  }
  function withLang(href, lang) { return "/" + href + "?lang=" + lang; }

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
    return '<div class="progress" aria-hidden="true"></div><a class="skip" href="#main">' + esc(c.ui.skip) + "</a>" +
      '<header class="site-header"><div class="wrap header-row">' +
      '<a class="brand" href="' + withLang("index.html", lang) + '"><span class="dot" aria-hidden="true"></span>' + esc(c.meta.siteName) + "</a>" +
      '<button type="button" class="menu-btn" aria-expanded="false" aria-controls="site-nav">' + esc(c.ui.menu) + "</button>" +
      '<nav id="site-nav" class="site-nav" aria-label="' + esc(c.ui.menu) + '"><ul>' + links + "</ul></nav>" +
      '<div class="langs" role="group" aria-label="' + esc(c.ui.langLabel) + '">' + langs + "</div>" +
      "</div></header>";
  }
  function footer(c, lang) {
    return '<footer class="site-footer"><div class="wrap footer-row"><p>' + esc(c.ui.footer) + "</p>" +
      '<div class="footer-links"><button type="button" class="motion-btn" aria-pressed="' + (motionOff() ? "true" : "false") + '">' + esc(motionOff() ? c.ui.playMotion : c.ui.pauseMotion) + '</button>' +
      '<a href="' + withLang("contact.html", lang) + '#privacy">' + esc(c.ui.privacyLink) + "</a></div></div></footer>";
  }
  function list(items, c, cls) {
    return '<ul class="' + (cls || "plain") + '">' + items.map(function (x) { return "<li>" + t(x, c) + "</li>"; }).join("") + "</ul>";
  }

  var SVG = '<svg class="ico" viewBox="0 0 72 72" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var ICONS = {
    guitar: SVG.replace('class="ico"', 'class="ico ico-guitar"') +
      '<path d="M44 14 l14 14"/><path d="M52 8 l12 12 -6 6 -12 -12z"/>' +
      '<path d="M44 28 c-4-4 -12-4 -15 0 -2 3 -1 6 -5 8 -7 3 -10 9 -6 15 4 6 11 5 15 -1 2-4 5-3 8-5 4-3 4-11 0-15z"/>' +
      '<circle cx="31" cy="44" r="4"/><g class="strings"><path class="s" d="M24 52 L50 26"/><path class="s" d="M26 54 L52 28"/></g></svg>',
    book: SVG.replace('class="ico"', 'class="ico ico-book"') +
      '<path d="M36 20 C 28 15, 16 15, 10 18 v34 c6-3 18-3 26 2"/><path d="M36 20 C 44 15, 56 15, 62 18 v34 c-6-3 -18-3 -26 2z"/>' +
      '<path class="page" d="M36 20 C 44 16, 52 16, 58 18 v32 c-6-2 -16-2 -22 2z" fill="currentColor" fill-opacity=".18"/></svg>',
    vocal: SVG.replace('class="ico"', 'class="ico ico-vocal"') +
      '<rect x="28" y="10" width="16" height="30" rx="8"/><path d="M20 32 a16 16 0 0 0 32 0"/><path d="M36 48 v12"/><path d="M28 60 h16"/>' +
      '<path class="wave w1" d="M58 22 q6 8 0 16"/><path class="wave w2" d="M64 16 q10 14 0 28"/><path class="wave w1" d="M14 22 q-6 8 0 16"/><path class="wave w2" d="M8 16 q-10 14 0 28"/></svg>',
    film: SVG.replace('class="ico"', 'class="ico ico-film"') +
      '<g class="top"><path d="M36 14 v8"/><path d="M22 30 h28 l-14 28z" fill="currentColor" fill-opacity=".18"/><path d="M22 30 c0-6 28-6 28 0"/></g>' +
      '<path class="shadow" d="M26 62 h20"/></svg>'
  };

  var render = {
    home: function (c, lang) {
      var h = c.home;
      var words = h.title.split(" ").map(function (w, k) { return '<span class="w" style="--i:' + k + '">' + esc(w) + "</span>"; }).join(" ");
      var marquee = h.marquee.concat(h.marquee).map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("");
      return '<section class="hero"><div class="orb" aria-hidden="true"></div><p class="kicker">' + t(h.kicker, c) + '</p><h1 aria-label="' + esc(h.title) + '"><span aria-hidden="true">' + words + "</span></h1>" +
        '<p class="role"><span class="sr-only">' + esc(h.roles.join(", ")) + '</span><span class="typed" aria-hidden="true" data-roles="' + esc(JSON.stringify(h.roles)) + '"></span><span class="caret" aria-hidden="true"></span></p>' +
        '<p class="lead">' + t(h.lead, c) + "</p>" +
        '<div class="cta-row"><a class="cta" href="' + withLang("projects.html", lang) + '">' + esc(h.cta) + ' <span class="arr" aria-hidden="true">→</span></a>' +
        '<a class="cta ghost" href="' + withLang("contact.html", lang) + '">' + esc(c.ui.nav.contact) + "</a></div></section>" +
        '<div class="stats">' + h.stats.map(function (x, k) {
          var n = x.key === "courses" ? c.education.courses.length : x.n;
          return '<div class="stat reveal" style="--d:' + (k * 90) + 'ms"><div class="n" data-count="' + n + '">' + n + '</div><div class="l">' + esc(x.label) + "</div></div>";
        }).join("") + "</div>" +
        '<div class="marquee" aria-hidden="true"><div class="marquee-track">' + marquee + "</div></div>" +
        '<div class="grid-2">' +
        '<section class="block reveal"><p class="section-label">01</p><h2>' + esc(h.nowTitle) + "</h2>" + list(h.now, c, "dash") + "</section>" +
        '<section class="block reveal" style="--d:90ms"><p class="section-label">02</p><h2>' + esc(h.nextTitle) + "</h2><p>" + t(h.next, c) + "</p>" +
        "<h2>" + esc(h.languagesTitle) + "</h2>" + h.languages.map(function (l) {
          return '<div class="lang-row"><span>' + esc(l.name) + '</span><span class="lvl">' + esc(l.level) + "</span></div>";
        }).join("") + "</section></div>";
    },
    education: function (c) {
      var e = c.education;
      return '<h1 class="page-title reveal">' + esc(e.title) + "</h1>" +
        '<div class="grid-2">' +
        '<section class="block reveal"><h2>' + esc(e.uniTitle) + "</h2><p><strong>" + t(e.uni.name, c) + "</strong><br>" + t(e.uni.unit, c) + "</p><p>" + t(e.uni.major, c) + '<br><span class="muted">' + t(e.uni.years, c) + "</span></p></section>" +
        '<section class="block reveal"><h2>' + esc(e.schoolTitle) + "</h2><p><strong>" + t(e.school.name, c) + "</strong><br>" + t(e.school.place, c) + '<br><span class="muted">' + t(e.school.years, c) + "</span></p></section>" +
        "</div>" +
        '<section class="reveal"><h2>' + esc(e.coursesTitle) + '</h2><p class="muted">' + esc(e.coursesNote) + '</p><div class="cards">' +
        e.courses.map(function (x, k) { return '<article class="card reveal" style="--d:' + (k % 3 * 80) + 'ms"><p class="num">' + String(k + 1).padStart(2, "0") + "</p><h3>" + t(x.name, c) + "</h3><p>" + t(x.text, c) + "</p></article>"; }).join("") +
        "</div></section>" +
        '<section class="reveal"><h2>' + esc(e.completedTitle) + '</h2><div class="cards">' +
        e.completed.map(function (x, k) { return '<article class="card reveal" style="--d:' + (k % 3 * 80) + 'ms"><p class="num">' + String(k + 1).padStart(2, "0") + "</p><h3>" + t(x.name, c) + "</h3><p>" + t(x.text, c) + "</p></article>"; }).join("") +
        "</div></section>";
    },
    projects: function (c) {
      var p = c.projects;
      return '<h1 class="page-title reveal">' + esc(p.title) + '</h1><p class="lead reveal">' + esc(p.lead) + "</p>" +
        '<div class="stack">' + p.items.map(function (x, k) {
          return '<article class="project reveal"><div class="idx" aria-hidden="true">' + String(k + 1).padStart(2, "0") + '</div><div><h2>' + t(x.name, c) + '</h2><p class="muted">' + t(x.role, c) + "</p><p>" + t(x.text, c) + '</p><ul class="tags">' +
            x.tags.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul></div></article>";
        }).join("") + "</div>" +
        '<section class="block reveal"><h2>' + esc(p.skillsTitle) + "</h2>" + list(p.skills, c, "tags") + "</section>";
    },
    activities: function (c) {
      var a = c.activities;
      return '<h1 class="page-title reveal">' + esc(a.title) + "</h1>" +
        '<h2 class="section-label reveal">' + esc(a.hobbiesTitle) + "</h2>" +
        '<div class="hobbies">' + a.hobbies.map(function (x, k) {
          return '<article class="hobby reveal" style="--d:' + (k * 90) + 'ms">' + (ICONS[x.icon] || "") + "<p>" + t(x.text, c) + "</p></article>";
        }).join("") + "</div>" +
        '<h2 class="section-label reveal">' + esc(a.achievementsTitle) + "</h2>" +
        '<ol class="timeline">' + a.achievements.map(function (x, k) {
          return '<li class="tl-item reveal" style="--d:' + (k * 120) + 'ms"><span class="tl-dot" aria-hidden="true"></span><p class="tl-when">' + t(x.when, c) +
            '</p><h3>' + t(x.title, c) + "</h3><p>" + t(x.text, c) + "</p></li>";
        }).join("") + "</ol>" +
        '<section class="block reveal"><h2>' + esc(a.extraTitle) + "</h2>" + list(a.extra, c, "dash") + "</section>";
    },
    contact: function (c) {
      var k = c.contact, f = k.form;
      var email = isTodo(k.email) ? t(k.email, c) : '<a href="mailto:' + esc(k.email) + '">' + esc(k.email) + "</a>";
      var links = k.links.length ? '<h2>' + esc(k.linksTitle) + '</h2><ul class="plain">' + k.links.map(function (l) {
        return '<li><a href="' + esc(l.url) + '" rel="noopener noreferrer" target="_blank">' + esc(l.label) + "</a></li>";
      }).join("") + "</ul>" : "";
      return '<h1 class="page-title reveal">' + esc(k.title) + '</h1><p class="lead reveal">' + esc(k.lead) + "</p>" +
        '<div class="grid-2">' +
        '<section class="block reveal"><h2>' + esc(k.emailLabel) + "</h2><p>" + email + "</p>" + links + "</section>" +
        '<section class="block reveal"><h2>' + esc(f.title) + "</h2>" +
        '<form id="contact-form" novalidate>' +
        field("cf-name", "text", f.name, "name", 'autocomplete="name" maxlength="80"') +
        field("cf-email", "email", f.email, "email", 'autocomplete="email" maxlength="120"') +
        '<div class="field"><label for="cf-message">' + esc(f.message) + '</label><textarea id="cf-message" name="message" rows="5" maxlength="1000" aria-describedby="cf-message-err"></textarea><p class="err" id="cf-message-err" aria-live="polite"></p></div>' +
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
  window.SiteValidate = validateContact;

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
    var mb = document.querySelector(".motion-btn");
    document.documentElement.classList.toggle("motion-off", motionOff());
    mb.addEventListener("click", function () {
      var off = !motionOff();
      try { localStorage.setItem("site-motion", off ? "off" : "on"); } catch (e) {}
      apply(lang);
      var again = document.querySelector(".motion-btn");
      if (again) again.focus();
    });
    wireForm(c);
    reveal();
    effects();
  }

  function isReduced() { return matchMedia("(prefers-reduced-motion: reduce)").matches || motionOff(); }
  var typingTimer = null;
  function effects() {
    var typed = document.querySelector(".typed");
    clearTimeout(typingTimer);
    if (typed) {
      var roles = JSON.parse(typed.getAttribute("data-roles"));
      if (isReduced()) { typed.textContent = roles[0]; }
      else {
        var r = 0, ch = 0, del = false;
        (function tick() {
          var word = roles[r];
          ch += del ? -1 : 1;
          typed.textContent = word.slice(0, ch);
          var wait = del ? 35 : 70;
          if (!del && ch === word.length) { del = true; wait = 1600; }
          else if (del && ch === 0) { del = false; r = (r + 1) % roles.length; wait = 300; }
          typingTimer = setTimeout(tick, wait);
        })();
      }
    }
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var end = +el.getAttribute("data-count");
      if (isReduced()) return;
      var start = null;
      el.textContent = "0";
      function step(ts) {
        if (!start) start = ts;
        var k = Math.min(1, (ts - start) / 900);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
    document.querySelectorAll(".block, .card, .project, .hobby").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var b = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - b.left) + "px");
        el.style.setProperty("--my", (e.clientY - b.top) + "px");
      });
    });
  }
  window.addEventListener("scroll", function () {
    var bar = document.querySelector(".progress");
    if (!bar) return;
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty("--p", h > 0 ? (scrollY / h).toFixed(3) : 0);
  }, { passive: true });

  function reveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || isReduced()) {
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
