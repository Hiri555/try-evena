// Textures entièrement peintes au canvas — aucune image à télécharger.
import * as THREE from 'three';

const cache = new Map();

function make(key, w, h, draw, opts = {}) {
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  draw(x, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = opts.data ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  t.anisotropy = opts.aniso ?? 8;
  if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...opts.repeat); }
  t.needsUpdate = true;
  cache.set(key, t);
  return t;
}

function fbm(x, w, h, passes, alpha, size) {
  for (let p = 0; p < passes; p++) {
    const s = size / Math.pow(2, p);
    const a = alpha / Math.pow(1.7, p);
    for (let i = 0; i < (w * h) / (s * s) * 2; i++) {
      const px = Math.random() * w, py = Math.random() * h;
      const r = s * (0.4 + Math.random() * 0.8);
      const g = x.createRadialGradient(px, py, 0, px, py, r);
      const v = Math.random() < 0.5 ? 0 : 255;
      g.addColorStop(0, `rgba(${v},${v},${v},${a})`);
      g.addColorStop(1, `rgba(${v},${v},${v},0)`);
      x.fillStyle = g;
      x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
    }
  }
}

function grain(x, w, h, amount) {
  const d = x.getImageData(0, 0, w, h);
  for (let i = 0; i < d.data.length; i += 4) {
    const n = (Math.random() - 0.5) * amount;
    d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n;
  }
  x.putImageData(d, 0, 0);
}

// ── Plâtre chaud du mur et des niches ────────────────────────────────────────
export const plaster = () => make('plaster', 1024, 1024, (x, w, h) => {
  x.fillStyle = '#e8ddcd'; x.fillRect(0, 0, w, h);
  fbm(x, w, h, 4, 0.05, 220);
  // taches d'usure
  for (let i = 0; i < 90; i++) {
    const px = Math.random() * w, py = Math.random() * h, r = 20 + Math.random() * 150;
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, `rgba(186,160,128,${0.03 + Math.random() * 0.05})`);
    g.addColorStop(1, 'rgba(186,160,128,0)');
    x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill();
  }
  grain(x, w, h, 14);
}, { repeat: [1, 1] });

export const plasterBump = () => make('plasterB', 512, 512, (x, w, h) => {
  x.fillStyle = '#808080'; x.fillRect(0, 0, w, h);
  fbm(x, w, h, 5, 0.1, 110);
  grain(x, w, h, 40);
}, { data: true });

// ── Marbre de la table ───────────────────────────────────────────────────────
export const marble = () => make('marble', 1024, 1024, (x, w, h) => {
  x.fillStyle = '#efe6dc'; x.fillRect(0, 0, w, h);
  fbm(x, w, h, 3, 0.035, 300);
  // veines
  for (let v = 0; v < 26; v++) {
    x.beginPath();
    let px = Math.random() * w, py = -20;
    x.moveTo(px, py);
    const drift = (Math.random() - 0.5) * 1.6;
    while (py < h + 20) {
      px += drift * 10 + (Math.random() - 0.5) * 26;
      py += 14 + Math.random() * 20;
      x.lineTo(px, py);
    }
    x.strokeStyle = `rgba(150,132,116,${0.05 + Math.random() * 0.1})`;
    x.lineWidth = 0.6 + Math.random() * 2.6;
    x.stroke();
  }
  grain(x, w, h, 10);
});

// ── Or brossé ────────────────────────────────────────────────────────────────
export const gold = () => make('gold', 512, 512, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#d9ad5c'); g.addColorStop(0.35, '#f3d793');
  g.addColorStop(0.55, '#b98c3c'); g.addColorStop(0.8, '#e7c478');
  g.addColorStop(1, '#8f6a2a');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    const y = Math.random() * h;
    x.strokeStyle = `rgba(255,236,190,${Math.random() * 0.1})`;
    x.lineWidth = Math.random() * 1.4;
    x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + (Math.random() - 0.5) * 3); x.stroke();
  }
  grain(x, w, h, 10);
});

// ── Cire de bougie (crème, légèrement veinée) ────────────────────────────────
export const wax = () => make('wax', 512, 512, (x, w, h) => {
  x.fillStyle = '#f6efe1'; x.fillRect(0, 0, w, h);
  fbm(x, w, h, 3, 0.03, 140);
  for (let i = 0; i < 70; i++) {
    x.strokeStyle = `rgba(214,198,170,${0.03 + Math.random() * 0.05})`;
    x.lineWidth = 0.5 + Math.random() * 2;
    const px = Math.random() * w;
    x.beginPath(); x.moveTo(px, 0); x.lineTo(px + (Math.random() - 0.5) * 30, h); x.stroke();
  }
  grain(x, w, h, 8);
});

// ── Papier de la carte ───────────────────────────────────────────────────────
export const paper = () => make('paper', 1024, 1024, (x, w, h) => {
  x.fillStyle = '#f7f0e2'; x.fillRect(0, 0, w, h);
  fbm(x, w, h, 4, 0.04, 180);
  for (let i = 0; i < 2200; i++) {
    x.fillStyle = `rgba(190,172,142,${Math.random() * 0.07})`;
    x.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1);
  }
  grain(x, w, h, 12);
});

// ── Enveloppe bordeaux, gaufrée de motifs floraux ────────────────────────────
export const envelope = () => make('env', 1024, 1024, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#8e2435'); g.addColorStop(0.45, '#a93244'); g.addColorStop(1, '#731c2b');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  // gaufrage floral très discret
  x.strokeStyle = 'rgba(255,205,190,0.055)';
  for (let i = 0; i < 44; i++) {
    const cx = Math.random() * w, cy = Math.random() * h, s = 40 + Math.random() * 120;
    x.save(); x.translate(cx, cy); x.rotate(Math.random() * 7);
    x.lineWidth = 1.6;
    for (let p = 0; p < 6; p++) {
      x.beginPath();
      x.ellipse(0, -s * 0.3, s * 0.16, s * 0.34, (p / 6) * Math.PI * 2, 0, Math.PI * 2);
      x.stroke();
    }
    x.beginPath(); x.arc(0, 0, s * 0.08, 0, 7); x.stroke();
    x.restore();
  }
  grain(x, w, h, 16);
});

export const envelopeBump = () => make('envB', 512, 512, (x, w, h) => {
  x.fillStyle = '#7f7f7f'; x.fillRect(0, 0, w, h);
  x.strokeStyle = 'rgba(255,255,255,0.5)';
  for (let i = 0; i < 44; i++) {
    const cx = Math.random() * w, cy = Math.random() * h, s = 20 + Math.random() * 60;
    x.save(); x.translate(cx, cy); x.rotate(Math.random() * 7);
    x.lineWidth = 1.6;
    for (let p = 0; p < 6; p++) {
      x.beginPath();
      x.ellipse(0, -s * 0.3, s * 0.16, s * 0.34, (p / 6) * Math.PI * 2, 0, Math.PI * 2);
      x.stroke();
    }
    x.restore();
  }
  fbm(x, w, h, 3, 0.06, 70);
}, { data: true });

// ── Sceau de cire : relief d'un cœur et d'une couronne ───────────────────────
export const seal = () => make('seal', 512, 512, (x, w, h) => {
  const g = x.createRadialGradient(w * 0.38, h * 0.32, 10, w / 2, h / 2, w * 0.56);
  g.addColorStop(0, '#f7dd9f'); g.addColorStop(0.45, '#d4a94f');
  g.addColorStop(0.78, '#a67c2c'); g.addColorStop(1, '#6d4c14');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  // bord irrégulier de cire
  x.globalCompositeOperation = 'destination-in';
  x.beginPath();
  for (let a = 0; a <= 64; a++) {
    const t = (a / 64) * Math.PI * 2;
    const r = w * 0.46 * (1 + Math.sin(t * 7) * 0.035 + Math.sin(t * 13 + 1) * 0.025);
    const px = w / 2 + Math.cos(t) * r, py = h / 2 + Math.sin(t) * r;
    a === 0 ? x.moveTo(px, py) : x.lineTo(px, py);
  }
  x.closePath(); x.fill();
  x.globalCompositeOperation = 'source-over';
  // monogramme en creux
  x.save(); x.translate(w / 2, h / 2);
  x.strokeStyle = 'rgba(74,46,4,0.8)'; x.lineWidth = 15; x.lineJoin = 'round';
  x.beginPath();
  const s = w * 0.2;
  x.moveTo(0, s * 0.95);
  x.bezierCurveTo(-s * 1.5, -s * 0.15, -s * 0.6, -s * 1.15, 0, -s * 0.3);
  x.bezierCurveTo(s * 0.6, -s * 1.15, s * 1.5, -s * 0.15, 0, s * 0.95);
  x.stroke();
  x.strokeStyle = 'rgba(255,238,195,0.55)'; x.lineWidth = 5;
  x.stroke();
  x.restore();
  grain(x, w, h, 12);
});

// ── Boîte d'allumettes ───────────────────────────────────────────────────────
export const matchbox = () => make('mbox', 512, 256, (x, w, h) => {
  x.fillStyle = '#7a2033'; x.fillRect(0, 0, w, h);
  fbm(x, w, h, 3, 0.04, 90);
  // bande grattoir
  x.fillStyle = '#2a2026'; x.fillRect(w * 0.06, h * 0.18, w * 0.88, h * 0.64);
  for (let i = 0; i < 5000; i++) {
    x.fillStyle = `rgba(${90 + Math.random() * 60},${80 + Math.random() * 40},${80 + Math.random() * 40},${Math.random() * 0.5})`;
    x.fillRect(w * 0.06 + Math.random() * w * 0.88, h * 0.18 + Math.random() * h * 0.64, 1.6, 1.6);
  }
  grain(x, w, h, 16);
});

// ── Lueur radiale, pour les halos ────────────────────────────────────────────
export const glow = () => make('glow', 256, 256, (x, w, h) => {
  const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, 'rgba(255,228,170,1)');
  g.addColorStop(0.18, 'rgba(255,196,110,0.62)');
  g.addColorStop(0.45, 'rgba(255,150,60,0.2)');
  g.addColorStop(1, 'rgba(255,120,40,0)');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
});

// ── Point doux pour la poussière et les étincelles ───────────────────────────
export const dot = () => make('dot', 64, 64, (x, w, h) => {
  const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,240,215,0.5)');
  g.addColorStop(1, 'rgba(255,230,190,0)');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
});

// ── Texte doré gravé dans une niche ──────────────────────────────────────────
export function label(text, { size = 150, font = '"Cormorant Garamond", Georgia, serif',
  w = 512, h = 256, color = '#f0cf8d', track = 0, weight = 400, italic = false } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.clearRect(0, 0, w, h);
  x.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${font}`;
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.shadowColor = 'rgba(255,190,90,0.85)'; x.shadowBlur = size * 0.3;
  const draw = (fill) => {
    x.fillStyle = fill;
    if (!track) { x.fillText(text, w / 2, h / 2); return; }
    const chars = [...text];
    const tot = chars.reduce((s, ch) => s + x.measureText(ch).width + track, -track);
    let px = w / 2 - tot / 2;
    for (const ch of chars) {
      const cw = x.measureText(ch).width;
      x.fillText(ch, px + cw / 2, h / 2);
      px += cw + track;
    }
  };
  draw(color);
  x.shadowBlur = 0;
  draw(color);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
