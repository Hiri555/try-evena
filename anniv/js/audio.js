// Moteur sonore entièrement synthétisé — aucun fichier audio, aucun réseau.
// Tout est généré à la volée avec la Web Audio API.

let ctx = null, master = null, reverb = null, wet = null, musicGain = null;
let started = false, muted = false;
const nodes = new Set();

function noiseBuffer(sec = 2) {
  const n = Math.floor(ctx.sampleRate * sec);
  const b = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  return b;
}

// Réverbération procédurale : bruit décroissant = impulsion de salle chaude.
function impulse(sec = 1.7, decay = 3.4) {
  const n = Math.floor(ctx.sampleRate * sec);
  const b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    for (let i = 0; i < n; i++) {
      const t = i / n;
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * (1 - t * 0.3);
    }
  }
  return b;
}

export function ready() { return started; }

export async function unlock() {
  if (started) return;
  if (!(window.AudioContext || window.webkitAudioContext)) return;
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') await ctx.resume();

  master = ctx.createGain();
  master.gain.value = 1.0;
  master.connect(ctx.destination);

  reverb = ctx.createConvolver();
  reverb.buffer = impulse();
  wet = ctx.createGain();
  wet.gain.value = 0.20;
  reverb.connect(wet);
  wet.connect(master);

  musicGain = ctx.createGain();
  musicGain.gain.value = 0;
  musicGain.connect(master);
  musicGain.connect(reverb);

  started = true;
  roomTone();
}

function out(node, send = 0.5) {
  node.connect(master);
  const s = ctx.createGain();
  s.gain.value = send;
  node.connect(s);
  s.connect(reverb);
  nodes.add(node);
}

export function setMuted(v) {
  muted = v;
  if (master) master.gain.setTargetAtTime(v ? 0 : 1.0, ctx.currentTime, 0.08);
}
export function isMuted() { return muted; }

// ── Fond de pièce : souffle très grave, presque inaudible ────────────────────
function roomTone() {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(4);
  src.loop = true;
  const lp = ctx.createBiquadFilter();
  lp.type = 'bandpass'; lp.frequency.value = 520; lp.Q.value = 0.35;
  const g = ctx.createGain(); g.gain.value = 0.016;
  src.connect(lp); lp.connect(g); g.connect(master);
  src.start();
}

// ── Bruitages ────────────────────────────────────────────────────────────────

// Craquement d'allumette : frottement + jaillissement.
export function matchStrike() {
  if (!started) return;
  const t = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(1);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass'; bp.Q.value = 1.1;
  bp.frequency.setValueAtTime(900, t);
  bp.frequency.exponentialRampToValueAtTime(5200, t + 0.06);
  bp.frequency.exponentialRampToValueAtTime(700, t + 0.5);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.75, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.18, t + 0.12);
  g.gain.exponentialRampToValueAtTime(0.0008, t + 0.75);
  src.connect(bp); bp.connect(g); out(g, 0.3);
  src.start(t); src.stop(t + 0.9);
  // petites étincelles
  for (let i = 0; i < 7; i++) crackle(t + 0.02 + Math.random() * 0.3);
}

function crackle(at) {
  const o = ctx.createOscillator();
  o.type = 'square';
  o.frequency.value = 1400 + Math.random() * 2600;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.06 + Math.random() * 0.05, at);
  g.gain.exponentialRampToValueAtTime(0.0005, at + 0.03);
  o.connect(g); out(g, 0.2);
  o.start(at); o.stop(at + 0.05);
}

// Souffle d'une flamme qui prend.
export function flameCatch() {
  if (!started) return;
  const t = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(1.5);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass'; bp.Q.value = 0.8;
  bp.frequency.setValueAtTime(260, t);
  bp.frequency.exponentialRampToValueAtTime(1500, t + 0.18);
  bp.frequency.exponentialRampToValueAtTime(380, t + 1.0);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.4, t + 0.08);
  g.gain.exponentialRampToValueAtTime(0.0008, t + 1.1);
  src.connect(bp); bp.connect(g); out(g, 0.5);
  src.start(t); src.stop(t + 1.2);
}

// Célesta clair — gamme majeure, attaque nette, queue courte et lumineuse.
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31];
export function bell(step = 0, vol = 0.3, detune = 0) {
  if (!started) return;
  const t = ctx.currentTime;
  const semi = SCALE[Math.min(step, SCALE.length - 1)];
  const f = 523.25 * Math.pow(2, (semi + detune) / 12);   // do5 comme fondamentale
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0004, t + 1.5);
  // fondamentale + deux partiels clairs : un timbre de carillon, pas de cloche d'église
  [[1, 1], [2, 0.34], [3.01, 0.13], [5.02, 0.05]].forEach(([r, a], i) => {
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.value = f * r;
    const pg = ctx.createGain();
    pg.gain.setValueAtTime(a, t);
    pg.gain.exponentialRampToValueAtTime(0.0003, t + 1.5 / (1 + i * 0.8));
    o.connect(pg); pg.connect(g);
    o.start(t); o.stop(t + 1.6);
  });
  out(g, 0.45);
}

// Petit accord clair, pour ponctuer une étape franchie.
export function chime(vol = 0.22) {
  if (!started) return;
  [0, 4, 7, 11].forEach((d, i) => setTimeout(() => bell(SCALE.indexOf(d) >= 0 ? SCALE.indexOf(d) : i * 2, vol * (1 - i * 0.14)), i * 70));
}

// ── Machine à écrire ────────────────────────────────────────────────────────
// Un coup de touche : la tige frappe le papier (clic aigu) sur un corps de bois.
export function key(vol = 0.28) {
  if (!started) return;
  const t = ctx.currentTime + Math.random() * 0.006;
  // le clic de la tige
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(0.12);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 2300 + Math.random() * 1500;
  bp.Q.value = 1.6;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0004, t + 0.045);
  src.connect(bp); bp.connect(g); out(g, 0.12);
  src.start(t); src.stop(t + 0.08);
  // le corps de la machine, plus sourd
  const o = ctx.createOscillator();
  o.type = 'triangle';
  o.frequency.setValueAtTime(190 + Math.random() * 60, t);
  o.frequency.exponentialRampToValueAtTime(95, t + 0.05);
  const g2 = ctx.createGain();
  g2.gain.setValueAtTime(vol * 0.5, t);
  g2.gain.exponentialRampToValueAtTime(0.0004, t + 0.07);
  o.connect(g2); out(g2, 0.1);
  o.start(t); o.stop(t + 0.09);
}

// Barre d'espace : plus mat, plus grave.
export function space(vol = 0.2) {
  if (!started) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  o.type = 'triangle';
  o.frequency.setValueAtTime(150, t);
  o.frequency.exponentialRampToValueAtTime(80, t + 0.05);
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0004, t + 0.08);
  o.connect(g); out(g, 0.1);
  o.start(t); o.stop(t + 0.1);
}

// Retour chariot : la clochette, puis le rouleau qui glisse.
export function carriage(vol = 0.3) {
  if (!started) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  o.type = 'sine'; o.frequency.value = 2093;
  const o2 = ctx.createOscillator();
  o2.type = 'sine'; o2.frequency.value = 3140;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.003);
  g.gain.exponentialRampToValueAtTime(0.0004, t + 0.55);
  o.connect(g); o2.connect(g); out(g, 0.5);
  o.start(t); o2.start(t); o.stop(t + 0.6); o2.stop(t + 0.6);
  // le chariot revient
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(0.3);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass'; bp.Q.value = 0.9;
  bp.frequency.setValueAtTime(900, t + 0.06);
  bp.frequency.exponentialRampToValueAtTime(2600, t + 0.2);
  const g3 = ctx.createGain();
  g3.gain.setValueAtTime(0, t + 0.06);
  g3.gain.linearRampToValueAtTime(vol * 0.3, t + 0.1);
  g3.gain.exponentialRampToValueAtTime(0.0004, t + 0.3);
  src.connect(bp); bp.connect(g3); out(g3, 0.2);
  src.start(t + 0.06); src.stop(t + 0.35);
}

// Cire qui se brise.
export function waxCrack() {
  if (!started) return;
  const t = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(0.5);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass'; bp.frequency.value = 2100; bp.Q.value = 2.4;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.7, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0005, t + 0.3);
  src.connect(bp); bp.connect(g); out(g, 0.5);
  src.start(t); src.stop(t + 0.4);
  const o = ctx.createOscillator();
  o.type = 'triangle'; o.frequency.setValueAtTime(180, t);
  o.frequency.exponentialRampToValueAtTime(60, t + 0.2);
  const g2 = ctx.createGain();
  g2.gain.setValueAtTime(0.3, t);
  g2.gain.exponentialRampToValueAtTime(0.0005, t + 0.25);
  o.connect(g2); out(g2, 0.4);
  o.start(t); o.stop(t + 0.3);
  for (let i = 0; i < 5; i++) crackle(t + 0.01 + Math.random() * 0.18);
}

// Papier qui glisse / se pose.
export function paper(dur = 0.5, vol = 0.3) {
  if (!started) return;
  const t = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(1.5);
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass'; hp.frequency.value = 1700;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass'; bp.frequency.value = 3400; bp.Q.value = 0.5;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + dur * 0.3);
  g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
  src.connect(hp); hp.connect(bp); bp.connect(g); out(g, 0.3);
  src.start(t); src.stop(t + dur + 0.1);
}

// Trait de plume, pour chaque ligne du texte.
export function penStroke() {
  if (!started) return;
  key(0.22);
}

// Bougies soufflées.
export function blow() {
  if (!started) return;
  const t = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(2);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass'; bp.Q.value = 0.5;
  bp.frequency.setValueAtTime(420, t);
  bp.frequency.exponentialRampToValueAtTime(1700, t + 0.25);
  bp.frequency.exponentialRampToValueAtTime(240, t + 1.1);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.5, t + 0.12);
  g.gain.exponentialRampToValueAtTime(0.0008, t + 1.2);
  src.connect(bp); bp.connect(g); out(g, 0.6);
  src.start(t); src.stop(t + 1.3);
}

// Pluie d'étincelles pour le final.
export function sparkle(n = 16) {
  if (!started) return;
  for (let i = 0; i < n; i++) {
    setTimeout(() => bell(5 + Math.floor(Math.random() * 9), 0.11 + Math.random() * 0.08), i * 48 + Math.random() * 36);
  }
}

// ── Nappe musicale : accords lents, filtrés, très doux ───────────────────────
let musicTimer = null;
const PROG = [
  [0, 4, 7, 14],      // I add9  — ouvert, lumineux
  [5, 9, 12, 19],     // IV
  [7, 11, 14, 21],    // V
  [0, 7, 12, 16],     // I, large
];

export function music(on = true, target = 0.16) {
  if (!started) return;
  if (!on) {
    musicGain.gain.setTargetAtTime(0, ctx.currentTime, 1.2);
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    return;
  }
  if (musicTimer) {
    musicGain.gain.setTargetAtTime(target, ctx.currentTime, 2.0);
    return;
  }
  musicGain.gain.setTargetAtTime(target, ctx.currentTime, 3.0);
  let step = 0;
  const play = () => {
    const chord = PROG[step % PROG.length];
    const t = ctx.currentTime;
    chord.forEach((semi, i) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = 261.63 * Math.pow(2, semi / 12);
      o.detune.value = (Math.random() - 0.5) * 7;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 2400; lp.Q.value = 0.3;
      const g = ctx.createGain();
      const v = (i === 0 ? 0.085 : 0.05);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v, t + 1.6);
      g.gain.setValueAtTime(v, t + 4.0);
      g.gain.exponentialRampToValueAtTime(0.0005, t + 6.4);
      o.connect(lp); lp.connect(g); g.connect(musicGain);
      o.start(t + i * 0.06); o.stop(t + 6.6);
    });
    step++;
  };
  play();
  musicTimer = setInterval(play, 5600);
}

export function duckMusic(to = 0.05, back = 0.16, after = 2.5) {
  if (!started || !musicTimer) return;
  musicGain.gain.setTargetAtTime(to, ctx.currentTime, 0.4);
  setTimeout(() => {
    if (musicTimer) musicGain.gain.setTargetAtTime(back, ctx.currentTime, 1.5);
  }, after * 1000);
}
