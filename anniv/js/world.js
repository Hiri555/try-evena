// La scène 3D : la pièce, les niches, les bougies, l'enveloppe, le gâteau.
import * as THREE from 'three';
import { EffectComposer } from '../vendor/postprocessing/EffectComposer.js';
import { RenderPass } from '../vendor/postprocessing/RenderPass.js';
import { ShaderPass } from '../vendor/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from '../vendor/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../vendor/postprocessing/OutputPass.js';
import * as T from './tex.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, t) => a + (b - a) * t;
export const clamp01 = (v) => Math.max(0, Math.min(1, v));
export const ease = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

// ── Flamme : plan orienté caméra, shader animé ───────────────────────────────
const FLAME_FRAG = `
precision highp float;
uniform float uTime, uSeed, uScale, uWind;
varying vec2 vUv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
}
float fbm(vec2 p){ float v=0.0,a=0.5; for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }
void main(){
  vec2 uv = vUv;
  float t = uTime*2.1 + uSeed*17.0;
  float n = fbm(vec2(uv.x*2.6, uv.y*2.0 - t*1.25));
  float sway = ((n-0.5)*0.22 + uWind*0.5) * pow(uv.y, 1.7);
  vec2 p = vec2(uv.x-0.5 + sway, uv.y);
  float wprof = sin(pow(clamp(p.y,0.0,1.0),0.52)*3.14159265);
  wprof = pow(max(wprof,0.0),0.8)*0.46;
  float d = abs(p.x)/max(wprof,1e-4);
  float body = 1.0 - smoothstep(0.62,1.02,d);
  body *= smoothstep(0.0,0.06,p.y)*(1.0-smoothstep(0.86,1.0,p.y));
  float fl = 0.80 + 0.20*fbm(vec2(uSeed*9.0, uTime*3.4));
  body *= fl;
  float core = (1.0-smoothstep(0.0,0.40,d)) * smoothstep(0.03,0.26,p.y) * (1.0-smoothstep(0.46,0.92,p.y));
  vec3 col = mix(vec3(1.0,0.34,0.03), vec3(1.0,0.74,0.26), 1.0-smoothstep(0.18,0.95,d));
  col = mix(col, vec3(1.0,0.97,0.88), core*core);
  float blue = (1.0-smoothstep(0.0,0.19,p.y))*smoothstep(0.0,0.035,p.y)*(1.0-smoothstep(0.25,0.85,d));
  col = mix(col, vec3(0.36,0.58,1.0), blue*0.6);
  float a = clamp(body,0.0,1.0)*uScale;
  if(a < 0.003) discard;
  gl_FragColor = vec4(col*a, a);
}`;

const FLAME_VERT = `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;

class Flame extends THREE.Object3D {
  constructor(size = 1, seed = Math.random()) {
    super();
    this.mat = new THREE.ShaderMaterial({
      vertexShader: FLAME_VERT, fragmentShader: FLAME_FRAG,
      uniforms: { uTime: { value: 0 }, uSeed: { value: seed }, uScale: { value: 0 }, uWind: { value: 0 } },
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    });
    const g = new THREE.PlaneGeometry(0.1 * size, 0.23 * size);
    g.translate(0, 0.115 * size, 0);
    this.plane = new THREE.Mesh(g, this.mat);
    this.add(this.plane);

    this.glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: T.glow(), color: 0xffb257, transparent: true,
      blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0,
    }));
    this.glow.scale.setScalar(0.9 * size);
    this.glow.position.y = 0.1 * size;
    this.add(this.glow);

    this.light = new THREE.PointLight(0xffb067, 0, 4.2, 2);
    this.light.position.y = 0.12 * size;
    this.add(this.light);

    this.lit = 0; this.target = 0; this.seed = seed; this.size = size;
    this.flick = 0;
  }
  ignite() { this.target = 1; }
  snuff() { this.target = 0; }
  update(dt, t, camera) {
    this.lit = lerp(this.lit, this.target, 1 - Math.pow(0.001, dt * (this.target > this.lit ? 1.6 : 3.2)));
    this.mat.uniforms.uTime.value = t;
    this.mat.uniforms.uScale.value = this.lit;
    this.mat.uniforms.uWind.value = Math.sin(t * 0.7 + this.seed * 10) * 0.04;
    // vacillement de la lumière
    this.flick = lerp(this.flick,
      0.74 + Math.sin(t * 7.3 + this.seed * 31) * 0.1 + Math.sin(t * 17.1 + this.seed * 7) * 0.07 + Math.random() * 0.12,
      dt * 11);
    this.light.intensity = this.lit * this.flick * 2.5 * this.size;
    // le halo suit la taille de la flamme, sinon trois petites bougies saturent en blanc
    this.glow.material.opacity = this.lit * (0.42 + this.flick * 0.26) * this.size;
    this.glow.scale.setScalar(this.size * this.size * (1.15 + this.flick * 0.3));
    if (camera) this.plane.quaternion.copy(camera.quaternion);
  }
}

// ── Profils tournés ──────────────────────────────────────────────────────────
function candlestickProfile(h = 0.3) {
  const p = [];
  const add = (x, y) => p.push(new THREE.Vector2(x, y * h));
  add(0.001, 0); add(0.14, 0); add(0.145, 0.07); add(0.115, 0.1);
  add(0.055, 0.16); add(0.045, 0.3); add(0.075, 0.42); add(0.088, 0.52);
  add(0.062, 0.62); add(0.04, 0.72); add(0.052, 0.82); add(0.105, 0.9);
  add(0.112, 0.97); add(0.095, 1.0); add(0.001, 1.0);
  return p;
}

export function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0x2b1a1d, 1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x32201f, 0.028);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
  camera.position.set(0, 1.25, 4.3);
  const camLook = V3(0, 1.08, -0.60);

  // ── Lumières d'ambiance (nuit) ─────────────────────────────────────────────
  const amb = new THREE.AmbientLight(0x7a5a4a, 0.95);
  scene.add(amb);
  const moon = new THREE.DirectionalLight(0xffd0a2, 1.15);
  moon.position.set(-4.2, 6.5, 3.4);
  moon.castShadow = true;
  moon.shadow.mapSize.set(1024, 1024);
  moon.shadow.camera.near = 0.5; moon.shadow.camera.far = 16;
  const sc = moon.shadow.camera;
  sc.left = -5; sc.right = 5; sc.top = 5; sc.bottom = -4;
  moon.shadow.bias = -0.0012;
  scene.add(moon);

  const warmFill = new THREE.PointLight(0xffa455, 0.9, 9, 2);
  warmFill.position.set(0, 1.6, 0.8);
  scene.add(warmFill);

  // clé chaude sur les objets tenus devant : enveloppe, carte, gâteau
  const key = new THREE.PointLight(0xffc98c, 0, 7, 2);
  key.position.set(0.9, 2.1, 2.5);
  scene.add(key);
  const keyState = { on: 0 };

  // ── Le mur et ses trois niches ─────────────────────────────────────────────
  const NICHE_X = [-1.12, 0, 1.12];
  const ARCH_W = 0.42, ARCH_BOT = 0.30, ARCH_STRAIGHT = 1.92;

  const wallShape = new THREE.Shape();
  wallShape.moveTo(-6, -0.4); wallShape.lineTo(6, -0.4);
  wallShape.lineTo(6, 6.4); wallShape.lineTo(-6, 6.4); wallShape.closePath();
  NICHE_X.forEach((x) => {
    const hole = new THREE.Path();
    hole.moveTo(x - ARCH_W, ARCH_BOT);
    hole.lineTo(x - ARCH_W, ARCH_STRAIGHT);
    hole.absarc(x, ARCH_STRAIGHT, ARCH_W, Math.PI, 0, true);
    hole.lineTo(x + ARCH_W, ARCH_BOT);
    hole.closePath();
    wallShape.holes.push(hole);
  });
  const wallGeo = new THREE.ExtrudeGeometry(wallShape, { depth: 0.26, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 28 });
  const plasterMat = new THREE.MeshStandardMaterial({
    map: T.plaster(), bumpMap: T.plasterBump(), bumpScale: 0.6,
    roughness: 0.94, metalness: 0, color: 0xc9b79a,
  });
  const wall = new THREE.Mesh(wallGeo, plasterMat);
  wall.position.set(0, 0, -1.74);
  wall.castShadow = true; wall.receiveShadow = true;
  scene.add(wall);

  // fonds de niche
  const nicheBacks = NICHE_X.map((x) => {
    const g = new THREE.PlaneGeometry(ARCH_W * 2 + 0.06, 3.2);
    const m = new THREE.MeshStandardMaterial({ map: T.plaster(), color: 0xcdbaa0, roughness: 0.97, metalness: 0 });
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(x, 1.35, -1.78);
    mesh.receiveShadow = true;
    scene.add(mesh);
    // une lueur propre à la niche : elle s'ouvre quand sa bougie prend
    const l = new THREE.PointLight(0xffb878, 0.35, 3.4, 2);
    l.position.set(x, 1.15, -1.25);
    scene.add(l);
    mesh.userData.lampe = l;
    return mesh;
  });

  // ── La table ───────────────────────────────────────────────────────────────
  const tableTop = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.16, 14),
    new THREE.MeshStandardMaterial({ map: T.marble(), roughness: 0.58, metalness: 0.02, color: 0xa2917d })
  );
  tableTop.position.set(0, -0.08, 4.2);
  tableTop.receiveShadow = true;
  scene.add(tableTop);

  // ── Les trois bougies ──────────────────────────────────────────────────────
  const goldMat = new THREE.MeshStandardMaterial({ map: T.gold(), metalness: 1, roughness: 0.3, color: 0xffffff });
  const waxMat = new THREE.MeshPhysicalMaterial({
    map: T.wax(), roughness: 0.52, metalness: 0,
    transmission: 0.26, thickness: 0.3, ior: 1.44, color: 0xfaf2e2,
    emissive: 0xff8c3a, emissiveIntensity: 0,
  });

  const CANDLE_H = [0.40, 0.52, 0.40];
  const candles = NICHE_X.map((x, i) => {
    const grp = new THREE.Group();
    grp.position.set(x, 0, -1.26);

    const stick = new THREE.Mesh(new THREE.LatheGeometry(candlestickProfile(0.30), 40), goldMat);
    stick.castShadow = true; stick.receiveShadow = true;
    grp.add(stick);

    const h = CANDLE_H[i];
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.086, h, 36, 1), waxMat.clone());
    body.position.y = 0.30 + h / 2;
    body.castShadow = true; body.receiveShadow = true;
    grp.add(body);

    // petit creux de cire fondue
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.012, 8, 32), waxMat.clone());
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.30 + h;
    grp.add(rim);

    const wick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.004, 0.005, 0.045, 6),
      new THREE.MeshStandardMaterial({ color: 0x241a14, roughness: 1 })
    );
    wick.position.y = 0.30 + h + 0.018;
    grp.add(wick);

    const flame = new Flame(1, i * 0.37 + 0.11);
    flame.position.y = 0.30 + h + 0.035;
    grp.add(flame);

    body.userData.pick = 'candle' + i;
    grp.userData.pick = 'candle' + i;
    scene.add(grp);
    return { grp, flame, body, top: 0.30 + h + 0.05, x, lit: false, index: i };
  });

  // ── Textes gravés dans les niches ──────────────────────────────────────────
  function nichePanel(x, texture, y, w, h) {
    const m = new THREE.MeshBasicMaterial({ map: texture, transparent: true, opacity: 0, depthWrite: false });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
    mesh.position.set(x, y, -1.76);
    scene.add(mesh);
    return mesh;
  }

  const DATE = ['11', 'Décembre', '2026'];
  const CAPS = ['JOUR', 'MOIS', 'ANNÉE'];
  const dateMeshes = [], capMeshes = [];
  NICHE_X.forEach((x, i) => {
    capMeshes.push(nichePanel(x, T.label(CAPS[i], { size: 62, w: 512, h: 128, track: 14, color: '#8d7150' }), 2.02, 0.66, 0.165));
    dateMeshes.push(nichePanel(x, T.label(DATE[i], { size: i === 1 ? 118 : 150, w: 512, h: 256, color: '#f4d79b' }), 1.60, 0.78, 0.39));
  });

  // ── Boîte d'allumettes + allumette ─────────────────────────────────────────
  const boxGrp = new THREE.Group();
  boxGrp.position.set(0.80, 0, -0.22);
  boxGrp.rotation.y = -0.33;
  const boxMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.07, 0.2),
    new THREE.MeshStandardMaterial({ map: T.matchbox(), roughness: 0.88, metalness: 0, emissive: 0x3a1018, emissiveIntensity: 0.55 })
  );
  boxMesh.position.y = 0.035;
  boxMesh.castShadow = true; boxMesh.receiveShadow = true;
  boxMesh.userData.pick = 'matchbox';
  boxGrp.add(boxMesh);
  scene.add(boxGrp);

  const matchGrp = new THREE.Group();
  const stickMat = new THREE.MeshStandardMaterial({ color: 0xd8c49a, roughness: 0.9 });
  const matchStick = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.009, 0.32, 8), stickMat);
  matchStick.rotation.z = Math.PI / 2;
  matchStick.castShadow = true;
  matchGrp.add(matchStick);
  const matchHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.019, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0x9c1f26, roughness: 0.65 })
  );
  matchHead.position.x = 0.16;
  matchGrp.add(matchHead);
  const matchFlame = new Flame(0.62, 0.81);
  matchFlame.position.set(0.185, 0.015, 0);
  matchGrp.add(matchFlame);
  matchGrp.position.set(0.80, 0.085, -0.22);
  matchGrp.rotation.y = -0.33;
  matchGrp.userData.pick = 'match';
  matchGrp.visible = false;
  scene.add(matchGrp);

  // ── L'enveloppe ────────────────────────────────────────────────────────────
  const envMat = new THREE.MeshStandardMaterial({
    map: T.envelope(), bumpMap: T.envelopeBump(), bumpScale: 0.35,
    roughness: 0.78, metalness: 0.02, color: 0xffffff, side: THREE.DoubleSide,
  });
  const envGrp = new THREE.Group();
  envGrp.position.set(0, 0.02, 0.95);
  envGrp.rotation.x = -Math.PI / 2;
  envGrp.visible = false;
  scene.add(envGrp);

  const EW = 0.94, EH = 0.66;
  const envBody = new THREE.Mesh(new THREE.BoxGeometry(EW, EH, 0.022), envMat);
  envBody.castShadow = true; envBody.receiveShadow = true;
  envGrp.add(envBody);

  // rabat triangulaire, charnière en haut
  const flapShape = new THREE.Shape();
  flapShape.moveTo(-EW / 2, 0); flapShape.lineTo(EW / 2, 0); flapShape.lineTo(0, -EH * 0.56); flapShape.closePath();
  const flapGeo = new THREE.ExtrudeGeometry(flapShape, { depth: 0.012, bevelEnabled: false });
  const flapMat = envMat.clone();
  flapMat.color = new THREE.Color(0xd9c4c8);   // le rabat accroche la lumière
  const flap = new THREE.Mesh(flapGeo, flapMat);
  flap.position.set(0, EH / 2, 0.011);
  flap.castShadow = true;
  envGrp.add(flap);

  const sealGeo = new THREE.SphereGeometry(0.135, 44, 26, 0, Math.PI * 2, 0, Math.PI * 0.5);
  sealGeo.scale(1, 0.38, 1);
  const sealMesh = new THREE.Mesh(
    sealGeo,
    new THREE.MeshStandardMaterial({ map: T.seal(), metalness: 0.78, roughness: 0.4, color: 0xffffff,
      emissive: 0xff8c28, emissiveIntensity: 0.0 })
  );
  sealMesh.rotation.x = Math.PI / 2;
  sealMesh.castShadow = true;
  sealMesh.userData.pick = 'seal';
  sealMesh.position.set(0, -EH * 0.47, 0.016);
  flap.add(sealMesh);

  // ── La carte ───────────────────────────────────────────────────────────────
  const cardMat = new THREE.MeshStandardMaterial({ map: T.paper(), roughness: 0.82, metalness: 0, color: 0xfff8ec, side: THREE.DoubleSide });
  const cardGrp = new THREE.Group();
  const card = new THREE.Mesh(new THREE.BoxGeometry(EW * 0.88, EH * 0.96, 0.008), cardMat);
  card.castShadow = true; card.receiveShadow = true;
  cardGrp.add(card);
  // tranche dorée
  const edge = new THREE.Mesh(
    new THREE.BoxGeometry(EW * 0.895, EH * 0.975, 0.004),
    new THREE.MeshStandardMaterial({ map: T.gold(), metalness: 1, roughness: 0.28 })
  );
  edge.position.z = -0.003;
  cardGrp.add(edge);
  const cardTitle = new THREE.Mesh(
    new THREE.PlaneGeometry(EW * 0.76, EH * 0.36),
    new THREE.MeshBasicMaterial({
      map: T.label('Joyeux anniversaire', { size: 70, w: 1024, h: 256, italic: true, color: '#b88a3c', font: '"Parisienne", cursive' }),
      transparent: true, depthWrite: false, opacity: 0,
    })
  );
  cardTitle.position.set(0, EH * 0.25, 0.006);
  cardGrp.add(cardTitle);
  cardGrp.visible = false;
  envGrp.add(cardGrp);
  cardGrp.position.set(0, 0, -0.02);

  // ── Le gâteau (final) ──────────────────────────────────────────────────────
  const cakeGrp = new THREE.Group();
  cakeGrp.position.set(0, 0, 0.62);
  cakeGrp.visible = false;
  cakeGrp.scale.setScalar(0.001);
  scene.add(cakeGrp);

  const frostMat = new THREE.MeshStandardMaterial({ color: 0xdbc5a8, roughness: 0.68, metalness: 0 });
  const spongeMat = new THREE.MeshStandardMaterial({ color: 0x9a6a46, roughness: 0.92 });
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.58, 0.03, 48), goldMat);
  plate.position.y = 0.015; plate.castShadow = true; plate.receiveShadow = true;
  cakeGrp.add(plate);
  const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.24, 48), frostMat);
  tier1.position.y = 0.15; tier1.castShadow = true; tier1.receiveShadow = true;
  cakeGrp.add(tier1);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.465, 0.465, 0.05, 48), spongeMat);
  band.position.y = 0.12; cakeGrp.add(band);
  const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.2, 48), frostMat);
  tier2.position.y = 0.37; tier2.castShadow = true;
  cakeGrp.add(tier2);
  // perles dorées
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.019, 10, 8), goldMat);
    p.position.set(Math.cos(a) * 0.475, 0.272, Math.sin(a) * 0.475);
    cakeGrp.add(p);
  }
  const cakeHalo = new THREE.PointLight(0xffc48a, 0.5, 3.0, 2);
  cakeHalo.position.set(0, 0.52, 0.35);
  cakeGrp.add(cakeHalo);
  const cakeFlames = [];
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5;
    const cx = Math.cos(a) * 0.17, cz = Math.sin(a) * 0.17;
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.019, 0.23, 14), new THREE.MeshStandardMaterial({ color: 0xf0e4cc, roughness: 0.6 }));
    c.position.set(cx, 0.585, cz); c.castShadow = true;
    cakeGrp.add(c);
    const f = new Flame(0.62, i * 0.29 + 0.6);
    f.position.set(cx, 0.70, cz);
    cakeGrp.add(f);
    cakeFlames.push(f);
  }

  // ── Poussière en suspension ────────────────────────────────────────────────
  const DUST = 420;
  const dustPos = new Float32Array(DUST * 3), dustVel = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 7;
    dustPos[i * 3 + 1] = Math.random() * 3;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 3.6 - 0.4;
    dustVel[i * 3] = (Math.random() - 0.5) * 0.02;
    dustVel[i * 3 + 1] = 0.012 + Math.random() * 0.03;
    dustVel[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    size: 0.022, map: T.dot(), transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, color: 0xffd9a0, opacity: 0.5, sizeAttenuation: true,
  }));
  scene.add(dust);

  // ── Étincelles et pétales (déclenchés) ─────────────────────────────────────
  const SPK = 300;
  const spkPos = new Float32Array(SPK * 3), spkVel = new Float32Array(SPK * 3), spkLife = new Float32Array(SPK);
  const spkGeo = new THREE.BufferGeometry();
  spkGeo.setAttribute('position', new THREE.BufferAttribute(spkPos, 3));
  const sparks = new THREE.Points(spkGeo, new THREE.PointsMaterial({
    size: 0.04, map: T.dot(), transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, color: 0xffc46a, opacity: 0.95, sizeAttenuation: true,
  }));
  scene.add(sparks);
  let spkHead = 0;
  function burst(pos, n = 26, spread = 0.9, up = 1.4, size = 1) {
    for (let i = 0; i < n; i++) {
      const k = spkHead % SPK; spkHead++;
      spkPos[k * 3] = pos.x; spkPos[k * 3 + 1] = pos.y; spkPos[k * 3 + 2] = pos.z;
      spkVel[k * 3] = (Math.random() - 0.5) * spread;
      spkVel[k * 3 + 1] = Math.random() * up * 0.6 + up * 0.2;
      spkVel[k * 3 + 2] = (Math.random() - 0.5) * spread;
      spkLife[k] = 0.6 + Math.random() * 0.9;
    }
    sparks.material.size = 0.04 * size;
  }

  // ── Post-traitement ────────────────────────────────────────────────────────
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.34, 0.75, 0.96);
  composer.addPass(bloom);

  const GradeShader = {
    uniforms: {
      tDiffuse: { value: null }, uTime: { value: 0 },
      uVignette: { value: 0.74 }, uGrain: { value: 0.028 }, uAber: { value: 0.0011 }, uFade: { value: 0 },
    },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform float uTime,uVignette,uGrain,uAber,uFade;
      varying vec2 vUv;
      float rnd(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec2 d = vUv-0.5;
        float r2 = dot(d,d);
        vec2 off = d*uAber*(0.4+r2*2.4);
        vec3 c;
        c.r = texture2D(tDiffuse, vUv+off).r;
        c.g = texture2D(tDiffuse, vUv).g;
        c.b = texture2D(tDiffuse, vUv-off).b;
        float vig = smoothstep(0.92, 0.12, r2*uVignette);
        c *= mix(1.0, vig, 0.55);
        c += (rnd(vUv*vec2(1024.0,768.0)+uTime)-0.5)*uGrain;
        c *= (1.0-uFade);
        gl_FragColor = vec4(c,1.0);
      }`,
  };
  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);
  composer.addPass(new OutputPass());

  // ── Dimensionnement ────────────────────────────────────────────────────────
  let W = 1, H = 1, portrait = false;
  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    W = w; H = h; portrait = h > w;
    const dpr = Math.min(window.devicePixelRatio || 1, portrait ? 2 : 1.85);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    bloom.setSize(w * 0.5, h * 0.5);
    camera.aspect = w / h;
    // cadrage : recule et élargit sur écran étroit
    const a = w / h;
    camera.fov = a < 0.6 ? 52 : a < 0.85 ? 47 : a < 1.3 ? 42 : 36;
    camera.updateProjectionMatrix();
    // recule assez pour tenir les trois niches en largeur ET la table en hauteur
    const vhalf = Math.tan((camera.fov * Math.PI / 180) / 2);
    const dW = 1.85 / Math.max(vhalf * a, 0.0001);   // les trois niches
    const dH = 1.52 / Math.max(vhalf, 0.0001);       // du plateau au sommet des arches
    base.z = Math.max(dW, dH) - 0.6;
    base.y = a < 0.75 ? 1.74 : 1.66;
  }

  const base = { x: 0, y: 1.68, z: 4.0 };
  let camOffset = V3(0, 0, 0), camTargetOffset = V3(0, 0, 0);
  let lookOffset = V3(0, 0, 0), lookTargetOffset = V3(0, 0, 0);
  let parallax = { x: 0, y: 0, tx: 0, ty: 0 };

  function setCamera(dx, dy, dz, lx = 0, ly = 0, lz = 0) {
    camTargetOffset.set(dx, dy, dz);
    lookTargetOffset.set(lx, ly, lz);
  }
  function setParallax(nx, ny) { parallax.tx = nx; parallax.ty = ny; }

  // ── Picking ────────────────────────────────────────────────────────────────
  let matchTakenFlag = false;
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function pick(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(scene.children, true);
    for (const h of hits) {
      let o = h.object;
      while (o) { if (o.userData && o.userData.pick) return { name: o.userData.pick, point: h.point, object: o }; o = o.parent; }
    }
    return null;
  }
  // projette un point écran sur le plan z = planeZ, hauteur y
  const planeHit = new THREE.Vector3();
  function screenToTable(clientX, clientY, y = 0.42) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -y);
    ray.ray.intersectPlane(plane, planeHit);
    return planeHit.clone();
  }
  function toScreen(v3) {
    const p = v3.clone().project(camera);
    return { x: (p.x * 0.5 + 0.5) * W, y: (-p.y * 0.5 + 0.5) * H, z: p.z };
  }

  // ── Boucle ─────────────────────────────────────────────────────────────────
  let t = 0, raf = 0, running = false;
  const tweens = [];
  function tween(obj, key, to, dur, easing = easeOut, onDone) {
    const from = obj[key];
    tweens.push({ obj, key, from, to, dur, t: 0, easing, onDone });
  }
  // échelle uniforme d'un objet, appliquée dans la boucle de rendu
  const scalers = [];
  function tweenScale(obj3d, to, dur) {
    const st = { v: obj3d.scale.x, o: obj3d, to };
    scalers.push(st);
    tween(st, 'v', to, dur, easeOut, () => {
      obj3d.scale.setScalar(to);
      const i = scalers.indexOf(st); if (i >= 0) scalers.splice(i, 1);
    });
  }
  function tickTweens(dt) {
    for (let i = tweens.length - 1; i >= 0; i--) {
      const w = tweens[i];
      w.t += dt;
      const k = clamp01(w.t / w.dur);
      w.obj[w.key] = lerp(w.from, w.to, w.easing(k));
      if (k >= 1) { tweens.splice(i, 1); w.onDone && w.onDone(); }
    }
  }

  let lastTime = performance.now();
  function frame() {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const now = performance.now();
    let dt = (now - lastTime) / 1000; lastTime = now;
    dt = Math.min(dt, 0.1);
    t += dt;
    tickTweens(dt);

    for (const st of scalers) st.o.scale.setScalar(st.v);
    candles.forEach((c) => c.flame.update(dt, t, camera));
    cakeFlames.forEach((f) => f.update(dt, t, camera));
    matchFlame.update(dt, t, camera);

    // halo chaud global selon le nombre de flammes
    const litCount = candles.filter((c) => c.lit).length + (cakeGrp.visible ? cakeFlames.filter(f => f.target > 0).length * 0.6 : 0);
    warmFill.intensity = lerp(warmFill.intensity, 0.55 + litCount * 0.52, dt * 2.2);
    amb.intensity = lerp(amb.intensity, 0.95 + litCount * 0.42, dt * 1.8);
    renderer.toneMappingExposure = lerp(renderer.toneMappingExposure, 1.08 + litCount * 0.09, dt * 1.6);
    nicheBacks.forEach((n, i) => {
      const c = candles[i];
      const cible = 0.35 + (c && c.lit ? 1.5 : 0) + litCount * 0.1;
      n.userData.lampe.intensity = lerp(n.userData.lampe.intensity, cible, dt * 2.4);
    });
    key.intensity = lerp(key.intensity, keyState.on * 1.9, dt * 1.8);
    cakeHalo.intensity = lerp(cakeHalo.intensity, 0.5 + cakeFlames.filter((f) => f.target > 0).length * 0.3, dt * 2);
    moon.intensity = lerp(moon.intensity, 1.15 + litCount * 0.05, dt * 1.6);
    scene.fog.density = lerp(scene.fog.density, 0.030 - litCount * 0.004, dt * 1.5);

    // cire qui s'illumine de l'intérieur
    candles.forEach((c) => {
      const em = c.flame.lit * (0.5 + c.flame.flick * 0.4);
      c.body.material.emissive.setHex(0xff8c3a);
      c.body.material.emissiveIntensity = em * 0.5;
    });

    // poussière
    const dp = dustGeo.attributes.position.array;
    for (let i = 0; i < DUST; i++) {
      dp[i * 3] += dustVel[i * 3] * dt + Math.sin(t * 0.5 + i) * 0.0006;
      dp[i * 3 + 1] += dustVel[i * 3 + 1] * dt;
      dp[i * 3 + 2] += dustVel[i * 3 + 2] * dt;
      if (dp[i * 3 + 1] > 3.1) { dp[i * 3 + 1] = -0.1; dp[i * 3] = (Math.random() - 0.5) * 7; }
    }
    dustGeo.attributes.position.needsUpdate = true;
    dust.material.opacity = 0.2 + Math.min(litCount, 3) * 0.14;

    // étincelles
    const sp = spkGeo.attributes.position.array;
    let anyAlive = false;
    for (let i = 0; i < SPK; i++) {
      if (spkLife[i] > 0) {
        anyAlive = true;
        spkLife[i] -= dt;
        spkVel[i * 3 + 1] -= 1.6 * dt;
        sp[i * 3] += spkVel[i * 3] * dt;
        sp[i * 3 + 1] += spkVel[i * 3 + 1] * dt;
        sp[i * 3 + 2] += spkVel[i * 3 + 2] * dt;
        if (spkLife[i] <= 0) sp[i * 3 + 1] = -99;
      }
    }
    spkGeo.attributes.position.needsUpdate = true;
    sparks.visible = anyAlive;

    // caméra
    camOffset.lerp(camTargetOffset, 1 - Math.pow(0.0015, dt));
    lookOffset.lerp(lookTargetOffset, 1 - Math.pow(0.0015, dt));
    parallax.x = lerp(parallax.x, parallax.tx, dt * 3.2);
    parallax.y = lerp(parallax.y, parallax.ty, dt * 3.2);
    const breathe = Math.sin(t * 0.42) * 0.012;
    camera.position.set(
      base.x + camOffset.x + parallax.x * 0.22,
      base.y + camOffset.y + parallax.y * 0.13 + breathe,
      base.z + camOffset.z
    );
    camera.lookAt(
      camLook.x + lookOffset.x + parallax.x * 0.07,
      camLook.y + lookOffset.y + parallax.y * 0.04,
      camLook.z + lookOffset.z
    );

    grade.uniforms.uTime.value = t;
    composer.render();
  }

  function start() { if (running) return; running = true; lastTime = performance.now(); raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  document.addEventListener('visibilitychange', () => { document.hidden ? stop() : start(); });

  resize();
  window.addEventListener('resize', resize);

  return {
    THREE, scene, camera, renderer, composer, grade, bloom,
    candles, matchGrp, matchFlame, boxGrp, boxMesh,
    envGrp, flap, sealMesh, cardGrp, card, cardTitle, cakeGrp, cakeFlames,
    dateMeshes, capMeshes, nicheBacks, warmFill,
    start, stop, resize, pick, screenToTable, toScreen, setCamera, setParallax,
    tween, tweenScale, burst, keyState, get time() { return t; },
    markMatchTaken() { matchTakenFlag = true; },
    EH, EW,
  };
}
