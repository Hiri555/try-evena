/* UNION — présentation rapide : navigation (toucher, glisser, clavier, télécommande), fiches, sommaire, mode stand. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var body = document.body, slides = $$(".sl"), bars = $$(".bars i"), N = slides.length, cur = -1;
  var PROPS = (window.UNION_DECK || {}).props || {};
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var esc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var byId = {}; slides.forEach(function (s, i) { byId[s.id.slice(2)] = i; });

  /* ---------- aller à une diapo ---------- */
  function go(i, fromHash) {
    i = Math.max(0, Math.min(N - 1, i)); if (i === cur) return;
    var prev = slides[cur];
    slides.forEach(function (s, k) {
      s.classList.toggle("on", k === i); s.classList.toggle("past", k < i);
      if (k === i) { s.removeAttribute("inert"); s.removeAttribute("aria-hidden"); } else { s.setAttribute("inert", ""); s.setAttribute("aria-hidden", "true"); }
    });
    bars.forEach(function (b, k) { b.classList.toggle("done", k < i); b.classList.toggle("cur", k === i); });
    if (prev) { leave(prev); }
    cur = i; enter(slides[i]);
    $("#ch-i").textContent = i + 1;
    $("#b-prev").disabled = i === 0; $("#b-next").disabled = i === N - 1;
    if (!fromHash) history.replaceState(null, "", "#" + slides[i].id.slice(2));
    document.title = slides[i].getAttribute("data-title") + " — UNION, le programme";
    if (auto) arm();
  }
  function next() { if (cur < N - 1) go(cur + 1); else if (auto) go(0); }
  function prevS() { go(cur - 1); }

  function enter(s) {
    s.scrollTop = 0;
    // le texte qui apparaît : les compteurs défilent jusqu'à leur valeur
    $$("[data-count]", s).forEach(function (el, k) {
      var n = +el.getAttribute("data-count"); if (reduced || !n) { el.textContent = n; return; }
      el.textContent = "0"; var t0 = 0, dur = n > 9 ? 1300 : 800, delay = 350 + k * 120;
      setTimeout(function () { requestAnimationFrame(function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1 && s.classList.contains("on")) requestAnimationFrame(step); else el.textContent = n; }); }, delay);
    });
    var v = $("video", s);
    if (v && !reduced && !saveData) {
      if (!v.src) v.src = v.getAttribute("data-src");
      v.onplaying = function () { v.classList.add("play"); };
      var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
    }
    // précharge la diapo suivante (images des cartes)
    var nx = slides[cur + 1]; if (nx && !nx._pre) { nx._pre = 1; $$(".pl-bg img", nx).forEach(function (im) { im.loading = "eager"; }); }
  }
  function leave(s) { var v = $("video", s); if (v && !v.paused) v.pause(); }

  /* ---------- clavier et télécommandes de présentation ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (!$("#sh").hidden) { if (e.key === "Escape") closeSheet(); return; }
    if (!$("#ov").hidden) { if (e.key === "Escape" || e.key === "o" || e.key === "O") toggleOv(false); return; }
    var k = e.key, tag = (e.target.tagName || "").toLowerCase();
    if (k === "ArrowRight" || k === "ArrowDown" || k === "PageDown" || (k === " " && tag !== "button" && tag !== "a")) { e.preventDefault(); next(); }
    else if (k === "ArrowLeft" || k === "ArrowUp" || k === "PageUp" || k === "Backspace") { e.preventDefault(); prevS(); }
    else if (k === "Home") go(0); else if (k === "End") go(N - 1);
    else if (k === "o" || k === "O" || k === "Escape") toggleOv(k !== "Escape" ? true : false);
    else if (k === "f" || k === "F") fs();
    else if (k === "a" || k === "A") setAuto(!auto);
  });

  /* ---------- toucher : côté droit = suivante, côté gauche = précédente ; glisser ---------- */
  var deck = $("#deck"), sx = 0, sy = 0, st = 0, down = false;
  deck.addEventListener("pointerdown", function (e) { if (e.button) return; down = true; sx = e.clientX; sy = e.clientY; st = Date.now(); });
  deck.addEventListener("pointerup", function (e) {
    if (!down) return; down = false;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) { userNav(); return dx < 0 ? next() : prevS(); }
    if (Math.abs(dx) > 8 || Math.abs(dy) > 8 || Date.now() - st > 600) return; // c'était un défilement ou un appui long
    if (e.target.closest("a, button, input, video, .cv-v")) return;
    if (getSelection && String(getSelection())) return;
    userNav(); (e.clientX < innerWidth * 0.3) ? prevS() : next();
  });
  deck.addEventListener("pointercancel", function () { down = false; });
  $("#b-next").addEventListener("click", function () { userNav(); next(); });
  $("#b-prev").addEventListener("click", function () { userNav(); prevS(); });

  /* ---------- liens internes (data-go) ---------- */
  document.addEventListener("click", function (e) {
    var g = e.target.closest("[data-go]"); if (!g) return; e.preventDefault();
    var v = g.getAttribute("data-go"), i = /^\d+$/.test(v) ? +v : byId[v];
    toggleOv(false); if (i != null) { userNav(); go(i); }
  });

  /* ---------- fiche d'un engagement ---------- */
  var lastFocus = null;
  document.addEventListener("click", function (e) { var c = e.target.closest(".cd[data-prop]"); if (c) openSheet(c.getAttribute("data-prop"), c); });
  function openSheet(id, from) {
    var p = PROPS[id]; if (!p) return; lastFocus = from;
    $("#sh-img").style.backgroundImage = "url(../media/f/" + id + ".jpg)";
    var h = '<p class="k">' + esc(p.p) + " · " + esc(p.f) + "</p>" + '<h3 id="sh-t">' + esc(p.t) + "</h3>";
    if (p.o) h += '<p class="ob">' + esc(p.o) + "</p>";
    if (p.a.length) h += "<ol>" + p.a.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ol>";
    if (p.l) h += '<p class="row"><b>' + esc(p.l.title) + "</b></p><div class=\"tags\">" + p.l.items.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>";
    if (p.r) h += '<p class="row"><b>Rythme</b>' + esc(p.r) + "</p>";
    if (p.w.length) h += '<p class="row"><b>Avec</b>' + esc(p.w.join(" · ")) + "</p>";
    if (p.c.length) h += '<p class="row"><b>Condition</b>' + esc(p.c.join(" ")) + "</p>";
    if (p.n.length) h += '<div class="tags">' + p.n.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>";
    h += '<p class="fine">Ce que le programme annonce, pas une réalisation. Illustration conceptuelle.</p>';
    $("#sh-tx").innerHTML = h; $("#sh").hidden = false; $("#sh-x").focus(); pauseAuto(true);
  }
  function closeSheet() { $("#sh").hidden = true; if (lastFocus) lastFocus.focus({ preventScroll: true }); pauseAuto(false); }
  $("#sh-x").addEventListener("click", closeSheet);
  $("#sh").addEventListener("click", function (e) { if (e.target === this) closeSheet(); });

  /* ---------- sommaire ---------- */
  function toggleOv(on) {
    var ov = $("#ov"); if (on === undefined) on = ov.hidden; if (on === !ov.hidden) return;
    ov.hidden = !on; body.classList.toggle("ov-open", on); pauseAuto(on);
    if (on) { $$(".ov-c", ov).forEach(function (c, k) { c.style.setProperty("--k", k); c.classList.toggle("cur", k === cur); }); var c = $$(".ov-c", ov)[cur]; c && c.focus({ preventScroll: true }); c && c.scrollIntoView({ block: "center" }); }
    else $("#b-grid").focus({ preventScroll: true });
  }
  $("#b-grid").addEventListener("click", function () { toggleOv(true); });
  $("#ov-x").addEventListener("click", function () { toggleOv(false); });

  /* ---------- plein écran (pour projeter) ---------- */
  var root = document.documentElement, canFs = !!(root.requestFullscreen || root.webkitRequestFullscreen);
  if (!canFs) $("#b-fs").hidden = true;
  function fs() {
    if (!canFs) return;
    if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
  }
  $("#b-fs").addEventListener("click", fs);

  /* ---------- mode stand : la présentation défile seule, en boucle ---------- */
  var auto = false, timer = 0, held = false;
  function dur() { var s = slides[cur]; return s.classList.contains("fam") ? 6000 + $$(".cd", s).length * 600 : s.classList.contains("method") ? 11000 : s.classList.contains("quote") ? 8000 : 7000; }
  function arm() { clearTimeout(timer); if (!auto || held) return; var d = dur(); body.style.setProperty("--auto", d + "ms"); var b = bars[cur]; if (b) { b.classList.remove("cur"); void b.offsetWidth; b.classList.add("cur"); } timer = setTimeout(next, d); }
  function setAuto(on) { auto = on; body.classList.toggle("auto", on); $("#b-play").setAttribute("aria-pressed", on); toast(on ? "Mode stand : défilement automatique" : "Mode stand arrêté"); arm(); }
  function pauseAuto(p) { held = p; if (p) clearTimeout(timer); else arm(); }
  function userNav() { /* une action à la main relance simplement le minuteur */ }
  $("#b-play").addEventListener("click", function () { setAuto(!auto); });
  document.addEventListener("visibilitychange", function () { pauseAuto(document.hidden); });

  /* ---------- partager ---------- */
  var tt = 0;
  function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("in"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("in"); }, 2200); }
  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-share]")) return;
    var url = location.href.split("#")[0], data = { title: "Le programme UNION", text: "Votre voix, notre mission : le programme UNION en " + N + " diapos.", url: url };
    if (navigator.share) navigator.share(data).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast("Lien copié"); }, function () { toast(url); });
    else toast(url);
  });

  /* ---------- démarrage ---------- */
  function fromHash() { var h = decodeURIComponent(location.hash.slice(1)); return byId[h] != null ? byId[h] : 0; }
  window.addEventListener("hashchange", function () { go(fromHash(), true); });
  go(fromHash(), true);
  if (/[?&]stand\b/.test(location.search)) setAuto(true);
})();
