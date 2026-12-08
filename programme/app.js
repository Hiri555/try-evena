/* UNION · THE GAMEPLAN — interface
   Tout le texte vient de data.js (window.UNION_PROGRAM). Ce fichier ne
   contient aucune proposition : il les met en scène. */
(function () {
  "use strict";
  var D = window.UNION_PROGRAM;

  /* ================= utilitaires ================= */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "'"); }
  var ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.6 7L12 17.5 5.8 21.2l1.6-7L2 9.5l7.1-.6z"/></svg>'
  };

  /* l'emblème en vecteur : disque bordeaux, filets d'argent, U à empattements, étoile */
  function emblem(cls, id) {
    id = id || "e" + Math.random().toString(36).slice(2, 7);
    return '<svg class="' + (cls || "") + '" viewBox="0 0 100 100" aria-hidden="true"><defs>' +
      '<linearGradient id="' + id + 's" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f1f2"/><stop offset=".55" stop-color="#bdb2b4"/><stop offset="1" stop-color="#eee8e9"/></linearGradient>' +
      '<radialGradient id="' + id + 'b" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#7f1b37"/><stop offset="1" stop-color="#3e0a18"/></radialGradient></defs>' +
      '<circle cx="50" cy="50" r="47" fill="url(#' + id + 'b)" stroke="url(#' + id + 's)" stroke-width="3.2"/>' +
      '<circle cx="50" cy="50" r="40.5" fill="none" stroke="#e9e3e4" stroke-opacity=".55" stroke-width=".8"/>' +
      '<path fill="url(#' + id + 's)" d="M27 28H43V34H40V55A7.5 7.5 0 0 0 55 55V34H52V28H68V34H64V55A16.5 16.5 0 0 1 31 55V34H27Z"/>' +
      '<path fill="url(#' + id + 's)" d="M73 14l2.2 5.1 5.5.5-4.2 3.6 1.3 5.4L73 25.8l-4.8 2.8 1.3-5.4-4.2-3.6 5.5-.5z"/></svg>';
  }

  /* ================= index des propositions ================= */
  var ALL = [];
  D.pillars.forEach(function (p) {
    p.families.forEach(function (f) { f.props.forEach(function (pr) { ALL.push({ p: p, f: f, pr: pr, href: "#/" + p.id + "/" + pr.id }); }); });
  });
  function findPillar(id) { for (var i = 0; i < D.pillars.length; i++) if (D.pillars[i].id === id) return D.pillars[i]; return null; }
  function findProp(pid, id) { for (var i = 0; i < ALL.length; i++) if (ALL[i].p.id === pid && ALL[i].pr.id === id) return i; return -1; }
  function chips(arr, cls) { return (arr || []).map(function (t) { return '<span class="chip' + (cls ? " " + cls : "") + '">' + esc(t) + "</span>"; }).join(""); }

  /* ================= rendu : document complet (aussi utilisé sans JS) ================= */
  function renderDoc(withLinks) {
    var m = D.meta, h = "";
    h += '<div class="doc-in"><header class="doc-cover">' + emblem("", "doccov") +
      '<span class="k">' + esc(m.context) + " · " + esc(m.year) + "</span>" +
      "<h1>" + esc(m.slogan) + "</h1>" +
      '<p class="tag">' + esc(m.tagline) + "</p>" +
      '<p class="vision">' + esc(m.vision) + "</p>" +
      '<ul class="values" aria-label="Nos valeurs">' + m.values.map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("") + "</ul></header>";
    // sommaire
    h += '<nav class="toc" aria-labelledby="toc-h"><h2 id="toc-h">Sommaire</h2><ol>';
    D.pillars.forEach(function (p) {
      h += '<li><a class="tp" href="#s-' + p.id + '"><i>' + p.num + "</i>" + esc(p.title) + "</a><ol>";
      p.families.forEach(function (f) { h += '<li><a href="#f-' + p.id + "-" + f.id + '">' + esc(f.title) + "</a></li>"; });
      h += "</ol></li>";
    });
    h += '<li><a class="tp" href="#s-methode"><i>✦</i>' + esc(D.method.title) + "</a></li></ol></nav>";
    // piliers
    D.pillars.forEach(function (p) {
      h += '<section class="doc-pillar" id="s-' + p.id + '" aria-labelledby="h-' + p.id + '"><header>' +
        '<div class="pn-num">' + p.num + "</div>" +
        '<span class="k">' + esc(p.rank) + "</span>" +
        '<h2 class="h-title" id="h-' + p.id + '">' + esc(p.title) + "</h2>" +
        '<p class="motto">' + esc(p.motto) + "</p>" +
        '<p class="lede">' + esc(p.lede) + "</p>";
      if (p.statement) h += '<p class="statement">' + esc(p.statement) + "</p>";
      if (p.objective) h += '<div class="objective"><span class="k">Objectif</span><p>' + esc(p.objective) + "</p></div>";
      if (p.figures && p.figures.length) h += '<div class="figures">' + p.figures.map(function (f) { return '<div class="fig"><b>' + f.n + "</b><span>" + esc(f.label) + "</span></div>"; }).join("") + "</div>";
      h += "</header>";
      p.families.forEach(function (f) {
        h += '<div class="doc-family" id="f-' + p.id + "-" + f.id + '"><h3>' + (f.letter ? f.letter + " · " : "") + esc(f.title) + "</h3>";
        if (f.note) h += '<p class="lede">' + esc(f.note) + "</p>";
        if (f.condition) h += '<p class="lede"><span class="chip cond">Condition</span> ' + esc(f.condition) + "</p>";
        f.props.forEach(function (pr) {
          h += '<article class="doc-prop" id="p-' + p.id + "-" + pr.id + '"><h4><i>' + esc(pr.n) + "</i>" + esc(pr.title) + "</h4><ul>" +
            pr.actions.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>";
          if (pr.list) h += "<p><strong>" + esc(pr.list.title) + " :</strong> " + pr.list.items.map(esc).join(" · ") + "</p>";
          if (pr.objective) h += "<p><strong>Objectif :</strong> " + esc(pr.objective) + "</p>";
          if (pr.rhythm) h += "<p><strong>Rythme :</strong> " + esc(pr.rhythm) + "</p>";
          if (pr.conditions) h += pr.conditions.map(function (c) { return "<p><strong>Condition :</strong> " + esc(c) + "</p>"; }).join("");
          h += '<div class="chips">' + chips(pr.nature) + (withLinks ? ' <a class="chip app-only" href="#/' + p.id + "/" + pr.id + '">Voir sur la carte →</a>' : "") + "</div></article>";
        });
        h += "</div>";
      });
      h += "</section>";
    });
    // méthode
    var M = D.method;
    h += '<section class="doc-method" id="s-methode" aria-labelledby="h-methode"><span class="k">La méthode</span>' +
      '<h2 class="headline" id="h-methode">' + esc(M.headline[0]) + "<em>" + esc(M.headline[1]) + "</em></h2>" + stepsHTML() +
      '<p style="margin:0;font-size:14px;opacity:.85">' + esc(M.note) + "</p></section>";
    h += '<footer class="doc-foot"><p class="motto">' + esc(m.motto.join(" · ")) + "</p><p>" + esc(m.rule) + "</p><p>" + esc(m.context) + "</p></footer></div>";
    return h;
  }
  function stepsHTML() {
    var M = D.method;
    return '<ol class="steps"><li class="entry"><small>Le point de départ</small><b>' + esc(M.entry.title) + "</b><p>" + esc(M.entry.text) + "</p></li>" +
      M.steps.map(function (s) { return "<li><small>" + esc(s.label) + "</small><b>" + esc(s.title) + "</b><p>" + esc(s.text) + "</p></li>"; }).join("") + "</ol>";
  }

  window.UNION_RENDER = { renderDoc: renderDoc, emblem: emblem };
  if (typeof document === "undefined" || !document.getElementById("app-root")) return; // build : rendu seul

  /* ================= état et réglages ================= */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var body = document.body;
  var mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var reduced = store.get("u-reduced") != null ? store.get("u-reduced") === "1" : mqReduced.matches;
  var conn = navigator.connection || {};
  var low = (navigator.hardwareConcurrency || 4) <= 4 && (navigator.deviceMemory || 4) <= 3 || !!conn.saveData;
  var world = null;
  var MEDIA = D.media || {};

  /* ================= son (Web Audio, désactivé par défaut) ================= */
  var Sound = {
    on: false, ctx: null, master: null, pad: null,
    ensure: function () {
      if (this.ctx) return;
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      this.ctx = new AC(); this.master = this.ctx.createGain(); this.master.gain.value = 0.7; this.master.connect(this.ctx.destination);
    },
    toggle: function () {
      this.on = !this.on; this.ensure(); if (!this.ctx) { this.on = false; return false; }
      if (this.ctx.state === "suspended") this.ctx.resume();
      if (this.on) { this.startPad(); this.play("open"); } else this.stopPad();
      return this.on;
    },
    startPad: function () {
      var c = this.ctx, t = c.currentTime, g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.035, t + 2.5);
      var f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 520; f.connect(g); g.connect(this.master);
      var oscs = [55, 82.41, 110.3, 164.8].map(function (fr, i) { var o = c.createOscillator(); o.type = i % 2 ? "triangle" : "sine"; o.frequency.value = fr; o.detune.value = (i - 1.5) * 4; o.connect(f); o.start(); return o; });
      var lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 0.07; lg.gain.value = 180; lfo.connect(lg); lg.connect(f.frequency); lfo.start();
      this.pad = { g: g, oscs: oscs.concat([lfo]) };
    },
    stopPad: function () {
      if (!this.pad) return; var c = this.ctx, p = this.pad, t = c.currentTime;
      p.g.gain.cancelScheduledValues(t); p.g.gain.setValueAtTime(p.g.gain.value, t); p.g.gain.linearRampToValueAtTime(0, t + 0.6);
      setTimeout(function () { p.oscs.forEach(function (o) { try { o.stop(); } catch (e) {} }); }, 800); this.pad = null;
    },
    bell: function (freq, when, dur, vol) {
      var c = this.ctx, t = c.currentTime + (when || 0);
      [[1, 1], [2.76, 0.35], [5.4, 0.12]].forEach(function (pp) {
        var o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.value = freq * pp[0];
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * pp[1], t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur / pp[0] * 1.4);
        o.connect(g); g.connect(Sound.master); o.start(t); o.stop(t + dur + 0.1);
      });
    },
    play: function (type) {
      if (!this.on || !this.ctx) return;
      if (type === "open") { this.bell(392, 0, 1.6, 0.09); this.bell(587.3, 0.07, 1.5, 0.06); this.bell(784, 0.14, 1.4, 0.04); }
      else if (type === "prop") { this.bell(880, 0, 0.5, 0.05); }
      else if (type === "method") { this.bell(523.3, 0, 1.2, 0.06); this.bell(659.3, 0.12, 1.2, 0.05); this.bell(784, 0.24, 1.4, 0.05); }
      else if (type === "back") { this.bell(330, 0, 0.6, 0.04); }
    }
  };

  /* ================= DOM de base ================= */
  var sheet = $("#sheet"), sheetBody = $("#sheet-body"), crumbs = $("#crumbs"), markersEl = $("#markers"), doc = $("#doc");
  var markerEls = {};
  D.pillars.forEach(function (p) {
    var a = document.createElement("a"); a.className = "marker"; a.href = "#/" + p.id;
    a.innerHTML = '<span class="medal">' + p.num + '</span><span class="lab">' + esc(p.short) + "</span>";
    a.setAttribute("aria-label", "Pilier " + p.num + " — " + p.title);
    markersEl.appendChild(a); markerEls[p.id] = a;
  });
  // étiquettes des trois jalons de la méthode (posées sur les épingles 3D)
  D.method.steps.forEach(function (st, i) {
    var a = document.createElement("a"); a.className = "steplab"; a.href = "#/methode"; a.tabIndex = -1; a.setAttribute("aria-hidden", "true");
    a.innerHTML = "<b>" + (i + 1) + "</b>" + esc(st.title); markersEl.appendChild(a); markerEls[st.id] = a;
  });
  function placeMarkers(arr) {
    for (var i = 0; i < arr.length; i++) {
      var m = arr[i], el = markerEls[m.id]; if (!el) continue;
      if (m.step) { m.y = Math.max(m.y, 100); var hw = (el.offsetWidth || 120) / 2 + 8; m.x = Math.min(Math.max(m.x, hw), window.innerWidth - hw); }
      el.style.transform = "translate3d(" + Math.round(m.x) + "px," + Math.round(m.y) + "px,0) translate(-50%,-100%)";
      el.classList.toggle("off", !m.visible);
    }
  }

  /* ================= rendus du panneau ================= */
  function mediaHTML(key, label) {
    var md = MEDIA[key]; if (!md) return "";
    var useVideo = md.video && !reduced && !conn.saveData;
    var inner = useVideo
      ? '<video src="' + md.video + '" poster="' + md.image + '" muted playsinline loop autoplay preload="metadata" aria-hidden="true"></video>'
      : '<img src="' + md.image + '" alt="" loading="lazy" decoding="async">';
    return '<figure class="media">' + inner + "<figcaption>Illustration conceptuelle" + (label ? " · " + esc(label) : "") + "</figcaption></figure>";
  }
  function viewPillar(p) {
    var h = '<div class="k">Pilier ' + p.num + " · " + esc(p.rank) + "</div>" +
      '<h2 class="h-title" tabindex="-1">' + esc(p.title) + "</h2>" + mediaHTML(p.id, p.monument) +
      '<p class="motto">' + esc(p.motto) + "</p>";
    if (p.figures && p.figures.length) h += '<div class="figures">' + p.figures.map(function (f) { return '<div class="fig"><b data-n="' + f.n + '">' + (reduced ? f.n : 0) + "</b><span>" + esc(f.label) + "</span></div>"; }).join("") + "</div>";
    if (p.statement) h += '<p class="statement">' + esc(p.statement) + "</p>";
    if (p.objective) h += '<div class="objective"><span class="k">Objectif</span><p>' + esc(p.objective) + "</p></div>";
    h += '<div class="ornament">' + ICON.star + "</div>";
    p.families.forEach(function (f) {
      h += '<section class="family"><h3>' + (f.letter ? "<i>" + f.letter + "</i>" : "") + esc(f.title) + "</h3>";
      if (f.note) h += '<p class="fnote">' + esc(f.note) + "</p>";
      h += '<ul class="tree">' + f.props.map(function (pr) {
        return '<li><a class="prop-link" href="#/' + p.id + "/" + pr.id + '"><span class="n">' + esc(pr.n) + '</span><span class="t">' + esc(pr.title) + '</span><span class="arr">' + ICON.arrow + '</span><span class="c">' + chips(pr.nature) + "</span></a></li>";
      }).join("") + "</ul></section>";
    });
    h += '<p class="follow">' + esc(D.followUp) + ' <a href="#/methode">La méthode →</a></p>';
    return h;
  }
  function viewProp(i) {
    var e = ALL[i], p = e.p, f = e.f, pr = e.pr, h = "";
    h += '<article class="fiche"><div class="num"><b>' + esc(pr.n) + '</b><span class="k">' + esc(pr.kicker) + "</span></div>" +
      '<h2 class="h-title" tabindex="-1">' + esc(pr.title) + "</h2>";
    h += '<div class="block"><h4>Ce que nous ferons</h4><ul class="acts">' + pr.actions.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul></div>";
    if (pr.list) h += '<div class="block"><h4>' + esc(pr.list.title) + '</h4><ul class="list-cols">' + pr.list.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    if (f.note && f.id === "clubs") h += '<p class="statement">' + esc(f.note) + "</p>";
    if (pr.objective) h += '<div class="objective"><span class="k">Objectif</span><p>' + esc(pr.objective) + "</p></div>";
    if (pr.rhythm) h += '<div class="block"><h4>Rythme</h4><p style="margin:0">' + esc(pr.rhythm) + "</p></div>";
    h += '<div class="block"><h4>Nature de l’engagement</h4><div style="display:flex;flex-wrap:wrap;gap:6px">' + chips(pr.nature) + "</div>" +
      '<p style="margin:8px 0 0;font-size:12.5px;color:var(--ink-2)">Ce que le programme annonce. Aucune proposition n’est présentée comme déjà réalisée.</p></div>';
    var conds = (pr.conditions || []).slice(); if (f.condition) conds.push(f.condition);
    if (conds.length) h += '<div class="block"><h4>Conditions</h4><div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start">' + chips(conds, "cond") + "</div></div>";
    if (pr.actors && pr.actors.length) h += '<div class="block"><h4>Acteurs concernés</h4><ul class="list-cols">' + pr.actors.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    h += '<div class="block"><h4>Suivi</h4><p class="follow" style="margin:0">' + esc(D.followUp) + ' <a href="#/methode">La méthode →</a></p></div>';
    var pv = ALL[i - 1], nx = ALL[i + 1];
    h += '<nav class="pn" aria-label="Propositions voisines">' +
      (pv ? '<a href="' + pv.href + '"><small>← Précédente · ' + pv.p.num + "</small><span>" + esc(pv.pr.title) + "</span></a>" : '<span class="empty"></span>') +
      (nx ? '<a class="next" href="' + nx.href + '"><small>Suivante · ' + nx.p.num + " →</small><span>" + esc(nx.pr.title) + "</span></a>" : '<span class="empty"></span>') + "</nav></article>";
    return h;
  }
  function viewMethod() {
    var M = D.method;
    return '<div class="k">La méthode</div><h2 class="h-title" tabindex="-1">' + esc(M.title) + "</h2>" + mediaHTML("methode", "L’anneau") +
      '<p class="headline">' + esc(M.headline[0]) + "<em>" + esc(M.headline[1]) + "</em></p>" + stepsHTML() +
      '<p class="follow">' + esc(M.note) + "</p>";
  }

  /* ================= panneau ================= */
  function panelKind() { return window.innerWidth >= 900 ? "right" : "bottom"; }
  var sheetOpen = false;
  function openSheet(html, crumbHTML, key) {
    var same = sheetBody.dataset.key === key;
    if (!same) {
      sheetBody.innerHTML = html; sheetBody.dataset.key = key; sheetBody.scrollTop = 0;
      crumbs.innerHTML = crumbHTML;
      runCounters();
    }
    if (!sheetOpen) { sheet.classList.add("open"); sheet.removeAttribute("inert"); sheet.setAttribute("aria-hidden", "false"); sheetOpen = true; body.classList.add("panel-open"); }
    var t = sheetBody.querySelector(".h-title"); if (t && !same) setTimeout(function () { t.focus({ preventScroll: true }); }, reduced ? 0 : 380);
  }
  function closeSheet() {
    if (!sheetOpen) return; sheetOpen = false; sheet.classList.remove("open", "tall"); sheet.setAttribute("aria-hidden", "true"); sheet.setAttribute("inert", "");
    body.classList.remove("panel-open"); sheetBody.dataset.key = "";
    sheetBody.querySelectorAll("video").forEach(function (v) { v.pause(); });
  }
  function runCounters() {
    var els = sheetBody.querySelectorAll("[data-n]"); if (!els.length || reduced) return;
    var t0 = performance.now() + 250;
    (function tick(now) {
      var k = Math.min(1, Math.max(0, (now - t0) / 900)), e = 1 - Math.pow(1 - k, 3);
      els.forEach(function (el) { el.textContent = Math.round(+el.dataset.n * e); });
      if (k < 1) requestAnimationFrame(tick);
    })(performance.now());
  }
  $("#sheet-close").addEventListener("click", function () {
    var r = parse(); location.hash = r.prop ? "#/" + r.pillar : "#/";
    Sound.play("back");
  });
  // glisser la poignée : vers le bas pour fermer, vers le haut pour agrandir
  (function () {
    var zone = $("#grab-zone"), y0 = null;
    zone.addEventListener("pointerdown", function (e) { y0 = e.clientY; zone.setPointerCapture(e.pointerId); });
    zone.addEventListener("pointerup", function (e) {
      if (y0 == null) return; var dy = e.clientY - y0; y0 = null;
      if (dy > 50) { if (sheet.classList.contains("tall")) sheet.classList.remove("tall"); else $("#sheet-close").click(); }
      else if (dy < -30) sheet.classList.add("tall");
      else sheet.classList.toggle("tall");
    });
  })();

  /* ================= mode Programme ================= */
  var docRendered = false;
  function enterDoc(anchor) {
    if (!docRendered) { doc.innerHTML = renderDoc(true); docRendered = true; }
    var was = body.classList.contains("mode-doc");
    body.classList.add("mode-doc"); closeSheet(); if (world) world.setPaused(true);
    if (anchor) { var el = document.getElementById(anchor); if (el) setTimeout(function () { el.scrollIntoView({ behavior: reduced || !was ? "auto" : "smooth", block: "start" }); }, 30); }
    else if (!was) doc.scrollTop = 0;
  }
  function leaveDoc() { if (!body.classList.contains("mode-doc")) return; body.classList.remove("mode-doc"); if (world) world.setPaused(false); }

  /* ================= routage ================= */
  function parse() {
    var h = location.hash || "";
    if (h.indexOf("#/") !== 0) return { anchor: h.slice(1) };
    var parts = h.slice(2).split("/").filter(Boolean);
    return { pillar: parts[0] || null, prop: parts[1] || null };
  }
  var lastKey = null;
  function route() {
    var r = parse(), key = location.hash;
    var dockKey = "carte";
    if (r.anchor) { // ancre du document (#s-quotidien…)
      enterDoc(r.anchor); dockKey = "programme";
    } else if (r.pillar === "programme") {
      enterDoc(r.prop ? "s-" + r.prop : null); dockKey = "programme";
    } else if (r.pillar === "methode") {
      leaveDoc(); openSheet(viewMethod(), '<a href="#/">Carte</a><span>›</span><span class="cut">Méthode</span>', "methode");
      if (world) world.method(panelKind()); dockKey = "methode"; body.classList.add("mode-method");
      if (key !== lastKey) Sound.play("method");
    } else if (r.pillar && findPillar(r.pillar)) {
      leaveDoc(); var p = findPillar(r.pillar); dockKey = p.id;
      var i = r.prop ? findProp(p.id, r.prop) : -1;
      if (i >= 0) {
        var e = ALL[i];
        openSheet(viewProp(i), '<a href="#/">Carte</a><span>›</span><a href="#/' + p.id + '">' + p.num + " · " + esc(p.short) + '</a><span>›</span><span class="cut">' + esc(e.f.title) + "</span>", "p:" + p.id + ":" + e.pr.id);
        if (key !== lastKey) Sound.play("prop");
      } else {
        openSheet(viewPillar(p), '<a href="#/">Carte</a><span>›</span><span class="cut">Pilier ' + p.num + "</span>", "pillar:" + p.id);
        if (!lastKey || lastKey.indexOf("#/" + p.id) !== 0) Sound.play("open");
      }
      if (world) world.focus(p.id, panelKind());
      for (var k in markerEls) markerEls[k].setAttribute("aria-current", k === p.id ? "true" : "false");
    } else { // la carte
      leaveDoc(); closeSheet(); if (world) world.overview("none");
      for (var k2 in markerEls) markerEls[k2].setAttribute("aria-current", "false");
    }
    if (r.pillar !== "methode" && !(r.pillar && findPillar(r.pillar))) for (var k3 in markerEls) markerEls[k3].setAttribute("aria-current", "false");
    if (r.pillar !== "methode") body.classList.remove("mode-method");
    document.querySelectorAll(".dock a").forEach(function (a) { if (a.dataset.k === dockKey) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    var t = { carte: "Carte", methode: "Méthode", programme: "Programme" }[dockKey] || (findPillar(dockKey) || {}).short;
    document.title = "UNION — " + (t || "Le programme") + " · Votre voix, notre mission";
    lastKey = key;
  }
  window.addEventListener("hashchange", route);

  /* ================= recherche ================= */
  var IDX = [];
  D.pillars.forEach(function (p) {
    IDX.push({ href: "#/" + p.id, kick: "Pilier " + p.num, title: p.title, hay: norm([p.title, p.short, p.motto, p.lede, p.statement, p.objective].join(" ")) });
    p.families.forEach(function (f) { f.props.forEach(function (pr) {
      IDX.push({ href: "#/" + p.id + "/" + pr.id, kick: p.num + " · " + f.title, title: pr.title,
        hay: norm([pr.title, pr.kicker, f.title, pr.actions.join(" "), pr.objective, pr.rhythm, (pr.list ? pr.list.items.join(" ") : ""), (pr.actors || []).join(" "), (pr.nature || []).join(" "), (pr.conditions || []).join(" ")].join(" ")) });
    }); });
  });
  IDX.push({ href: "#/methode", kick: "La méthode", title: D.method.title, hay: norm([D.method.title, D.method.headline.join(" "), D.method.steps.map(function (s) { return s.title + " " + s.label + " " + s.text; }).join(" "), D.method.entry.text, "bilan semestre transparence"].join(" ")) });
  var searchEl = $("#search"), qEl = $("#q"), resEl = $("#results"), lastFocus = null;
  function accentRe(t) {
    var map = { a: "[aàâä]", e: "[eéèêë]", i: "[iîï]", o: "[oôö]", u: "[uùûü]", c: "[cç]", "'": "['’]" };
    return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").split("").map(function (ch) { return map[ch] || ch; }).join("");
  }
  function doSearch() {
    var q = norm(qEl.value.trim()); var terms = q.split(/\s+/).filter(function (t) { return t.length > 1; });
    if (!terms.length) { resEl.innerHTML = ""; return; }
    var hits = IDX.filter(function (e) { return terms.every(function (t) { return e.hay.indexOf(t) >= 0; }); }).slice(0, 30);
    if (!hits.length) { resEl.innerHTML = '<li class="none">Aucune proposition ne correspond. Essayez « stage », « sport », « restaurant »… ou lisez le <a href="#/programme">programme complet</a>.</li>'; return; }
    var re = new RegExp("(" + terms.map(accentRe).join("|") + ")", "gi");
    resEl.innerHTML = hits.map(function (e) { return '<li><a href="' + e.href + '"><small>' + esc(e.kick) + "</small><b>" + esc(e.title).replace(re, "<mark>$1</mark>") + "</b></a></li>"; }).join("");
  }
  function openSearch() { lastFocus = document.activeElement; searchEl.classList.add("open"); searchEl.removeAttribute("inert"); qEl.value = ""; resEl.innerHTML = ""; setTimeout(function () { qEl.focus(); }, 30); }
  function closeSearch() { searchEl.classList.remove("open"); searchEl.setAttribute("inert", ""); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  $("#btn-search").addEventListener("click", openSearch);
  $("#search-close").addEventListener("click", closeSearch);
  qEl.addEventListener("input", doSearch);
  searchEl.addEventListener("click", function (e) { if (e.target === searchEl) closeSearch(); if (e.target.closest("#results a")) closeSearch(); });
  searchEl.querySelectorAll(".hint button").forEach(function (b) { b.addEventListener("click", function () { qEl.value = b.textContent; doSearch(); qEl.focus(); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (searchEl.classList.contains("open")) closeSearch(); else if (sheetOpen) $("#sheet-close").click(); }
    if ((e.key === "/" || (e.key === "k" && (e.metaKey || e.ctrlKey))) && !searchEl.classList.contains("open") && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });

  /* ================= réglages : son, mouvement ================= */
  var toastT;
  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 1800); }
  $("#btn-sound").addEventListener("click", function () { var on = Sound.toggle(); this.setAttribute("aria-pressed", on ? "true" : "false"); toast(on ? "Son activé" : "Son coupé"); });
  function applyReduced() {
    body.classList.toggle("reduced", reduced); $("#btn-motion").setAttribute("aria-pressed", reduced ? "true" : "false");
    if (world) world.setReduced(reduced);
    sheetBody.querySelectorAll("video").forEach(function (v) { if (reduced) v.pause(); else v.play().catch(function () {}); });
  }
  $("#btn-motion").addEventListener("click", function () { reduced = !reduced; store.set("u-reduced", reduced ? "1" : "0"); applyReduced(); toast(reduced ? "Animations réduites" : "Animations activées"); });

  /* ================= le monde 3D (ou le plan à plat) ================= */
  function hasWebGL() { try { var c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); } catch (e) { return false; } }
  var FLAT = { quotidien: [95, 236], avenir: [200, 318], ecole: [305, 236] };
  function flatMode() {
    body.classList.add("flat", "built");
    var svg = $("#flatmap svg");
    function place() {
      var r = svg.getBoundingClientRect(), s = r.width / 400;
      placeMarkers(Object.keys(FLAT).map(function (id) { return { id: id, x: r.left + FLAT[id][0] * s, y: r.top + FLAT[id][1] * s, visible: true }; }));
    }
    window.addEventListener("resize", place); place();
  }
  function startWorld() {
    if (!hasWebGL() || /[?&]flat\b/.test(location.search)) { flatMode(); return; }
    import("./world.js").then(function (mod) {
      try {
        var models = {}; if (!conn.saveData && !/[?&]nomodels/.test(location.search)) D.pillars.forEach(function (p) { if (MEDIA[p.id] && MEDIA[p.id].model) models[p.id] = MEDIA[p.id].model; });
        world = mod.createWorld($("#world"), { low: low, reduced: reduced, models: models, onBuilt: function () { body.classList.add("built"); }, debugT: (location.search.match(/[?&]t=([\d.]+)/) || [])[1] != null ? +(location.search.match(/[?&]t=([\d.]+)/)[1]) : null, onMarkers: placeMarkers, onPick: function (id) { location.hash = "#/" + id; } });
        body.classList.add("world-ready");
        route();
        document.addEventListener("visibilitychange", function () { world.setPaused(document.hidden || body.classList.contains("mode-doc")); });
        window.addEventListener("resize", function () { var r = parse(); if (r.pillar && findPillar(r.pillar)) world.setPanel(panelKind()); else if (r.pillar === "methode") world.setPanel(panelKind()); });
      } catch (e) { console.warn("monde 3D indisponible", e); flatMode(); }
    }).catch(function (e) { console.warn("monde 3D indisponible", e); flatMode(); });
  }

  // le slogan tombe lettre par lettre, au rythme de la construction du monde
  (function () {
    var h1 = $(".hero h1"); if (!h1 || reduced) return;
    var n = 0, out = "";
    h1.innerHTML.split(/(<br>)/).forEach(function (part) {
      if (part === "<br>") { out += "<br>"; return; }
      out += part.split(" ").map(function (w) {
        return '<span class="w">' + w.split("").map(function (ch) { return '<span class="l" style="animation-delay:' + (0.35 + 0.035 * n++).toFixed(3) + 's">' + ch + "</span>"; }).join("") + "</span>";
      }).join(" ");
    });
    h1.innerHTML = out; h1.setAttribute("aria-label", "Votre voix, notre mission."); h1.classList.add("drop");
  })();
  applyReduced();
  route();
  startWorld();
})();
