// Génère presentation/index.html : le programme UNION en présentation rapide (une idée par diapo).
// Tout le texte vient de data.js ; rien n'est ajouté au programme.
import fs from "node:fs"; import vm from "node:vm";

export function buildDeck(here) {
  const ctx = { window: {} }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(here + "data.js", "utf8"), ctx);
  const D = ctx.window.UNION_PROGRAM, M = D.meta;
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const count = p => p.families.reduce((n, f) => n + f.props.length, 0);
  const N = D.pillars.reduce((n, p) => n + count(p), 0);
  let uid = 0;
  const emblem = cls => { const id = "em" + (uid++); return '<svg class="' + cls + '" viewBox="0 0 100 100" aria-hidden="true"><defs>' +
    '<linearGradient id="' + id + 's" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f1f2"/><stop offset=".55" stop-color="#bdb2b4"/><stop offset="1" stop-color="#eee8e9"/></linearGradient>' +
    '<radialGradient id="' + id + 'b" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#7f1b37"/><stop offset="1" stop-color="#3e0a18"/></radialGradient></defs>' +
    '<circle cx="50" cy="50" r="47" fill="url(#' + id + 'b)" stroke="url(#' + id + 's)" stroke-width="3"/><circle cx="50" cy="50" r="40.5" fill="none" stroke="#e9e3e4" stroke-opacity=".55" stroke-width=".8"/>' +
    '<path class="em-u" fill="url(#' + id + 's)" d="M27 28H43V34H40V55A7.5 7.5 0 0 0 55 55V34H52V28H68V34H64V55A16.5 16.5 0 0 1 31 55V34H27Z"/>' +
    '<path class="em-star" fill="url(#' + id + 's)" d="M73 14l2.2 5.1 5.5.5-4.2 3.6 1.3 5.4L73 25.8l-4.8 2.8 1.3-5.4-4.2-3.6 5.5-.5z"/></svg>'; };
  const S = []; // { id, title, kind, html, pillar }
  const add = (id, title, kind, html, extra) => S.push(Object.assign({ id, title, kind, html }, extra || {}));
  const words = (t, base) => t.split(" ").map((w, i) => '<span class="w" style="--i:' + (base + i) + '">' + esc(w) + "</span>").join(" ");

  /* 1 · couverture */
  add("ouverture", "Votre voix, notre mission.", "cover",
    '<div class="cv">' + emblem("cv-em") +
    '<p class="k a" style="--d:.5s">' + esc(M.context) + " · " + esc(M.year.replace("Année universitaire ", "")) + "</p>" +
    '<h1 class="cv-t">' + words(M.slogan, 4) + "</h1>" +
    '<p class="cv-s a" style="--d:1.5s">' + esc(M.tagline) + "</p>" +
    '<div class="cv-v a" style="--d:1.8s" aria-label="Nos valeurs : ' + esc(M.values.join(", ")) + '"><div>' + M.values.concat(M.values).map(v => "<span>" + esc(v) + "</span>").join("") + "</div></div>" +
    '<p class="cv-go a" style="--d:2.2s"><span class="t-touch">Touchez pour commencer</span><span class="t-key">Appuyez sur → pour commencer</span> <i aria-hidden="true">›</i> <small>≈ 2 min</small></p></div>');

  /* 2 · 33 en un coup d'œil */
  add("en-bref", N + " engagements, 3 piliers", "sum",
    '<div class="sm"><p class="k a" style="--d:.1s">Le programme en un coup d’œil</p>' +
    '<p class="sm-n"><b data-count="' + N + '">' + N + "</b><span>engagements</span></p>" +
    '<div class="sm-p">' + D.pillars.map((p, i) => '<a class="sm-b a" style="--d:' + (1 + i * .18) + "s;--w:" + count(p) + '" href="#' + p.id + '" data-go="' + p.id + '"><i>' + esc(p.num) + "</i><b>" + count(p) + "</b><span>" + esc(p.short) + "</span></a>").join("") + "</div>" +
    '<p class="sm-r a" style="--d:1.8s">' + esc(M.rule) + "</p></div>");

  const card = (pr, p) => '<button class="cd" type="button" data-prop="' + pr.id + '" aria-haspopup="dialog"><span class="cd-img" style="background-image:url(../media/f/' + pr.id + '-t.jpg)"></span>' +
    '<span class="cd-tx"><small>' + esc(pr.kicker || "") + "</small><b>" + esc(pr.title) + '</b></span><i class="cd-plus" aria-hidden="true">+</i></button>';

  for (const p of D.pillars) {
    const n = count(p);
    add(p.id, p.num + " · " + p.short, "pillar",
      '<div class="pl-bg" aria-hidden="true"><img src="../' + D.media[p.id].image + '" alt="" loading="lazy">' +
      (D.media[p.id].video ? '<video muted loop playsinline preload="none" poster="../' + D.media[p.id].image + '" data-src="../' + D.media[p.id].video + '"></video>' : "") + "</div>" +
      '<div class="pl"><p class="pl-num" aria-hidden="true">' + esc(p.num) + "</p>" +
      '<p class="k a" style="--d:.15s">Pilier ' + esc(p.num) + " · " + n + " engagements</p>" +
      '<h2 class="pl-t a" style="--d:.3s">' + esc(p.title) + "</h2>" +
      '<p class="pl-m a" style="--d:.65s">' + esc(p.motto) + "</p>" +
      (p.figures && p.figures.length ? '<ul class="fg">' + p.figures.map((f, i) => '<li class="a" style="--d:' + (1 + i * .12) + 's"><b data-count="' + f.n + '">' + f.n + "</b><span>" + esc(f.label) + "</span></li>").join("") + "</ul>"
        : '<ul class="chips a" style="--d:1s">' + p.lede.replace(/\.$/, "").split(" · ").map(c => "<li>" + esc(c) + "</li>").join("") + "</ul>") +
      "</div>", { pillar: p.id });
    if (p.statement) add(p.id + "-cap", p.short + " : notre parti pris", "quote",
      '<div class="qt"><p class="k a" style="--d:.1s">Pilier ' + esc(p.num) + " · " + esc(p.short) + "</p>" +
      '<blockquote class="qt-q">' + words(p.statement, 2) + "</blockquote>" +
      (p.objective ? '<p class="qt-o a" style="--d:2.2s"><span>Objectif</span>' + esc(p.objective) + "</p>" : "") + "</div>", { pillar: p.id });
    p.families.forEach((f, fi) => {
      const many = f.props.length > 6 ? " many" : f.props.length === 1 ? " one" : "";
      add(p.id + "-" + f.id, f.title, "fam",
        '<div class="fm"><header class="fm-h"><p class="k a" style="--d:.05s">' + esc(p.num) + " · " + esc(p.short) + (f.letter ? " · " + esc(f.letter) : "") + "</p>" +
        '<h2 class="fm-t a" style="--d:.15s">' + esc(f.title) + ' <sup>' + f.props.length + "</sup></h2>" +
        (f.note ? '<p class="fm-n a" style="--d:.3s">' + esc(f.note) + "</p>" : "") + "</header>" +
        '<div class="cds' + many + '" style="--n:' + f.props.length + '">' + f.props.map((pr, i) => card(pr, p).replace('class="cd"', 'class="cd a" style="--d:' + (.3 + i * .07).toFixed(2) + 's"')).join("") + "</div>" +
        (f.condition ? '<p class="fm-c a" style="--d:.9s">' + esc(f.condition) + "</p>" : "") +
        '<p class="fm-hint a" style="--d:1.2s">Touchez une carte pour le détail</p></div>', { pillar: p.id });
    });
  }

  /* méthode */
  const Me = D.method, nodes = [{ title: Me.entry.title, label: "Le point de départ", text: Me.entry.text, sym: "✦" }].concat(Me.steps.map((s, i) => ({ title: s.title, label: s.label, text: s.text, sym: i + 1 })));
  add("methode", Me.title, "method",
    '<div class="mt"><p class="k a" style="--d:.05s">La méthode · ' + esc(Me.title) + "</p>" +
    '<h2 class="mt-t"><span class="a" style="--d:.2s">' + esc(Me.headline[0]) + '</span> <em class="a" style="--d:.7s">' + esc(Me.headline[1]) + "</em></h2>" +
    '<ol class="mt-s">' + nodes.map((s, i) => '<li class="a" style="--d:' + (1.1 + i * .35).toFixed(2) + 's"><i>' + s.sym + "</i><small>" + esc(s.label) + "</small><b>" + esc(s.title) + "</b><span>" + esc(s.text) + "</span></li>").join("") + "</ol>" +
    '<p class="mt-n a" style="--d:2.6s">' + esc(Me.note) + "</p></div>");

  /* final */
  add("votre-voix", "Votre voix compte.", "end",
    '<div class="en">' + emblem("en-em") +
    '<p class="k a" style="--d:.2s">' + esc(M.motto.join(" · ")) + "</p>" +
    '<h2 class="en-t">' + words("Votre voix compte.", 2) + "</h2>" +
    '<p class="en-s a" style="--d:1s">' + N + " engagements. Une seule voix : la vôtre, avec la nôtre.</p>" +
    '<div class="en-cta a" style="--d:1.3s"><a class="bt main" href="https://votez-abba-président.com/" target="_blank" rel="noopener"><b>Classez vos priorités</b><span>La consultation UNION pour l’ESMT</span></a>' +
    '<a class="bt" href="../#mission">Explorer le programme en 3D</a><button class="bt" type="button" data-share>Partager la présentation</button></div>' +
    '<p class="en-f a" style="--d:1.6s"><a href="../#programme">Version texte intégrale</a> · <button type="button" data-go="0">Revoir depuis le début</button></p></div>');

  /* détails des cartes (pour la fiche qui s'ouvre au toucher) */
  const props = {};
  for (const p of D.pillars) for (const f of p.families) for (const pr of f.props) props[pr.id] = { p: p.num + " · " + p.short, f: f.title, k: pr.kicker, t: pr.title, a: pr.actions || [], o: pr.objective || "", r: pr.rhythm || "", c: pr.conditions || [], l: pr.list || null, n: pr.nature || [], w: pr.actors || [] };

  const slides = S.map((s, i) => '<section class="sl ' + s.kind + '" id="d-' + s.id + '" data-i="' + i + '" data-title="' + esc(s.title) + '"' + (s.pillar ? ' data-p="' + s.pillar + '"' : "") + ' aria-roledescription="diapositive" aria-label="' + (i + 1) + " sur " + S.length + " : " + esc(s.title) + '">' + s.html + "</section>").join("\n");
  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Le programme UNION en ${S.length} diapos — Votre voix, notre mission</title>
<meta name="description" content="${esc(M.tagline)} Le programme de la liste UNION (ESMT Dakar, ${esc(M.year)}) en ${S.length} diapos : ${N} engagements, 3 piliers, une méthode.">
<meta name="theme-color" content="#14040a">
<meta property="og:title" content="Le programme UNION en ${S.length} diapos">
<meta property="og:description" content="${N} engagements, 3 piliers, une méthode : porter, suivre, rendre compte.">
<meta property="og:image" content="../media/og.jpg">
<link rel="icon" href="../media/icon.svg" type="image/svg+xml">
<link rel="preload" href="../fonts/cinzel.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="deck.css">
<script>document.documentElement.className="js"</script>
</head>
<body>
<a class="skip" href="../#programme">Lire le programme en version texte</a>
<header class="ch">
  <a class="ch-b" href="../" aria-label="Retour à Mission UNION">${emblem("ch-em")}<span><b>UNION</b><small>Le programme</small></span></a>
  <div class="ch-r">
    <span class="ch-n" aria-live="polite"><b id="ch-i">1</b>/${S.length}</span>
    <button class="ic" type="button" id="b-play" aria-label="Mode stand : défilement automatique" aria-pressed="false" title="Mode stand (A)"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pl-i" d="M8 5.5v13l11-6.5z"/><path class="pa-i" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg></button>
    <button class="ic" type="button" id="b-grid" aria-label="Sommaire" title="Sommaire (O)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg></button>
    <button class="ic" type="button" id="b-fs" aria-label="Plein écran" title="Plein écran (F)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button>
  </div>
  <div class="bars" aria-hidden="true">${S.map(() => "<i><b></b></i>").join("")}</div>
</header>
<main class="deck" id="deck" aria-live="off">
${slides}
</main>
<nav class="nv" aria-label="Navigation">
  <button class="nv-b" type="button" id="b-prev" aria-label="Diapo précédente">‹</button>
  <button class="nv-b" type="button" id="b-next" aria-label="Diapo suivante">›</button>
</nav>
<div class="ov" id="ov" role="dialog" aria-modal="true" aria-label="Sommaire" hidden>
  <div class="ov-in"><header><p class="k">Sommaire</p><button class="ic" type="button" id="ov-x" aria-label="Fermer le sommaire">✕</button></header>
  <ol class="ov-g">${S.map((s, i) => '<li><button type="button" data-go="' + i + '" class="ov-c ' + s.kind + '"' + (s.pillar ? ' data-p="' + s.pillar + '"' : "") + "><i>" + String(i + 1).padStart(2, "0") + "</i><b>" + esc(s.title) + "</b></button></li>").join("")}</ol></div>
</div>
<div class="sh" id="sh" role="dialog" aria-modal="true" aria-labelledby="sh-t" hidden>
  <div class="sh-in"><button class="ic sh-x" type="button" id="sh-x" aria-label="Fermer">✕</button><div class="sh-img" id="sh-img"></div><div class="sh-tx" id="sh-tx"></div></div>
</div>
<p class="toast" id="toast" role="status"></p>
<script>window.UNION_DECK=${JSON.stringify({ props })};</script>
<script src="deck.js" defer></script>
</body>
</html>
`;
  fs.mkdirSync(here + "presentation", { recursive: true });
  fs.writeFileSync(here + "presentation/index.html", html);
  return { slides: S.length, size: html.length };
}
