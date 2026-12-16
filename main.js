/* =====================================================================
   Dr. Fidan Khalilova — site engine (vanilla JS, no dependencies).
   Normally you do NOT need to edit this file: texts are in /translations,
   content in /data. Works on GitHub Pages with relative paths.
   ===================================================================== */
(function () {
  "use strict";
  var P = window.PROFILE, PUBS = window.PUBLICATIONS || [], EXTRA = window.RESEARCH_EXTRA || [],
      ACTS = window.ACTIVITIES || [], ARTS = window.ARTICLES || [];
  var LANGS = ["tr", "en", "az", "ru"], DEFAULT = "tr";
  var page = document.body.getAttribute("data-page") || "home";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- language ---------- */
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var qs = new URLSearchParams(location.search).get("lang");
  var lang = LANGS.indexOf(qs) > -1 ? qs : (LANGS.indexOf(store("fk-lang")) > -1 ? store("fk-lang") : DEFAULT);
  function dict(l) { return window.I18N[l] || window.I18N.en; }
  function get(o, path) { return path.split(".").reduce(function (a, k) { return a == null ? a : a[k]; }, o); }
  function t(path) { var v = get(dict(lang), path); return v == null ? (get(window.I18N.en, path) || "") : v; }
  function L(o) { if (o == null) return ""; if (typeof o === "string") return o; return o[lang] || o.en || ""; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- state (survives language switches) ---------- */
  var S = { stage: 0, intl: "all", acts: "all", q: "", year: "all", topic: "all", type: "all", sort: "new", open: {},
            cat: 0, checks: {}, ap: { type: null, age: null, time: null }, aq: "" };

  /* ---------- icons ---------- */
  var ic = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    lang: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
    thermo: '<svg viewBox="0 0 24 24" fill="none" stroke="#C4654D" stroke-width="1.6" stroke-linecap="round"><path d="M10 13V5a2 2 0 0 1 4 0v8a4 4 0 1 1-4 0z"/><path d="M12 9v6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="#C4654D" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="#C4654D" stroke-width="1.6" stroke-linecap="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M16 4l.5 1.5L18 6l-1.5.5L16 8l-.5-1.5L14 6l1.5-.5z"/></svg>',
    spoon: '<svg viewBox="0 0 24 24" fill="none" stroke="#C4654D" stroke-width="1.6" stroke-linecap="round"><ellipse cx="12" cy="7" rx="3.5" ry="4.5"/><path d="M12 11.5V21"/></svg>'
  };
  var stageIc = [
    '<circle cx="12" cy="13" r="5"/><path d="M9 6c1-2 5-2 6 0"/>',
    '<circle cx="12" cy="9" r="4"/><path d="M6 21c0-4 3-6 6-6s6 2 6 6"/>',
    '<circle cx="12" cy="6" r="3"/><path d="M12 9v6M8 12h8M12 15l-3 6M12 15l3 6"/>',
    '<path d="M4 20h16M6 20V10l6-5 6 5v10"/><path d="M10 20v-5h4v5"/>',
    '<path d="M4 6l8-3 8 3-8 3z"/><path d="M7 8v5c0 2 10 2 10 0V8"/><path d="M20 6v6"/>',
    '<circle cx="12" cy="7" r="3.5"/><path d="M7 21v-4a5 5 0 0 1 10 0v4"/><path d="M5 11l2 1M19 11l-2 1"/>'
  ];
  function stageSvg(i) { return '<svg viewBox="0 0 24 24" fill="none" stroke="#1F5560" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + stageIc[i % 6] + "</svg>"; }

  function logo(light) {
    var c = light ? "#FFFFFF" : "#1F5560";
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="none" stroke="' + c + '" stroke-width="1.6"/>' +
      '<path d="M8 42c8 10 32 14 46-4" fill="none" stroke="#DE7F66" stroke-width="1.6" stroke-linecap="round"/>' +
      '<text x="32" y="39" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-size="22" font-style="italic" fill="' + c + '">FK</text>' +
      '<path d="M44 13l7-3-3 7-1.5-2.5z" fill="#F2C46D"/></svg>';
  }
  var birdSvg = '<svg class="bird" viewBox="0 0 48 48" aria-hidden="true"><path d="M4 26 44 8 30 42 23 30z" fill="#FFFDF9" stroke="#1F5560" stroke-width="1.4" stroke-linejoin="round"/><path d="M44 8 23 30l-3 10 3-10" fill="#F1E8DC" stroke="#1F5560" stroke-width="1.4" stroke-linejoin="round"/></svg>';

  function heroArt() {
    if (P.photos && P.photos.hero) return '<img src="' + esc(P.photos.hero) + '" alt="' + esc(L(P.name)) + '">';
    return '<svg viewBox="0 0 400 500" role="img" aria-label="' + esc(t("hero.portraitAlt")) + '" preserveAspectRatio="xMidYMid slice">' +
      '<defs><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C7E1E6"/><stop offset="1" stop-color="#F6EFE4"/></linearGradient></defs>' +
      '<rect width="400" height="500" fill="url(#hs)"/>' +
      '<circle cx="270" cy="150" r="62" fill="#F2C46D" opacity=".9"/><circle cx="270" cy="150" r="92" fill="#F2C46D" opacity=".18"/>' +
      '<path d="M0 360 C90 300 170 330 240 300 S360 270 400 290 V500 H0z" fill="#AFC8B5"/>' +
      '<path d="M0 410 C110 370 210 400 300 370 S380 360 400 365 V500 H0z" fill="#1F5560" opacity=".9"/>' +
      '<path d="M130 470 C90 420 120 340 175 345 C205 348 205 380 200 395 C195 380 196 348 226 345 C281 340 312 420 270 470" fill="none" stroke="#DE7F66" stroke-width="3" stroke-linecap="round" opacity=".85"/>' +
      '<circle cx="200" cy="395" r="6" fill="#DE7F66"/>' +
      '<g fill="none" stroke="#FFFDF9" stroke-width="2" stroke-linecap="round" opacity=".9"><path d="M92 120q10-8 20 0q10-8 20 0"/><path d="M150 90q7-6 14 0q7-6 14 0"/></g>' +
      '<g fill="#1F5560" opacity=".14">' + dots() + '</g></svg>';
  }
  function dots() { var s = ""; for (var y = 30; y < 260; y += 22) for (var x = 24; x < 180; x += 22) s += '<circle cx="' + x + '" cy="' + y + '" r="1.6"/>'; return s; }

  /* ---------- header & footer ---------- */
  var pages = [["about", "about.html"], ["research", "research.html"], ["activities", "activities.html"], ["parents", "parents.html"], ["contact", "contact.html"]];
  function header() {
    var nav = pages.map(function (p) { return '<a href="' + p[1] + '"' + (page === p[0] ? ' aria-current="page"' : "") + ">" + esc(t("nav." + p[0])) + "</a>"; }).join("");
    var langs = LANGS.map(function (l) { return '<li><button type="button" data-lang="' + l + '" aria-current="' + (l === lang) + '">' + esc(dict(l).meta.name) + "</button></li>"; }).join("");
    return '<a class="skip" href="#main">' + esc(t("common.skip")) + '</a><div class="progress" aria-hidden="true"></div>' +
      '<header class="hdr"><div class="wrap">' +
      '<a class="brand" href="index.html" aria-label="' + esc(t("nav.home")) + '">' + logo() + "<span><b>" + esc(L(P.shortName)) + "</b><small>" + esc(L(P.title)) + "</small></span></a>" +
      '<nav class="nav" id="nav" aria-label="Main">' + nav + "</nav>" +
      '<div class="lang"><button type="button" aria-haspopup="true" aria-expanded="false">' + ic.lang + esc(t("meta.label")) + "</button><ul>" + langs + "</ul></div>" +
      '<a class="btn pri sm" href="' + (page === "home" || page === "contact" ? "#appointment" : "contact.html#appointment") + '">' + esc(t("nav.appointment")) + "</a>" +
      '<button class="burger" type="button" aria-controls="nav" aria-expanded="false" aria-label="' + esc(t("nav.menu")) + '"><span></span><span></span><span></span></button>' +
      "</div></header>";
  }
  function footer() {
    var links = pages.map(function (p) { return '<li><a href="' + p[1] + '">' + esc(t("nav." + p[0])) + "</a></li>"; }).join("");
    return '<footer><div class="wrap"><div class="f-g"><div><a class="brand" href="index.html">' + logo(true) + "<span><b>" + esc(L(P.shortName)) + "</b><small>" + esc(L(P.title)) + "</small></span></a>" +
      '<p class="f-tag">' + esc(t("footer.tagline")) + "</p><p>" + esc(t("footer.disclaimer")) + '</p><p><b style="color:#fff">' + esc(t("footer.emergency")) + "</b></p></div>" +
      "<div><h4>" + esc(t("common.explore")) + "</h4><ul>" + links + "</ul></div>" +
      "<div><h4>" + esc(t("contact.academic")) + "</h4><ul>" + profileLinks().map(function (x) { return '<li><a href="' + x[1] + '" target="_blank" rel="noopener">' + x[0] + "</a></li>"; }).join("") +
      '<li><a href="' + esc(P.profileUrl) + '" target="_blank" rel="noopener">' + esc(t("common.officialProfile")) + "</a></li></ul></div></div>" +
      '<div class="f-legal"><p>' + esc(t("footer.privacy")) + "</p><p>© " + new Date().getFullYear() + " " + esc(L(P.shortName)) + ". " + esc(t("footer.rights")) + ' · <a href="#top">' + esc(t("footer.top")) + " ↑</a></p></div></div></footer>";
  }
  function profileLinks() { return [["ORCID", P.orcid], ["Google Scholar", P.scholar], ["ResearchGate", P.researchgate], ["LinkedIn", P.linkedin]].filter(function (x) { return x[1]; }); }

  /* ---------- sections ---------- */
  function head(k, h, lead, extra) {
    return '<div class="head"><div><span class="kicker rv">' + esc(k) + '</span><h2 class="h2 rv d1">' + h + "</h2></div>" + (lead ? '<p class="lead rv d2">' + esc(lead) + "</p>" : "<div></div>") + (extra || "") + "</div>";
  }
  function emph(s) { var w = String(s).split(" "); if (w.length < 2) return esc(s); var last = w.pop(); return esc(w.join(" ")) + " <em>" + esc(last) + "</em>"; }

  var R = {};
  R.hero = function () {
    var chips = (t("hero.chips") || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");
    return '<section class="hero" id="top"><div class="blob" style="width:420px;height:420px;background:#C7E1E6;left:-120px;top:80px"></div><div class="blob" style="width:360px;height:360px;background:#F6D9C9;right:-80px;bottom:0"></div>' +
      '<div class="wrap"><div><span class="kicker">' + esc(t("hero.eyebrow")) + "</span><h1>" + t("hero.title") + '</h1><p class="txt rv">' + esc(t("hero.text")) + "</p>" +
      '<div class="ctas rv d1"><a class="btn pri" href="#appointment">' + ic.cal + esc(t("hero.cta1")) + '</a><a class="btn gho" href="about.html">' + esc(t("hero.cta2")) + "</a></div>" +
      '<ul class="chips rv d2">' + chips + "</ul></div>" +
      '<div class="art"><div class="arch">' + heroArt() + "</div>" +
      '<svg class="orbit" viewBox="0 0 100 120" preserveAspectRatio="none" aria-hidden="true"><path d="M8 118 V48 A42 42 0 0 1 92 48 V118" fill="none" stroke="#DE7F66" stroke-width=".35" vector-effect="non-scaling-stroke" style="stroke-width:1.5px"/></svg>' +
      birdSvg +
      '<div class="badge b1"><i>✦</i>ECFMG · USMLE</div><div class="badge b2"><i>✈</i>UCLA · Chicago · NYC · Graz</div></div></div>' +
      '<a class="scroll" href="#about" aria-label="' + esc(t("hero.scroll")) + '"><i></i>' + esc(t("hero.scroll")) + "</a></section>";
  };
  R.phero = function () {
    var map = { about: ["about.title", "pages.about"], research: ["research.title", "pages.research"], activities: ["intl.title", "pages.activities"], parents: ["parents.title", "pages.parents"], contact: ["contact.title", "pages.contact"] }[page];
    return '<section class="phero" id="top"><div class="blob" style="width:420px;height:420px;background:#C7E1E6;right:-100px;top:-60px"></div><div class="wrap">' +
      '<p class="crumbs"><a href="index.html">' + esc(t("nav.home")) + "</a> / " + esc(t("nav." + page)) + "</p>" +
      "<h1>" + emph(t(map[0])) + '</h1><p class="lead">' + esc(t(map[1])) + "</p></div></section>";
  };
  R.about = function (full) {
    var facts = (t("about.facts") || []).map(function (f) {
      var v = f[1].replace("{pubs}", PUBS.length).replace("{langs}", L(P.languagesSpoken));
      return "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(v) + "</dd></div>";
    }).join("");
    var img = P.photos && P.photos.about ? '<img src="' + esc(P.photos.about) + '" alt="' + esc(L(P.name)) + '">' : heroArt();
    return '<section id="about"><div class="wrap about-g"><div class="about-art rv"><div class="frame">' + img + '</div><p class="sig">— ' + esc(L(P.shortName)) + "</p></div>" +
      '<div class="about-txt"><span class="kicker rv">' + esc(t("about.kicker")) + '</span><h2 class="h2 rv d1">' + emph(t("about.title")) + '</h2><p class="lead rv d2" style="margin:18px 0 30px">' + esc(t("about.sub")) + "</p>" +
      '<p class="rv dc">' + esc(t("about.p1")) + '</p><p class="rv">' + esc(t("about.p2")) + '</p><p class="rv">' + esc(t("about.p3")) + "</p>" +
      '<dl class="facts rv">' + facts + "</dl>" +
      '<div class="row rv"><a class="btn pri" href="' + esc(P.profileUrl) + '" target="_blank" rel="noopener">' + esc(t("about.profile")) + ic.arrow + "</a>" +
      (full ? "" : '<a class="link" href="about.html">' + esc(t("about.more")) + "</a>") +
      (P.cvUrl ? '<a class="btn gho" href="' + esc(P.cvUrl) + '" download>' + esc(t("about.cv")) + "</a>" : "") + "</div></div></div></section>";
  };
  R.journey = function () {
    var st = t("journey.stages"), s = st[S.stage];
    var tabs = st.map(function (x, i) { return '<button class="stg" type="button" role="tab" data-stage="' + i + '" aria-selected="' + (i === S.stage) + '"><span class="dot">' + stageSvg(i) + "</span><b>" + esc(x.n) + "</b><small>" + esc(x.age) + "</small></button>"; }).join("");
    return '<section class="journey tint" id="journey"><div class="wrap">' + head(t("journey.kicker"), emph(t("journey.title")), t("journey.intro")) +
      '<div class="track rv" role="tablist">' + tabs + '</div><div class="stage-panel rv" id="stagePanel" aria-live="polite">' + stagePanel(s) + '</div><p class="note">' + esc(t("journey.note")) + "</p></div></section>";
  };
  function stagePanel(s) {
    return '<div class="swap"><span class="age">' + esc(s.age) + "</span><h3>" + esc(s.n) + '</h3><p style="margin-top:14px;color:var(--muted)">' + esc(s.t) + '</p></div><div class="swap"><b>' + esc(t("journey.themes")) + "</b><ul>" +
      s.th.map(function (x, i) { return "<li><span>0" + (i + 1) + "</span>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
  }
  R.areas = function () {
    var tags = ["spec", "clinical", "clinical", "research", "research", "clinical"];
    var items = t("areas.items").map(function (a, i) {
      return '<article class="area rv"><span class="n">0' + (i + 1) + "</span><h3>" + esc(a.t) + "</h3><p>" + esc(a.s) + "</p><details><summary>" + esc(t("common.readMore")) + "</summary><p>" + esc(a.x) + '</p></details><span class="tag">' + esc(t("areas.tags." + tags[i])) + "</span></article>";
    }).join("");
    return '<section id="areas"><div class="wrap">' + head(t("areas.kicker"), emph(t("areas.title")), t("areas.intro")) + '<div class="areas-g">' + items + '</div><p class="note">' + esc(t("areas.note")) +
      ' <a class="link" href="' + esc(P.hospital.pediatricsUnit) + '" target="_blank" rel="noopener">' + esc(t("areas.hospital")) + "</a></p></div></section>";
  };
  R.intl = function (compact) {
    var tabs = [["all", t("borders.filterAll")], ["us", t("intl.us")], ["eu", t("intl.eu")]].map(function (x) { return '<button class="pill" type="button" data-intl="' + x[0] + '" aria-pressed="' + (S.intl === x[0]) + '">' + esc(x[1]) + "</button>"; }).join("");
    var cards = obsCards(compact);
    var certs = P.certifications.map(function (c) { return '<div class="cert"><span>' + esc(c.when) + "</span><b>" + esc(c.name) + "</b><small>" + esc(L(c.d)) + "</small></div>"; }).join("");
    return '<section class="dark intl" id="international"><div class="wrap">' + head(t("intl.kicker"), emph(t("intl.title")), t("intl.intro")) +
      '<div class="tabs rv" role="group">' + tabs + '</div><div class="obs-g" id="obsGrid">' + cards + "</div>" +
      '<p class="certs-h rv">' + esc(t("intl.certs")) + '</p><div class="certs rv">' + certs + '</div><p class="note">' + esc(t("intl.note")) + "</p>" +
      (compact ? '<p style="margin-top:30px"><a class="btn gho" href="activities.html">' + esc(t("common.viewAll")) + ic.arrow + "</a></p>" : "") + "</div></section>";
  };
  function obsCards(compact) {
    return P.observerships.filter(function (o) { return S.intl === "all" || o.region === S.intl; }).map(function (o) {
      return '<article class="obs swap"><span class="flag">' + esc(o.region === "us" ? t("intl.us") : t("intl.eu")) + '</span><span class="when">' + esc(o.when) + "</span><h3>" + esc(L(o.field)) + '</h3><p class="inst">' + esc(o.inst) + '</p><p class="city">' + esc(o.city) + "</p>" +
        (compact ? "" : '<p class="d">' + esc(L(o.d)) + "</p>") + '<span class="ghost">' + esc(o.when.slice(-4)) + "</span></article>";
    }).join("");
  }
  function mapSvg() {
    var W = 1000, H = 440, proj = function (p) { return [((p.lon + 125) / 185) * W, ((62 - p.lat) / 57) * H]; };
    var home = proj(P.places.istanbul), s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(t("timeline.map")) + '"><g fill="#1F5560" opacity=".13">';
    for (var y = 10; y < H; y += 18) for (var x = 10; x < W; x += 18) s += '<circle cx="' + x + '" cy="' + y + '" r="1.5"/>';
    s += "</g>";
    var keys = Object.keys(P.places);
    keys.forEach(function (k) { if (k === "istanbul") return; var p = proj(P.places[k]); var mx = (home[0] + p[0]) / 2, my = Math.min(home[1], p[1]) - Math.abs(home[0] - p[0]) * 0.18 - 20;
      s += '<path class="arc" d="M' + home[0].toFixed(1) + " " + home[1].toFixed(1) + " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + p[0].toFixed(1) + " " + p[1].toFixed(1) + '"/>'; });
    keys.forEach(function (k) { var pl = P.places[k], p = proj(pl), isH = k === "istanbul";
      s += '<circle class="pulse" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (pl.region ? 12 : 7) + '"/><circle class="pt' + (isH ? " home" : "") + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (isH ? 7 : 5) + '"/>';
      if (!pl.hideLabel) s += '<text x="' + (p[0] + 10).toFixed(1) + '" y="' + (p[1] + (pl.dy || -10)).toFixed(1) + '">' + esc(L(pl.label)) + "</text>"; });
    return s + "</svg>";
  }
  R.map = function () {
    return '<section class="tint" id="map"><div class="wrap">' + head(t("timeline.kicker"), emph(t("timeline.map")), t("timeline.intro")) + '<div class="map rv">' + mapSvg() + "</div></div></section>";
  };
  R.timeline = function () {
    var items = P.timeline.map(function (x) { return '<div class="tl-i rv"><span class="y">' + esc(x.year) + "</span><h3>" + esc(L(x.t)) + "</h3><p>" + esc(L(x.d)) + "</p></div>"; }).join("");
    return '<section class="tint" id="timeline"><div class="wrap">' + head(t("timeline.kicker"), emph(t("timeline.title")), t("timeline.intro")) +
      '<p class="map-cap">' + esc(t("timeline.map")) + '</p><div class="map rv">' + mapSvg() + '</div><div class="tl">' + items + "</div></div></section>";
  };
  R.assoc = function () {
    var a = P.associations.map(function (x) { return '<div class="as rv"><b>' + esc(x.name.length > 12 ? x.name.split(" ").map(function (w) { return w[0]; }).join("") : x.name) + "</b><p>" + esc(lang === "tr" && x.name.length > 12 ? x.name : x.en) + "</p><small>" + esc(t("assoc.since")) + " " + esc(x.since) + "</small></div>"; }).join("");
    return '<section id="assoc"><div class="wrap">' + head(t("assoc.kicker"), emph(t("assoc.title")), t("assoc.note")) + '<div class="assoc">' + a + "</div></div></section>";
  };
  R.borders = function () {
    var types = ["all", "observership", "volunteer", "training", "presentation"];
    var tabs = types.map(function (x) { return '<button class="pill" type="button" data-acts="' + x + '" aria-pressed="' + (S.acts === x) + '">' + esc(x === "all" ? t("borders.filterAll") : t("borders.types." + x)) + "</button>"; }).join("");
    return '<section class="ivory" id="borders"><div class="wrap">' + head(t("borders.kicker"), emph(t("borders.title")), t("borders.intro")) + '<div class="intl"><div class="tabs">' + tabs + '</div></div><div class="acts" id="actGrid">' + actCards() + '</div><p class="note">' + esc(t("borders.gallery")) + "</p></div></section>";
  };
  function actCards() {
    return ACTS.filter(function (a) { return S.acts === "all" || a.type === S.acts; }).map(function (a) {
      return '<article class="act swap" data-t="' + a.type + '"><span class="y">' + esc(a.year) + '</span><span class="ty">' + esc(t("borders.types." + a.type)) + "</span><h3>" + esc(L(a.t)) + "</h3><p>" + esc(L(a.d)) + "</p></article>";
    }).join("");
  }

  /* ---------- research ---------- */
  function doiUrl(p) { return p.doi ? "https://doi.org/" + p.doi : (p.url || ""); }
  function authors(a) { return esc(a).replace(/Khalilova F/g, "<mark>Khalilova F</mark>"); }
  R.researchPreview = function () {
    var cards = PUBS.slice(0, 3).map(function (p) { return '<a class="pv rv" href="research.html#' + p.id + '" style="text-decoration:none"><span class="yr">' + p.year + "</span><h3>" + esc(p.title) + "</h3><small>" + esc(p.journal) + "</small></a>"; }).join("");
    return '<section class="tint" id="research"><div class="wrap">' + head(t("research.kicker"), emph(t("research.title")), t("research.intro")) + researchStats() + '<div class="preview-g">' + cards +
      '</div><p style="margin-top:34px"><a class="btn pri" href="research.html">' + esc(t("common.allPubs")) + ic.arrow + "</a></p></div></section>";
  };
  function researchStats() {
    var first = PUBS.filter(function (p) { return p.first; }).length, jr = {}; PUBS.forEach(function (p) { jr[p.journal] = 1; });
    return '<div class="stats">' + [[PUBS.length, "pubs"], [first, "first"], [Object.keys(jr).length, "journals"]].map(function (x) { return '<div class="stat rv"><b data-count="' + x[0] + '">' + x[0] + "</b><span>" + esc(t("research.stats." + x[1])) + "</span></div>"; }).join("") + "</div>";
  }
  R.researchLib = function () {
    var years = PUBS.map(function (p) { return p.year; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort().reverse();
    var topics = Object.keys(t("research.topicNames")), types = ["article", "letter"];
    function sel(id, label, opts, val) { return '<label><span class="sr">' + esc(label) + '</span><select id="' + id + '"><option value="all">' + esc(label) + ": " + esc(t("research.all")) + "</option>" + opts.map(function (o) { return '<option value="' + o[0] + '"' + (String(val) === String(o[0]) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></label>"; }
    var counts = {}; PUBS.forEach(function (p) { counts[p.year] = (counts[p.year] || 0) + 1; });
    var ys = Object.keys(counts).sort(), max = Math.max.apply(null, ys.map(function (y) { return counts[y]; }));
    var chart = ys.map(function (y) { return '<div><small>' + counts[y] + '</small><i style="height:' + (counts[y] / max * 100) + '%"></i><small>' + y + "</small></div>"; }).join("");
    var tc = topics.map(function (k) { var n = PUBS.filter(function (p) { return p.topics.indexOf(k) > -1; }).length; return '<span class="mini" style="display:inline-block;margin:4px 4px 0 0">' + esc(t("research.topicNames." + k)) + " · " + n + "</span>"; }).join("");
    var extra = EXTRA.map(function (e) { var k = e.kind === "preprint" ? t("research.preprint") : t("research.status." + e.kind);
      return '<li><span class="k">' + esc(k) + (e.year ? " · " + e.year : "") + "</span><b>" + esc(e.title) + "</b>" + authors(e.authors) + "<br><i>" + esc(e.where) + "</i>" + (e.doi ? ' · <a class="link" href="https://doi.org/' + esc(e.doi) + '" target="_blank" rel="noopener">DOI</a>' : "") + "</li>"; }).join("");
    var prof = profileLinks().map(function (x) { return '<a class="mini" href="' + x[1] + '" target="_blank" rel="noopener">' + x[0] + " ↗</a>"; }).join("");
    return '<section id="library" style="padding-top:30px"><div class="wrap">' + researchStats() +
      '<div class="tools"><label><span class="sr">' + esc(t("research.search")) + '</span><input id="rq" type="search" placeholder="' + esc(t("research.search")) + '" value="' + esc(S.q) + '"></label>' +
      sel("ry", t("research.year"), years.map(function (y) { return [y, y]; }), S.year) +
      sel("rt", t("research.topic"), topics.map(function (k) { return [k, t("research.topicNames." + k)]; }), S.topic) +
      sel("rk", t("research.type"), types.map(function (k) { return [k, t("research.types." + k)]; }), S.type) +
      '<label><span class="sr">' + esc(t("research.sort")) + '</span><select id="rs"><option value="new"' + (S.sort === "new" ? " selected" : "") + ">" + esc(t("research.newest")) + '</option><option value="old"' + (S.sort === "old" ? " selected" : "") + ">" + esc(t("research.oldest")) + "</option></select></label></div>" +
      '<p class="count" id="rcount" aria-live="polite"></p><ul class="pubs" id="plist"></ul><p class="note">' + esc(t("research.note")) + "</p>" +
      '<div class="r-side"><div class="panel rv"><h3>' + esc(t("research.perYear")) + '</h3><div class="chart">' + chart + '</div><h3 style="margin-top:30px">' + esc(t("research.topics")) + "</h3>" + tc + "</div>" +
      '<div class="panel rv"><h3>' + esc(t("research.extra")) + '</h3><ul class="extra">' + extra + '</ul><h3 style="margin-top:26px">' + esc(t("research.profiles")) + '</h3><div class="profiles">' + prof + "</div></div></div></div></section>";
  };
  function pubList() {
    var q = S.q.toLowerCase().trim();
    var list = PUBS.filter(function (p) {
      return (!q || (p.title + " " + p.authors + " " + p.journal).toLowerCase().indexOf(q) > -1) && (S.year === "all" || String(p.year) === String(S.year)) &&
        (S.topic === "all" || p.topics.indexOf(S.topic) > -1) && (S.type === "all" || p.type === S.type);
    }).sort(function (a, b) { return S.sort === "new" ? b.year - a.year : a.year - b.year; });
    var el = document.getElementById("plist"); if (!el) return;
    document.getElementById("rcount").textContent = t("research.results").replace("{n}", list.length).replace("{total}", PUBS.length);
    el.innerHTML = list.length ? list.map(function (p) {
      var open = S.open[p.id], u = doiUrl(p);
      return '<li class="pub swap" id="' + p.id + '"><span class="yr">' + p.year + "</span><div><h3>" + esc(p.title) + '</h3><p class="au">' + authors(p.authors) + '</p><p class="jr">' + esc(p.cite) + "</p>" +
        '<div class="tags">' + (p.first ? '<span class="f">' + esc(t("research.firstAuthor")) + "</span>" : "") + "<span>" + esc(t("research.types." + p.type)) + "</span>" + p.topics.map(function (k) { return "<span>" + esc(t("research.topicNames." + k)) + "</span>"; }).join("") + "</div></div>" +
        '<div class="act">' + (u ? '<a class="mini" href="' + esc(u) + '" target="_blank" rel="noopener">' + (p.doi ? "DOI" : esc(t("research.publisher"))) + " ↗</a>" : "") +
        '<button class="mini" type="button" data-cite="' + p.id + '">' + esc(t("research.copy")) + '</button><button class="mini" type="button" data-bib="' + p.id + '">' + esc(t("research.bibtex")) + '</button><button class="mini" type="button" data-more="' + p.id + '" aria-expanded="' + !!open + '">' + esc(open ? t("research.hide") : t("research.details")) + "</button></div>" +
        (open ? '<div class="more"><b>' + esc(t("research.summary")) + "</b><p>" + esc(L(p.summary)) + "</p><b>" + esc(t("research.journal")) + "</b><p style=\"margin:0\">" + esc(p.journal) + "</p></div>" : "") + "</li>";
    }).join("") : '<li class="pub"><p>' + esc(t("research.none")) + "</p></li>";
  }
  function citation(p) { return p.authors + ". " + p.title + ". " + p.cite + (p.doi ? " doi:" + p.doi : ""); }
  function bibtex(p) { return "@article{" + p.id.replace(/-/g, "_") + ",\n  title={" + p.title + "},\n  author={" + p.authors.replace(/, /g, " and ") + "},\n  journal={" + p.journal + "},\n  year={" + p.year + "}" + (p.doi ? ",\n  doi={" + p.doi + "}" : "") + "\n}"; }

  /* ---------- parents ---------- */
  R.articles = function () {
    return '<section id="articles"><div class="wrap">' + head(t("parents.kicker"), emph(t("parents.title")), t("parents.intro")) +
      '<p class="banner rv">⚠︎ ' + esc(t("parents.banner")) + '</p><div class="tools" style="grid-template-columns:1fr"><label><span class="sr">' + esc(t("parents.search")) + '</span><input id="aq" type="search" placeholder="' + esc(t("parents.search")) + '" value="' + esc(S.aq) + '"></label></div><div class="arts" id="artGrid"></div></div>' +
      '<dialog id="artDlg"><div class="in" id="artBody"></div></dialog></section>';
  };
  function artGrid() {
    var q = S.aq.toLowerCase().trim(), el = document.getElementById("artGrid"); if (!el) return;
    var list = ARTS.filter(function (a) { return !q || (L(a.title) + " " + L(a.sum)).toLowerCase().indexOf(q) > -1; });
    el.innerHTML = list.length ? list.map(function (a) {
      return '<button class="art-c swap" type="button" data-art="' + a.id + '"><span class="ic">' + (ic[a.icon] || "") + '</span><span><span class="meta">' + (a.status === "draft" ? esc(t("common.draft")) + " · " : "") + a.min + " " + esc(t("common.minRead")) + "</span><h3>" + esc(L(a.title)) + "</h3><p>" + esc(L(a.sum)) + '</p><span class="link">' + esc(t("parents.open")) + " →</span></span></button>";
    }).join("") : "<p>" + esc(t("parents.none")) + "</p>";
  }
  function openArt(id) {
    var a = ARTS.filter(function (x) { return x.id === id; })[0]; if (!a) return;
    var body = (a.body[lang] || a.body.en).map(function (b) { return "<h3>" + esc(b[0]) + "</h3><p>" + esc(b[1]) + "</p>"; }).join("");
    document.getElementById("artBody").innerHTML = '<button class="x" type="button" data-close aria-label="' + esc(t("common.close")) + '">×</button><span class="kicker">' + (a.status === "draft" ? esc(t("common.pending")) : esc(t("common.lastReview")) + " " + esc(a.reviewed)) + "</span><h2>" + esc(L(a.title)) + '</h2><p class="lead">' + esc(L(a.sum)) + "</p>" + body +
      '<div class="refs"><b>' + esc(t("common.references")) + "</b><ul>" + a.refs.map(function (r) { return '<li><a class="link" href="' + esc(r[1]) + '" target="_blank" rel="noopener">' + esc(r[0]) + "</a></li>"; }).join("") + '</ul><p class="note">' + esc(t("footer.disclaimer")) + " " + esc(t("footer.emergency")) + "</p></div>";
    var d = document.getElementById("artDlg"); if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  }
  R.prepare = function () {
    var cats = t("prepare.cats");
    var btns = cats.map(function (c, i) { return '<button type="button" data-cat="' + i + '" aria-pressed="' + (i === S.cat) + '">' + esc(c.t) + "</button>"; }).join("");
    return '<section class="tint" id="prepare"><div class="wrap">' + head(t("prepare.kicker"), emph(t("prepare.title")), t("prepare.intro")) +
      '<div class="check-g"><div class="vt rv" role="group" aria-label="' + esc(t("prepare.choose")) + '">' + btns + '</div><div class="cl rv" id="clist"></div></div></div></section>';
  };
  function checklist() {
    var el = document.getElementById("clist"); if (!el) return;
    var c = t("prepare.cats")[S.cat], items = c.items.concat(t("prepare.common")), done = items.filter(function (_, i) { return S.checks[S.cat + "-" + i]; }).length;
    el.innerHTML = '<h3 style="font-size:1.5rem">' + esc(c.t) + '</h3><p class="count" aria-live="polite">' + esc(t("prepare.progress").replace("{d}", done).replace("{n}", items.length)) + '</p><div class="bar"><i style="width:' + (done / items.length * 100) + '%"></i></div>' +
      items.map(function (x, i) { var k = S.cat + "-" + i; return '<label><input type="checkbox" data-chk="' + k + '"' + (S.checks[k] ? " checked" : "") + "><span>" + esc(x) + "</span></label>"; }).join("") +
      '<div class="row no-print" style="margin-top:22px"><button class="btn pri sm" type="button" data-print>' + esc(t("prepare.print")) + '</button><button class="btn gho sm" type="button" data-reset>' + esc(t("prepare.reset")) + "</button></div>";
  }

  /* ---------- appointment planner ---------- */
  R.appt = function () {
    var types = t("prepare.cats").map(function (c) { return c.t; });
    function opts(key, list) { return '<div class="opts" role="group">' + list.map(function (x, i) { return '<button class="opt" type="button" data-ap="' + key + '" data-i="' + i + '" aria-pressed="' + (S.ap[key] === i) + '">' + esc(x) + "</button>"; }).join("") + "</div>"; }
    function step(n, key, title, list) { return '<div class="step rv' + (S.ap[key] != null ? " ok" : "") + '" data-step="' + key + '"><h3><i>' + (S.ap[key] != null ? "✓" : n) + "</i>" + esc(title) + "</h3>" + opts(key, list) + "</div>"; }
    var bars = ""; for (var i = 0; i < 46; i++) bars += '<i style="width:' + [1, 2, 3, 1, 2][(i * 7) % 5] + 'px;margin-right:' + [2, 1, 3][i % 3] + 'px"></i>';
    return '<section class="appt' + (page === "home" ? " tint" : "") + '" id="appointment"><div class="wrap">' + head(t("appt.kicker"), emph(t("appt.title")), t("appt.intro")) +
      '<div class="appt-g"><div>' + step(1, "type", t("appt.s1"), types) + step(2, "age", t("appt.s2"), t("appt.ages")) + step(3, "time", t("appt.s3"), t("appt.times")) +
      '<p class="fine">🔒 ' + esc(t("appt.privacy")) + '</p><p class="fine">ⓘ ' + esc(t("appt.confirm")) + '</p><p class="alert">' + esc(t("appt.emergency")) + "</p></div>" +
      '<div class="ticket rv" id="ticket"><div class="tk"><div class="tk-top"><div><small>' + esc(t("appt.ticket")) + "</small><b>" + esc(t("appt.doctor")) + "</b></div>" + logo(true) + "</div>" +
      '<div class="tk-body" id="tkBody"></div><div class="tk-perf"></div><div class="tk-bot"><div class="bars" aria-hidden="true">' + bars + "</div>" +
      '<a class="btn cor" href="tel:' + esc(P.hospital.tel) + '">' + ic.phone + esc(t("appt.call")) + " · " + esc(P.hospital.phone) + "</a>" +
      '<div class="two"><a class="btn pri sm" href="' + esc(P.appointmentUrl) + '" target="_blank" rel="noopener">' + esc(t("appt.online")) + '</a><button class="btn gho sm" type="button" data-apcopy>' + ic.copy + esc(t("appt.copy")) + "</button></div>" +
      (P.appointmentEmail ? '<a class="btn gho sm" id="apMail" href="#">' + ic.mail + esc(t("appt.email")) + "</a>" : "") +
      '<p class="fine" style="margin:4px 0 0">' + esc(t("appt.tip")) + '</p></div></div><span class="stamp">✓ OK</span></div></div></div></section>';
  };
  function apSummary() {
    var types = t("prepare.cats").map(function (c) { return c.t; }), v = function (k, list) { return S.ap[k] == null ? t("appt.choose") : list[S.ap[k]]; };
    return [t("appt.ticket") + " — " + t("appt.doctor"), t("appt.hospital"), t("appt.labels.type") + ": " + v("type", types), t("appt.labels.age") + ": " + v("age", t("appt.ages")), t("appt.labels.time") + ": " + v("time", t("appt.times"))].join("\n");
  }
  function ticket(changed) {
    var el = document.getElementById("tkBody"); if (!el) return;
    var types = t("prepare.cats").map(function (c) { return c.t; });
    function f(k, list) { var e = S.ap[k] == null; return '<div class="tk-f"><small>' + esc(t("appt.labels." + k)) + '</small><b class="' + (e ? "empty" : "") + (changed === k ? " pop" : "") + '">' + esc(e ? t("appt.choose") : list[S.ap[k]]) + "</b></div>"; }
    el.innerHTML = '<div class="tk-f"><small>✚ ' + esc(L(P.city)) + "</small><b>" + esc(t("appt.hospital")) + "</b></div>" + f("type", types) + '<div class="tk-row">' + f("age", t("appt.ages")) + f("time", t("appt.times")) + "</div>";
    var ready = S.ap.type != null && S.ap.age != null && S.ap.time != null;
    document.getElementById("ticket").classList.toggle("ready", ready);
    var m = document.getElementById("apMail");
    if (m) m.href = "mailto:" + P.appointmentEmail + "?subject=" + encodeURIComponent(t("appt.ticket") + " — " + t("appt.doctor")) + "&body=" + encodeURIComponent(apSummary());
  }

  R.contact = function () {
    var cards = [
      [ic.pin, t("contact.address"), "<span>" + esc(L(P.hospital.name)) + "<br>" + esc(P.hospital.address) + "</span>"],
      [ic.phone, t("contact.phone"), '<a href="tel:' + esc(P.hospital.tel) + '">' + esc(P.hospital.phone) + "</a>"],
      [ic.user, t("contact.profile"), '<a href="' + esc(P.profileUrl) + '" target="_blank" rel="noopener">istanbulbaskentuniversitesi.com ↗</a>'],
      [ic.globe, t("contact.academic"), profileLinks().map(function (x) { return '<a href="' + x[1] + '" target="_blank" rel="noopener">' + x[0] + "</a>"; }).join(" · ")]
    ];
    if (P.email) cards.push([ic.mail, t("contact.collab"), '<a href="mailto:' + esc(P.email) + '">' + esc(P.email) + "</a>"]);
    return '<section class="dark contact" id="contact"><div class="wrap contact-g"><div><span class="kicker rv">' + esc(t("contact.kicker")) + '</span><h2 class="rv d1">' + emph(t("contact.title")) + '</h2><p class="lead rv d2" style="margin:22px 0 30px">' + esc(t("contact.text")) + "</p>" +
      '<div class="row rv"><a class="btn cor" href="' + (page === "home" || page === "contact" ? "#appointment" : "contact.html#appointment") + '">' + ic.cal + esc(t("contact.appointment")) + '</a><a class="btn gho" href="' + esc(P.hospital.directions) + '" target="_blank" rel="noopener">' + ic.pin + esc(t("contact.directions")) + "</a></div>" +
      '<p class="note" style="margin-top:30px">' + esc(t("contact.langNote")) + " " + esc(t("contact.privacy")) + "</p></div>" +
      '<div class="cards">' + cards.map(function (c, i) { return '<div class="cc rv d' + (i % 3) + '"><i>' + c[0] + "</i><div><small>" + esc(c[1]) + "</small>" + c[2] + "</div></div>"; }).join("") + "</div></div></section>";
  };
  R.notfound = function () {
    return '<section class="nf"><div>' + logo() .replace("<svg", '<svg style="width:90px;margin:0 auto"') + "<h1>" + emph(t("notfound.title")) + '</h1><p class="lead" style="margin:0 auto 30px">' + esc(t("notfound.text")) + '</p><a class="btn pri" href="index.html">' + esc(t("notfound.home")) + "</a></div></section>";
  };

  var LAYOUT = {
    home: ["hero", "about", "journey", "areas", "intlC", "researchPreview", "appt", "contact"],
    about: ["phero", "aboutFull", "timeline", "assoc", "contact"],
    research: ["phero", "researchLib", "contact"],
    activities: ["phero", "intl", "map", "borders", "contact"],
    parents: ["phero", "journey", "articles", "prepare", "contact"],
    contact: ["phero", "appt", "contact"],
    notfound: ["notfound"]
  };
  function section(n) { if (n === "aboutFull") return R.about(true); if (n === "intlC") return R.intl(true); if (n === "about") return R.about(false); return R[n](); }

  /* ---------- render & behaviour ---------- */
  function render() {
    document.documentElement.lang = lang;
    document.title = t("meta." + (page === "home" ? "home" : page)) + (page === "home" ? "" : " — " + L(P.shortName));
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", t("meta.desc"));
    document.getElementById("hdr").innerHTML = header();
    document.getElementById("main").innerHTML = LAYOUT[page].map(section).join("");
    document.getElementById("ftr").innerHTML = page === "notfound" ? "" : footer();
    pubList(); artGrid(); checklist(); ticket();
    reveal(); counters();
  }
  var io;
  function reveal() {
    var els = document.querySelectorAll(".rv");
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    if (io) io.disconnect();
    io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    els.forEach(function (e) { io.observe(e); });
  }
  function counters() {
    if (reduce) return;
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var n = +el.getAttribute("data-count"), st = null; el.textContent = "0";
      var ob = new IntersectionObserver(function (en) { if (!en[0].isIntersecting) return; ob.disconnect();
        (function step(ts) { if (!st) st = ts; var p = Math.min((ts - st) / 1200, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(performance.now()); });
      ob.observe(el);
    });
  }
  var toastT;
  function toast(msg) { var el = document.getElementById("toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove("show"); }, 2200); }
  function copy(text, msg) {
    function fb() { var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); toast(msg); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { toast(msg); }, fb); else fb();
  }
  function setLang(l) {
    lang = l; store("fk-lang", l);
    var u = new URL(location.href); u.searchParams.set("lang", l); history.replaceState(null, "", u.toString());
    render();
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("button, a"); if (!b) { closeLang(); return; }
    var d = b.dataset;
    if (b.parentElement && b.parentElement.classList.contains("lang")) { var w = b.parentElement; w.classList.toggle("open"); b.setAttribute("aria-expanded", w.classList.contains("open")); return; }
    closeLang();
    if (d.lang) { setLang(d.lang); return; }
    if (b.classList.contains("burger")) { var n = document.getElementById("nav"), o = n.classList.toggle("open"); b.setAttribute("aria-expanded", o); return; }
    if (b.closest(".nav")) document.getElementById("nav").classList.remove("open");
    if (d.stage != null) { S.stage = +d.stage; document.querySelectorAll(".stg").forEach(function (x) { x.setAttribute("aria-selected", x === b); }); document.getElementById("stagePanel").innerHTML = stagePanel(t("journey.stages")[S.stage]); return; }
    if (d.intl) { S.intl = d.intl; document.querySelectorAll("[data-intl]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); document.getElementById("obsGrid").innerHTML = obsCards(page === "home"); return; }
    if (d.acts) { S.acts = d.acts; document.querySelectorAll("[data-acts]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); document.getElementById("actGrid").innerHTML = actCards(); return; }
    if (d.more) { S.open[d.more] = !S.open[d.more]; pubList(); return; }
    if (d.cite || d.bib) { var p = PUBS.filter(function (x) { return x.id === (d.cite || d.bib); })[0]; copy(d.cite ? citation(p) : bibtex(p), t("research.copied")); return; }
    if (d.art) { openArt(d.art); return; }
    if (d.close != null) { document.getElementById("artDlg").close(); return; }
    if (d.cat != null) { S.cat = +d.cat; document.querySelectorAll("[data-cat]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); checklist(); return; }
    if (d.print != null) { window.print(); return; }
    if (d.reset != null) { Object.keys(S.checks).forEach(function (k) { if (k.indexOf(S.cat + "-") === 0) delete S.checks[k]; }); checklist(); return; }
    if (d.ap) { S.ap[d.ap] = +d.i; var st = b.closest(".step"); st.classList.add("ok"); st.querySelector("h3 i").textContent = "✓";
      st.querySelectorAll(".opt").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); ticket(d.ap); return; }
    if (d.apcopy != null) { copy(apSummary(), t("appt.copied")); return; }
  });
  function closeLang() { var w = document.querySelector(".lang.open"); if (w) { w.classList.remove("open"); w.querySelector("button").setAttribute("aria-expanded", "false"); } }
  document.addEventListener("input", function (e) {
    var id = e.target.id;
    if (id === "rq") { S.q = e.target.value; pubList(); }
    if (id === "aq") { S.aq = e.target.value; artGrid(); }
  });
  document.addEventListener("change", function (e) {
    var m = { ry: "year", rt: "topic", rk: "type", rs: "sort" }[e.target.id]; if (m) { S[m] = e.target.value; pubList(); }
    if (e.target.dataset.chk) { S.checks[e.target.dataset.chk] = e.target.checked; checklist(); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeLang(); var n = document.getElementById("nav"); if (n) n.classList.remove("open"); } });

  var lastY = 0;
  window.addEventListener("scroll", function () {
    var y = window.scrollY, h = document.querySelector(".hdr"), pr = document.querySelector(".progress");
    if (h) { h.classList.toggle("scrolled", y > 30); h.classList.toggle("hide", y > 400 && y > lastY && !document.querySelector(".nav.open")); }
    if (pr) pr.style.width = (y / Math.max(1, document.documentElement.scrollHeight - innerHeight) * 100) + "%";
    lastY = y;
  }, { passive: true });

  /* ---------- boot ---------- */
  render();
  var ld = document.getElementById("loader");
  if (ld) {
    var seen = null; try { seen = sessionStorage.getItem("fk-seen"); sessionStorage.setItem("fk-seen", "1"); } catch (e) {}
    if (seen || reduce) ld.classList.add("done"); else setTimeout(function () { ld.classList.add("done"); }, 1500);
  }
  if (location.hash) { var tgt = document.getElementById(location.hash.slice(1)); if (tgt) setTimeout(function () { tgt.scrollIntoView(); }, 50); }
})();
