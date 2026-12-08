/* UNION · le baobab — l'arborescence du programme en 3D
   Le tronc, c'est l'UNION. Trois branches maîtresses : les trois zones.
   Les rameaux : les familles d'engagements. Les 33 fruits : les engagements.
   Les trois racines : porter, suivre, rendre compte.
   Le baobab est l'arbre à palabres : là où chacun prend la parole.
   Tout est généré par code. */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const C = { bordeaux: 0x601125, bordeauxD: 0x3e0a18, carmin: 0x982b4c, rose: 0xf2a7bd, silver: 0xd9d2d4, ivory: 0xf6efee, abyss: 0x16050b };
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const outBack = (t) => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const clamp01 = (x) => Math.max(0, Math.min(1, x));
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function discTex(soft) {
  const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d");
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  if (soft) { g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.35, "rgba(255,255,255,.55)"); g.addColorStop(1, "rgba(255,255,255,0)"); }
  else { g.addColorStop(0, "#fff"); g.addColorStop(0.9, "#fff"); g.addColorStop(1, "rgba(255,255,255,0)"); }
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t;
}
// tube effilé dont on peut faire « pousser » le tracé (drawRange suit la longueur)
function taper(curve, r0, r1, mat, seg = 28, rad = 9) {
  const g = new THREE.TubeGeometry(curve, seg, 1, rad, false), p = g.attributes.position, c = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const u = i / seg, r = r0 + (r1 - r0) * Math.pow(u, 0.8); curve.getPointAt(u, c);
    for (let j = 0; j <= rad; j++) { const k = i * (rad + 1) + j; v.fromBufferAttribute(p, k).sub(c).multiplyScalar(r).add(c); p.setXYZ(k, v.x, v.y, v.z); }
  }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.castShadow = true; m.userData.seg = seg; m.userData.rad = rad; m.userData.grow = (k) => g.setDrawRange(0, Math.round(clamp01(k) * seg) * rad * 6);
  return m;
}

export function createWorld(canvas, opts = {}) {
  const low = !!opts.low;
  let reduced = !!opts.reduced;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !low, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, low ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = !low; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.fog = new THREE.Fog(C.abyss, 22, 46);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 120);
  scene.add(new THREE.HemisphereLight(0xffe9ee, 0x2a0610, 0.55));
  const key = new THREE.DirectionalLight(0xfff1ea, 2.1); key.position.set(6, 14, 8); key.castShadow = !low;
  key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -10, right: 10, top: 12, bottom: -4, near: 1, far: 40 }); scene.add(key);
  const rim = new THREE.PointLight(0xff6f98, 30, 30, 1.6); rim.position.set(-6, 7, -6); scene.add(rim);
  const under = new THREE.PointLight(0xff8fb0, 0, 14, 1.5); under.position.set(0, 1.2, 0); scene.add(under);

  const world = new THREE.Group(); scene.add(world);
  const R = rng(20262027);
  const soft = discTex(true), hard = discTex(false);

  /* ---- le sol : le disque de l'emblème ---- */
  const ground = new THREE.Mesh(new THREE.CircleGeometry(9.5, 96), new THREE.MeshStandardMaterial({ color: C.bordeauxD, roughness: 0.85, metalness: 0.15 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; world.add(ground);
  const mSilver = new THREE.MeshStandardMaterial({ color: C.silver, metalness: 0.92, roughness: 0.3 });
  const edge = new THREE.Mesh(new THREE.TorusGeometry(9.5, 0.09, 10, 160), mSilver); edge.rotation.x = Math.PI / 2; world.add(edge);
  for (const [r, o] of [[7.2, 0.22], [5, 0.14], [3, 0.1]]) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.02, r + 0.02, 128), new THREE.MeshBasicMaterial({ color: C.rose, transparent: true, opacity: o }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.01; world.add(ring);
  }

  /* ---- le tronc : silhouette de baobab (bouteille) ---- */
  const prof = [[1.5, 0], [1.72, 0.35], [1.88, 1.1], [1.84, 2.1], [1.58, 3.0], [1.22, 3.7], [0.98, 4.15], [0.7, 4.4], [0.001, 4.45]].map(([r, y]) => new THREE.Vector2(r, y));
  const tg = new THREE.LatheGeometry(prof, 64), tp = tg.attributes.position, tv = new THREE.Vector3();
  for (let i = 0; i < tp.count; i++) { tv.fromBufferAttribute(tp, i); const a = Math.atan2(tv.z, tv.x), k = 1 + 0.045 * Math.sin(a * 9 + tv.y * 1.3) + 0.025 * Math.sin(a * 23 - tv.y * 2.1); tp.setXYZ(i, tv.x * k, tv.y, tv.z * k); }
  tg.computeVertexNormals();
  const mTrunk = new THREE.MeshStandardMaterial({ color: 0xb3a6aa, metalness: 0.85, roughness: 0.42, emissive: C.carmin, emissiveIntensity: 0 });
  const trunk = new THREE.Mesh(tg, mTrunk); trunk.castShadow = true; trunk.receiveShadow = true; world.add(trunk);
  // le U de l'emblème gravé sur le tronc
  const uMat = new THREE.MeshStandardMaterial({ color: C.bordeaux, metalness: 0.4, roughness: 0.5, emissive: C.carmin, emissiveIntensity: 0.35 });
  const uS = new THREE.Shape(); uS.moveTo(-0.5, 0.55); uS.lineTo(-0.28, 0.55); uS.lineTo(-0.28, -0.05); uS.absarc(0, -0.05, 0.28, Math.PI, 0, false); uS.lineTo(0.28, 0.55); uS.lineTo(0.5, 0.55); uS.lineTo(0.5, -0.05); uS.absarc(0, -0.05, 0.5, 0, Math.PI, true); uS.closePath();
  const uMesh = new THREE.Mesh(new THREE.ExtrudeGeometry(uS, { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }), uMat);
  uMesh.position.set(0, 1.75, 1.86); uMesh.scale.setScalar(0.9); trunk.add(uMesh);

  /* ---- branches, rameaux, fruits ---- */
  const pillarIds = Object.keys(opts.fragments || {});
  const fams = opts.families || {};
  const pillars = {}, frags = {}, fruitList = [], pickables = [], tubes = [];
  const tmp = new THREE.Vector3();
  const dir = (a) => new THREE.Vector3(Math.sin(a), 0, Math.cos(a));
  const glowMat = (col, o) => new THREE.SpriteMaterial({ map: soft, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: o });
  const leafPos = [], leafCol = [], leafSeed = [];
  pillarIds.forEach((pid, j) => {
    const a = [-1.05, Math.PI, 1.05][j % 3] + (j > 2 ? 0.5 : 0); // zone 1 devant-gauche, 2 au fond, 3 devant-droite
    const d0 = dir(a);
    const mB = new THREE.MeshStandardMaterial({ color: 0xb3a6aa, metalness: 0.85, roughness: 0.42, emissive: C.carmin, emissiveIntensity: 0 });
    const p0 = new THREE.Vector3(0, 3.75, 0), p3 = d0.clone().multiplyScalar(3.1).setY(6.55);
    const main = new THREE.CatmullRomCurve3([p0, d0.clone().multiplyScalar(0.9).setY(4.75), d0.clone().multiplyScalar(2.3).setY(5.75), p3]);
    const mm = taper(main, 0.62, 0.2, mB, 30, 10); mm.userData.pillar = pid; world.add(mm); pickables.push(mm);
    tubes.push({ m: mm, t0: 0.75, t1: 1.75 });
    const pl = pillars[pid] = { a, mat: mB, anchor: p3.clone().add(new THREE.Vector3(0, 0.55, 0)), fruits: [], center: new THREE.Vector3(), glow: 0 };
    const groups = (fams[pid] && fams[pid].length) ? fams[pid] : [opts.fragments[pid]];
    const nF = groups.length;
    groups.forEach((ids, f) => {
      const da = (f - (nF - 1) / 2) * (nF > 3 ? 0.42 : 0.55), af = a + da, df = dir(af);
      const lift = 0.75 + (f % 2) * 0.55 + (nF === 1 ? 0.3 : 0);
      const q = p3.clone().add(df.clone().multiplyScalar(1.9 + (ids.length > 6 ? 0.4 : 0))).add(new THREE.Vector3(0, lift, 0));
      const sub = new THREE.CatmullRomCurve3([p3.clone(), p3.clone().lerp(q, 0.5).add(new THREE.Vector3(0, 0.35, 0)), q]);
      const sm = taper(sub, 0.21, 0.09, mB, 18, 8); sm.userData.pillar = pid; world.add(sm); pickables.push(sm);
      tubes.push({ m: sm, t0: 1.45 + f * 0.08, t1: 2.35 + f * 0.08 });
      const n = ids.length, spread = Math.min(0.5, 2.3 / n);
      ids.forEach((fid, k) => {
        const ak = af + (k - (n - 1) / 2) * spread, dk = dir(ak);
        const up = n > 4 ? ((k % 3) - 1) * 0.55 : 0.25 + R() * 0.45;
        const len = 1.05 + (n > 4 ? (k % 2) * 0.55 : R() * 0.4);
        const fp = q.clone().add(dk.multiplyScalar(len)).add(new THREE.Vector3(0, up + 0.25, 0));
        const tw = new THREE.CatmullRomCurve3([q.clone(), q.clone().lerp(fp, 0.5).add(new THREE.Vector3(0, 0.2, 0)), fp]);
        const twm = taper(tw, 0.075, 0.03, mB, 10, 6); world.add(twm);
        const ti = fruitList.length;
        tubes.push({ m: twm, t0: 2.05 + ti * 0.012, t1: 2.75 + ti * 0.012 });
        // le fruit : une perle de lumière, et l'illustration de l'engagement quand on s'approche
        const g = new THREE.Group(); g.position.copy(fp); world.add(g);
        const orbMat = new THREE.MeshStandardMaterial({ color: 0x8a7a7f, emissive: C.bordeaux, emissiveIntensity: 0.35, metalness: 0.8, roughness: 0.35 });
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.21, 20, 14), orbMat); g.add(orb);
        const halo = new THREE.Sprite(glowMat(C.rose, 0.2)); halo.scale.setScalar(1.15); g.add(halo);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.014, 6, 40), mSilver); g.add(ring);
        const pic = new THREE.Sprite(new THREE.SpriteMaterial({ alphaMap: hard, transparent: true, depthWrite: false, opacity: 0 })); pic.position.y = 0.62; pic.scale.setScalar(0.001); pic.visible = false; g.add(pic);
        const hit = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 6), new THREE.MeshBasicMaterial({ visible: false }));
        hit.userData = { pillar: pid, frag: fid }; g.add(hit); pickables.push(hit);
        const fr = { id: fid, pillar: pid, g, orb, orbMat, halo, ring, pic, pos: fp.clone(), s: 0, t0: 2.68 + ti * 0.028, done: false, phase: R() * 6.28, picOn: 0 };
        frags[fid] = fr; fruitList.push(fr); pl.fruits.push(fr); pl.center.add(fp);
        for (let l = 0; l < (low ? 10 : 22); l++) { // feuillage : une nuée de pétales autour du fruit
          const r = 0.3 + R() * 0.8, th = R() * 6.28, ph = (R() - 0.3) * 2.2;
          leafPos.push(fp.x + Math.cos(th) * Math.cos(ph) * r, fp.y + Math.sin(ph) * r * 0.7 + 0.1, fp.z + Math.sin(th) * Math.cos(ph) * r);
          const c = new THREE.Color([C.rose, C.carmin, 0xffd3df, C.bordeaux][Math.floor(R() * 4)]); leafCol.push(c.r, c.g, c.b); leafSeed.push(ti);
        }
      });
    });
    pl.center.multiplyScalar(1 / pl.fruits.length);
  });
  const leafGeo = new THREE.BufferGeometry();
  leafGeo.setAttribute("position", new THREE.Float32BufferAttribute(leafPos, 3)); leafGeo.setAttribute("color", new THREE.Float32BufferAttribute(leafCol, 3));
  const leafMat = new THREE.PointsMaterial({ size: 0.21, map: soft, vertexColors: true, transparent: true, depthWrite: false, opacity: 0, sizeAttenuation: true, blending: THREE.AdditiveBlending });
  const leaves = new THREE.Points(leafGeo, leafMat); world.add(leaves);

  /* ---- les racines : porter, suivre, rendre compte ---- */
  const steps = opts.steps || [];
  const mRoot = new THREE.MeshStandardMaterial({ color: 0xbfb3b6, metalness: 0.85, roughness: 0.38, emissive: C.rose, emissiveIntensity: 0 });
  const roots = steps.map((id, i) => {
    const a = Math.PI * 0.05 + (i - 1) * 0.95, d = dir(a);
    const end = d.clone().multiplyScalar(5.4).setY(0.04);
    const c = new THREE.CatmullRomCurve3([d.clone().multiplyScalar(1.45).setY(0.32), d.clone().multiplyScalar(2.5).setY(0.1), d.clone().multiplyScalar(3.9).add(dir(a + 1.4).multiplyScalar(0.45)).setY(0.05), end]);
    const m = taper(c, 0.5, 0.04, mRoot, 26, 8); m.scale.y = 0.55; world.add(m); tubes.push({ m, t0: 0.15, t1: 1.3 });
    const lamp = new THREE.Sprite(glowMat(C.rose, 0)); lamp.position.copy(end).setY(0.4); lamp.scale.setScalar(1.6); world.add(lamp);
    return { id, anchor: end.clone().setY(0.9), lamp };
  });

  /* ---- l'étoile de l'emblème, au sommet ---- */
  const starS = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.17 : 0.42, t = (i / 10) * Math.PI * 2 + Math.PI / 2; i ? starS.lineTo(Math.cos(t) * r, Math.sin(t) * r) : starS.moveTo(Math.cos(t) * r, Math.sin(t) * r); } starS.closePath();
  const star = new THREE.Mesh(new THREE.ExtrudeGeometry(starS, { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }), mSilver);
  const starG = new THREE.Group(); starG.position.set(0, 9.9, 0); starG.add(star); star.position.z = -0.05; world.add(starG);
  const starGlow = new THREE.Sprite(glowMat(0xffe6ee, 0.5)); starGlow.scale.setScalar(2.6); starG.add(starGlow);

  /* ---- pollen qui monte ---- */
  const NP = low ? 120 : 260, pp = new Float32Array(NP * 3), ps = [];
  for (let i = 0; i < NP; i++) { const r = Math.sqrt(R()) * 9, t = R() * 6.28; pp[i * 3] = Math.cos(t) * r; pp[i * 3 + 1] = R() * 11; pp[i * 3 + 2] = Math.sin(t) * r; ps.push(0.2 + R() * 0.5); }
  const polGeo = new THREE.BufferGeometry(); polGeo.setAttribute("position", new THREE.BufferAttribute(pp, 3));
  const pollen = new THREE.Points(polGeo, new THREE.PointsMaterial({ size: 0.07, map: soft, color: 0xffd6e0, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(pollen);

  /* ---- éclats : pétales qui jaillissent (fleur qui s'ouvre, zone qui fleurit, étoile) ---- */
  const NB = low ? 500 : 1200, bp = new Float32Array(NB * 3).fill(-999), bc = new Float32Array(NB * 3), bv = new Float32Array(NB * 3), bl = new Float32Array(NB);
  const bGeo = new THREE.BufferGeometry(); bGeo.setAttribute("position", new THREE.BufferAttribute(bp, 3)); bGeo.setAttribute("color", new THREE.BufferAttribute(bc, 3));
  const bursts = new THREE.Points(bGeo, new THREE.PointsMaterial({ size: 0.2, map: soft, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  bursts.frustumCulled = false; world.add(bursts); let bHead = 0;
  const burstCols = [new THREE.Color(C.rose), new THREE.Color(0xffd6e0), new THREE.Color(0xffffff), new THREE.Color(C.carmin)];
  function burst(pos, n, speed, up) {
    if (reduced) return;
    for (let i = 0; i < n; i++) {
      const k = bHead; bHead = (bHead + 1) % NB;
      const th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1), sp = speed * (0.4 + Math.random() * 0.8);
      bp[k * 3] = pos.x; bp[k * 3 + 1] = pos.y; bp[k * 3 + 2] = pos.z;
      bv[k * 3] = Math.sin(ph) * Math.cos(th) * sp; bv[k * 3 + 1] = Math.cos(ph) * sp + (up || 0); bv[k * 3 + 2] = Math.sin(ph) * Math.sin(th) * sp;
      const c = burstCols[(Math.random() * 4) | 0]; bc[k * 3] = c.r; bc[k * 3 + 1] = c.g; bc[k * 3 + 2] = c.b; bl[k] = 1;
    }
    bGeo.attributes.color.needsUpdate = true; wake();
  }
  function stepBursts(dt) {
    let live = false;
    for (let k = 0; k < NB; k++) {
      if (bl[k] <= 0) continue; live = true; bl[k] -= dt * 0.75;
      if (bl[k] <= 0) { bp[k * 3 + 1] = -999; continue; }
      bv[k * 3 + 1] -= dt * 1.6; for (let a = 0; a < 3; a++) { bv[k * 3 + a] *= 0.985; bp[k * 3 + a] += bv[k * 3 + a] * dt; }
      const f = bl[k]; bc[k * 3] *= 0.995; bc[k * 3 + 1] *= 0.993; bc[k * 3 + 2] *= 0.993; if (f < 0.25) { bc[k * 3] *= 0.9; bc[k * 3 + 1] *= 0.9; bc[k * 3 + 2] *= 0.9; }
    }
    if (live) { bGeo.attributes.position.needsUpdate = true; bGeo.attributes.color.needsUpdate = true; }
    return live;
  }
  const waves = [];
  function wave(r1, col, dur) {
    if (reduced) return;
    const m = new THREE.Mesh(new THREE.RingGeometry(0.92, 1, 96), new THREE.MeshBasicMaterial({ color: col || C.rose, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.04; world.add(m); waves.push({ m, t0: performance.now(), r1, dur: dur || 1400 }); wake();
  }
  const flash = new THREE.Sprite(glowMat(0xffffff, 0)); flash.scale.setScalar(9); world.add(flash); let flashK = 0;

  /* ================= la pousse ================= */
  const BUILD_END = 4.6;
  let build = reduced ? null : { started: false, t0: 0 }, holdBuild = !!opts.holdBuild;
  const B = 60 / 112; // la pousse suit la pulsation de la musique
  const beats = [["seed", 0.02], ["trunk", B], ["branches", B * 3], ["fruits", B * 5], ["crown", B * 7]]; let beatI = 0;
  function onBeatFx(name) {
    if (name === "seed") { wave(9.5, C.rose, 1500); setTimeout(() => wave(9.5, 0xffffff, 1500), B * 500); }
    if (name === "trunk") { wave(7, 0xffd6e0, 1100); burst(new THREE.Vector3(0, 0.4, 0), 120, 3.2, 1.5); }
    if (name === "branches") for (const id of Object.keys(pillars)) burst(pillars[id].anchor, 50, 2.2, 0.5);
    if (name === "crown") { flashK = 1; flash.position.copy(starG.position); burst(starG.position, 220, 4.5, 0); wave(9.5, 0xffffff, 1600); }
  }
  function applyBuild(bt) {
    const k = ease(clamp01(bt / 1.0));
    trunk.scale.set(0.55 + 0.45 * k, Math.max(0.02, k), 0.55 + 0.45 * k);
    for (const t of tubes) t.m.userData.grow(ease(clamp01((bt - t.t0) / (t.t1 - t.t0))));
    for (const f of fruitList) { const s0 = f.s; f.s = outBack(clamp01((bt - f.t0) / 0.45)); if (s0 < 0.05 && f.s >= 0.05 && build) burst(f.pos, 10, 1.4, 0.4); }
    leafMat.opacity = 0.85 * clamp01((bt - 2.8) / 1.0);
    starG.scale.setScalar(outBack(clamp01((bt - 3.6) / 0.6)) || 0.001);
    while (beatI < beats.length && bt >= beats[beatI][1]) { if (build && build.started) { onBeatFx(beats[beatI][0]); if (opts.onBeat) opts.onBeat(beats[beatI][0]); } beatI++; }
  }
  function finishBuild() { if (!build) { return; } build = null; applyBuild(99); beatI = beats.length; if (opts.onBuilt) opts.onBuilt(); }
  if (!build) { applyBuild(99); beatI = beats.length; setTimeout(() => opts.onBuilt && opts.onBuilt(), 0); } else applyBuild(0);

  /* ---- la constellation finale : 33 engagements → 1 UNION ---- */
  const uPts = (() => {
    const pts = [], w = 1.7, top = 13.1, bot = 10.4, L = 2 * (top - bot) + Math.PI * w, n = fruitList.length;
    for (let i = 0; i < n; i++) {
      let d = (i / (n - 1)) * L, x, y;
      if (d < top - bot) { x = -w; y = top - d; }
      else if (d < top - bot + Math.PI * w) { const a = Math.PI + (d - (top - bot)) / w; x = Math.cos(a) * w; y = bot + Math.sin(a) * w; }
      else { x = w; y = bot + (d - (top - bot) - Math.PI * w); }
      pts.push(new THREE.Vector3(x, y, 2.2));
    }
    return pts;
  })();
  fruitList.forEach((f, i) => { f.u = uPts[i]; f.fk = 0; });
  const uLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3(uPts).getPoints(160)), new THREE.LineBasicMaterial({ color: 0xffd6e0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  world.add(uLine);
  let finaleOn = 0, finaleT0 = 0;
  const starHome = new THREE.Vector3(0, 9.9, 0), starFin = new THREE.Vector3(2.75, 13.85, 2.2);

  /* ================= caméra ================= */
  let W = 1, H = 1, aspect = 1, mode = "overview", focusId = null, fragFocus = null, panel = "none";
  const cam = { pos: new THREE.Vector3(0, 8, 20), target: new THREE.Vector3(0, 4.5, 0) }, from = { pos: new THREE.Vector3(), target: new THREE.Vector3() }, to = { pos: new THREE.Vector3(), target: new THREE.Vector3() };
  let tween = null;
  function shotFor(m, id) {
    const portrait = aspect < 0.85, th = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    if (m === "finale") return { pos: new THREE.Vector3(0, portrait ? 11.9 : 11.6, portrait ? 21 : 15), target: new THREE.Vector3(0.45, 10.9, 1.5) };
    if (m === "method") return { pos: new THREE.Vector3(0, portrait ? 17 : 13, portrait ? 13 : 12), target: new THREE.Vector3(0, 0.6, 1.2) };
    if (m === "frag" && frags[fragFocus]) {
      const f = frags[fragFocus], out = f.pos.clone().setY(0).normalize(), d = portrait ? 3.6 : 3;
      return { pos: f.pos.clone().addScaledVector(out, d).add(new THREE.Vector3(0, 0.9, 0)), target: f.pos.clone().add(new THREE.Vector3(0, 0.25, 0)) };
    }
    if (m === "pillar" && pillars[id]) {
      const p = pillars[id], out = p.center.clone().setY(0).normalize(), d = portrait ? 7.4 : 6.2;
      return { pos: p.center.clone().addScaledVector(out, d).add(new THREE.Vector3(0, 1.6, 0)), target: p.center.clone().add(new THREE.Vector3(0, 0.15, 0)) };
    }
    const fitW = (portrait ? 7.4 : 8.6) / (th * Math.max(aspect, 0.4)), fitH = 5.8 / th;
    const dist = portrait ? Math.max(14, Math.min(40, Math.max(fitW, fitH))) : Math.max(21, Math.min(40, 7.8 / th, 8.8 / (th * aspect) * 1.0 + 4));
    const elev = 0.4;
    return { pos: new THREE.Vector3(0, 4.6 + Math.sin(elev) * dist, Math.cos(elev) * dist), target: new THREE.Vector3(0, portrait ? 4.6 : 4.4, 0) };
  }
  function go(m, id, instant) {
    if (m !== "overview" && build && !instant) finishBuild();
    mode = m; focusId = id || null;
    const s = shotFor(m, id);
    from.pos.copy(cam.pos); from.target.copy(cam.target); to.pos.copy(s.pos); to.target.copy(s.target);
    if (instant || reduced) { cam.pos.copy(to.pos); cam.target.copy(to.target); tween = null; } else tween = { t0: performance.now(), dur: 1200 };
    wake();
  }

  /* ---------- orbite 3D : glisser dans tous les sens, pincer, incliner ---------- */
  let yaw = 0, yawVel = 0, pitch = 0, pitchVel = 0, zoom = 1, dragging = false, lastX = 0, lastY = 0, downX = 0, downY = 0, moved = false, lastTouch = performance.now();
  let tiltX = 0, tiltY = 0, tiltSX = 0, tiltSY = 0;
  const ptrs = new Map(); let pinch0 = 0, zoom0 = 1;
  const free = () => mode === "overview";
  const lim = () => free() ? { p0: -0.3, p1: 0.7, z0: 0.55, z1: 1.45 } : { p0: -0.25, p1: 0.35, z0: 0.8, z1: 1.2 };
  canvas.addEventListener("pointerdown", (e) => {
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = zoom; moved = true; }
    else { dragging = true; moved = false; lastX = downX = e.clientX; lastY = downY = e.clientY; yawVel = pitchVel = 0; }
    lastTouch = performance.now(); finishBuild(); wake();
  });
  window.addEventListener("pointermove", (e) => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); lastTouch = performance.now();
    if (ptrs.size >= 2) { const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y), L = lim(); zoom = THREE.MathUtils.clamp(zoom0 * pinch0 / Math.max(40, d), L.z0, L.z1); wake(); return; }
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY;
    if (Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY) > 6) moved = true;
    const k = 5.2 / Math.max(320, Math.min(W, H)), L = lim();
    yawVel = dx * k; pitchVel = dy * k * 0.8;
    yaw = free() ? yaw + yawVel : THREE.MathUtils.clamp(yaw + yawVel, -0.7, 0.7);
    pitch = THREE.MathUtils.clamp(pitch + pitchVel, L.p0, L.p1); wake();
  });
  const up = (e) => {
    if (!ptrs.has(e.pointerId)) return; ptrs.delete(e.pointerId);
    if (ptrs.size) { dragging = false; return; }
    if (!dragging) return; dragging = false;
    if (!moved && opts.onPick && e.type === "pointerup") { const hit = pick(e.clientX, e.clientY); if (hit) opts.onPick(hit); }
  };
  window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); const L = lim(); zoom = THREE.MathUtils.clamp(zoom * (1 + Math.sign(e.deltaY) * 0.08), L.z0, L.z1); lastTouch = performance.now(); wake(); }, { passive: false });
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function pick(x, y) {
    const r = canvas.getBoundingClientRect(); ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(pickables, false); if (!hits.length) return null;
    const u = hits.find((h) => h.object.userData.frag) || hits[0], d = u.object.userData;
    return d.frag ? { pillar: d.pillar, frag: d.frag } : d.pillar ? { pillar: d.pillar } : null;
  }

  /* ---------- illustrations sur les fruits (chargées à la demande) ---------- */
  const loader = new THREE.TextureLoader();
  function loadPics(pid) {
    for (const f of (pillars[pid] || { fruits: [] }).fruits) {
      if (f.picLoaded) continue; f.picLoaded = true;
      loader.load("media/f/" + f.id + "-t.jpg", (t) => { t.colorSpace = THREE.SRGBColorSpace; f.pic.material.map = t; f.pic.material.needsUpdate = true; f.pic.visible = true; wake(); }, undefined, () => {});
    }
  }

  /* ================= boucle ================= */
  let running = false, paused = false, idleUntil = 0, litK = 0, primed = false;
  const v = new THREE.Vector3(), vAxis = new THREE.Vector3(), vOff = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  function wake() { idleUntil = performance.now() + 2500; if (!running && !paused) { running = true; requestAnimationFrame(frame); } }
  function frame(now) {
    if (paused) { running = false; return; }
    const t = now / 1000;
    if (build) {
      if (!build.started && !holdBuild) { build.started = true; build.t0 = now + 150; }
      const bt = opts.debugT != null ? opts.debugT : build.started ? (now - build.t0) / 1000 : 0;
      applyBuild(bt); if (bt > BUILD_END && opts.debugT == null) finishBuild();
    }
    if (tween) { const k = Math.min(1, (now - tween.t0) / tween.dur), e = ease(k); cam.pos.lerpVectors(from.pos, to.pos, e); cam.target.lerpVectors(from.target, to.target, e); if (k >= 1) tween = null; }
    if (!dragging && !free()) { yaw *= 0.9; pitch *= 0.9; zoom += (1 - zoom) * 0.1; }
    if (!dragging && ptrs.size < 2) {
      const L = lim();
      if (Math.abs(yawVel) > 0.0001) { yaw = free() ? yaw + yawVel : THREE.MathUtils.clamp(yaw + yawVel, -0.7, 0.7); yawVel *= 0.93; }
      if (Math.abs(pitchVel) > 0.0001) { pitch = THREE.MathUtils.clamp(pitch + pitchVel, L.p0, L.p1); pitchVel *= 0.9; }
      if (free() && !reduced && !tween && now - lastTouch > 3500) yaw += build ? 0.004 : 0.0018; // l'arbre tourne doucement au repos
    }
    tiltSX += (tiltX - tiltSX) * 0.08; tiltSY += (tiltY - tiltSY) * 0.08;
    world.rotation.y = yaw + (reduced ? 0 : tiltSX * 0.25);
    // fruits : apparition, respiration, mûrs = argent
    for (const f of fruitList) {
      const bob = reduced ? 0 : Math.sin(t * 1.6 + f.phase) * 0.05;
      const fin = finaleOn ? clamp01((now - finaleT0 - fruitList.indexOf(f) * 45) / 1500) : 0; f.fk += ((finaleOn ? ease(fin) : 0) - f.fk) * (finaleOn ? 0.25 : 0.08);
      f.g.position.lerpVectors(f.pos, f.u, f.fk); f.g.position.y += bob * (1 - f.fk);
      f.g.scale.setScalar(Math.max(0.001, f.s * (f.done ? 1.18 : 0.72) * (1 + f.fk * 0.35)));
      f.orbMat.emissiveIntensity = (f.done ? 1.15 : 0.35) + f.fk * 0.9; if (f.fk > 0.5 && !f.done) f.orbMat.emissive.setHex(C.rose); else if (!f.done) f.orbMat.emissive.setHex(C.bordeaux);
      if (!reduced) { f.ring.rotation.set(t * 0.9 + f.phase, t * 0.6, 0); f.halo.material.opacity = (f.done || f.fk > 0.5 ? 0.7 : 0.16) + Math.sin(t * 3 + f.phase) * (f.done ? 0.15 : 0.05); }
      const show = (mode === "pillar" || mode === "frag") && f.pillar === focusId && f.pic.visible ? 1 : 0;
      f.picOn += (show - f.picOn) * 0.14; f.pic.material.opacity = f.picOn; f.pic.scale.setScalar(0.001 + f.picOn * (fragFocus === f.id ? 0.95 : 0.7));
    }
    for (const id of Object.keys(pillars)) { const p = pillars[id], frac = p.fruits.filter((f) => f.done).length / p.fruits.length, tg = 0.05 + frac * 0.55 + (id === focusId ? 0.15 : 0) + (p.pulse || 0); p.pulse = (p.pulse || 0) * 0.94; p.glow += (tg - p.glow) * 0.08; p.mat.emissiveIntensity = p.glow; }
    const dt = Math.min(0.05, (now - (frame.last || now)) / 1000); frame.last = now; const bLive = stepBursts(dt);
    for (let i = waves.length - 1; i >= 0; i--) { const w = waves[i], k = clamp01((now - w.t0) / w.dur); w.m.scale.setScalar(0.3 + w.r1 * (1 - Math.pow(1 - k, 3))); w.m.material.opacity = 0.9 * (1 - k); if (k >= 1) { world.remove(w.m); w.m.geometry.dispose(); w.m.material.dispose(); waves.splice(i, 1); } }
    flashK *= 0.9; flash.material.opacity = flashK * 0.9; key.intensity = 2.1 + flashK * 3;
    uLine.material.opacity += ((finaleOn && now - finaleT0 > 2400 ? 0.55 : 0) - uLine.material.opacity) * 0.05;
    starG.position.lerp(finaleOn ? starFin : starHome, 0.05); leafMat.opacity = build ? leafMat.opacity : 0.85 * (1 - (finaleOn ? 0.6 : 0));
    const rootOn = mode === "method" || litK >= 4 ? 1 : 0;
    mRoot.emissiveIntensity += (rootOn * 0.9 - mRoot.emissiveIntensity) * 0.06; under.intensity += (rootOn * 26 - under.intensity) * 0.06;
    roots.forEach((r, i) => { r.lamp.material.opacity += ((mode === "method" ? 0.85 : rootOn * 0.4) * (reduced ? 1 : 0.85 + Math.sin(t * 2 + i) * 0.15) - r.lamp.material.opacity) * 0.1; });
    mTrunk.emissiveIntensity += ((litK >= 4 ? 0.3 : 0) - mTrunk.emissiveIntensity) * 0.05;
    if (!reduced) {
      starG.rotation.y = t * 0.7;
      const a = polGeo.attributes.position.array; for (let i = 0; i < NP; i++) { a[i * 3 + 1] += ps[i] * 0.006; if (a[i * 3 + 1] > 11) a[i * 3 + 1] = 0; } polGeo.attributes.position.needsUpdate = true;
      leaves.rotation.y = Math.sin(t * 0.3) * 0.015;
    }
    camera.position.copy(cam.pos);
    if (build && mode === "overview" && !tween) {
      const raw = clamp01((opts.debugT != null ? opts.debugT : build.started ? (now - build.t0) / 1000 : 0) / BUILD_END), p = 1 - Math.pow(1 - raw, 2.2);
      vOff.copy(cam.pos).sub(cam.target).applyAxisAngle(Y, (1 - p) * -2.6).multiplyScalar(0.42 + 0.58 * p); vOff.y -= (1 - p) * 4.2;
      camera.position.copy(cam.target).add(vOff); camera.position.y = Math.max(0.9, camera.position.y);
    }
    { const pt = pitch + (reduced ? 0 : tiltSY * 0.12); vOff.copy(camera.position).sub(cam.target);
      if (Math.abs(pt) > 1e-4) { vAxis.crossVectors(Y, vOff).normalize(); if (vAxis.lengthSq() > 0) vOff.applyAxisAngle(vAxis, -pt); if (cam.target.y + vOff.y < 0.8) vOff.y = 0.8 - cam.target.y; }
      vOff.multiplyScalar(zoom); camera.position.copy(cam.target).add(vOff); }
    camera.lookAt(cam.target);
    camera.setViewOffset(W, H, mode === "method" ? (W >= 900 ? Math.min(W * 0.46, W >= 2200 && H >= 1200 ? 900 : 620) : W >= 560 && H <= 520 ? W * 0.56 : 0) * 0.6 : 0, mode === "finale" ? H * (aspect < 0.85 ? 0.22 : 0.16) : mode === "method" ? H * (aspect < 0.85 ? 0.28 : 0.12) : mode === "overview" && aspect < 0.85 ? -H * 0.02 : 0, W, H);
    renderer.render(scene, camera);
    if (opts.onMarkers) {
      const out = [];
      for (const id of Object.keys(pillars)) { v.copy(pillars[id].anchor).applyAxisAngle(Y, world.rotation.y).project(camera); out.push({ id, z: v.z, x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, visible: v.z < 1 && !build }); }
      for (const r of roots) { v.copy(r.anchor).applyAxisAngle(Y, world.rotation.y).project(camera); out.push({ id: r.id, step: true, x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, visible: mode === "method" && v.z < 1 }); }
      opts.onMarkers(out);
    }
    if (!reduced || tween || dragging || build || bLive || waves.length || now < idleUntil) requestAnimationFrame(frame); else running = false;
  }
  function resize() {
    W = canvas.clientWidth || window.innerWidth; H = canvas.clientHeight || window.innerHeight; aspect = W / H;
    renderer.setSize(W, H, false); camera.aspect = aspect; camera.fov = aspect < 0.85 ? 52 : 40; camera.updateProjectionMatrix();
    go(mode, focusId, true);
  }
  window.addEventListener("resize", resize); resize(); wake();

  return {
    overview(p) { panel = p || "none"; fragFocus = null; go("overview"); },
    focus(id, p) { fragFocus = null; panel = p || "none"; loadPics(id); go("pillar", id); },
    method(p) { panel = p || "none"; go("method"); },
    fragment(pid, fid, p) { fragFocus = fid; panel = p || "none"; loadPics(pid); go("frag", pid); },
    setCollected(ids) {
      const set = new Set(ids);
      for (const f of fruitList) { const d = set.has(f.id); if (d === f.done) continue; f.done = d; f.orbMat.color.set(d ? C.carmin : 0x8a7a7f); f.orbMat.emissive.set(d ? C.rose : C.bordeaux); f.orbMat.emissiveIntensity = d ? 1.15 : 0.35; f.orbMat.metalness = d ? 0.3 : 0.8; f.halo.material.color.set(d ? C.rose : C.rose); if (d && primed) burst(tmp.copy(f.pos).applyAxisAngle(Y, 0), 40, 1.8, 0.6); }
      primed = true;
      for (const id of Object.keys(pillars)) pillars[id].done = pillars[id].fruits.every((f) => f.done);
      wake();
    },
    setLit(k) { litK = k; wake(); },
    bloom(pid) { const p = pillars[pid]; if (!p) return; p.pulse = 0.9; for (const f of p.fruits) burst(f.pos, 34, 2.4, 1); burst(p.anchor, 80, 3, 1.2); wave(9.5, C.rose, 1600); flashK = 0.5; flash.position.copy(p.anchor); wake(); },
    finale(on) { if (on && !finaleOn) { finaleT0 = performance.now(); setTimeout(() => { if (finaleOn) { flashK = 1; flash.position.set(0, 11.5, 2.2); for (const f of fruitList) burst(f.u, 8, 1.2, 0); } }, 2300); } finaleOn = on ? 1 : 0; if (on) { fragFocus = null; go("finale"); } wake(); },
    startBuild() { holdBuild = false; wake(); },
    pickAt(x, y) { return pick(x, y); },
    setPanel(p) { panel = p; },
    setPaused(b) { paused = b; if (!b) wake(); },
    setReduced(b) { reduced = b; if (b) { finishBuild(); tween = null; go(mode, focusId, true); } wake(); },
    skipIntro: finishBuild,
    setTilt(x, y) { tiltX = x; tiltY = y; if (Math.abs(x - tiltSX) + Math.abs(y - tiltSY) > 0.002) wake(); },
    resetView() { pitch = 0; zoom = 1; wake(); }
  };
}
