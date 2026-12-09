import * as THREE from 'three';
import { createWorld, clamp01 } from './world.js';
import * as A from './audio.js';
import * as T from './tex.js';
import { ELLE, DATE, LETTRE, SIGNATURE, PHOTO, PHOTO_LETTRE, VOIX, TEXTES } from './contenu.js';

const $ = (s) => document.querySelector(s);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

const canvas = $('#scene');
const W = createWorld(canvas);
W.start();

// ── Contenu dans le DOM ──────────────────────────────────────────────────────
$('#nom').textContent = ELLE;
$('#carte-dest').textContent = 'à ' + ELLE;
$('#fin-n').textContent = ELLE;
$('#fin-s').textContent = SIGNATURE;
$('#carte-signature').textContent = SIGNATURE;
$('#dc-t').textContent = `${DATE.jour} · ${DATE.mois} · ${DATE.annee}`;
$('#polaroid-cap').textContent = `${DATE.jour} · ${DATE.mois} · ${DATE.annee}`;
$('#entrer .cta-t').textContent = TEXTES.seuil2;
$('#souffler .cta-t').textContent = TEXTES.souffler;
$('#final-t').textContent = TEXTES.voeu;
$('#rejouer .cta-t').textContent = TEXTES.rejouer;
$('.kicker').textContent = 'Une lettre à la lueur des bougies';
if (PHOTO) {
  const im = $('#polaroid-img');
  im.style.backgroundImage = `url("medias/${PHOTO}")`;
  im.querySelector('.polaroid-vide')?.remove();
} else {
  $('#polaroid').remove();   // pas de photo : on n'affiche pas de cadre vide
}

// Les textes 3D des niches suivent contenu.js
const DVAL = [DATE.jour, DATE.mois, DATE.annee];
W.dateMeshes.forEach((m, i) => {
  m.material.map?.dispose();
  m.material.map = T.label(DVAL[i], { size: DVAL[i].length > 4 ? 108 : 150, w: 512, h: 256, color: '#f4d79b' });
  m.material.needsUpdate = true;
});

// ── Écrans ───────────────────────────────────────────────────────────────────
let current = 'seuil';
function show(id) {
  document.querySelectorAll('.screen').forEach((s) => {
    if (s.id === id) { s.classList.add('on'); s.classList.remove('sortie'); }
    else if (s.classList.contains('on')) {
      s.classList.add('sortie');
      setTimeout(() => { s.classList.remove('on', 'sortie'); }, 950);
    }
  });
  current = id;
}
function hideAll() {
  document.querySelectorAll('.screen.on').forEach((s) => {
    s.classList.add('sortie');
    setTimeout(() => s.classList.remove('on', 'sortie'), 950);
  });
  current = '';
}

const hintEl = $('#hint');
let hintTimer = null;
function hint(txt, delay = 0) {
  clearTimeout(hintTimer);
  if (!txt) { hintEl.classList.remove('on'); return; }
  hintTimer = setTimeout(() => {
    hintEl.classList.remove('on');
    setTimeout(() => { hintEl.textContent = txt; hintEl.classList.add('on'); }, txt === hintEl.textContent ? 0 : 260);
  }, delay);
}

// ── Son ──────────────────────────────────────────────────────────────────────
const sonBtn = $('#son');
sonBtn.addEventListener('click', () => {
  const m = !A.isMuted();
  A.setMuted(m);
  sonBtn.classList.toggle('coupe', m);
  sonBtn.setAttribute('aria-label', m ? 'Remettre le son' : 'Couper le son');
});

// ── Parallaxe douce ──────────────────────────────────────────────────────────
window.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return;
  W.setParallax((e.clientX / innerWidth - 0.5) * 2, (e.clientY / innerHeight - 0.5) * 2);
}, { passive: true });
window.addEventListener('deviceorientation', (e) => {
  if (e.gamma == null) return;
  W.setParallax(clamp01((e.gamma + 25) / 50) * 2 - 1, clamp01((e.beta - 30) / 60) * 2 - 1);
}, { passive: true });

// ── État du récit ────────────────────────────────────────────────────────────
const S = {
  phase: 'seuil',
  matchTaken: false, matchLit: false,
  lit: [false, false, false],
  sealBroken: false, cardOut: false,
  lineIdx: 0, done: false,
};
let lastInteraction = performance.now();
const touche = () => { lastInteraction = performance.now(); };

// ── Entrée ───────────────────────────────────────────────────────────────────
$('#entrer').addEventListener('click', async () => {
  touche();
  try { await A.unlock(); sonBtn.hidden = false; } catch (e) { /* sans son, le reste continue */ }
  A.music(true, 0.14);
  A.bell(7, 0.22);
  hideAll();
  W.setCamera(0, -0.06, -0.55, 0, -0.04, 0);
  await sleep(900);
  startActeUn();
});

// ── Acte 1 : les bougies ─────────────────────────────────────────────────────
function startActeUn() {
  S.phase = 'allumette';
  pulseBox(true);
  hint(TEXTES.boite, 500);
}

let boxPulse = 0;
function pulseBox(on) { boxPulse = on ? 1 : 0; }

// halo d'invitation sur la boîte et le sceau
const hintGlow = new THREE.Sprite(new THREE.SpriteMaterial({
  map: T.glow(), color: 0xffc070, transparent: true, opacity: 0,
  blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false,
}));
hintGlow.scale.setScalar(0.85);
W.scene.add(hintGlow);

function takeMatch() {
  if (S.matchTaken) return;
  S.matchTaken = true;
  W.markMatchTaken();
  pulseBox(false);
  W.matchGrp.visible = true;
  A.paper(0.3, 0.2);
  hint(TEXTES.frotter, 260);
}

// Frottement : on suit la vitesse du pointeur au-dessus de la boîte.
let strikeEnergy = 0, attenteFrottement = null, attenteTirage = null;
function tryStrike(screenX, screenY, speed) {
  if (!S.matchTaken || S.matchLit) return;
  const b = W.toScreen(W.boxGrp.position.clone().setY(0.09));
  const d = Math.hypot(screenX - b.x, screenY - b.y);
  const near = Math.min(innerWidth, innerHeight) * 0.22;
  if (d < near) {
    strikeEnergy += speed * 0.012;
    if (speed > 6) clearTimeout(attenteFrottement);   // elle frotte : on la laisse faire
    if (strikeEnergy > 1) light0();
  } else {
    strikeEnergy *= 0.9;
  }
}
function light0() {
  if (S.matchLit) return;
  S.matchLit = true;
  W.matchFlame.ignite();
  A.matchStrike();
  setTimeout(() => A.flameCatch(), 110);
  W.burst(W.matchGrp.position.clone().add(new THREE.Vector3(0.18, 0.03, 0)), 22, 0.7, 1.2, 0.7);
  hint(TEXTES.allumer, 700);
}

function lightCandle(i) {
  if (S.lit[i] || !S.matchLit) return;
  S.lit[i] = true;
  const c = W.candles[i];
  c.lit = true;
  c.flame.ignite();
  A.flameCatch();
  A.bell(i * 2 + 2, 0.26);
  A.duckMusic(0.07, 0.15, 2.2);
  W.burst(c.grp.position.clone().setY(c.top), 14, 0.35, 0.9, 0.55);

  // révèle le texte de la niche
  const dm = W.dateMeshes[i], cm = W.capMeshes[i];
  W.tween(cm.material, 'opacity', 0.75, 1.1);
  setTimeout(() => W.tween(dm.material, 'opacity', 1, 1.5), 260);

  const reste = S.lit.filter((v) => !v).length;
  if (reste > 0) hint(TEXTES.allumerReste(reste), 900);
  else finDesBougies();
}

async function finDesBougies() {
  S.phase = 'transition';
  hint('');
  A.sparkle(6);
  await sleep(1100);
  $('#datecard').classList.add('on');
  A.bell(9, 0.3);
  await sleep(2600);
  // l'allumette s'éteint et disparaît
  W.matchFlame.snuff();
  A.blow();
  W.tween(W.matchGrp.position, 'y', -0.4, 1.2);
  await sleep(1000);
  W.matchGrp.visible = false;
  $('#datecard').classList.remove('on');
  await sleep(600);
  acteDeux();
}

// ── Acte 2 : l'enveloppe ─────────────────────────────────────────────────────
async function acteDeux() {
  S.phase = 'montee';
  W.envGrp.visible = true;
  W.envGrp.position.set(0, 0.02, 0.95);
  W.envGrp.rotation.x = -Math.PI / 2;
  A.paper(0.9, 0.3);
  // elle se soulève de la table et se tourne vers vous
  W.tween(W.envGrp.position, 'y', 0.80, 1.9);
  W.tween(W.envGrp.position, 'z', 0.42, 1.9);
  W.tween(W.envGrp.rotation, 'x', -0.14, 2.0);
  W.keyState.on = 1;
  W.setCamera(0, -0.5, -1.5, 0, -0.52, 0.5);
  await sleep(1500);
  A.bell(6, 0.2);
  await sleep(700);
  S.phase = 'sceau';
  hint(TEXTES.sceau, 100);
  touche();
}

async function breakSeal() {
  if (S.sealBroken) return;
  S.sealBroken = true;
  hint('');
  A.waxCrack();
  A.duckMusic(0.06, 0.15, 2.5);
  const p = new THREE.Vector3();
  W.sealMesh.getWorldPosition(p);
  W.burst(p, 34, 0.9, 1.0, 0.75);
  W.sealMesh.material.transparent = true;
  W.tween(W.sealMesh.scale, 'x', 1.22, 0.1);
  W.tween(W.sealMesh.scale, 'z', 1.22, 0.1);
  setTimeout(() => {
    W.tween(W.sealMesh.material, 'opacity', 0, 0.5);
    W.tween(W.sealMesh.scale, 'y', 0.2, 0.5);
    W.tween(W.sealMesh.scale, 'x', 1.5, 0.5);
    W.tween(W.sealMesh.scale, 'z', 1.5, 0.5);
  }, 130);
  await sleep(430);
  A.paper(1.0, 0.32);
  W.tween(W.flap.rotation, 'x', -2.45, 1.4);
  await sleep(1050);
  W.cardGrp.visible = true;
  S.phase = 'tirer';
  hint(TEXTES.tirer, 250);
  touche();
}

let pulling = false, pullStart = 0, pullBase = 0;
async function pullCard(instant = false) {
  if (S.cardOut) return;
  S.cardOut = true;
  pulling = false;
  hint('');
  A.paper(1.6, 0.36);
  W.tween(W.cardTitle.material, 'opacity', 1, 1.3);
  W.tween(W.cardGrp.position, 'y', 0.62, instant ? 1.0 : 1.5);
  // on se rapproche pendant qu'elle sort
  W.setCamera(0, -0.3, -1.85, 0, -0.26, 0.5);
  await sleep(1350);
  A.bell(5, 0.26);
  await sleep(750);
  acteLettre();
}

// ── Acte 2b : la lettre lisible ──────────────────────────────────────────────
const texteEl = $('#carte-texte');
const lignes = LETTRE.map((txt) => {
  const el = document.createElement('span');
  el.className = 'ligne' + (txt ? '' : ' vide');
  el.textContent = txt;
  el.style.display = 'none';
  texteEl.appendChild(el);
  return el;
});

let autoTimer = null;
let frappeTimer = null;
function acteLettre() {
  S.phase = 'lettre';
  document.body.classList.add('flou');
  show('lettre');
  A.music(true, 0.1);
  S.lineIdx = 0;
  setTimeout(nextLine, 900);
}

// La ligne s'écrit caractère par caractère, comme à la machine.
function frapper(el, txt, fini) {
  let i = 0;
  el.textContent = '';
  el.classList.add('frappe');
  const pas = () => {
    if (i >= txt.length) {
      el.classList.remove('frappe');
      A.carriage(0.17);
      return fini();
    }
    const c = txt[i++];
    el.textContent += c;
    if (c === ' ') A.space(0.13);
    else if (c !== ',' && c !== '.') A.key(0.19 + Math.random() * 0.07);
    // la vitesse respire : un peu plus lent après une ponctuation
    const d = REDUCE ? 8 : (',.;:!?'.includes(c) ? 150 : 17 + Math.random() * 17);
    frappeTimer = setTimeout(pas, d);
    texteEl.scrollTop = texteEl.scrollHeight;
  };
  pas();
}

function finirFrappe() {
  lignes.forEach((l) => l.classList.remove('frappe'));
  if (!frappeTimer) return false;
  clearTimeout(frappeTimer); frappeTimer = null;
  const el = lignes[S.lineIdx - 1];
  const txt = LETTRE[S.lineIdx - 1];
  if (el && el.textContent !== txt) {
    el.textContent = txt;      // un premier toucher pose la ligne d'un coup
    A.carriage(0.14);
    return true;
  }
  return false;
}

function nextLine() {
  clearTimeout(autoTimer);
  if (frappeTimer) { clearTimeout(frappeTimer); frappeTimer = null; }
  // aucune ligne déjà affichée ne reste coupée en deux
  for (let k = 0; k < S.lineIdx; k++) {
    if (lignes[k].textContent !== LETTRE[k]) lignes[k].textContent = LETTRE[k];
    lignes[k].classList.remove('frappe');
  }
  if (S.lineIdx >= lignes.length) return finLettre();
  const el = lignes[S.lineIdx];
  const txt = LETTRE[S.lineIdx];
  el.style.display = '';
  void el.offsetHeight;
  el.classList.add('on');
  S.lineIdx++;
  if (!txt) {                       // respiration entre deux blocs
    autoTimer = setTimeout(nextLine, 650);
    return;
  }
  frappeTimer = 1;
  frapper(el, txt, () => {
    frappeTimer = null;
    autoTimer = setTimeout(nextLine, REDUCE ? 250 : 400);
  });
}

async function finLettre() {
  clearTimeout(autoTimer);
  if (frappeTimer) { clearTimeout(frappeTimer); frappeTimer = null; }
  lignes.forEach((l, k) => { l.textContent = LETTRE[k]; l.classList.remove('frappe'); l.style.display = ''; l.classList.add('on'); });
  if (S.done) return;
  S.done = true;
  await sleep(500);
  $('#carte-signature').classList.add('on');
  A.carriage(0.22);
  setTimeout(() => A.chime(0.2), 260);
  await sleep(1400);
  // les deux portraits se posent au bas de la lettre
  const ph = $('#carte-photo');
  if (ph) {
    ph.hidden = false;
    void ph.offsetHeight;
    ph.classList.add('on');
    A.paper(0.5, 0.14);
  }
  texteEl.scrollTo({ top: texteEl.scrollHeight, behavior: REDUCE ? 'auto' : 'smooth' });
  await sleep(1500);
  $('#carte-suite').hidden = false;
  touche();
}

function avancerLettre(e) {
  if (e && e.target.closest('button') && e.currentTarget !== e.target) return;
  touche();
  if (S.phase !== 'lettre') return;
  if (finirFrappe()) return;        // un premier toucher termine la ligne en cours
  clearTimeout(autoTimer);
  if (S.lineIdx < lignes.length) nextLine();
  else finLettre();
}
$('#suite').addEventListener('click', avancerLettre);
// toucher la carte elle-même fait aussi avancer, sauf sur un bouton
$('#carte').addEventListener('click', (e) => {
  if (e.target.closest('#carte-suite')) return;
  avancerLettre(null);
});
$('#apres').addEventListener('click', () => { touche(); acteVoix(); });

// ── La photo au bas de la lettre ────────────────────────────────────────────
if (PHOTO_LETTRE && PHOTO_LETTRE.fichier) {
  $('#cp-img').style.backgroundImage = `url("medias/${PHOTO_LETTRE.fichier}")`;
  if (PHOTO_LETTRE.legende) $('#cp-cap').textContent = PHOTO_LETTRE.legende;
  else $('#cp-cap').remove();
} else {
  $('#carte-photo').remove();
}

// ── Acte 3 : les voix de la famille ─────────────────────────────────────────
const grille = $('#voix-grille');
const cartesVoix = VOIX.map((v, i) => {
  const b = document.createElement('button');
  b.className = 'voix-c';
  b.type = 'button';
  b.innerHTML = '<span class="voix-v"><span class="voix-play"></span></span>'
    + '<span class="voix-n"></span>';
  b.querySelector('.voix-n').append(v.nom, Object.assign(document.createElement('span'),
    { className: 'voix-m', textContent: v.mot || '' }));
  if (v.fichier) {
    // une image fixe de la vidéo sert de vignette, sans la charger entièrement
    const vid = document.createElement('video');
    vid.src = 'medias/' + v.fichier + '#t=0.6';
    vid.muted = true; vid.playsInline = true; vid.preload = 'metadata';
    b.querySelector('.voix-v').prepend(vid);
    b.addEventListener('click', () => {
      if (b.classList.contains('scelle')) return refuser(b);
      ouvrirVoix(i);
    });
  } else {
    b.disabled = true;
    b.setAttribute('aria-label', v.nom + ' — vidéo à venir');
  }
  grille.appendChild(b);
  return b;
});

// la dernière voix ferme la marche : elle ne s'ouvre qu'après les autres
const derniere = cartesVoix.filter((c) => !c.disabled).pop();
if (derniere && cartesVoix.filter((c) => !c.disabled).length > 1) {
  derniere.classList.add('scelle');
  derniere.querySelector('.voix-m').textContent = 'le dernier mot';
}
// elle a touché la dernière : on lui explique au lieu de ne rien faire
function refuser(b) {
  touche();
  b.classList.remove('refus'); void b.offsetWidth; b.classList.add('refus');
  A.waxCrack();
  const reste = cartesVoix.filter((c) => !c.disabled && !c.classList.contains('vu') && !c.classList.contains('scelle')).length;
  hint(reste === 1 ? 'Encore une voix avant la sienne' : 'Elle garde le dernier mot — encore ' + reste + ' voix', 0);
}

function ouvrirDerniere() {
  if (!derniere || !derniere.classList.contains('scelle')) return;
  derniere.classList.remove('scelle');
  A.waxCrack();
  setTimeout(() => A.chime(0.2), 220);
  hint('Il reste une voix', 400);
}

let voixVues = 0, soupapeVoix = null;
async function acteVoix() {
  S.phase = 'voix';
  clearTimeout(autoTimer);
  hideAll();
  document.body.classList.remove('flou');
  $('#voix-k').textContent = TEXTES.voixK;
  $('#voix-t').textContent = TEXTES.voixT;
  $('#voix-apres').querySelector('.cta-t').textContent = TEXTES.voixSuite;
  // la caméra recule, la pièce reste allumée derrière
  W.keyState.on = 0.55;
  W.setCamera(0, -0.30, -1.10, 0, -0.30, 0.55);
  W.envGrp.visible = false;
  await sleep(500);
  show('voix');
  A.music(true, 0.14);
  // les visages arrivent un par un
  for (const c of cartesVoix) {
    c.classList.add('on');
    A.bell(cartesVoix.indexOf(c) * 2 + 2, 0.08);
    await sleep(REDUCE ? 60 : 190);
  }
  const jouables = cartesVoix.filter((c) => !c.disabled).length;
  if (!jouables) $('#voix-apres').hidden = false;
  else {
    hint(TEXTES.voixHint, 600);
    // soupape : personne ne reste enfermé ici, même sans regarder les vidéos
    clearTimeout(soupapeVoix);
    soupapeVoix = setTimeout(() => { ouvrirDerniere(); $('#voix-apres').hidden = false; }, 45000);
  }
  touche();
}

const player = $('#player'), playerV = $('#player-v');
let voixOuverte = -1;   // l'index, jamais le nom : deux personnes peuvent le partager
function ouvrirVoix(i) {
  touche();
  voixOuverte = i;
  const v = VOIX[i];
  playerV.src = 'medias/' + v.fichier;
  $('#player-c').textContent = v.nom;
  player.hidden = false;
  A.duckMusic(0.03, 0.14, 1);
  playerV.currentTime = 0;
  playerV.play().catch(() => {});
}
function fermerVoix() {
  playerV.pause();
  playerV.removeAttribute('src');
  playerV.load();
  player.hidden = true;
  A.music(true, 0.14);
  touche();
}
playerV.addEventListener('ended', () => { marquerVue(); fermerVoix(); });
$('#player-fermer').addEventListener('click', () => { marquerVue(); fermerVoix(); });
player.addEventListener('click', (e) => { if (e.target === player) { marquerVue(); fermerVoix(); } });

function marquerVue() {
  const i = voixOuverte;
  voixOuverte = -1;
  if (i < 0 || cartesVoix[i].classList.contains('vu')) return;
  cartesVoix[i].classList.add('vu');
  A.sparkle(6);
  voixVues++;
  const jouables = cartesVoix.filter((c) => !c.disabled).length;
  if (derniere && voixVues >= jouables - 1) ouvrirDerniere();
  if (voixVues >= jouables && $('#voix-apres').hidden) {
    clearTimeout(soupapeVoix);
    $('#voix-apres').hidden = false;
    A.chime(0.22);
    hint('', 0);
  }
}
$('#voix-apres').addEventListener('click', () => { touche(); clearTimeout(soupapeVoix); acteQuatre(); });

// ── Acte 4 : le vœu ─────────────────────────────────────────────────────────
async function acteQuatre() {
  S.phase = 'voeu';
  clearTimeout(autoTimer);
  hideAll();
  document.body.classList.remove('flou');
  if (!player.hidden) fermerVoix();
  // l'enveloppe se retire par le haut
  W.tween(W.envGrp.position, 'y', 2.8, 1.2);
  W.tween(W.cardTitle.material, 'opacity', 0, 0.8);
  await sleep(950);
  W.envGrp.visible = false;

  // la caméra descend sur la table, le gâteau arrive
  W.keyState.on = 0.3;
  W.setCamera(0, -0.72, -1.95, 0, -0.74, 1.25);
  W.cakeGrp.visible = true;
  W.cakeGrp.scale.setScalar(0.001);
  W.tweenScale(W.cakeGrp, 1.0, 1.4);
  A.paper(0.6, 0.2);
  await sleep(1300);
  // les bougies du gâteau s'allument une par une
  for (let i = 0; i < W.cakeFlames.length; i++) {
    W.cakeFlames[i].ignite();
    A.flameCatch(); A.bell(i * 3 + 3, 0.2);
    W.burst(W.cakeGrp.position.clone().setY(0.95), 8, 0.2, 0.6, 0.4);
    await sleep(340);
  }
  await sleep(700);
  show('final');
  A.music(true, 0.17);
  touche();
}

$('#souffler').addEventListener('click', async () => {
  touche();
  if (S.phase !== 'voeu') return;
  S.phase = 'fin';
  hideAll();
  await sleep(450);
  A.blow();
  A.duckMusic(0.05, 0.19, 3.4);
  // seules les bougies du gâteau s'éteignent : la pièce garde sa lumière
  W.cakeFlames.forEach((f, i) => setTimeout(() => f.snuff(), i * 150));
  const p = W.cakeGrp.position.clone().setY(0.98);
  W.burst(p, 46, 0.7, 1.1, 0.55);
  await sleep(1100);
  // puis la pièce s'embrase
  A.sparkle(24);
  W.candles.forEach((c) => c.flame.target = 1);
  for (let i = 0; i < 6; i++) {
    W.burst(new THREE.Vector3((Math.random() - 0.5) * 2.8, 1.5 + Math.random() * 1.2, -0.3), 34, 1.6, 0.7, 1.25);
    await sleep(190);
  }
  W.keyState.on = 0.35;
  W.setCamera(0, -0.46, -1.35, 0, -0.52, 0.85);
  await sleep(1500);
  show('fin');
  A.music(true, 0.2);
  touche();
});

$('#rejouer').addEventListener('click', () => location.reload());

// ── Interaction pointeur ─────────────────────────────────────────────────────
let lastP = { x: 0, y: 0, t: 0 };
const matchTarget = new THREE.Vector3(1.15, 0.085, 0.62);

function movePointer(x, y) {
  const now = performance.now();
  const dt = Math.max(now - lastP.t, 1);
  const speed = Math.hypot(x - lastP.x, y - lastP.y) / dt * 16;
  lastP = { x, y, t: now };

  if (S.phase === 'allumette' && S.matchTaken) {
    const p = W.screenToTable(x, y, 0.5);
    matchTarget.set(
      THREE.MathUtils.clamp(p.x, -2.1, 2.1),
      THREE.MathUtils.clamp(0.46 + (innerHeight / 2 - y) / innerHeight * 1.5, 0.12, 1.35),
      THREE.MathUtils.clamp(p.z, -0.8, 1.2)
    );
    if (!S.matchLit) tryStrike(x, y, speed);
    else checkCandles(x, y);
  }
  if (S.phase === 'tirer' && pulling) {
    const d = (pullStart - y) / innerHeight;
    if (Math.abs(d) > 0.02) clearTimeout(attenteTirage);   // elle tire : on la laisse faire
    W.cardGrp.position.y = Math.max(0, pullBase + d * 1.4);
    if (W.cardGrp.position.y > 0.36) pullCard();
  }
}

function checkCandles(x, y) {
  const near = Math.min(innerWidth, innerHeight) * 0.20;
  W.candles.forEach((c, i) => {
    if (S.lit[i]) return;
    const s = W.toScreen(c.grp.position.clone().setY(c.top));
    if (Math.hypot(x - s.x, y - s.y) < near) lightCandle(i);
  });
}

// la bougie éteinte la plus proche du doigt, à portée raisonnable
function bougieLaPlusProche(x, y) {
  const portee = Math.min(innerWidth, innerHeight) * 0.42;
  let best = -1, bd = Infinity;
  W.candles.forEach((c, i) => {
    if (S.lit[i]) return;
    const s = W.toScreen(c.grp.position.clone().setY(c.top));
    const d = Math.hypot(x - s.x, y - s.y);
    if (d < bd) { bd = d; best = i; }
  });
  return bd < portee ? best : -1;
}

// la flamme se déplace jusqu'à la mèche, puis la bougie prend
function viserBougie(i) {
  if (S.lit[i] || !S.matchLit) return;
  const c = W.candles[i];
  matchTarget.set(c.grp.position.x + 0.1, c.top + 0.03, c.grp.position.z + 0.06);
  setTimeout(() => lightCandle(i), 300);
}

canvas.addEventListener('pointerdown', (e) => {
  touche();
  const hit = W.pick(e.clientX, e.clientY);
  lastP = { x: e.clientX, y: e.clientY, t: performance.now() };

  if (S.phase === 'allumette') {
    if (!S.matchTaken) { takeMatch(); movePointer(e.clientX, e.clientY); return; }
    if (!S.matchLit) {
      // un toucher suffit : on frotte pour le plaisir, pas par obligation
      movePointer(e.clientX, e.clientY);
      attenteFrottement = setTimeout(() => { if (!S.matchLit) light0(); }, 240);
      return;
    }
    // la flamme rejoint la bougie visée, ou la plus proche, puis l'allume
    const i = (hit && hit.name.startsWith('candle')) ? +hit.name.slice(6) : bougieLaPlusProche(e.clientX, e.clientY);
    if (i >= 0) { viserBougie(i); return; }
  }
  if (S.phase === 'sceau') { breakSeal(); return; }
  if (S.phase === 'tirer') {
    pulling = true; pullStart = e.clientY; pullBase = W.cardGrp.position.y;
    // un simple toucher sort la carte : glisser reste possible, jamais obligatoire
    attenteTirage = setTimeout(() => { if (!S.cardOut) pullCard(true); }, 260);
  }
});

canvas.addEventListener('pointermove', (e) => { movePointer(e.clientX, e.clientY); }, { passive: true });

canvas.addEventListener('pointerup', (e) => {
  touche();
  if (S.phase === 'tirer' && pulling) {
    pulling = false;
    if (W.cardGrp.position.y > 0.1) { clearTimeout(attenteTirage); pullCard(); }
  }
});
canvas.addEventListener('pointercancel', () => { pulling = false; });

// clavier : tout se fait aussi à la touche Entrée / Espace
window.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
  e.preventDefault();
  touche();
  avancerSansSouris();
});

function avancerSansSouris() {
  if (S.phase === 'allumette') {
    if (!S.matchTaken) return takeMatch();
    if (!S.matchLit) return light0();
    const i = S.lit.findIndex((v) => !v);
    if (i >= 0) return lightCandle(i);
  }
  if (S.phase === 'sceau') return breakSeal();
  if (S.phase === 'tirer') return pullCard(true);
  if (S.phase === 'lettre') return avancerLettre(null);
  // sur l'écran des voix, on ne force rien : on ouvre seulement la suite
  if (S.phase === 'voix') { $('#voix-apres').hidden = false; return; }
}

// ── Filet de sécurité : personne ne doit rester bloqué ───────────────────────
setInterval(() => {
  if (!player.hidden) { lastInteraction = performance.now(); return; }  // une vidéo tourne
  const idle = (performance.now() - lastInteraction) / 1000;
  if (idle > 16 && idle < 17.2) {
    if (S.phase === 'allumette' && !S.matchTaken) hint('Touchez la boîte, en bas à droite');
    else if (S.phase === 'allumette' && !S.matchLit) hint('Touchez n\'importe où pour l\'allumer');
    else if (S.phase === 'allumette') hint('Touchez une bougie');
    else if (S.phase === 'sceau') hint('Touchez le sceau doré');
    else if (S.phase === 'tirer') hint('Touchez la carte');
    else if (S.phase === 'voix') hint(TEXTES.voixHint);
  }
  if (idle > 30) { lastInteraction = performance.now(); avancerSansSouris(); }
}, 1000);

// ── Animation des halos d'invitation ─────────────────────────────────────────
(function haloLoop() {
  requestAnimationFrame(haloLoop);
  const t = W.time;
  const puls = 0.35 + Math.sin(t * 2.2) * 0.2;
  if (S.phase === 'allumette' && !S.matchTaken) {
    hintGlow.position.copy(W.boxGrp.position).setY(0.12);
    hintGlow.material.opacity = puls * 0.7;
    hintGlow.scale.setScalar(0.7 + Math.sin(t * 2.2) * 0.12);
  } else if (S.phase === 'sceau' && !S.sealBroken) {
    W.sealMesh.getWorldPosition(hintGlow.position);
    hintGlow.material.opacity = puls * 0.85;
    hintGlow.scale.setScalar(0.5 + Math.sin(t * 2.2) * 0.1);
    W.sealMesh.material.emissiveIntensity = 0.25 + puls * 0.5;
  } else {
    hintGlow.material.opacity += (0 - hintGlow.material.opacity) * 0.08;
  }
  // l'allumette rejoint le doigt en douceur
  if (W.matchGrp.visible) {
    W.matchGrp.position.lerp(matchTarget, 0.22);
    W.matchGrp.rotation.z = -0.35 + Math.sin(t * 1.6) * 0.04;
    W.matchGrp.rotation.y = -0.33;
  }
})();

// la carte reste lisible même si l'écran tourne
window.addEventListener('orientationchange', () => setTimeout(() => W.resize(), 220));

// Accès console pour les tests automatisés (sans effet pour la visiteuse).
window.__W = W; window.__S = S; window.__LETTRE = LETTRE;
