/* MISSION UNION — l'expérience
   Le programme devient une quête : un briefing, trois zones à explorer
   (les trois piliers), un fragment par proposition, un serment final
   (la méthode). Rien n'est verrouillé : tout reste accessible à tout
   moment, et le programme complet se lit d'un bloc (#programme).
   Tout le texte du programme vient de data.js. */
(function () {
  "use strict";
  var D = window.UNION_PROGRAM;

  /* ================= utilitaires ================= */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "'"); }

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

  /* ================= index ================= */
  var ALL = [];
  D.pillars.forEach(function (p, pi) {
    var k = 0;
    p.families.forEach(function (f) { f.props.forEach(function (pr) { ALL.push({ p: p, pi: pi, f: f, pr: pr, k: k++, hash: p.id + "-" + pr.id }); }); });
  });
  function pillarOf(id) { for (var i = 0; i < D.pillars.length; i++) if (D.pillars[i].id === id) return D.pillars[i]; return null; }
  function entryOf(hash) { for (var i = 0; i < ALL.length; i++) if (ALL[i].hash === hash) return i; return -1; }
  function propsOf(pid) { return ALL.filter(function (e) { return e.p.id === pid; }); }

  /* ================= document complet (aussi la version sans JS) ================= */
  function chips(arr, cls) { return (arr || []).map(function (t) { return '<span class="chip' + (cls ? " " + cls : "") + '">' + esc(t) + "</span>"; }).join(""); }
  function stepsHTML() {
    var M = D.method;
    return '<ol class="steps"><li class="entry"><small>Le point de départ</small><b>' + esc(M.entry.title) + "</b><p>" + esc(M.entry.text) + "</p></li>" +
      M.steps.map(function (s) { return "<li><small>" + esc(s.label) + "</small><b>" + esc(s.title) + "</b><p>" + esc(s.text) + "</p></li>"; }).join("") + "</ol>";
  }
  function renderDoc(withLinks) {
    var m = D.meta, h = "";
    h += '<div class="doc-in"><header class="doc-cover">' + emblem("", "doccov") +
      '<span class="k">' + esc(m.context) + " · " + esc(m.year) + "</span><h1>" + esc(m.slogan) + "</h1>" +
      '<p class="tag">' + esc(m.tagline) + '</p><p class="vision">' + esc(m.vision) + "</p>" +
      '<ul class="values" aria-label="Nos valeurs">' + m.values.map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("") + "</ul></header>";
    h += '<nav class="toc" aria-labelledby="toc-h"><h2 id="toc-h">Sommaire</h2><ol>';
    D.pillars.forEach(function (p) {
      h += '<li><a class="tp" href="#s-' + p.id + '"><i>' + p.num + "</i>" + esc(p.title) + "</a><ol>";
      p.families.forEach(function (f) { h += '<li><a href="#f-' + p.id + "-" + f.id + '">' + esc(f.title) + "</a></li>"; });
      h += "</ol></li>";
    });
    h += '<li><a class="tp" href="#s-methode"><i>✦</i>' + esc(D.method.title) + "</a></li></ol></nav>";
    D.pillars.forEach(function (p) {
      h += '<section class="doc-pillar" id="s-' + p.id + '"><header><div class="pn-num">' + p.num + '</div><span class="k">' + esc(p.rank) + "</span>" +
        '<h2 class="h-title">' + esc(p.title) + '</h2><p class="motto">' + esc(p.motto) + '</p><p class="lede">' + esc(p.lede) + "</p>";
      if (p.statement) h += '<p class="statement">' + esc(p.statement) + "</p>";
      if (p.objective) h += '<div class="objective"><span class="k">Objectif</span><p>' + esc(p.objective) + "</p></div>";
      if (p.figures && p.figures.length) h += '<div class="figures">' + p.figures.map(function (f) { return '<div class="fig"><b>' + f.n + "</b><span>" + esc(f.label) + "</span></div>"; }).join("") + "</div>";
      h += "</header>";
      p.families.forEach(function (f) {
        h += '<div class="doc-family" id="f-' + p.id + "-" + f.id + '"><h3>' + (f.letter ? f.letter + " · " : "") + esc(f.title) + "</h3>";
        if (f.note) h += '<p class="lede">' + esc(f.note) + "</p>";
        if (f.condition) h += '<p class="lede"><span class="chip cond">Condition</span> ' + esc(f.condition) + "</p>";
        f.props.forEach(function (pr) {
          h += '<article class="doc-prop" id="p-' + p.id + "-" + pr.id + '"><h4><i>' + esc(pr.n) + "</i>" + esc(pr.title) + "</h4><ul>" + pr.actions.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>";
          if (pr.list) h += "<p><strong>" + esc(pr.list.title) + " :</strong> " + pr.list.items.map(esc).join(" · ") + "</p>";
          if (pr.objective) h += "<p><strong>Objectif :</strong> " + esc(pr.objective) + "</p>";
          if (pr.rhythm) h += "<p><strong>Rythme :</strong> " + esc(pr.rhythm) + "</p>";
          if (pr.conditions) h += pr.conditions.map(function (c) { return "<p><strong>Condition :</strong> " + esc(c) + "</p>"; }).join("");
          h += '<div class="chips">' + chips(pr.nature) + (withLinks ? ' <a class="chip app-only" href="#' + p.id + "-" + pr.id + '">Voir dans la mission →</a>' : "") + "</div></article>";
        });
        h += "</div>";
      });
      h += "</section>";
    });
    var M = D.method;
    h += '<section class="doc-method" id="s-methode"><span class="k">La méthode</span><h2 class="headline">' + esc(M.headline[0]) + "<em>" + esc(M.headline[1]) + "</em></h2>" + stepsHTML() +
      '<p style="margin:0;font-size:14px;opacity:.85">' + esc(M.note) + "</p></section>";
    h += '<footer class="doc-foot"><p class="motto">' + esc(m.motto.join(" · ")) + "</p><p>" + esc(m.rule) + "</p><p>" + esc(m.context) + "</p></footer></div>";
    return h;
  }
  window.UNION_RENDER = { renderDoc: renderDoc, emblem: emblem };
  if (typeof document === "undefined" || !document.getElementById("app-root")) return; // build : rendu seul

  /* ================= état ================= */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var body = document.body;
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var reduced = store.get("u-reduced") != null ? store.get("u-reduced") === "1" : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var conn = navigator.connection || {};
  var low = ((navigator.hardwareConcurrency || 4) <= 4 && (navigator.deviceMemory || 4) <= 3) || !!conn.saveData;
  var MEDIA = D.media || {};
  var world = null;
  var collected = {};
  (store.get("u-quest") || "").split(",").forEach(function (id) { if (id) collected[id] = 1; });
  var oathDone = store.get("u-oath") === "1";
  function saveQuest() { store.set("u-quest", Object.keys(collected).join(",")); store.set("u-oath", oathDone ? "1" : "0"); }
  function nDone(pid) { return propsOf(pid).filter(function (e) { return collected[e.pr.id]; }).length; }
  function zoneDone(pid) { return nDone(pid) === propsOf(pid).length; }
  function zonesDone() { return D.pillars.filter(function (p) { return zoneDone(p.id); }).length; }
  function total() { return Object.keys(collected).length; }

  // jeton de séquence : toute animation temporisée s'annule si on change de vue
  var seq = 0;
  function later(fn, ms) { var my = seq; return setTimeout(function () { if (my === seq) fn(); }, reduced ? Math.min(ms, 30) : ms); }

  /* ================= audio : effets, musique, voix (Web Audio) ================= */
  var Snd = {
    ctx: null, on: false, buf: {}, bus: {}, music: null,
    VOL: { impact: 0.75, whoosh: 0.4, travel: 0.5, stamp: 0.95, collect: 0.6, complete: 0.55, open: 0.45, stone: 0.5, seal: 0.7, reveal: 0.45 },
    init: function () {
      if (this.ctx) return true;
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      var c = this.ctx = new AC(), m = c.createGain(); m.gain.value = 0.9; m.connect(c.destination);
      ["sfx", "music", "voice"].forEach(function (k) { var g = c.createGain(); g.connect(m); Snd.bus[k] = g; });
      this.bus.music.gain.value = 0; this.master = m;
      var names = ["impact", "whoosh", "travel", "stamp", "collect", "complete", "open", "stone", "seal", "reveal", "narr-0", "narr-1", "narr-2", "narr-3", "music"];
      names.forEach(function (n) {
        fetch("media/audio/" + n + ".mp3").then(function (r) { return r.arrayBuffer(); }).then(function (b) {
          return new Promise(function (res, rej) { c.decodeAudioData(b, res, rej); });
        }).then(function (ab) { Snd.buf[n] = ab; if (n === "music" && Snd.on) Snd.startMusic(); }).catch(function () {});
      });
      return true;
    },
    set: function (on) {
      if (on && !this.init()) on = false;
      this.on = on; store.set("u-sound", on ? "1" : "0");
      if (this.ctx) { if (this.ctx.state === "suspended") this.ctx.resume(); this.master.gain.setTargetAtTime(on ? 0.9 : 0, this.ctx.currentTime, 0.08); }
      if (on) this.startMusic();
      $$(".snd-btn").forEach(function (b) { b.setAttribute("aria-pressed", on ? "true" : "false"); b.classList.toggle("on", on); });
    },
    play: function (n, o) {
      o = o || {}; if (!this.on || !this.ctx) return;
      if (n === "tick") return this.tick(); if (n === "tap") return this.tap();
      var b = this.buf[n]; if (!b) return;
      var s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; s.playbackRate.value = o.rate || 1;
      g.gain.value = (this.VOL[n] || 0.6) * (o.vol == null ? 1 : o.vol); s.connect(g); g.connect(this.bus.sfx); s.start(this.ctx.currentTime + (o.delay || 0));
    },
    tick: function () { // frappe de machine : bruit très bref filtré
      var c = this.ctx, t = c.currentTime, n = Math.floor(c.sampleRate * 0.025), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 6);
      var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = "bandpass"; f.frequency.value = 2400 + Math.random() * 900; f.Q.value = 1.2;
      g.gain.value = 0.22; s.connect(f); f.connect(g); g.connect(this.bus.sfx); s.start(t);
    },
    tap: function () {
      var c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(700, t + 0.06);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09); o.connect(g); g.connect(this.bus.sfx); o.start(t); o.stop(t + 0.1);
    },
    startMusic: function () {
      if (!this.on || this.music || !this.buf.music) return;
      var s = this.ctx.createBufferSource(); s.buffer = this.buf.music; s.loop = true; s.connect(this.bus.music); s.start();
      this.music = s; this.bus.music.gain.setTargetAtTime(0.32, this.ctx.currentTime, 1.2);
    },
    duck: function (down) { if (this.ctx) this.bus.music.gain.setTargetAtTime(down ? 0.1 : 0.32, this.ctx.currentTime, down ? 0.15 : 0.8); },
    voice: function (n, fallbackMs) { // renvoie la durée réelle de la réplique
      var b = this.buf[n];
      if (!this.on || !b) return fallbackMs;
      var s = this.ctx.createBufferSource(); s.buffer = b; s.connect(this.bus.voice); s.start(); this.duck(true);
      s.onended = function () { Snd.duck(false); };
      return b.duration * 1000;
    }
  };

  /* ================= écrans ================= */
  var gate = $("#gate"), cine = $("#cine"), strip = $("#strip"), dos = $("#dossier"), journal = $("#journal"), doc = $("#doc"), banner = $("#banner"), tags = $("#tags");

  /* ---------- repères projetés : zones, fragments, jalons ---------- */
  var tagEls = {};
  function arc(frac) { var c = 2 * Math.PI * 27; return '<svg class="arc" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27"/><circle class="v" cx="30" cy="30" r="27" stroke-dasharray="' + (c * frac).toFixed(1) + " " + c.toFixed(1) + '"/></svg>'; }
  function buildTags() {
    tags.innerHTML = ""; tagEls = {};
    D.pillars.forEach(function (p) {
      var a = document.createElement("a"); a.className = "ztag"; a.href = "#" + p.id;
      a.setAttribute("aria-label", "Zone " + p.num + " — " + p.short);
      a.innerHTML = '<span class="med">' + arc(nDone(p.id) / propsOf(p.id).length) + "<b>" + p.num + '</b></span><span class="nm"><small>Zone ' + p.num + "</small>" + esc(p.short) + "</span>";
      tags.appendChild(a); tagEls[p.id] = a;
    });
    ALL.forEach(function (e) {
      var a = document.createElement("a"); a.className = "ftag"; a.href = "#" + e.hash; a.tabIndex = -1; a.setAttribute("aria-hidden", "true");
      a.innerHTML = "<b>" + esc(e.pr.n) + "</b><span>" + esc(e.pr.kicker) + "</span>";
      tags.appendChild(a); tagEls["f:" + e.pr.id] = a;
    });
    D.method.steps.forEach(function (st, i) {
      var a = document.createElement("span"); a.className = "stag"; a.setAttribute("aria-hidden", "true"); a.innerHTML = "<b>" + (i + 1) + "</b>" + esc(st.title);
      tags.appendChild(a); tagEls[st.id] = a;
    });
  }
  function placeTags(arr) {
    var W = innerWidth, vis = {};
    for (var i = 0; i < arr.length; i++) {
      var m = arr[i], el = tagEls[m.id]; if (!el) continue;
      var x = m.x, y = m.y;
      if (m.step) { y = Math.max(y, 120); var hw = (el.offsetWidth || 120) / 2 + 8; x = Math.min(Math.max(x, hw), W - hw); }
      el.style.transform = "translate3d(" + Math.round(x) + "px," + Math.round(y) + "px,0)";
      el.classList.toggle("off", !m.visible);
      if (m.frag) { el.classList.add("live"); vis[m.id] = 1; }
    }
    for (var k in tagEls) if (k.indexOf("f:") === 0 && !vis[k]) tagEls[k].classList.remove("live");
  }

  /* ---------- HUD ---------- */
  function updateHud() {
    var t = total(), N = ALL.length, c = 2 * Math.PI * 17;
    $("#ring-v").setAttribute("stroke-dasharray", (c * t / N).toFixed(1) + " " + c.toFixed(1));
    $("#ring-n").textContent = t; $("#ring-t").textContent = "/" + N;
    $("#ring").setAttribute("aria-label", "Journal de mission — " + t + " fragments sur " + N);
    var obj = $("#objective"), next = null;
    for (var i = 0; i < D.pillars.length; i++) if (!zoneDone(D.pillars[i].id)) { next = D.pillars[i]; break; }
    if (next) { obj.innerHTML = '<span class="ok">Objectif</span><b>' + (nDone(next.id) ? "Terminer" : "Explorer") + " la zone " + next.num + " — " + esc(next.short) + "</b><i>" + nDone(next.id) + "/" + propsOf(next.id).length + "</i>"; obj.href = "#" + next.id; }
    else if (!oathDone) { obj.innerHTML = '<span class="ok">Objectif final</span><b>Prêter le serment : porter, suivre, rendre compte</b><i>✦</i>'; obj.href = "#serment"; }
    else { obj.innerHTML = '<span class="ok">Mission accomplie</span><b>Revoir le bilan de la mission</b><i>✦</i>'; obj.href = "#fin"; }
    if (world) { world.setCollected(Object.keys(collected)); world.setLit(oathDone ? 4 : zonesDone()); }
    D.pillars.forEach(function (p) { var a = tagEls[p.id]; if (!a) return; a.querySelector(".arc .v").setAttribute("stroke-dasharray", (2 * Math.PI * 27 * nDone(p.id) / propsOf(p.id).length).toFixed(1) + " 999"); a.classList.toggle("done", zoneDone(p.id)); });
    ALL.forEach(function (e) { var a = tagEls["f:" + e.pr.id]; if (a) a.classList.toggle("done", !!collected[e.pr.id]); });
  }

  /* ---------- collecte d'un fragment ---------- */
  function collect(e, fromEl) {
    if (collected[e.pr.id]) return;
    collected[e.pr.id] = 1; saveQuest();
    Snd.play("collect");
    if (fromEl && !reduced) { // l'éclat vole jusqu'au compteur
      var r0 = fromEl.getBoundingClientRect(), r1 = $("#ring").getBoundingClientRect();
      for (var i = 0; i < 7; i++) (function (i) {
        var s = document.createElement("i"); s.className = "spark"; document.body.appendChild(s);
        var x = r0.left + r0.width / 2 + (Math.random() - 0.5) * 60, y = r0.top + r0.height / 2 + (Math.random() - 0.5) * 20;
        s.style.left = x + "px"; s.style.top = y + "px";
        requestAnimationFrame(function () { requestAnimationFrame(function () {
          s.style.transition = "transform " + (0.7 + i * 0.06) + "s cubic-bezier(.5,0,.2,1), opacity .3s " + (0.6 + i * 0.06) + "s";
          s.style.transform = "translate(" + (r1.left + r1.width / 2 - x) + "px," + (r1.top + r1.height / 2 - y) + "px) scale(.4)"; s.style.opacity = "0";
        }); });
        setTimeout(function () { s.remove(); }, 1600);
      })(i);
      setTimeout(function () { var r = $("#ring"); r.classList.remove("bump"); void r.offsetWidth; r.classList.add("bump"); }, 750);
    }
    updateHud();
    var n = $("#dos-got"); if (n) { n.classList.add("got"); n.innerHTML = "<span>✦</span> Fragment récupéré · " + total() + "/" + ALL.length; }
    var st = strip.querySelector('.st-node.cur'); if (st) st.classList.add("done");
    var sc = strip.querySelector(".st-count b"); if (sc) sc.textContent = nDone(e.p.id);
    if (zoneDone(e.p.id)) setTimeout(function () { showBanner("Zone " + e.p.num + " sécurisée", e.p.short + " · " + propsOf(e.p.id).length + " fragments récupérés", "complete"); }, reduced ? 0 : 900);
  }
  var bannerT;
  function showBanner(title, sub, sfx) {
    banner.innerHTML = '<div class="bn-in"><span class="bn-k">✦ ✦ ✦</span><b>' + esc(title) + "</b><span>" + esc(sub) + "</span></div>";
    banner.classList.remove("show"); void banner.offsetWidth; banner.classList.add("show"); if (sfx) Snd.play(sfx);
    clearTimeout(bannerT); bannerT = setTimeout(function () { banner.classList.remove("show"); }, 3400);
  }

  /* ---------- la bande de zone : le chemin des fragments ---------- */
  function renderStrip(p, activeId) {
    var list = propsOf(p.id), h = "";
    h += '<div class="st-head"><a class="st-zone" href="#' + p.id + '-briefing"><span class="st-num">' + p.num + '</span><span><small>Zone ' + p.num + " · " + esc(p.rank) + "</small><b>" + esc(p.short) + '</b></span></a><span class="st-count"><b>' + nDone(p.id) + "</b>/" + list.length + "</span></div>";
    h += '<div class="st-path" id="st-path"><ol>';
    h += '<li class="st-node brief' + (activeId === "briefing" ? " cur" : "") + '"><a href="#' + p.id + '-briefing"><i>✦</i><span>Briefing</span></a></li>';
    var fam = null;
    list.forEach(function (e) {
      if (e.f !== fam) { fam = e.f; h += '<li class="st-fam" aria-hidden="true"><span>' + (fam.letter ? fam.letter + " · " : "") + esc(fam.title) + "</span></li>"; }
      h += '<li class="st-node' + (collected[e.pr.id] ? " done" : "") + (activeId === e.pr.id ? " cur" : "") + '"><a href="#' + e.hash + '"><i>' + esc(e.pr.n) + "</i><span>" + esc(e.pr.title) + "</span></a></li>";
    });
    var nx = D.pillars[D.pillars.indexOf(p) + 1];
    h += '<li class="st-node next"><a href="' + (nx ? "#" + nx.id : "#serment") + '"><i>›</i><span>' + (nx ? "Zone " + nx.num + " · " + esc(nx.short) : "Le serment") + "</span></a></li></ol></div>";
    strip.innerHTML = h;
    var cur = strip.querySelector(".cur") || strip.querySelector(".st-node:not(.done):not(.brief)");
    if (cur) { var path = $("#st-path"); path.scrollLeft = Math.max(0, cur.offsetLeft - path.clientWidth / 2 + cur.offsetWidth / 2); }
  }

  /* ---------- le dossier : un fragment révélé comme une pièce de mission ---------- */
  function mediaBg(key) {
    var md = MEDIA[key]; if (!md) return "";
    return md.video && !reduced && !conn.saveData
      ? '<video class="dos-bg" src="' + md.video + '" poster="' + md.image + '" muted playsinline loop autoplay preload="auto" aria-hidden="true"></video>'
      : '<img class="dos-bg" src="' + md.image + '" alt="" aria-hidden="true">';
  }
  function words(t) { return esc(t).split(" ").map(function (w) { return '<span class="wd"><span>' + w + "</span></span>"; }).join(" "); }
  function lines(arr) { return arr.map(function (a) { return '<li class="rv">' + esc(a) + "</li>"; }).join(""); }
  function dossierProp(i) {
    var e = ALL[i], p = e.p, f = e.f, pr = e.pr, list = propsOf(p.id), h = "";
    h += mediaBg(p.id) + '<div class="dos-shade"></div><div class="dos-in" id="dos-in"><div class="dos-col">';
    h += '<div class="dos-top rv"><span class="dos-no">Fragment <b>' + esc(pr.n) + "</b><i>" + (e.k + 1) + " / " + list.length + '</i></span><span class="dos-zone">Zone ' + p.num + " · " + esc(f.title) + "</span></div>";
    h += '<p class="dos-kick rv">' + esc(pr.kicker) + '</p><h2 class="dos-title" tabindex="-1">' + words(pr.title) + "</h2>";
    h += '<div class="seals">' + (pr.nature || []).map(function (n, k) { return '<span class="seal' + (k ? " s2" : "") + '">' + esc(n) + "</span>"; }).join("") + "</div>";
    h += '<section class="dos-sec"><h3 class="rv">Ce que nous ferons</h3><ol class="acts">' + lines(pr.actions) + "</ol></section>";
    if (pr.list) h += '<section class="dos-sec"><h3 class="rv">' + esc(pr.list.title) + '</h3><ul class="roster">' + lines(pr.list.items) + "</ul></section>";
    if (f.id === "clubs" && f.note) h += '<p class="dos-note rv">' + esc(f.note) + "</p>";
    if (pr.objective) h += '<blockquote class="dos-quote rv"><small>Objectif</small>' + esc(pr.objective) + "</blockquote>";
    if (pr.rhythm) h += '<p class="dos-line rv"><small>Rythme</small>' + esc(pr.rhythm) + "</p>";
    var conds = (pr.conditions || []).slice(); if (f.condition) conds.push(f.condition);
    conds.forEach(function (c) { h += '<p class="dos-cond rv"><small>Condition</small>' + esc(c) + "</p>"; });
    if (pr.actors && pr.actors.length) h += '<p class="dos-line rv"><small>Acteurs concernés</small>' + pr.actors.map(esc).join('<i class="dot">·</i>') + "</p>";
    h += '<p class="dos-line dos-follow rv"><small>Suivi</small>' + esc(D.followUp) + ' <a href="#serment">Le serment ›</a></p>';
    h += '<p class="dos-legal rv">Ce que le programme annonce. Aucune proposition n’est présentée comme déjà réalisée.</p>';
    var pv = ALL[i - 1], nx = ALL[i + 1];
    h += '<div class="dos-got rv' + (collected[pr.id] ? " got" : "") + '" id="dos-got">' + (collected[pr.id] ? "<span>✦</span> Fragment déjà récupéré" : "<span>✦</span> Récupération du fragment…") + "</div>";
    h += '<nav class="dos-nav rv"><a class="dn-prev" href="' + (pv ? "#" + pv.hash : "#" + p.id) + '" aria-label="Fragment précédent">‹</a>' +
      '<a class="dn-map" href="#' + p.id + '">Zone ' + p.num + "</a>" +
      '<a class="dn-next" href="' + (nx ? "#" + nx.hash : "#serment") + '"><small>' + (nx ? (nx.p === p ? "Fragment suivant" : "Zone " + nx.p.num) : "Objectif final") + "</small><span>" + esc(nx ? nx.pr.title : "Le serment") + "</span></a></nav></div></div>";
    return h;
  }
  function dossierBrief(p) {
    var h = mediaBg(p.id) + '<div class="dos-shade"></div><div class="dos-in" id="dos-in"><div class="dos-col">';
    h += '<div class="dos-top rv"><span class="dos-no">Briefing · Zone <b>' + p.num + "</b></span><span class=\"dos-zone\">" + esc(p.rank) + "</span></div>";
    h += '<p class="dos-kick rv">' + esc(p.monument) + ' · illustration conceptuelle</p><h2 class="dos-title" tabindex="-1">' + words(p.title) + "</h2>";
    h += '<blockquote class="dos-quote big rv">' + esc(p.motto) + "</blockquote>";
    h += '<p class="dos-line rv"><small>Le terrain</small>' + esc(p.lede) + "</p>";
    if (p.statement) h += '<p class="dos-line rv"><small>Notre position</small>' + esc(p.statement) + "</p>";
    if (p.objective) h += '<blockquote class="dos-quote rv"><small>Objectif</small>' + esc(p.objective) + "</blockquote>";
    if (p.figures && p.figures.length) h += '<div class="intel rv">' + p.figures.map(function (f) { return '<div><b data-n="' + f.n + '">' + (reduced ? f.n : 0) + "</b><span>" + esc(f.label) + "</span></div>"; }).join("") + "</div>";
    h += '<section class="dos-sec"><h3 class="rv">Les fragments de la zone</h3><ol class="brief-list">' + propsOf(p.id).map(function (e) {
      return '<li class="rv' + (collected[e.pr.id] ? " done" : "") + '"><a href="#' + e.hash + '"><i>' + esc(e.pr.n) + "</i><span>" + esc(e.pr.title) + "</span></a></li>";
    }).join("") + "</ol></section>";
    var first = propsOf(p.id).filter(function (e) { return !collected[e.pr.id]; })[0] || propsOf(p.id)[0];
    h += '<nav class="dos-nav np rv"><a class="dn-map" href="#' + p.id + '">Zone ' + p.num + '</a><a class="dn-next" href="#' + first.hash + '"><small>Commencer</small><span>' + esc(first.pr.title) + "</span></a></nav></div></div>";
    return h;
  }
  function openDossier(html, onRevealed) {
    var was = dos.classList.contains("open");
    dos.innerHTML = '<button class="dos-x" type="button" aria-label="Fermer">✕</button>' + html;
    dos.classList.remove("go", "revealed"); dos.classList.add("open"); dos.removeAttribute("inert"); body.classList.add("dossier-open");
    if (!was) Snd.play("whoosh");
    dos.querySelector(".dos-x").addEventListener("click", function () { var r = parse(); location.hash = r.pillar ? r.pillar.id : "mission"; });
    var t = dos.querySelector(".dos-title"); setTimeout(function () { if (t) t.focus({ preventScroll: true }); }, 50);
    var inner = dos.querySelector("#dos-in"); inner.scrollTop = 0;
    var ws = $$(".wd > span", dos), seals = $$(".seal", dos), rvs = $$(".rv", dos), my = seq;
    if (reduced) { dos.classList.add("go", "revealed"); seals.forEach(function (s) { s.classList.add("in"); }); runCounters(dos); if (onRevealed) onRevealed(); return; }
    // séquence : titre mot par mot, sceaux tamponnés, lignes qui s'impriment
    ws.forEach(function (w, i) { w.style.transitionDelay = (0.12 + i * 0.05) + "s"; });
    var t0 = 0.3 + ws.length * 0.05, t1 = t0 + 0.35 + seals.length * 0.32, n = 0;
    rvs.forEach(function (el) {
      var top = el.classList.contains("dos-top") || el.classList.contains("dos-kick");
      var d = top ? 0.05 : t1 + Math.min(n++, 16) * 0.085;
      el.style.transitionDelay = d + "s";
      if (el.tagName === "LI" && n < 18) later(function () { Snd.play("tick"); }, d * 1000 + 40);
    });
    requestAnimationFrame(function () { requestAnimationFrame(function () { dos.classList.add("go"); }); });
    Snd.play("reveal", { delay: 0.1 });
    seals.forEach(function (s, i) { later(function () { s.classList.add("in"); Snd.play("stamp", { vol: i ? 0.6 : 1, rate: i ? 1.1 : 1 }); dos.classList.remove("shake"); void dos.offsetWidth; dos.classList.add("shake"); }, (t0 + 0.15 + i * 0.32) * 1000); });
    var done = false;
    function finish() { if (done) return; done = true; $$(".seal", dos).forEach(function (s) { s.classList.add("in"); }); $$(".rv,.wd>span", dos).forEach(function (el) { el.style.transitionDelay = "0s"; }); dos.classList.add("revealed"); runCounters(dos); if (onRevealed && my === seq) onRevealed(); }
    later(finish, (t1 + 0.6) * 1000);
    inner.addEventListener("pointerdown", function (ev) { if (!ev.target.closest("a,button")) finish(); }, { once: true });
  }
  function closeDossier() {
    if (!dos.classList.contains("open")) return;
    dos.classList.remove("open", "go", "revealed"); dos.setAttribute("inert", ""); body.classList.remove("dossier-open");
    $$("video", dos).forEach(function (v) { v.pause(); }); setTimeout(function () { if (!dos.classList.contains("open")) dos.innerHTML = ""; }, 500);
  }
  function runCounters(root) {
    var els = $$("[data-n]", root); if (!els.length) return;
    if (reduced) { els.forEach(function (el) { el.textContent = el.dataset.n; }); return; }
    var t0 = performance.now();
    (function tick(now) { var k = Math.min(1, (now - t0) / 1000), e = 1 - Math.pow(1 - k, 3); els.forEach(function (el) { el.textContent = Math.round(+el.dataset.n * e); }); if (k < 1) requestAnimationFrame(tick); })(t0);
  }

  /* ---------- cinématiques ---------- */
  function cinematic(html, ms, sfx) {
    if (reduced) return;
    cine.innerHTML = '<div class="cn-bar t"></div><div class="cn-bar b"></div><div class="cn-in">' + html + '</div><button class="cn-skip" type="button">Passer ›</button>';
    cine.classList.remove("show", "out"); void cine.offsetWidth; cine.classList.add("show"); body.classList.add("cine-on");
    (sfx || []).forEach(function (s) { later(function () { Snd.play(s[0], s[2]); }, s[1]); });
    var ended = false;
    function end() { if (ended) return; ended = true; cine.classList.add("out"); body.classList.remove("cine-on"); setTimeout(function () { cine.classList.remove("show", "out"); cine.innerHTML = ""; }, 600); }
    cine.querySelector(".cn-skip").addEventListener("click", end); cine.addEventListener("pointerdown", end, { once: true });
    setTimeout(end, ms);
  }
  function zoneTitle(p) {
    cinematic('<span class="cn-num">' + p.num + '</span><span class="cn-k">Zone ' + p.num + " · " + esc(p.rank) + '</span><b class="cn-t">' + esc(p.short) + '</b><i class="cn-m">' + esc(p.motto) + "</i>",
      2900, [["travel", 0], ["impact", 650]]);
  }

  /* ---------- briefing d'ouverture ---------- */
  var BRIEF = [
    { a: "narr-0", t: "ESMT Dakar. Année universitaire 2026 — 2027.", ms: 5400 },
    { a: "narr-1", t: "Une école. Des voix qui attendent d’être portées.", ms: 3700 },
    { a: "narr-2", t: "Votre mission : explorer les trois piliers du programme UNION… et vérifier chaque engagement.", ms: 6200 },
    { a: "narr-3", t: "Porter. Suivre. Rendre compte. La mission commence.", ms: 4000 }
  ];
  var briefing = false;
  function startMission(withSound) {
    Snd.set(withSound);
    gate.classList.add("out"); setTimeout(function () { gate.hidden = true; }, 900);
    store.set("u-briefed", "1");
    if (world) world.startBuild();
    if (reduced) { endBriefing(); return; }
    briefing = true; body.classList.add("briefing");
    setTimeout(function () { Snd.play("stone", { vol: 0.8 }); }, 900);
    setTimeout(function () { Snd.play("impact", { vol: 0.55 }); }, 2000);
    var sub = $("#subtitle"), i = 0;
    $("#brief-skip").hidden = false;
    function next() {
      if (!briefing) return;
      if (i >= BRIEF.length) { endBriefing(); return; }
      var L = BRIEF[i++]; sub.classList.remove("in"); void sub.offsetWidth; sub.textContent = L.t; sub.classList.add("in");
      var ms = Snd.voice(L.a, L.ms); setTimeout(next, ms + 650);
    }
    setTimeout(next, 1100);
  }
  function endBriefing() {
    briefing = false; body.classList.remove("briefing"); $("#subtitle").classList.remove("in"); $("#brief-skip").hidden = true;
    if (body.classList.contains("hud-on")) return;
    body.classList.add("hud-on"); Snd.duck(false);
    route();
    setTimeout(function () { $("#objective").classList.add("pulse"); }, 700);
  }

  /* ================= routage (hash simple : #quotidien, #quotidien-restaurant, #serment…) ================= */
  function parse() {
    var h = decodeURIComponent((location.hash || "").slice(1));
    if (!h || h === "mission") return { view: "map" };
    if (/^[sfp]-/.test(h)) return { view: "doc", anchor: h };
    if (h === "programme" || h === "journal" || h === "serment" || h === "fin") return { view: h };
    var i = h.indexOf("-"), pid = i < 0 ? h : h.slice(0, i), rest = i < 0 ? "" : h.slice(i + 1), p = pillarOf(pid);
    if (!p) return { view: "map" };
    if (rest === "briefing") return { view: "brief", pillar: p };
    var e = entryOf(h);
    return e >= 0 ? { view: "frag", pillar: p, idx: e } : { view: "zone", pillar: p };
  }
  var last = { view: null };
  function route() {
    if (!body.classList.contains("hud-on")) return;
    var r = parse(); seq++;
    if (r.view !== "doc" && r.view !== "programme") { body.classList.remove("mode-doc"); if (world) world.setPaused(false); }
    if (r.view !== "journal") closeJournal();
    if (r.view !== "frag" && r.view !== "brief") closeDossier();
    if (r.view !== "serment" && r.view !== "fin") { body.classList.remove("in-oath"); $("#oath").classList.remove("go", "fin"); }
    body.classList.toggle("in-zone", r.view === "zone" || r.view === "frag" || r.view === "brief");

    if (r.view === "map") {
      if (world) world.overview("none");
      document.title = "Mission UNION — Votre voix, notre mission";
    } else if (r.view === "zone") {
      var p = r.pillar; renderStrip(p, null);
      if (world) world.focus(p.id, "strip");
      if (!last.pillar || last.pillar !== p) zoneTitle(p); else Snd.play("whoosh", { vol: 0.5 });
      document.title = "Zone " + p.num + " · " + p.short + " — Mission UNION";
    } else if (r.view === "brief") {
      renderStrip(r.pillar, "briefing");
      if (world) world.focus(r.pillar.id, "dossier");
      openDossier(dossierBrief(r.pillar));
      document.title = "Briefing zone " + r.pillar.num + " — Mission UNION";
    } else if (r.view === "frag") {
      var e = ALL[r.idx]; renderStrip(e.p, e.pr.id);
      if (world) world.fragment(e.p.id, e.pr.id, "dossier");
      if (last.view !== "frag") Snd.play("open", { vol: 0.5 });
      openDossier(dossierProp(r.idx), function () { collect(e, $("#dos-got")); });
      document.title = e.pr.title + " — Mission UNION";
    } else if (r.view === "serment") {
      oath();
    } else if (r.view === "fin") {
      finale();
    } else if (r.view === "journal") {
      openJournal();
    } else {
      enterDoc(r.anchor);
    }
    last = r; updateHud();
  }
  window.addEventListener("hashchange", function () { Snd.play("tap"); route(); });

  /* ---------- le serment (la méthode) ---------- */
  function oath() {
    var M = D.method;
    if (world) world.method("none");
    body.classList.add("in-oath");
    var h = '<div class="oath-in">' +
      '<span class="o-k">Objectif final · Le serment</span>' +
      '<p class="o-h"><span>' + esc(M.headline[0]) + "</span><em>" + esc(M.headline[1]) + "</em></p>" +
      '<ol class="o-steps"><li class="entry"><small>Le point de départ</small><b>' + esc(M.entry.title) + "</b><span>" + esc(M.entry.text) + "</span></li>" +
      M.steps.map(function (s, i) { return "<li><small>" + (i + 1) + " · " + esc(s.label) + "</small><b>" + esc(s.title) + "</b><span>" + esc(s.text) + "</span></li>"; }).join("") + "</ol>" +
      '<p class="o-note">' + esc(M.note) + "</p>" +
      '<div class="o-cta"><a class="btn" href="#fin">Sceller la mission</a><a class="btn ghost" href="#mission">Retour à la carte</a></div></div>';
    var o = $("#oath"); o.innerHTML = h; o.classList.remove("go", "fin"); void o.offsetWidth; o.classList.add("go");
    Snd.play("seal", { delay: 0.2 });
    $$(".o-steps li", o).forEach(function (li, i) { later(function () { Snd.play("stamp", { vol: 0.6, rate: 0.9 + i * 0.05 }); }, 2300 + i * 450); });
    document.title = "Le serment — Mission UNION";
  }
  function finale() {
    oathDone = true; saveQuest();
    if (world) world.method("none");
    body.classList.add("in-oath");
    var t = total(), N = ALL.length, full = t === N;
    var h = '<div class="fin-in">' + emblem("fin-em", "finem") +
      '<span class="o-k">' + (full ? "Mission accomplie" : "Mission scellée") + "</span>" +
      '<p class="fin-t">' + esc(D.meta.slogan) + "</p>" +
      '<div class="fin-stats"><div><b data-n="' + t + '">0</b><span>fragments sur ' + N + '</span></div><div><b data-n="' + zonesDone() + '">0</b><span>zones sécurisées sur 3</span></div><div><b>✦</b><span>serment prêté</span></div></div>' +
      (full ? "" : '<p class="fin-more">Il reste ' + (N - t) + " fragment" + (N - t > 1 ? "s" : "") + ' à découvrir : le <a href="#journal">journal de mission</a> les liste tous.</p>') +
      '<p class="fin-m">' + esc(D.meta.motto.join(" · ")) + "</p>" +
      '<div class="o-cta"><a class="btn" href="#programme">Lire le programme complet</a><button class="btn ghost" type="button" id="share">Partager la mission</button><a class="btn ghost" href="#mission">Revenir à la carte</a></div></div>';
    var o = $("#oath"); o.innerHTML = h; o.classList.remove("go"); void o.offsetWidth; o.classList.add("go", "fin");
    Snd.play("complete"); runCounters(o);
    $("#share").addEventListener("click", function () {
      var url = location.href.split("#")[0];
      function copy() { if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { showBanner("Lien copié", url, "collect"); }, function () { showBanner("Lien du programme", url, null); }); else showBanner("Lien du programme", url, null); }
      if (navigator.share) navigator.share({ title: "Mission UNION", text: D.meta.slogan + " Explorez le programme UNION.", url: url }).catch(function (e) { if (!e || e.name !== "AbortError") copy(); });
      else copy();
    });
    document.title = "Mission accomplie — UNION";
  }

  /* ---------- journal de mission : sommaire, recherche, réglages ---------- */
  function openJournal() {
    var h = '<div class="jn-in"><header class="jn-head"><div><span class="o-k">Journal de mission</span><b>' + total() + " / " + ALL.length + ' fragments</b></div><a class="jn-x" href="#mission" aria-label="Fermer le journal">✕</a></header>' +
      '<label class="jn-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg><input id="q" type="search" placeholder="Restaurant, stage, sport, logement…" autocomplete="off" aria-label="Chercher une proposition"></label>' +
      '<ul class="jn-results" id="results" aria-live="polite"></ul><div id="jn-list">';
    D.pillars.forEach(function (p) {
      h += '<section class="jn-zone"><a class="jn-zh" href="#' + p.id + '"><span class="jn-num">' + p.num + "</span><span><small>Zone " + p.num + "</small>" + esc(p.title) + "</span><em>" + nDone(p.id) + "/" + propsOf(p.id).length + "</em></a><ol>";
      propsOf(p.id).forEach(function (e) { h += '<li class="' + (collected[e.pr.id] ? "done" : "") + '"><a href="#' + e.hash + '"><i>' + esc(e.pr.n) + "</i><span>" + esc(e.pr.title) + "</span></a></li>"; });
      h += "</ol></section>";
    });
    h += '<section class="jn-zone"><a class="jn-zh" href="#serment"><span class="jn-num">✦</span><span><small>Objectif final</small>Le serment : ' + esc(D.method.title) + "</span><em>" + (oathDone ? "✦" : "") + "</em></a></section></div>" +
      '<div class="jn-tools"><a class="btn" href="#programme">Le programme complet</a>' +
      '<button class="btn ghost snd-btn" type="button">Son</button>' +
      '<button class="btn ghost" type="button" id="jn-motion" aria-pressed="' + reduced + '">Animations réduites</button>' +
      '<button class="btn ghost" type="button" id="jn-reset">Recommencer la mission</button></div></div>';
    journal.innerHTML = h; journal.classList.add("open"); journal.removeAttribute("inert"); Snd.play("open", { vol: 0.4 });
    bindSound(journal);
    $("#q").addEventListener("input", search);
    $("#jn-motion").addEventListener("click", function () { reduced = !reduced; store.set("u-reduced", reduced ? "1" : "0"); applyReduced(); this.setAttribute("aria-pressed", reduced); });
    $("#jn-reset").addEventListener("click", function () { collected = {}; oathDone = false; saveQuest(); updateHud(); openJournal(); showBanner("Nouvelle mission", "La progression a été remise à zéro", "whoosh"); });
  }
  function closeJournal() { if (journal.classList.contains("open")) { journal.classList.remove("open"); journal.setAttribute("inert", ""); } }
  var IDX = ALL.map(function (e) {
    return { href: "#" + e.hash, kick: "Zone " + e.p.num + " · " + e.f.title, title: e.pr.title,
      hay: norm([e.pr.title, e.pr.kicker, e.f.title, e.p.short, e.pr.actions.join(" "), e.pr.objective, e.pr.rhythm, e.pr.list ? e.pr.list.items.join(" ") : "", (e.pr.actors || []).join(" "), (e.pr.nature || []).join(" "), (e.pr.conditions || []).join(" ")].join(" ")) };
  });
  IDX.push({ href: "#serment", kick: "Objectif final", title: D.method.title, hay: norm(D.method.title + " " + D.method.headline.join(" ") + " " + D.method.steps.map(function (s) { return s.label + " " + s.text; }).join(" ") + " bilan semestre suivi transparence") });
  function search() {
    var q = norm($("#q").value.trim()), terms = q.split(/\s+/).filter(function (t) { return t.length > 1; }), res = $("#results");
    $("#jn-list").hidden = !!terms.length;
    if (!terms.length) { res.innerHTML = ""; return; }
    var hits = IDX.filter(function (e) { return terms.every(function (t) { return e.hay.indexOf(t) >= 0; }); });
    res.innerHTML = hits.length ? hits.map(function (e) { return '<li><a href="' + e.href + '"><small>' + esc(e.kick) + "</small>" + esc(e.title) + "</a></li>"; }).join("")
      : '<li class="none">Aucun fragment ne correspond. Essayez « stage », « sport », « restaurant ».</li>';
  }

  /* ---------- mode Programme (le document complet) ---------- */
  var docRendered = false;
  function enterDoc(anchor) {
    if (!docRendered) { doc.innerHTML = '<a class="doc-back" href="#mission">‹ Retour à la mission</a>' + renderDoc(true); docRendered = true; }
    var was = body.classList.contains("mode-doc"); body.classList.add("mode-doc"); if (world) world.setPaused(true);
    if (anchor) { var el = document.getElementById(anchor); if (el) setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 30); } else if (!was) doc.scrollTop = 0;
  }

  /* ---------- réglages et clavier ---------- */
  function bindSound(root) { $$(".snd-btn", root).forEach(function (b) { b.onclick = function () { Snd.set(!Snd.on); if (Snd.on) Snd.play("tap"); }; b.setAttribute("aria-pressed", Snd.on ? "true" : "false"); b.classList.toggle("on", Snd.on); }); }
  function applyReduced() { body.classList.toggle("reduced", reduced); if (world) world.setReduced(reduced); }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (briefing) endBriefing(); else if (dos.classList.contains("open") || journal.classList.contains("open")) { var r = parse(); location.hash = r.pillar ? r.pillar.id : "mission"; } }
    if (dos.classList.contains("open") && !/input/i.test(document.activeElement.tagName)) {
      var a = e.key === "ArrowRight" ? dos.querySelector(".dn-next") : e.key === "ArrowLeft" ? dos.querySelector(".dn-prev") : null;
      if (a) location.hash = a.getAttribute("href");
    }
  });
  (function () { // balayer le dossier pour changer de fragment
    var x0 = null, y0 = null;
    dos.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    dos.addEventListener("touchend", function (e) {
      if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) { var a = dos.querySelector(dx < 0 ? ".dn-next" : ".dn-prev"); if (a) location.hash = a.getAttribute("href"); }
    }, { passive: true });
  })();

  /* ================= monde 3D (ou plan à plat) ================= */
  function hasWebGL() { try { var c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); } catch (e) { return false; } }
  var FLAT = { quotidien: [95, 236], avenir: [200, 318], ecole: [305, 236] };
  function flatMode() {
    body.classList.add("flat", "built");
    var svg = $("#flatmap svg");
    function place() { var r = svg.getBoundingClientRect(), s = r.width / 400; placeTags(Object.keys(FLAT).map(function (id) { return { id: id, x: r.left + FLAT[id][0] * s, y: r.top + FLAT[id][1] * s, visible: true }; })); }
    window.addEventListener("resize", place); place();
  }
  function startWorld() {
    if (!hasWebGL() || /[?&]flat\b/.test(location.search)) { flatMode(); return; }
    import("./world.js").then(function (mod) {
      try {
        var models = {}, frags = {};
        if (!conn.saveData) D.pillars.forEach(function (p) { if (MEDIA[p.id] && MEDIA[p.id].model) models[p.id] = MEDIA[p.id].model; });
        D.pillars.forEach(function (p) { frags[p.id] = propsOf(p.id).map(function (e) { return e.pr.id; }); });
        var dt = location.search.match(/[?&]t=([\d.]+)/);
        world = mod.createWorld($("#world"), {
          low: low, reduced: reduced, models: models, fragments: frags, holdBuild: !body.classList.contains("hud-on") && !reduced,
          debugT: dt ? +dt[1] : null,
          onBuilt: function () { body.classList.add("built"); },
          onMarkers: placeTags,
          onPick: function (hit) { if (!body.classList.contains("hud-on")) return; location.hash = hit.frag ? hit.pillar + "-" + hit.frag : hit.pillar; }
        });
        body.classList.add("world-ready"); updateHud(); route();
        document.addEventListener("visibilitychange", function () { world.setPaused(document.hidden || body.classList.contains("mode-doc")); if (Snd.ctx) { if (document.hidden) Snd.ctx.suspend(); else if (Snd.on) Snd.ctx.resume(); } });
      } catch (e) { console.warn("monde 3D indisponible", e); flatMode(); }
    }).catch(function (e) { console.warn("monde 3D indisponible", e); flatMode(); });
  }

  /* ================= démarrage ================= */
  buildTags(); applyReduced(); bindSound(document); updateHud();
  var resume = total() > 0 || store.get("u-briefed") === "1";
  var deep = location.hash.length > 1 && !/^#(mission)?$/.test(location.hash);
  if (resume) $("#gate-go").innerHTML = "<b>Reprendre la mission</b><span>" + total() + " / " + ALL.length + " fragments · avec le son</span>";
  if (deep) { var r0 = parse(); if (r0.view === "frag") $("#gate-sub").textContent = "Fragment partagé : " + ALL[r0.idx].pr.title; }
  function quickStart(withSound) { Snd.set(withSound); gate.classList.add("out"); setTimeout(function () { gate.hidden = true; }, 700); store.set("u-briefed", "1"); if (world) { world.startBuild(); } Snd.play("impact", { vol: 0.5 }); endBriefing(); }
  $("#gate-go").addEventListener("click", function () { if (resume || deep) quickStart(true); else startMission(true); });
  $("#gate-mute").addEventListener("click", function () { if (resume || deep) quickStart(false); else startMission(false); });
  $("#gate-read").addEventListener("click", function () { quickStart(false); location.hash = "programme"; });
  $("#brief-skip").addEventListener("click", endBriefing);
  if (/[?&]autostart\b/.test(location.search)) quickStart(false); // tests
  startWorld();
})();
