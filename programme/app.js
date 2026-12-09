/* MISSION UNION — l'expérience
   Le programme devient une quête simple : trois zones à explorer
   (les trois piliers), une scène par proposition, un serment final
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
  var MEDIA = D.media || {}, FR = window.UNION_FRAGS || {};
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
    VOL: { impact: 0.6, whoosh: 0.5, travel: 0.5, stamp: 0.8, collect: 0.75, complete: 0.6, open: 0.55, stone: 0.5, seal: 0.45, reveal: 0.5 },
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
      var s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; s.playbackRate.value = o.rate || (n === "collect" || n === "reveal" ? 0.94 + Math.random() * 0.14 : 1);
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
      var s = this.ctx.createBufferSource(); s.buffer = this.buf.music; s.loop = true; s.loopStart = 0.9; s.loopEnd = Math.min(this.buf.music.duration - 1.2, 58.6); s.connect(this.bus.music); s.start();
      this.music = s; this.bus.music.gain.setTargetAtTime(0.36, this.ctx.currentTime, 0.6);
    },
    duck: function (down) { if (this.ctx) this.bus.music.gain.setTargetAtTime(down ? 0.14 : 0.36, this.ctx.currentTime, down ? 0.12 : 0.6); },
    voice: function (n, fallbackMs) { // renvoie la durée réelle de la réplique
      var b = this.buf[n];
      if (!this.on || !b) return fallbackMs;
      var s = this.ctx.createBufferSource(); s.buffer = b; s.connect(this.bus.voice); s.start(); this.duck(true);
      s.onended = function () { Snd.duck(false); };
      return b.duration * 1000;
    }
  };

  /* ================= écrans ================= */
  var gate = $("#gate"), dos = $("#dossier"), journal = $("#journal"), doc = $("#doc"), banner = $("#banner"), tags = $("#tags");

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
    var zs = arr.filter(function (m) { return m.z != null && tagEls[m.id]; }).sort(function (a, b) { return a.z - b.z; }), kept = []; // étiquettes qui se croisent : seule la plus proche garde son nom
    zs.forEach(function (m) { var hit = kept.some(function (o) { return Math.abs(o.x - m.x) < 130 && Math.abs(o.y - m.y) < 64; }); tagEls[m.id].classList.toggle("mini", hit); if (!hit) kept.push(m); });
  }

  /* ---------- HUD ---------- */
  function updateHud() {
    var t = total(), N = ALL.length, c = 2 * Math.PI * 17;
    $("#ring-v").setAttribute("stroke-dasharray", (c * t / N).toFixed(1) + " " + c.toFixed(1));
    $("#ring-n").textContent = t; $("#ring-t").textContent = "/" + N;
    $("#ring").setAttribute("aria-label", "Journal de mission — " + t + " engagements vus sur " + N);
    var obj = $("#objective"), next = null;
    for (var i = 0; i < D.pillars.length; i++) if (!zoneDone(D.pillars[i].id)) { next = D.pillars[i]; break; }
    if (next) { obj.innerHTML = '<span class="ok">' + (nDone(next.id) ? "Continuer" : "Commencer") + " · Zone " + next.num + "</span><b>" + esc(next.short) + "</b><i>" + nDone(next.id) + "/" + propsOf(next.id).length + "</i>"; obj.href = "#" + next.id; }
    else if (!oathDone) { obj.innerHTML = '<span class="ok">Objectif final</span><b>Prêter le serment : porter, suivre, rendre compte</b><i>✦</i>'; obj.href = "#serment"; }
    else { obj.innerHTML = '<span class="ok">Mission accomplie</span><b>Revoir le bilan de la mission</b><i>✦</i>'; obj.href = "#fin"; }
    if (world) { world.setCollected(Object.keys(collected)); world.setLit(oathDone ? 4 : zonesDone()); }
    D.pillars.forEach(function (p) { var a = tagEls[p.id]; if (!a) return; a.querySelector(".arc .v").setAttribute("stroke-dasharray", (2 * Math.PI * 27 * nDone(p.id) / propsOf(p.id).length).toFixed(1) + " 999"); a.classList.toggle("done", zoneDone(p.id)); });
  }

  /* ---------- collecte d'un fragment ---------- */
  function collect(e) {
    if (collected[e.pr.id]) return;
    collected[e.pr.id] = 1; saveQuest();
    Snd.play("collect");
    var r = $("#ring"); r.classList.remove("bump"); void r.offsetWidth; r.classList.add("bump");
    var seg = dos.querySelector(".sy-bars .cur b"); if (seg) { var fm = e.f, seen = fm.props.filter(function (x) { return collected[x.id]; }).length; seg.style.width = (100 * seen / fm.props.length).toFixed(1) + "%"; }
    updateHud();
    if (zoneDone(e.p.id)) setTimeout(function () { if (world) world.bloom(e.p.id); showBanner(e.p.short + " : la branche fleurit", e.p.motto, "complete"); }, reduced ? 0 : 500);
  }
  var bannerT;
  function showBanner(title, sub, sfx) {
    banner.innerHTML = '<div class="bn-in"><span class="bn-k">✦ ✦ ✦</span><b>' + esc(title) + "</b><span>" + esc(sub) + "</span></div>";
    banner.classList.remove("show"); void banner.offsetWidth; banner.classList.add("show"); if (sfx) Snd.play(sfx);
    clearTimeout(bannerT); bannerT = setTimeout(function () { banner.classList.remove("show"); }, 3400);
  }

  /* ---------- la story : une proposition = une scène, ses mots épinglés sur l'image ---------- */
  function markWords(text, pins, a) { // surligne dans la phrase les mots repris par un repère de l'image
    var out = esc(text);
    pins.forEach(function (pn, k) {
      if (pn.a !== a) return;
      var low = out.toLowerCase(), w = esc(pn.w).toLowerCase(), i = low.indexOf(w);
      if (i >= 0) out = out.slice(0, i) + '<mark class="kw" data-k="' + k + '">' + out.slice(i, i + w.length) + "</mark>" + out.slice(i + w.length);
    });
    return out;
  }
  function storyHTML(i) {
    var e = ALL[i], p = e.p, f = e.f, pr = e.pr, list = propsOf(p.id), fr = FR[pr.id] || { pins: [] }, pins = fr.pins, h = "";
    h += '<div class="sy"><header class="sy-top"><div class="sy-bars fam" aria-hidden="true">' + p.families.map(function (fm) {
      var n = fm.props.length, seen = fm.props.filter(function (x) { return collected[x.id]; }).length;
      return '<i style="flex:' + n + '" class="' + (fm === f ? "cur" : "") + '" data-n="' + n + '"><b style="width:' + (100 * seen / n).toFixed(1) + '%"></b></i>'; }).join("") + "</div>";
    h += '<div class="sy-hd"><span class="sy-zone"><b>' + p.num + "</b>" + esc(p.short) + '</span><span class="sy-n">' + (e.k + 1) + "/" + list.length + '</span><a class="sy-x" href="#mission" aria-label="Retour à la carte">✕</a></div></header>';
    h += '<div class="sy-scroll" id="sy-scroll"><figure class="sy-fig"><div class="sy-kb"><img class="sy-lo" src="media/f/' + pr.id + '-t.jpg" alt=""><img class="sy-hi" src="media/f/' + pr.id + '.jpg" alt="Illustration : ' + esc(pr.title) + '" decoding="async">';
    h += pins.map(function (pn, k) { return '<button class="pin" type="button" data-k="' + k + '" data-x="' + pn.x + '" data-y="' + pn.y + '" style="--d:' + (0.45 + k * 0.32).toFixed(2) + 's"><i></i><span>' + esc(pn.w) + "</span></button>"; }).join("");
    h += '</div><figcaption>Illustration conceptuelle</figcaption></figure><div class="sy-txt">';
    h += '<p class="sy-k">' + esc(pr.kicker) + " · " + esc(f.title) + '</p><h2 class="sy-t" tabindex="-1">' + esc(pr.title) + "</h2>";
    var single = pr.actions.length === 1 && norm(pr.actions[0]).indexOf(norm(pr.title).slice(0, 12)) === 0;
    if (single && pins.length && !(pr.actions[0].length > pr.title.length + 2)) h += '<p class="sy-words">' + pins.map(function (pn, k) { return '<mark class="kw" data-k="' + k + '">' + esc(pn.w) + "</mark>"; }).join(" ") + "</p>";
    if (!single || pr.actions[0].length > pr.title.length + 2) h += '<ol class="sy-acts">' + pr.actions.map(function (a, k) { return "<li>" + markWords(a, pins, k) + "</li>"; }).join("") + "</ol>";
    if (pr.list) h += '<p class="sy-x2"><b>' + esc(pr.list.title) + "</b> " + pr.list.items.map(esc).join(" · ") + "</p>";
    if (f.id === "clubs" && f.note) h += '<p class="sy-x2">' + esc(f.note) + "</p>";
    if (pr.objective) h += '<p class="sy-x2"><b>Objectif</b> ' + esc(pr.objective) + "</p>";
    if (pr.rhythm) h += '<p class="sy-x2"><b>Rythme</b> ' + esc(pr.rhythm) + "</p>";
    var conds = (pr.conditions || []).slice(); if (f.condition) conds.push(f.condition);
    conds.forEach(function (c) { h += '<p class="sy-x2 cond"><b>Condition</b> ' + esc(c) + "</p>"; });
    if (pr.actors && pr.actors.length) h += '<p class="sy-x2"><b>Avec</b> ' + pr.actors.map(esc).join(" · ") + "</p>";
    h += '<p class="sy-legal">' + chips(pr.nature) + " Ce que le programme annonce, pas une réalisation.</p></div></div>";
    var pv = ALL[i - 1], nx = ALL[i + 1], last = !nx || nx.p !== p;
    h += '<nav class="sy-nav">' + (pv ? '<a class="sy-prev" href="#' + pv.hash + '" aria-label="Précédent">‹</a>' : '<span class="sy-prev" aria-hidden="true"></span>') +
      '<a class="sy-next" href="' + (nx ? "#" + nx.hash : "#serment") + '">' + (last ? (nx ? "Zone " + nx.p.num + " ›" : "Le serment ›") : "Suivant ›") + "</a></nav></div>";
    return h;
  }
  function placePins() {
    var fig = dos.querySelector(".sy-fig"); if (!fig) return;
    var W = fig.clientWidth, H = fig.clientHeight, S = Math.max(W, H), x0 = (W - S) / 2, y0 = (H - S) / 2;
    $$(".pin", fig).forEach(function (b) {
      var x = x0 + (+b.dataset.x) * S, y = y0 + (+b.dataset.y) * S, ok = x > 10 && x < W - 10 && y > 10 && y < H - 10;
      b.style.left = x + "px"; b.style.top = y + "px"; b.hidden = !ok;
      b.classList.toggle("flip", x > W * 0.6); b.classList.remove("dot");
    });
    var boxes = []; // étiquettes qui se chevauchent : on garde le point, l'étiquette s'affiche au toucher
    $$(".pin:not([hidden]) span", fig).forEach(function (sp) {
      var b = sp.parentNode, x = parseFloat(b.style.left), y = parseFloat(b.style.top), w = sp.offsetWidth + 20, hh = sp.offsetHeight;
      var r = b.classList.contains("flip") ? { left: x - w, right: x, top: y - hh / 2, bottom: y + hh / 2 } : { left: x, right: x + w, top: y - hh / 2, bottom: y + hh / 2 }, hit = boxes.some(function (o) { return r.left < o.right + 4 && r.right > o.left - 4 && r.top < o.bottom + 3 && r.bottom > o.top - 3; });
      if (hit) sp.parentNode.classList.add("dot"); else boxes.push(r);
    });
  }
  window.addEventListener("resize", placePins);
  function openStory(i) {
    var e = ALL[i], was = dos.classList.contains("open"), my = seq; dos.classList.remove("cover");
    dos.innerHTML = storyHTML(i);
    dos.classList.remove("go"); dos.classList.add("open"); dos.removeAttribute("inert"); body.classList.add("dossier-open");
    if (!was) Snd.play("open", { vol: 0.5 }); else Snd.play("whoosh", { vol: 0.35 });
    placePins();
    var img = dos.querySelector(".sy-hi"), fig0 = dos.querySelector(".sy-fig"), tries = 0;
    function ready() { fig0.classList.add("ld"); placePins(); Depth.mount(e.pr.id, dos.querySelector(".sy-kb"), img); }
    if (img) {
      img.addEventListener("load", ready);
      img.addEventListener("error", function () { if (tries++ < 2) setTimeout(function () { img.src = "media/f/" + e.pr.id + ".jpg?r=" + tries; }, 400 * tries); else fig0.classList.add("lo-only"); });
      if (img.complete && img.naturalWidth) ready();
    }
    var nx = ALL[i + 1]; if (nx) { var pre = new Image(); pre.src = "media/f/" + nx.pr.id + ".jpg"; } // la suivante est déjà là
    fig0.addEventListener("click", function (ev) { // toucher à droite : suivant, à gauche : précédent
      if (ev.target.closest(".pin")) return;
      var r = fig0.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, a = x > 0.62 ? dos.querySelector(".sy-next") : x < 0.3 ? dos.querySelector("a.sy-prev") : null;
      if (a) location.hash = a.getAttribute("href");
    });
    requestAnimationFrame(function () { requestAnimationFrame(function () { dos.classList.add("go"); }); });
    setTimeout(function () { if (dos.classList.contains("open")) dos.classList.add("go"); }, 160); // même si l'onglet ne dessine pas
    $$(".pin", dos).forEach(function (b, k) { later(function () { Snd.play("tick"); }, 450 + k * 320); });
    var t = dos.querySelector(".sy-t"); setTimeout(function () { if (t) t.focus({ preventScroll: true }); }, 60);
    function flash(k) {
      $$('[data-k="' + k + '"]', dos).forEach(function (el) { el.classList.remove("hit"); void el.offsetWidth; el.classList.add("hit"); });
      Snd.play("tap");
    }
    $$(".pin, .kw", dos).forEach(function (el) { el.addEventListener("click", function () {
      var pn = dos.querySelector('.pin[data-k="' + el.dataset.k + '"]');
      $$(".pin.show", dos).forEach(function (o) { if (o !== pn) o.classList.remove("show"); });
      if (pn) pn.classList.add("show");
      flash(el.dataset.k);
    }); });
    later(function () { if (my === seq) collect(e); }, 1300);
  }
  function closeDossier() {
    Depth.unmount(); dos.classList.remove("cover");
    if (!dos.classList.contains("open")) return;
    dos.classList.remove("open", "go"); dos.setAttribute("inert", ""); body.classList.remove("dossier-open");
    setTimeout(function () { if (!dos.classList.contains("open")) dos.innerHTML = ""; }, 400);
  }
  function runCounters(root) {
    var els = $$("[data-n]", root); if (!els.length) return;
    if (reduced) { els.forEach(function (el) { el.textContent = el.dataset.n; }); return; }
    var t0 = performance.now();
    (function tick(now) { var k = Math.min(1, (now - t0) / 1000), e = 1 - Math.pow(1 - k, 3); els.forEach(function (el) { el.textContent = Math.round(+el.dataset.n * e); }); if (k < 1) requestAnimationFrame(tick); })(t0);
  }

  /* ---------- inclinaison : gyroscope, souris, sinon léger mouvement automatique ---------- */
  var Tilt = { x: 0, y: 0, sx: 0, sy: 0, src: "auto", last: 0, base: null, asked: false };
  function onOri(ev) {
    if (ev.gamma == null) return;
    var a = (screen.orientation && screen.orientation.angle) || window.orientation || 0, gx, gy;
    if (a === 90) { gx = ev.beta; gy = -ev.gamma; } else if (a === -90 || a === 270) { gx = -ev.beta; gy = ev.gamma; } else { gx = ev.gamma; gy = ev.beta; }
    if (Tilt.base == null) Tilt.base = gy; Tilt.base += (gy - Tilt.base) * 0.004; // s'adapte à la façon de tenir le téléphone
    Tilt.x = Math.max(-1, Math.min(1, gx / 22)); Tilt.y = Math.max(-1, Math.min(1, (gy - Tilt.base) / 22)); Tilt.src = "gyro"; Tilt.last = performance.now();
  }
  window.addEventListener("deviceorientation", onOri);
  function askMotion() { // iPhone : autorisation demandée une seule fois, au toucher de « C'est parti »
    if (Tilt.asked) return; Tilt.asked = true;
    var DO = window.DeviceOrientationEvent;
    if (DO && typeof DO.requestPermission === "function") DO.requestPermission().catch(function () {});
  }
  window.addEventListener("pointermove", function (ev) {
    if (ev.pointerType !== "mouse" || Tilt.src === "gyro") return;
    Tilt.x = (ev.clientX / innerWidth) * 2 - 1; Tilt.y = (ev.clientY / innerHeight) * 2 - 1; Tilt.src = "mouse"; Tilt.last = performance.now();
  }, { passive: true });
  requestAnimationFrame(function loop(now) {
    if (!reduced) {
      if (now - Tilt.last > 2500) { var t = now / 1000; Tilt.x = Math.sin(t * 0.55) * 0.45; Tilt.y = Math.sin(t * 0.37 + 1) * 0.3; Tilt.src = "auto"; }
      Tilt.sx += (Tilt.x - Tilt.sx) * 0.08; Tilt.sy += (Tilt.y - Tilt.sy) * 0.08;
      if (world && !document.hidden) world.setTilt(Tilt.sx, Tilt.sy);
      if (!gate.hidden) { gate.style.setProperty("--tx", Tilt.sx.toFixed(3)); gate.style.setProperty("--ty", Tilt.sy.toFixed(3)); }
      Depth.draw(Tilt.sx, Tilt.sy);
    }
    requestAnimationFrame(loop);
  });

  /* relief : l'illustration bouge en profondeur (carte de profondeur), les repères suivent leur plan */
  var Depth = {
    gl: null, cv: null, ok: false, id: null, zs: null, prog: null, u: {},
    init: function () {
      if (this.gl !== null) return !!this.gl;
      try {
        var cv = this.cv = document.createElement("canvas"); cv.className = "sy-depth"; cv.setAttribute("aria-hidden", "true");
        var gl = cv.getContext("webgl", { alpha: false, antialias: false, premultipliedAlpha: false }); if (!gl) { this.gl = false; return false; }
        var vs = "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
        var fs = "precision mediump float;varying vec2 v;uniform sampler2D c,d;uniform vec2 t,sc;void main(){vec2 uv=(v-.5)*sc+.5;vec2 o=t*.032;float z=texture2D(d,uv).r;vec2 u2=uv+o*(z-.5);z=texture2D(d,u2).r;u2=uv+o*(z-.5);z=texture2D(d,u2).r;u2=uv+o*(z-.5);gl_FragColor=texture2D(c,clamp(u2,.001,.999));}";
        function sh(type, src) { var o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
        var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
        var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        this.u = { t: gl.getUniformLocation(pr, "t"), sc: gl.getUniformLocation(pr, "sc") };
        gl.uniform1i(gl.getUniformLocation(pr, "c"), 0); gl.uniform1i(gl.getUniformLocation(pr, "d"), 1);
        this.tex = [0, 1].map(function () { var x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return x; });
        this.gl = gl; return true;
      } catch (err) { this.gl = false; return false; }
    },
    mount: function (id, kb, img) {
      if (reduced || !kb || !this.init()) return;
      var self = this, gl = this.gl, dimg = new Image(); this.ok = false; this.id = id; this.zs = null;
      dimg.onload = function () {
        if (self.id !== id || !kb.isConnected) return;
        try {
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, self.tex[0]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
          gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, self.tex[1]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, dimg);
          var c2 = document.createElement("canvas"); c2.width = c2.height = 64; var x2 = c2.getContext("2d"); x2.drawImage(dimg, 0, 0, 64, 64); self.zs = x2.getImageData(0, 0, 64, 64).data;
        } catch (err) { self.ok = false; return; } // image d'une autre origine : on garde l'image fixe
        kb.appendChild(self.cv); self.ok = true; self.size(); kb.parentNode.classList.add("deep");
      };
      dimg.src = "media/d/" + id + ".jpg";
    },
    unmount: function () { this.ok = false; this.id = null; if (this.cv && this.cv.parentNode) { this.cv.parentNode.parentNode.classList.remove("deep"); this.cv.parentNode.removeChild(this.cv); } },
    size: function () {
      if (!this.ok) return; var r = this.cv.parentNode.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      this.W = this.cv.parentNode.clientWidth; this.H = this.cv.parentNode.clientHeight;
      this.cv.width = Math.round(this.W * dpr); this.cv.height = Math.round(this.H * dpr); this.gl.viewport(0, 0, this.cv.width, this.cv.height);
      var S = Math.max(this.W, this.H); this.gl.uniform2f(this.u.sc, this.W / S, this.H / S); this.S = S;
    },
    draw: function (x, y) {
      if (!this.ok || !this.cv.isConnected) return;
      if (this.cv.parentNode.clientWidth !== this.W || this.cv.parentNode.clientHeight !== this.H) this.size();
      var gl = this.gl; gl.uniform2f(this.u.t, x, y); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      var zs = this.zs, S = this.S, o = 0.032;
      if (zs) $$(".pin", dos).forEach(function (b) {
        var px = Math.max(0, Math.min(63, Math.round(+b.dataset.x * 63))), py = Math.max(0, Math.min(63, Math.round(+b.dataset.y * 63))), z = zs[(py * 64 + px) * 4] / 255 - 0.5;
        b.style.translate = (-x * o * z * S).toFixed(1) + "px " + (-y * o * z * S).toFixed(1) + "px";
      });
    }
  };

  /* ---------- ouverture : une phrase, et on joue ---------- */
  function start(withSound) {
    if (withSound) askMotion();
    Snd.set(withSound);
    gate.classList.add("out"); setTimeout(function () { gate.hidden = true; }, 700);
    if (world) world.startBuild();
    body.classList.add("hud-on");
    route();
    if (!store.get("u-briefed") && !reduced) {
      var sub = $("#subtitle");
      setTimeout(function () { sub.textContent = "Votre voix compte ! Un pour tous, tous pour l’UNION !"; sub.classList.add("in"); Snd.voice("narr-3", 0); Snd.play("impact", { vol: 0.5 }); }, 900);
      setTimeout(function () { sub.classList.remove("in"); }, 5000);
    }
    store.set("u-briefed", "1");
    setTimeout(function () { $("#objective").classList.add("pulse"); }, 1500);
    if (!store.get("u-hint") && world && !reduced) setTimeout(function () { if (last.view === "map") $("#hint").classList.add("in"); }, 5600);
  }

  /* ================= routage (hash simple : #quotidien, #quotidien-restaurant, #serment…) ================= */
  function parse() {
    var h = decodeURIComponent((location.hash || "").slice(1));
    if (!h || h === "mission") return { view: "map" };
    if (/^[sfp]-/.test(h)) return { view: "doc", anchor: h };
    if (h === "programme" || h === "journal" || h === "serment" || h === "fin") return { view: h };
    var i = h.indexOf("-"), pid = i < 0 ? h : h.slice(0, i), rest = i < 0 ? "" : h.slice(i + 1), p = pillarOf(pid);
    if (!p) return { view: "map" };
    var e = entryOf(h);
    return e >= 0 ? { view: "frag", pillar: p, idx: e } : { view: "zone", pillar: p };
  }
  var last = { view: null }, covered = {};
  var NAMING = { // ce que l'étudiant vit sans l'avoir formulé — puis la devise du programme
    quotidien: ["Le menu qui tourne en rond.", "Le couloir qu’on traverse sans le voir.", "Le retrait d’argent toujours trop loin."],
    avenir: ["Des cours, un diplôme…", "et personne pour vous ouvrir la porte."],
    ecole: ["Une école qu’on traverse", "sans vraiment la vivre."]
  };
  function zoneCover(p, first) {
    var my = seq, lines = NAMING[p.id] || [];
    if (world) world.focus(p.id, "none");
    body.classList.add("in-zone");
    dos.innerHTML = '<div class="zc" role="button" tabindex="0" aria-label="Commencer la zone ' + p.num + '"><p class="zc-k">Zone ' + p.num + " · " + esc(p.short) + '</p><p class="zc-n">' + lines.map(function (l, k) { return '<span style="--i:' + k + '">' + esc(l) + "</span>"; }).join("") + '</p><p class="zc-m">' + esc(p.motto) + '</p><p class="zc-go"><i></i>' + propsOf(p.id).length + " engagements · touchez pour entrer</p></div>";
    dos.classList.remove("go"); dos.classList.add("open", "cover"); dos.removeAttribute("inert"); body.classList.add("dossier-open");
    requestAnimationFrame(function () { requestAnimationFrame(function () { dos.classList.add("go"); }); });
    Snd.play("whoosh", { vol: 0.4 });
    lines.forEach(function (l, k) { later(function () { Snd.play("tick"); }, 250 + k * 520); });
    var tm = 450 + lines.length * 520;
    later(function () { Snd.play("reveal", { vol: 0.7 }); }, tm);
    function go() { if (my !== seq) return; dos.classList.remove("cover"); location.replace("#" + first.hash); }
    later(go, tm + 2300);
    var zc = dos.querySelector(".zc"); zc.addEventListener("click", go); zc.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") go(); });
    document.title = p.short + " — Mission UNION";
  }
  function route() {
    if (!body.classList.contains("hud-on")) return;
    var r = parse(); seq++;
    if (r.view !== "doc" && r.view !== "programme") { body.classList.remove("mode-doc"); if (world) world.setPaused(false); }
    if (r.view !== "journal") closeJournal();
    if (r.view !== "frag") closeDossier();
    if (r.view !== "fin" && world && world.finale) world.finale(false);
    if (r.view !== "map") $("#hint").classList.remove("in");
    if (r.view !== "serment" && r.view !== "fin") { body.classList.remove("in-oath"); $("#oath").classList.remove("go", "fin"); }
    body.classList.toggle("in-zone", r.view === "frag");

    if (r.view === "map") {
      if (world) world.overview("none");
      document.title = "Mission UNION — Votre voix, notre mission";
    } else if (r.view === "zone") { // une zone s'ouvre en nommant ce qu'on vit, puis sa devise ; ensuite la première proposition non vue
      var list = propsOf(r.pillar.id), first = list.filter(function (x) { return !collected[x.pr.id]; })[0] || list[0];
      if (reduced || covered[r.pillar.id]) { location.replace("#" + first.hash); return; }
      covered[r.pillar.id] = 1; zoneCover(r.pillar, first);
    } else if (r.view === "frag") {
      var e = ALL[r.idx];
      if (world) world.focus(e.p.id, "none");
      openStory(r.idx);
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
    $$(".o-steps li", o).forEach(function (li, i) { later(function () { Snd.play("stamp", { vol: 0.6, rate: 0.9 + i * 0.05 }); }, 700 + i * 150); });
    document.title = "Le serment — Mission UNION";
  }
  function finale() {
    oathDone = true; saveQuest();
    if (world) { if (world.finale) world.finale(true); else world.method("none"); }
    body.classList.add("in-oath");
    var t = total(), N = ALL.length, full = t === N;
    var h = '<p class="fin-cap" aria-hidden="true"><b>33</b> engagements <i>→</i> <b>1</b> UNION</p><div class="fin-in">' + emblem("fin-em", "finem") +
      '<span class="o-k">' + (full ? "Mission accomplie" : "Mission scellée") + "</span>" +
      '<p class="fin-t">' + esc(D.meta.slogan) + "</p>" +
      '<div class="fin-stats"><div><b data-n="' + t + '">0</b><span>engagements vus sur ' + N + '</span></div><div><b data-n="' + zonesDone() + '">0</b><span>zones terminées sur 3</span></div><div><b>✦</b><span>serment prêté</span></div></div>' +
      (full ? "" : '<p class="fin-more">Il reste ' + (N - t) + " engagement" + (N - t > 1 ? "s" : "") + ' à découvrir dans le <a href="#journal">journal</a>.</p>') +
      '<p class="fin-u">33 engagements. Une seule voix : la vôtre, avec la nôtre.</p>' +
      '<p class="fin-m">' + esc(D.meta.motto.join(" · ")) + " · Un pour tous, tous pour l’UNION</p>" +
      '<div class="o-cta"><a class="btn voice" href="https://votez-abba-président.com/" target="_blank" rel="noopener"><b>Votre voix compte</b><span>Classez vos priorités pour l’ESMT</span></a><a class="btn ghost" href="#programme">Lire le programme complet</a><button class="btn ghost" type="button" id="share">Partager la mission</button><a class="btn ghost" href="#mission">Revenir à la carte</a></div></div>';
    var o = $("#oath"); o.innerHTML = h; o.classList.remove("go"); void o.offsetWidth; o.classList.add("go", "fin");
    Snd.play("travel", { vol: 0.7 }); later(function () { Snd.play("seal"); }, 2300); later(function () { Snd.play("complete"); runCounters(o); }, reduced ? 0 : 4300);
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
    var h = '<div class="jn-in"><header class="jn-head"><div><span class="o-k">Journal de mission</span><b>' + total() + " / " + ALL.length + ' engagements vus</b></div><a class="jn-x" href="#mission" aria-label="Fermer le journal">✕</a></header>' +
      '<label class="jn-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg><input id="q" type="search" placeholder="Restaurant, stage, sport, logement…" autocomplete="off" aria-label="Chercher une proposition"></label>' +
      '<ul class="jn-results" id="results" aria-live="polite"></ul><div id="jn-list">';
    D.pillars.forEach(function (p) {
      h += '<section class="jn-zone"><a class="jn-zh" href="#' + p.id + '"><span class="jn-num">' + p.num + "</span><span><small>Zone " + p.num + "</small>" + esc(p.title) + "</span><em>" + nDone(p.id) + "/" + propsOf(p.id).length + "</em></a><ol>";
      propsOf(p.id).forEach(function (e) { h += '<li class="' + (collected[e.pr.id] ? "done" : "") + '"><a href="#' + e.hash + '"><img src="media/f/' + e.pr.id + '-t.jpg" alt="" loading="lazy"><span>' + esc(e.pr.title) + "</span></a></li>"; });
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
      : '<li class="none">Aucun engagement ne correspond. Essayez « stage », « sport », « restaurant ».</li>';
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
    if (e.key === "Escape" && (dos.classList.contains("open") || journal.classList.contains("open"))) location.hash = "mission";
    if (dos.classList.contains("open") && !/input/i.test(document.activeElement.tagName)) {
      var a = e.key === "ArrowRight" ? dos.querySelector(".sy-next") : e.key === "ArrowLeft" ? dos.querySelector("a.sy-prev") : null;
      if (a) location.hash = a.getAttribute("href");
    }
  });
  (function () { // balayer le dossier pour changer de fragment
    var x0 = null, y0 = null;
    dos.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    dos.addEventListener("touchend", function (e) {
      if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) { var a = dos.querySelector(dx < 0 ? ".sy-next" : "a.sy-prev"); if (a) location.hash = a.getAttribute("href"); }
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
    import("./tree.js").then(function (mod) {
      try {
        var models = {}, frags = {};
        if (!conn.saveData) D.pillars.forEach(function (p) { if (MEDIA[p.id] && MEDIA[p.id].model) models[p.id] = MEDIA[p.id].model; });
        D.pillars.forEach(function (p) { frags[p.id] = propsOf(p.id).map(function (e) { return e.pr.id; }); });
        var fams = {}; D.pillars.forEach(function (p) { fams[p.id] = p.families.map(function (f) { return f.props.map(function (pr) { return pr.id; }); }); });
        var dt = location.search.match(/[?&]t=([\d.]+)/);
        world = mod.createWorld($("#world"), {
          low: low, reduced: reduced, models: models, fragments: frags, families: fams, steps: D.method.steps.map(function (s) { return s.id; }),
          onBeat: function (b) { // la pousse en rythme : graine, tronc, branches, fruits, étoile
            if (b === "trunk") Snd.play("impact", { vol: 0.55 }); else if (b === "branches") Snd.play("travel", { vol: 0.6 });
            else if (b === "fruits") for (var k = 0; k < 6; k++) Snd.play("reveal", { delay: k * 0.11, vol: 0.5, rate: 1 + k * 0.06 });
            else if (b === "crown") Snd.play("collect", { vol: 0.7 });
          },
          holdBuild: !body.classList.contains("hud-on") && !reduced,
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
  $("#world").addEventListener("pointerdown", function () { var h = $("#hint"); if (h.classList.contains("in")) { h.classList.remove("in"); store.set("u-hint", "1"); } });
  var resume = total() > 0 || store.get("u-briefed") === "1";
  var deep = location.hash.length > 1 && !/^#(mission)?$/.test(location.hash);
  if (resume) $("#gate-go").innerHTML = "<b>On reprend !</b><span>" + total() + " / " + ALL.length + " engagements vus</span>";
  if (deep) { var r0 = parse(); if (r0.view === "frag") $("#gate-sub").textContent = ALL[r0.idx].pr.title; }
  $("#gate-go").addEventListener("click", function () { gate.classList.add("wave"); start(true); });
  $("#gate-read").addEventListener("click", function () { start(false); location.hash = "programme"; });
  if (/[?&]autostart\b/.test(location.search)) start(false); // tests
  startWorld();
})();
