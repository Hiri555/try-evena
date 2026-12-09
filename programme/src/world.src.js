/* UNION · THE GAMEPLAN — le monde
   L'emblème devient un lieu : le disque bordeaux est le socle, le U argent
   le monument d'origine, le ruban se détache du U et devient le chemin qui
   relie les trois piliers, puis se referme en anneau (porter, suivre,
   rendre compte). Tout est généré par code : aucune image, aucun modèle. */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

const C = {
  bordeaux: 0x601125, bordeauxD: 0x3e0a18, carmin: 0x982b4c,
  silver: 0xd9d2d4, ivory: 0xf6efee, abyss: 0x16050b
};

export function createWorld(canvas, opts = {}) {
  const low = !!opts.low;
  let reduced = !!opts.reduced;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !low, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, low ? 1.25 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  renderer.shadowMap.enabled = !low;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.38;

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200);

  /* ---------- lumière : clé chaude, contre-jour carmin ---------- */
  const key = new THREE.DirectionalLight(0xfff3ec, 2.1);
  key.position.set(-6, 14, 9);
  key.castShadow = !low;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
  key.shadow.bias = -0.0006; key.shadow.normalBias = 0.02;
  scene.add(key);
  const rim = new THREE.PointLight(C.carmin, 60, 30, 1.6); rim.position.set(3, 6, -7); scene.add(rim);
  const fill = new THREE.HemisphereLight(0xfff0f2, C.bordeauxD, 0.35); scene.add(fill);

  const world = new THREE.Group(); scene.add(world);

  /* ---------- matières ---------- */
  const mSilver = new THREE.MeshPhysicalMaterial({ color: C.silver, metalness: 1, roughness: 0.26, clearcoat: 0.4, clearcoatRoughness: 0.2 });
  const mSilverBrushed = new THREE.MeshStandardMaterial({ color: 0xcfc6c8, metalness: 1, roughness: 0.42 });
  const mIvory = new THREE.MeshPhysicalMaterial({ color: C.ivory, roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.25, map: marbleTexture(low ? 512 : 1024) });
  const mBordeaux = new THREE.MeshPhysicalMaterial({ color: C.bordeaux, roughness: 0.46, clearcoat: 0.6, clearcoatRoughness: 0.3 });
  const mBordeauxD = new THREE.MeshStandardMaterial({ color: C.bordeauxD, roughness: 0.6 });
  const mRibbon = new THREE.MeshPhysicalMaterial({ color: 0x7e1733, roughness: 0.32, sheen: 1, sheenColor: new THREE.Color(0xff8fb0), sheenRoughness: 0.35, clearcoat: 0.35, side: THREE.DoubleSide });

  const shadowy = (m) => { m.castShadow = !low; m.receiveShadow = !low; return m; };

  /* ---------- le disque de l'emblème ---------- */
  const R = 7;
  const discTop = new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: discTexture(low ? 1024 : 2048), roughness: 0.55, clearcoat: 0.3, clearcoatRoughness: 0.35 });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 1.015, 0.5, 128, 1), [mBordeauxD, discTop, mBordeauxD]);
  disc.position.y = -0.25; disc.receiveShadow = !low; world.add(disc);
  // filets d'argent du médaillon
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(R + 0.04, 0.1, 18, 220), mSilver); ring1.rotation.x = Math.PI / 2; world.add(ring1);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(R - 0.42, 0.028, 10, 220), mSilver); ring2.rotation.x = Math.PI / 2; ring2.position.y = 0.01; world.add(ring2);
  // les anneaux d'argent qui enlacent l'emblème : ils orbitent lentement
  const orbitA = new THREE.Mesh(new THREE.TorusGeometry(R + 0.85, 0.05, 12, 260), mSilverBrushed);
  const orbitB = new THREE.Mesh(new THREE.TorusGeometry(R + 1.25, 0.032, 12, 260), mSilverBrushed);
  const orbA = new THREE.Group(); orbA.add(orbitA); orbitA.rotation.x = Math.PI / 2; orbA.rotation.z = 0.09; orbA.position.y = -0.1; world.add(orbA);
  const orbB = new THREE.Group(); orbB.add(orbitB); orbitB.rotation.x = Math.PI / 2; orbB.rotation.x = -0.07; orbB.position.y = -0.2; world.add(orbB);

  /* ---------- le U monumental ---------- */
  const uGroup = new THREE.Group(); uGroup.position.set(0, 0, -1.6); world.add(uGroup);
  const uGeo = uShape(); const U = shadowy(new THREE.Mesh(uGeo, mSilver)); uGroup.add(U);
  const uBase = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(1.95, 2.1, 0.22, 8), mBordeaux)); uBase.position.y = 0.11; uGroup.add(uBase);
  const uBase2 = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.4, 0.08, 8), mSilverBrushed)); uBase2.position.y = 0.04; uGroup.add(uBase2);

  /* ---------- les trois piliers (positions sur le disque) ---------- */
  const P = {
    quotidien: new THREE.Vector3(-4.35, 0, 1.55),
    avenir: new THREE.Vector3(0, 0, 4.3),
    ecole: new THREE.Vector3(4.35, 0, 1.55)
  };
  const pillars = {};
  for (const id of Object.keys(P)) {
    const g = new THREE.Group(); g.position.copy(P[id]); world.add(g);
    const tier1 = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.5, 0.22, 8), mBordeaux)); tier1.position.y = 0.11;
    const tier2 = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.3, 0.24, 8), mIvory)); tier2.position.y = 0.34;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(1.305, 1.305, 0.035, 8), mSilver); band.position.y = 0.235;
    g.add(tier1, tier2, band);
    const mon = new THREE.Group(); mon.position.y = 0.46; g.add(mon);
    if (id === "quotidien") portico(mon); else if (id === "avenir") passage(mon); else agora(mon);
    // halo de sélection, invisible au repos
    const halo = new THREE.Mesh(new THREE.RingGeometry(1.55, 1.72, 64), new THREE.MeshBasicMaterial({ color: 0xffd9e3, transparent: true, opacity: 0, side: THREE.DoubleSide }));
    halo.rotation.x = -Math.PI / 2; halo.position.y = 0.02; g.add(halo);
    g.traverse((o) => { o.userData.pillar = id; });
    pillars[id] = { group: g, halo, proc: [tier1, tier2, band, mon], anchor: new THREE.Vector3(P[id].x, 3.05, P[id].z) };
  }

  function portico(g) {
    // I · Le portique : l'arcade des lieux de vie (accueil, restauration, lieux de culte)
    const s = new THREE.Shape(); const w = 1.7, h = 1.25;
    s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.lineTo(-w / 2, 0);
    const n = 3, aw = 0.36, gap = (w - n * aw) / (n + 1);
    for (let i = 0; i < n; i++) {
      const x0 = -w / 2 + gap + i * (aw + gap), x1 = x0 + aw, ah = 0.72;
      const hole = new THREE.Path(); hole.moveTo(x0, 0); hole.lineTo(x1, 0); hole.lineTo(x1, ah);
      hole.absarc((x0 + x1) / 2, ah, aw / 2, 0, Math.PI, false); hole.lineTo(x0, 0); s.holes.push(hole);
    }
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 2, curveSegments: 24 });
    geo.translate(0, 0, -0.21);
    const arc = shadowy(new THREE.Mesh(geo, mIvory)); g.add(arc);
    const cornice = shadowy(new THREE.Mesh(new THREE.BoxGeometry(w + 0.22, 0.09, 0.6), mSilver)); cornice.position.y = h + 0.05; g.add(cornice);
    const pedi = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(0.0001, 0.62, 0.32, 3, 1), mBordeaux));
    pedi.rotation.set(Math.PI / 2, 0, 0); pedi.scale.set(1.55, 0.95, 1); pedi.rotation.z = Math.PI; pedi.position.y = h + 0.24;
    pedi.rotation.set(0, 0, 0); pedi.scale.set(1.5, 1, 0.48); pedi.position.y = h + 0.26; g.add(pedi);
    g.rotation.y = 0.55;
  }
  function passage(g) {
    // II · Les travées : des marches qui montent vers une porte (« un diplôme ouvre une porte »)
    const steps = 6;
    for (let i = 0; i < steps; i++) {
      const st = shadowy(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.13 * (i + 1), 0.3), i % 2 ? mBordeaux : mIvory));
      st.position.set(0, (0.13 * (i + 1)) / 2, 0.82 - i * 0.3); g.add(st);
    }
    const topY = 0.13 * steps;
    const postG = new THREE.BoxGeometry(0.1, 0.95, 0.1);
    const p1 = shadowy(new THREE.Mesh(postG, mSilver)); p1.position.set(-0.36, topY + 0.47, -0.82);
    const p2 = shadowy(new THREE.Mesh(postG, mSilver)); p2.position.set(0.36, topY + 0.47, -0.82);
    const lin = shadowy(new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.1, 0.14), mSilver)); lin.position.set(0, topY + 0.98, -0.82);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.9), new THREE.MeshBasicMaterial({ color: 0xffe6ec, transparent: true, opacity: 0.55 }));
    glow.position.set(0, topY + 0.46, -0.83);
    g.add(p1, p2, lin, glow);
    g.rotation.y = 0.0;
  }
  function agora(g) {
    // III · L'agora : un cercle de colonnes autour d'une étoile, le lieu où l'école se rassemble
    const n = 10, r = 0.86;
    const colG = new THREE.CylinderGeometry(0.06, 0.07, 0.95, 12);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const c = shadowy(new THREE.Mesh(colG, mIvory)); c.position.set(Math.cos(a) * r, 0.47, Math.sin(a) * r); g.add(c);
    }
    const crown = shadowy(new THREE.Mesh(new THREE.TorusGeometry(r, 0.06, 12, 64), mSilver)); crown.rotation.x = Math.PI / 2; crown.position.y = 0.98; g.add(crown);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(0.7, 48), mBordeaux); floor.rotation.x = -Math.PI / 2; floor.position.y = 0.005; g.add(floor);
    const st = shadowy(new THREE.Mesh(starGeo(0.34, 0.14, 0.09), mSilver)); st.position.y = 0.62; st.userData.spin = 1; g.add(st);
  }

  /* ---------- étoiles de l'emblème ---------- */
  const spinners = [];
  const bigStar = shadowy(new THREE.Mesh(starGeo(0.46, 0.19, 0.12), mSilver)); bigStar.position.set(2.15, 4.75, -1.55); world.add(bigStar); spinners.push(bigStar);
  for (const [x, z] of [[-6.15, -0.9], [6.15, -0.9], [0, -6.1]]) {
    const s = new THREE.Mesh(starGeo(0.2, 0.08, 0.05), mSilver); s.position.set(x, 0.06, z); s.rotation.x = -Math.PI / 2; world.add(s);
  }
  world.traverse((o) => { if (o.userData && o.userData.spin) spinners.push(o); });

  /* ---------- le ruban ---------- */
  const pts = [
    [2.1, 4.55, -1.5], [1.5, 3.7, -0.95], [0.55, 2.75, -0.95], [-0.6, 2.0, -0.95], [-1.55, 1.45, -1.65],
    [-2.25, 1.05, -2.35], [-2.75, 0.62, -1.4], [-2.6, 0.2, -0.1], [-3.1, 0.06, 1.0],
    [-3.4, 0.07, 3.0], [-1.7, 0.06, 4.9], [0.6, 0.07, 6.0], [2.6, 0.06, 4.6],
    [3.25, 0.07, 3.0], [5.0, 0.06, 0.2], [5.4, 0.07, -2.6], [3.6, 0.06, -4.9], [0.0, 0.07, -5.65],
    [-3.6, 0.06, -4.85], [-5.4, 0.07, -2.4], [-5.75, 0.06, 0.4]
  ].map((p) => new THREE.Vector3(p[0], p[1], p[2]));
  const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
  const SEG = low ? 420 : 720;
  const ribbon = buildRibbon(curve, SEG, (t) => (t < 0.28 ? 0.62 - t * 0.5 : 0.48) * (t > 0.96 ? Math.max(0.05, (1 - t) / 0.04) : 1),
    (t) => (t < 0.3 ? Math.sin(t * 22) * 0.9 + 0.6 : 0));
  const ribbonMesh = new THREE.Mesh(ribbon.geo, mRibbon); ribbonMesh.castShadow = !low; ribbonMesh.receiveShadow = !low; world.add(ribbonMesh);
  const edgeMat = mSilver;
  const edgeL = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ribbon.left), SEG, 0.022, 5, false), edgeMat);
  const edgeR = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ribbon.right), SEG, 0.022, 5, false), edgeMat);
  world.add(edgeL, edgeR);
  const ribbonParts = [ribbonMesh, edgeL, edgeR];
  const fullCounts = ribbonParts.map((m) => m.geometry.index.count);
  function setRibbon(p) {
    ribbonParts.forEach((m, i) => {
      const per = i === 0 ? 6 : 5 * 6; // indices par segment
      const segs = Math.floor(p * SEG);
      m.geometry.setDrawRange(0, Math.min(fullCounts[i], segs * per));
    });
  }

  /* ---------- poussière d'argent ---------- */
  let dust = null;
  if (!low) {
    const N = 260, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2, r = 2 + Math.random() * 9;
      pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = 0.6 + Math.random() * 7; pos[i * 3 + 2] = Math.sin(a) * r;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    dust = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xf1d9df, size: 0.045, transparent: true, opacity: 0.65, depthWrite: false }));
    world.add(dust);
  }

  /* ---------- reflet doux sous le monde suspendu ---------- */
  const under = new THREE.Mesh(new THREE.CircleGeometry(11, 64), new THREE.MeshBasicMaterial({ map: radialTexture(), transparent: true, depthWrite: false }));
  under.rotation.x = -Math.PI / 2; under.position.y = -1.4; world.add(under);

  /* ================= « le monde se construit » (grammaire du kit d'animation) =================
     Chaque pièce a une heure d'arrivée : elle tombe (accélération), touche, s'écrase puis rebondit
     (amorti), comme les blocs d'une construction. Tout est fonction du temps : interrompable. */
  const BUILD_END = 3.5;
  let build = reduced ? null : { t0: 0, started: false };
  let holdBuild = !!opts.holdBuild;
  const drops = [];
  function dropIn(obj, T, o = {}) {
    drops.push({ obj, T, D: o.D || 0.28, h0: o.h0 == null ? 2.2 : o.h0, sq: o.sq == null ? 0.2 : o.sq, spin: o.spin || 0,
      y: obj.position.y, s: obj.scale.clone(), ry: obj.rotation.y });
    if (build) obj.scale.setScalar(0.0001);
  }
  function applyDrop(d, t) {
    const u = t - (d.T - d.D), o = d.obj;
    if (u < 0) { o.scale.setScalar(0.0001); return; }
    if (t < d.T) { const p = u / d.D; o.position.y = d.y + d.h0 * (1 - p * p); const sc = 0.55 + 0.45 * p; o.scale.copy(d.s).multiplyScalar(sc); o.rotation.y = d.ry + (1 - p) * (1 - p) * d.spin; return; }
    const v = t - d.T, sq = d.sq * Math.exp(-v * 14) * Math.cos(v * 34);
    o.position.y = d.y + (v < 0.16 ? 0.05 * Math.abs(d.h0) / 2.2 * Math.sin(Math.PI * v / 0.16) : 0);
    o.scale.set(d.s.x * (1 + sq * 0.45), d.s.y * (1 - sq), d.s.z * (1 + sq * 0.45)); o.rotation.y = d.ry;
  }
  function settleDrops() { for (const d of drops) { d.obj.position.y = d.y; d.obj.scale.copy(d.s); d.obj.rotation.y = d.ry; } }
  // le calendrier de la construction
  dropIn(disc, 0.55, { h0: -2.6, D: 0.5, sq: 0.06 });
  dropIn(ring1, 0.7, { h0: 1.2, D: 0.3, sq: 0.1 }); dropIn(ring2, 0.78, { h0: 1.2, D: 0.3, sq: 0.1 });
  dropIn(orbA, 1.0, { h0: 3, D: 0.45, sq: 0.08 }); dropIn(orbB, 1.12, { h0: 3.4, D: 0.45, sq: 0.08 });
  ["quotidien", "avenir", "ecole"].forEach((id, i) => {
    const pr = pillars[id].proc, T = 0.95 + i * 0.16;
    dropIn(pr[0], T, { h0: 2.6 }); dropIn(pr[1], T + 0.14, { h0: 2.6 }); dropIn(pr[2], T + 0.14, { h0: 2.6 }); dropIn(pr[3], T + 0.34, { h0: 3, sq: 0.26, spin: 0.8 });
  });
  dropIn(uBase2, 1.25, { h0: 2 }); dropIn(uBase, 1.36, { h0: 2.2 });
  const T_SLAM = 1.72; dropIn(U, T_SLAM, { h0: 7.5, D: 0.36, sq: 0.3 });
  const T_STAR = 2.5; dropIn(bigStar, T_STAR, { h0: 4, D: 0.3, sq: 0.22, spin: 1.4 });
  // poussière d'argent soulevée par l'arrivée du U
  const NDUST = low ? 18 : 34, puff = [];
  const puffMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0xe9e1e3, metalness: 0.6, roughness: 0.35 }), NDUST);
  puffMesh.frustumCulled = false; world.add(puffMesh);
  for (let i = 0; i < NDUST; i++) puff.push({ a: (i / NDUST) * Math.PI * 2 + (Math.random() - 0.5) * 0.5, r0: 1.7 + Math.random() * 0.4, v: 2 + Math.random() * 3.4, u: 0.6 + Math.random() * 2.4, s: 0.06 + Math.random() * 0.09, life: 0.55 + Math.random() * 0.35, spin: (Math.random() - 0.5) * 8 });
  const Z0 = new THREE.Matrix4().makeScale(0, 0, 0), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e4 = new THREE.Euler(), v4 = new THREE.Vector3(), s4 = new THREE.Vector3();
  function updatePuff(t) {
    const ad = t - T_SLAM;
    puff.forEach((d, i) => {
      if (ad < 0 || ad > d.life) { puffMesh.setMatrixAt(i, Z0); return; }
      const hd = (d.v * (1 - Math.exp(-5 * ad))) / 5, y = 0.25 + d.u * ad - 2.6 * ad * ad, sc = d.s * (1 - Math.pow(ad / d.life, 1.8));
      q4.setFromEuler(e4.set(d.spin * ad, d.spin * ad * 0.7, 0));
      puffMesh.setMatrixAt(i, m4.compose(v4.set(Math.cos(d.a) * (hd + d.r0), Math.max(0.05, y), -1.6 + Math.sin(d.a) * (hd + d.r0)), q4, s4.set(sc, sc, sc)));
    });
    puffMesh.instanceMatrix.needsUpdate = true;
  }
  // tête lumineuse qui trace le ruban (le point mobile du parcours)
  const head = new THREE.Group();
  head.add(new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), new THREE.MeshBasicMaterial({ color: 0xfff4f6 })));
  const headGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffc2d4, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  headGlow.scale.setScalar(1.2); head.add(headGlow); head.visible = false; world.add(head);
  function placeHead(p) { if (p <= 0 || p >= 1) { head.visible = false; return; } head.visible = true; head.position.copy(curve.getPointAt(Math.min(0.999, p))); head.position.y += 0.08; }

  /* ---------- la méthode : trois jalons plantés sur l'anneau (épingles qui tombent et rebondissent) ---------- */
  const STEP_T = [0.715, 0.83, 0.945], STEP_ID = ["porter", "suivre", "rendre"];
  const pinMatHead = new THREE.MeshPhysicalMaterial({ color: 0x8a1c3a, roughness: 0.3, clearcoat: 0.8 });
  const pins = STEP_T.map((t, i) => {
    const g = new THREE.Group(), base = curve.getPointAt(t);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.9, 20), mSilver); tip.rotation.x = Math.PI; tip.position.y = 0.45;
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.34, 32, 20), pinMatHead); hd.position.y = 1.15;
    const rg = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.035, 10, 40), mSilver); rg.position.y = 1.15; rg.rotation.x = Math.PI / 2;
    g.add(tip, hd, rg); g.traverse((m) => { if (m.isMesh) m.castShadow = !low; });
    g.position.set(base.x, 0.08, base.z); g.scale.setScalar(0.0001); world.add(g);
    return { g, id: STEP_ID[i], T: 0, on: false, anchor: new THREE.Vector3(base.x, 1.75, base.z) };
  });
  let methodT0 = 0;
  function updatePins(now) {
    const show = mode === "method";
    pins.forEach((pn, i) => {
      if (!show) { const s = pn.g.scale.x; if (s > 0.001) pn.g.scale.setScalar(Math.max(0.0001, s * 0.8)); pn.on = false; return; }
      const pt = reduced ? 9 : (now - methodT0) / 1000 - (0.55 + i * 0.38);
      let py = 4, sc = 1;
      if (pt < 0) { pn.g.scale.setScalar(0.0001); pn.on = false; return; }
      if (pt < 0.28) py = 4 * (1 - Math.pow(pt / 0.28, 2)); else if (pt < 0.5) py = 0.5 * Math.sin(Math.PI * (pt - 0.28) / 0.22); else py = 0;
      const sq = pt > 0.28 && pt < 0.4 ? 1 - 0.18 * Math.sin(Math.PI * (pt - 0.28) / 0.12) : 1;
      pn.g.position.y = 0.08 + py; pn.g.scale.set(sc / Math.sqrt(sq), sc * sq, sc / Math.sqrt(sq)); pn.on = pt > 0.3;
    });
  }

  /* ---------- fragments : une sphère de lumière par proposition, en arc autour de chaque monument ---------- */
  const frags = {}; // id de proposition -> { mesh, ring, glow, pos, pillar }
  const fragGeo = new THREE.IcosahedronGeometry(0.16, 2), ringGeo = new THREE.TorusGeometry(0.25, 0.012, 8, 48);
  const glowTex = glowTexture();
  const mFragOn = new THREE.MeshStandardMaterial({ color: 0xffb3c7, emissive: 0xc2305a, emissiveIntensity: 1.5, roughness: 0.25, metalness: 0.2 });
  const mFragDone = new THREE.MeshStandardMaterial({ color: 0xf2eced, emissive: 0x9a9092, emissiveIntensity: 0.35, roughness: 0.18, metalness: 1 });
  if (opts.fragments) for (const pid of Object.keys(opts.fragments)) {
    const ids = opts.fragments[pid], n = ids.length, base = Math.atan2(P[pid].x, P[pid].z);
    const rows = n > 9 ? 2 : 1, perRow = Math.ceil(n / rows);
    ids.forEach((fid, i) => {
      const row = Math.floor(i / perRow), j = i - row * perRow, m = Math.min(perRow, n - row * perRow);
      const spread = Math.min(Math.PI * 1.15, m * 0.34), a = base + (m === 1 ? 0 : -spread / 2 + (spread * j) / (m - 1));
      const r = 2.05 + row * 0.85, y = 1.15 + row * 0.95 + (j % 2) * 0.32;
      const pos = new THREE.Vector3(P[pid].x + Math.sin(a) * r, y, P[pid].z + Math.cos(a) * r);
      const g = new THREE.Group(); g.position.copy(pos);
      const mesh = new THREE.Mesh(fragGeo, mFragOn); const ring = new THREE.Mesh(ringGeo, mSilver);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff7aa0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 }));
      glow.scale.setScalar(0.95); g.add(mesh, ring, glow);
      const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, y, 4), new THREE.MeshBasicMaterial({ color: 0xffc9d6, transparent: true, opacity: 0.25 }));
      thread.position.y = -y / 2; g.add(thread);
      g.traverse((o) => { o.userData.frag = fid; o.userData.pillar = pid; });
      g.scale.setScalar(0.0001); world.add(g);
      frags[fid] = { g, mesh, ring, glow, pos, pillar: pid, phase: i * 0.7, done: false, s: 0 };
    });
  }
  function setCollected(list) {
    const set = new Set(list || []);
    for (const id of Object.keys(frags)) { const f = frags[id]; f.done = set.has(id); f.mesh.material = f.done ? mFragDone : mFragOn; f.glow.material.color.set(f.done ? 0xfff1f4 : 0xff7aa0); f.glow.material.opacity = f.done ? 0.35 : 0.9; }
    wake();
  }
  let fragFocus = null;
  function updateFrags(t) {
    for (const id of Object.keys(frags)) {
      const f = frags[id];
      const target = build ? 0 : mode === "overview" ? 0.55 : (mode === "pillar" || mode === "frag") && f.pillar === focusId ? (id === fragFocus ? 1.5 : 1) : 0.4;
      f.s += (target - f.s) * 0.12; f.g.scale.setScalar(Math.max(0.0001, f.s));
      if (!reduced) { f.g.position.y = f.pos.y + Math.sin(t * 1.4 + f.phase) * 0.07; f.ring.rotation.set(t * 0.8 + f.phase, t * 0.5, 0); if (!f.done) f.glow.scale.setScalar(0.85 + Math.sin(t * 3 + f.phase) * 0.12); }
    }
  }
  // le chemin parcouru s'allume : ruban de lumière superposé au ruban
  const litMesh = new THREE.Mesh(ribbon.geo, new THREE.MeshBasicMaterial({ color: 0xff9fbd, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  litMesh.renderOrder = 2; world.add(litMesh);
  const tOf = (p3) => { let best = 0, bd = 1e9; for (let i = 0; i <= 400; i++) { const q = curve.getPointAt(i / 400); const d = (q.x - p3.x) ** 2 + (q.z - p3.z) ** 2 + (q.y > 0.5 ? 50 : 0); if (d < bd) { bd = d; best = i / 400; } } return best; };
  const LIT = [0.27, tOf(P.quotidien) + 0.03, tOf(P.avenir) + 0.03, tOf(P.ecole) + 0.03, 1];
  let litNow = 0, litTarget = 0;
  function drawLit(p) { litMesh.geometry = ribbon.geo; litMesh.visible = p > 0.001; litMesh.userData.p = p; }
  litMesh.onBeforeRender = () => {};
  const litGeo = ribbon.geo.clone(); litMesh.geometry = litGeo;
  function setLitRange(p) { litGeo.setDrawRange(0, Math.floor(p * SEG) * 6); litMesh.visible = p > 0.001; }
  setLitRange(0);

  /* ---------- maquettes 3D sculptées (générées puis optimisées), chargées après le premier rendu ---------- */
  const grows = [];
  function loadModels() {
    if (!opts.models) return;
    const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
    for (const id of Object.keys(opts.models)) {
      if (!pillars[id]) continue;
      const url = opts.models[id];
      const fetchModel = (done, fail) => {
        // Le modèle est livré en JSON (GLB encodé base64) : seul format de données servi partout, aperçu compris.
        if (!/\.json$/.test(url)) return loader.load(url, done, undefined, fail);
        fetch(url).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((j) => {
          const bin = atob(j.glb), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
          loader.parse(u8.buffer, "", done, fail);
        }).catch(fail);
      };
      fetchModel((gltf) => {
        const o = gltf.scene, box = new THREE.Box3().setFromObject(o), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
        o.position.set(-c.x, -box.min.y, -c.z);
        const holder = new THREE.Group(); holder.add(o);
        const k = 3.15 / Math.max(size.x, size.z); holder.userData.k = k;
        const out = P[id].clone().setY(0).normalize(); holder.rotation.y = Math.atan2(out.x, out.z);
        o.traverse((m) => {
          m.userData.pillar = id;
          if (m.isMesh) { m.castShadow = !low; m.receiveShadow = !low; if (m.material) { m.material.envMapIntensity = 0.6; if ("roughness" in m.material) m.material.roughness = Math.min(m.material.roughness, 0.7); } }
        });
        const p = pillars[id]; p.group.add(holder);
        p.anchor.y = size.y * k + 0.55;
        p.proc.forEach((m) => { m.visible = false; }); for (let i = drops.length - 1; i >= 0; i--) if (p.proc.includes(drops[i].obj)) drops.splice(i, 1);
        if (reduced) holder.scale.setScalar(k); else { holder.scale.setScalar(0.001); grows.push({ holder, k, t0: Math.max(performance.now(), build ? build.t0 + 2900 : 0) + Object.keys(opts.models).indexOf(id) * 200 }); }
        wake();
      }, () => {});
    }
  }

  /* ================= caméra : plans et transitions ================= */
  const cam = { pos: new THREE.Vector3(), target: new THREE.Vector3(), shiftX: 0, shiftY: 0 };
  const from = { pos: new THREE.Vector3(), target: new THREE.Vector3(), shiftX: 0, shiftY: 0 };
  const to = { pos: new THREE.Vector3(), target: new THREE.Vector3(), shiftX: 0, shiftY: 0 };
  let tween = null;
  let W = 1, H = 1, aspect = 1;
  let mode = "overview", focusId = null, panel = "none"; // panel: none | bottom | right

  function shotFor(m, id) {
    const portrait = aspect < 0.85;
    if (m === "overview") {
      const elev = portrait ? 1.04 : 0.62; // rad au-dessus de l'horizon
      const fit = (portrait ? 7.7 : 8.2) / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * aspect); // tout le disque tient en largeur
      const dist = portrait ? Math.max(fit, 22) : Math.max(21 + (aspect < 1.3 ? 3 : 0), fit * 0.8);
      return { pos: new THREE.Vector3(0, Math.sin(elev) * dist, Math.cos(elev) * dist), target: new THREE.Vector3(0, portrait ? 0.4 : 0.9, portrait ? 0.4 : 0.2) };
    }
    if (m === "method") {
      const dist = portrait ? Math.max(24, 6.6 / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * aspect)) : 24;
      return portrait ? { pos: new THREE.Vector3(0, dist * 0.86, dist * 0.32 - 2.6), target: new THREE.Vector3(0, 0, -2.6) }
        : { pos: new THREE.Vector3(0, dist * 0.93, dist * 0.37), target: new THREE.Vector3(0, 0, 0) };
    }
    if (m === "frag" && frags[fragFocus]) {
      const f = frags[fragFocus], out = f.pos.clone().sub(P[f.pillar]).setY(0).normalize();
      const d = portrait ? 5.2 : 4.2;
      return { pos: f.pos.clone().addScaledVector(out, d).add(new THREE.Vector3(0, d * 0.42, 0)), target: f.pos.clone().add(new THREE.Vector3(0, -0.35, 0)).lerp(P[f.pillar].clone().setY(1.1), 0.35) };
    }
    // pilier : on se place à l'extérieur du disque, en plongée
    const p = P[id]; const out = p.clone().setY(0).normalize();
    const dist = portrait ? Math.max(12.5, 2.9 / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * aspect) * 0.8) : 9;
    const pos = p.clone().addScaledVector(out, dist * 0.78).add(new THREE.Vector3(0, dist * 0.62, 0));
    return { pos, target: p.clone().add(new THREE.Vector3(0, 0.9, 0)) };
  }
  function shiftFor() {
    if (panel === "bottom") return { x: 0, y: H * 0.28 };
    if (panel === "strip") return { x: 0, y: H * (aspect < 0.85 ? 0.1 : 0.04) };
    if (panel === "dossier") return aspect < 0.85 ? { x: 0, y: -H * 0.3 } : { x: -W * 0.26, y: 0 };
    if (mode === "overview" && aspect < 0.85) return { x: 0, y: -H * 0.05 };
    if (panel === "right") return { x: Math.min(W * 0.2, 230), y: 0 };
    return { x: 0, y: 0 };
  }
  function go(m, id, instant) {
    if (m === "method" && mode !== "method") methodT0 = performance.now();
    if (m !== "overview" && build && !instant) finishBuild();
    mode = m; focusId = id || null;
    const s = shotFor(m, id), sh = shiftFor();
    from.pos.copy(cam.pos); from.target.copy(cam.target); from.shiftX = cam.shiftX; from.shiftY = cam.shiftY;
    to.pos.copy(s.pos); to.target.copy(s.target); to.shiftX = sh.x; to.shiftY = sh.y;
    for (const k of Object.keys(pillars)) pillars[k].hl = k === focusId ? 1 : 0;
    if (instant || reduced) { cam.pos.copy(to.pos); cam.target.copy(to.target); cam.shiftX = to.shiftX; cam.shiftY = to.shiftY; tween = null; }
    else tween = { t0: performance.now(), dur: 1300 };
    wake();
  }
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  /* ---------- orbite 3D : glisser dans tous les sens, pincer, incliner le téléphone ---------- */
  let yaw = 0, yawVel = 0, pitch = 0, pitchVel = 0, zoom = 1, dragging = false, lastX = 0, lastY = 0, downX = 0, downY = 0, moved = false, lastTouch = performance.now();
  let tiltX = 0, tiltY = 0, tiltSX = 0, tiltSY = 0;
  const ptrs = new Map(); let pinch0 = 0, zoom0 = 1;
  const free = () => mode === "overview";
  const lim = () => free() ? { p0: -0.32, p1: 0.62, z0: 0.62, z1: 1.45 } : { p0: -0.22, p1: 0.3, z0: 0.85, z1: 1.15 };
  canvas.addEventListener("pointerdown", (e) => {
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = zoom; moved = true; }
    else { dragging = true; moved = false; lastX = downX = e.clientX; lastY = downY = e.clientY; yawVel = pitchVel = 0; }
    lastTouch = performance.now(); skipIntro(); wake();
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
    yaw = free() ? yaw + yawVel : THREE.MathUtils.clamp(yaw + yawVel, -0.6, 0.6);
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
  const vAxis = new THREE.Vector3(), vOff = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function pick(x, y) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(Object.values(frags).map((f) => f.g).concat(Object.values(pillars).map((p) => p.group)), true);
    if (!hits.length) return null; const u = hits[0].object.userData;
    return u.frag ? { pillar: u.pillar, frag: u.frag } : { pillar: u.pillar };
  }

  /* ---------- intro : le ruban se déroule (facultatif, interrompable) ---------- */
  let intro = reduced ? null : { t0: performance.now() + 200 + 1950, dur: 1900 };
  setRibbon(intro ? 0 : 1);
  function finishBuild() { if (!build) return; build = null; settleDrops(); updatePuff(-1); intro = null; setRibbon(1); placeHead(0); if (opts.onBuilt) opts.onBuilt(); }
  function skipIntro() { finishBuild(); }
  if (!build && opts.onBuilt) setTimeout(opts.onBuilt, 0);

  /* ================= boucle ================= */
  let running = false, paused = false, idleUntil = 0;
  const v = new THREE.Vector3();
  function wake() { idleUntil = performance.now() + 2500; if (!running && !paused) { running = true; requestAnimationFrame(frame); } }
  function frame(now) {
    if (paused) { running = false; return; }
    const t = now / 1000;
    if (intro) {
      const k = opts.debugT != null ? Math.min(1, Math.max(0, (opts.debugT - 1.95) / 1.9)) : Math.min(1, Math.max(0, (now - intro.t0) / intro.dur));
      const e = ease(k); setRibbon(e); placeHead(k > 0 ? e : 0); if (k >= 1) { intro = null; placeHead(0); }
    }
    let shakeX = 0, shakeY = 0, bt = 99;
    if (build) {
      if (!build.started && !holdBuild) { build.started = true; build.t0 = now + 120; if (intro) intro.t0 = build.t0 + 1950; } // l'horloge part au premier rendu
      bt = opts.debugT != null ? opts.debugT : build.started ? (now - build.t0) / 1000 : 0;
      for (const d of drops) applyDrop(d, bt);
      updatePuff(bt);
      const as = bt - T_SLAM; if (as > 0) { const sh = Math.exp(-as * 12) * 0.16; shakeX = sh * Math.sin(as * 71); shakeY = sh * Math.cos(as * 83); }
      if (bt > BUILD_END && opts.debugT == null) finishBuild();
    }
    updatePins(now);
    if (tween) {
      const k = Math.min(1, (now - tween.t0) / tween.dur), e = ease(k);
      cam.pos.lerpVectors(from.pos, to.pos, e); cam.target.lerpVectors(from.target, to.target, e);
      cam.shiftX = from.shiftX + (to.shiftX - from.shiftX) * e; cam.shiftY = from.shiftY + (to.shiftY - from.shiftY) * e;
      if (k >= 1) tween = null;
    }
    for (let i = grows.length - 1; i >= 0; i--) {
      const g = grows[i], k = Math.min(1, Math.max(0, (now - g.t0) / 900));
      const e = k === 1 ? 1 : 1 - Math.pow(2, -10 * k) * Math.cos(k * 7.5); // montée avec léger rebond
      g.holder.scale.setScalar(Math.max(0.001, g.k * e)); if (k >= 1) grows.splice(i, 1);
    }
    if (!dragging && !free()) { yaw *= 0.9; pitch *= 0.9; zoom += (1 - zoom) * 0.1; }
    if (!dragging && ptrs.size < 2) {
      const L = lim();
      if (Math.abs(yawVel) > 0.0001) { yaw = free() ? yaw + yawVel : THREE.MathUtils.clamp(yaw + yawVel, -0.6, 0.6); yawVel *= 0.93; }
      if (Math.abs(pitchVel) > 0.0001) { pitch = THREE.MathUtils.clamp(pitch + pitchVel, L.p0, L.p1); pitchVel *= 0.9; }
      if (free() && !reduced && !build && !tween && now - lastTouch > 3500) yaw += 0.0016; // le monde tourne doucement au repos
    }
    tiltSX += (tiltX - tiltSX) * 0.08; tiltSY += (tiltY - tiltSY) * 0.08;
    world.rotation.y = yaw + (reduced ? 0 : tiltSX * 0.22);
    updateFrags(t);
    if (Math.abs(litTarget - litNow) > 0.0005) { litNow += (litTarget - litNow) * (reduced ? 1 : 0.04); setLitRange(litNow); }
    if (!reduced) {
      orbA.rotation.y = t * 0.06; orbB.rotation.y = -t * 0.045;
      for (const s of spinners) s.rotation.y = t * 0.6;
      if (!build) bigStar.position.y = 4.75 + Math.sin(t * 1.1) * 0.06;
      if (dust) dust.rotation.y = t * 0.015;
    }
    for (const k of Object.keys(pillars)) {
      const p = pillars[k]; const m = p.halo.material; const target = p.hl ? 0.85 : 0;
      m.opacity += (target - m.opacity) * 0.12;
    }
    camera.position.copy(cam.pos);
    if (build && mode === "overview" && !tween) { // plan d'ouverture : orbite lente, descente de grue, poussée
      const p = ease(Math.min(1, Math.max(0, bt / BUILD_END))), off = cam.pos.clone().sub(cam.target);
      off.applyAxisAngle(new THREE.Vector3(0, 1, 0), (1 - p) * -0.75); off.multiplyScalar(1 + (1 - p) * 0.38); off.y += (1 - p) * 4;
      camera.position.copy(cam.target).add(off);
    }
    { // orbite verticale + zoom autour de la cible
      const pt = pitch + (reduced ? 0 : tiltSY * 0.12);
      vOff.copy(camera.position).sub(cam.target);
      if (Math.abs(pt) > 1e-4) { vAxis.crossVectors(Y, vOff).normalize(); if (vAxis.lengthSq() > 0) vOff.applyAxisAngle(vAxis, -pt); if (vOff.y < 0.6) vOff.y = 0.6; }
      vOff.multiplyScalar(zoom); camera.position.copy(cam.target).add(vOff);
    }
    camera.position.x += shakeX; camera.position.y += shakeY;
    camera.lookAt(cam.target.x + shakeX * 0.6, cam.target.y + shakeY * 0.6, cam.target.z);
    camera.setViewOffset(W, H, cam.shiftX, cam.shiftY, W, H);
    renderer.render(scene, camera);
    if (opts.onMarkers) {
      const out = [];
      for (const k of Object.keys(pillars)) {
        v.copy(pillars[k].anchor).applyAxisAngle(Y, world.rotation.y).project(camera);
        out.push({ id: k, x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, visible: v.z < 1 });
      }
      if (mode === "pillar" || mode === "frag") for (const id of Object.keys(frags)) {
        const f = frags[id]; if (f.pillar !== focusId) continue;
        v.copy(f.g.position).applyAxisAngle(Y, world.rotation.y).project(camera);
        out.push({ id: "f:" + id, frag: true, done: f.done, x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, visible: v.z < 1 && f.s > 0.5 });
      }
      for (const pn of pins) {
        v.copy(pn.anchor).applyAxisAngle(Y, world.rotation.y).project(camera);
        out.push({ id: pn.id, step: true, x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, visible: pn.on && v.z < 1 });
      }
      opts.onMarkers(out);
    }
    const animating = (!reduced && Object.keys(frags).length) || Math.abs(litTarget - litNow) > 0.0005 || build || mode === "method" && now - methodT0 < 3500 || pins.some((p) => p.g.scale.x > 0.001 && mode !== "method") || grows.length || intro || tween || dragging || Math.abs(yawVel) > 0.0005 || Math.abs(pitchVel) > 0.0005 || Math.abs(tiltX - tiltSX) + Math.abs(tiltY - tiltSY) > 0.002 || now < idleUntil;
    if (!reduced || animating) requestAnimationFrame(frame); else running = false;
  }

  function resize() {
    W = canvas.clientWidth || window.innerWidth; H = canvas.clientHeight || window.innerHeight; aspect = W / H;
    renderer.setSize(W, H, false); camera.aspect = aspect; camera.fov = aspect < 0.85 ? 50 : 38; camera.updateProjectionMatrix();
    go(mode, focusId, true);
  }
  window.addEventListener("resize", resize);
  resize();
  wake();
  setTimeout(loadModels, low ? 1200 : reduced ? 50 : 900);

  return {
    overview(p) { panel = p || "none"; go("overview"); },
    focus(id, p) { fragFocus = null; panel = p || "none"; go("pillar", id); },
    method(p) { panel = p || "none"; go("method"); },
    fragment(pid, fid, p) { fragFocus = fid; panel = p || "none"; go("frag", pid); },
    setCollected,
    setLit(k) { litTarget = LIT[Math.max(0, Math.min(4, k))]; wake(); },
    startBuild() { holdBuild = false; wake(); },
    pickAt(x, y) { return pick(x, y); },
    setPanel(p) { panel = p; go(mode, focusId); },
    setPaused(b) { paused = b; if (!b) wake(); },
    setReduced(b) { reduced = b; if (b) { finishBuild(); tween = null; go(mode, focusId, true); } wake(); },
    skipIntro,
    setTilt(x, y) { tiltX = x; tiltY = y; if (Math.abs(x - tiltSX) + Math.abs(y - tiltSY) > 0.002) wake(); },
    resetView() { pitch = 0; zoom = 1; wake(); }
  };
}

/* ===================== géométries ===================== */
function uShape() {
  // un U à empattements, comme celui de l'emblème
  const w = 1.6, t = 0.8, H = 2.45, s = 0.26, si = 0.12, sh = 0.26, r = w - t;
  const S = new THREE.Shape();
  S.moveTo(-w - s, H); S.lineTo(-r + si, H); S.lineTo(-r + si, H - sh); S.lineTo(-r, H - sh - 0.06);
  S.lineTo(-r, 0); S.absarc(0, 0, r, Math.PI, Math.PI * 2, false);
  S.lineTo(r, H - sh - 0.06); S.lineTo(r - si, H - sh); S.lineTo(r - si, H); S.lineTo(w + s, H); S.lineTo(w + s, H - sh);
  S.lineTo(w, H - sh - 0.06); S.lineTo(w, 0); S.absarc(0, 0, w, 0, -Math.PI, true);
  S.lineTo(-w, H - sh - 0.06); S.lineTo(-w - s, H - sh); S.lineTo(-w - s, H);
  const g = new THREE.ExtrudeGeometry(S, { depth: 0.78, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.05, bevelSegments: 4, curveSegments: 56 });
  g.translate(0, w + 0.22, -0.39);
  g.computeVertexNormals();
  return g;
}
function starGeo(R, r, depth) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? r : R;
    const x = Math.cos(a) * rr, y = Math.sin(a) * rr; i ? s.lineTo(x, y) : s.moveTo(x, y);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: depth * 0.35, bevelSize: depth * 0.3, bevelSegments: 2 });
  g.translate(0, 0, -depth / 2); return g;
}
function buildRibbon(curve, seg, widthFn, twistFn) {
  const pos = [], uv = [], idx = [], left = [], right = [];
  const up = new THREE.Vector3(0, 1, 0), side = new THREE.Vector3(), q = new THREE.Quaternion();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, p = curve.getPointAt(t), T = curve.getTangentAt(t);
    side.crossVectors(T, up); if (side.lengthSq() < 1e-4) side.set(1, 0, 0); side.normalize();
    q.setFromAxisAngle(T, twistFn(t)); side.applyQuaternion(q);
    const w = widthFn(t) / 2;
    const a = p.clone().addScaledVector(side, w), b = p.clone().addScaledVector(side, -w);
    pos.push(a.x, a.y, a.z, b.x, b.y, b.z); uv.push(t, 0, t, 1);
    left.push(a); right.push(b);
    if (i < seg) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const thin = (a) => a.filter((_, i) => i % 3 === 0 || i === a.length - 1);
  return { geo: g, left: thin(left), right: thin(right) };
}

/* ===================== textures dessinées ===================== */
function discTexture(size) {
  const c = document.createElement("canvas"); c.width = c.height = size; const x = c.getContext("2d");
  const m = size / 2;
  const g = x.createRadialGradient(m * 0.8, m * 0.7, size * 0.05, m, m, m);
  g.addColorStop(0, "#7a1a33"); g.addColorStop(0.6, "#5e1024"); g.addColorStop(1, "#3f0918");
  x.fillStyle = g; x.fillRect(0, 0, size, size);
  // grain satiné
  const img = x.getImageData(0, 0, size, size), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * 9; d[i] += n; d[i + 1] += n * 0.6; d[i + 2] += n * 0.7; }
  x.putImageData(img, 0, 0);
  x.strokeStyle = "rgba(240,226,230,.55)"; x.lineWidth = size * 0.0022;
  for (const rr of [0.905, 0.79]) { x.beginPath(); x.arc(m, m, m * rr, 0, Math.PI * 2); x.stroke(); }
  // devise gravée en couronne
  const text = "ALL FOR ONE  ✦  ONE FOR ALL  ✦  ALL FOR ONE  ✦  ONE FOR ALL  ✦  ";
  x.font = `600 ${Math.round(size * 0.034)}px "Cinzel", Georgia, serif`;
  x.fillStyle = "rgba(246,236,238,.86)"; x.textAlign = "center"; x.textBaseline = "middle";
  const radius = m * 0.848; const chars = [...text]; const step = (Math.PI * 2) / chars.length;
  chars.forEach((ch, i) => {
    const a = i * step - Math.PI / 2;
    x.save(); x.translate(m + Math.cos(a) * radius, m + Math.sin(a) * radius); x.rotate(a + Math.PI / 2); x.fillText(ch, 0, 0); x.restore();
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function marbleTexture(size) {
  const c = document.createElement("canvas"); c.width = c.height = size; const x = c.getContext("2d");
  x.fillStyle = "#f4ecea"; x.fillRect(0, 0, size, size);
  for (let k = 0; k < 26; k++) {
    x.beginPath(); let px = Math.random() * size, py = Math.random() * size; x.moveTo(px, py);
    for (let j = 0; j < 30; j++) { px += (Math.random() - 0.35) * size * 0.06; py += (Math.random() - 0.5) * size * 0.05; x.lineTo(px, py); }
    x.strokeStyle = `rgba(${150 + Math.random() * 40},${120 + Math.random() * 30},${128 + Math.random() * 30},${0.08 + Math.random() * 0.14})`;
    x.lineWidth = 0.6 + Math.random() * 2.2; x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function glowTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d");
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.3, "rgba(255,200,215,.55)"); g.addColorStop(1, "rgba(255,180,200,0)");
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function radialTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d");
  const g = x.createRadialGradient(128, 128, 10, 128, 128, 128);
  g.addColorStop(0, "rgba(152,43,76,.42)"); g.addColorStop(0.55, "rgba(96,17,37,.18)"); g.addColorStop(1, "rgba(22,5,11,0)");
  x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
