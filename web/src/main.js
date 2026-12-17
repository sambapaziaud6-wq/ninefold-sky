// Ascension of the Ninefold Sky — Chapter One browser preview.
// Bundled with esbuild into web/game.js (see web/build.mjs).
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ================= DESIGN DATA (matches the design document) =================
const SEC_PER_YEAR = 600, SEC_PER_DAY = 1440, START_AGE = 3, ADULT_AGE = 20, MAX_LEVEL = 50;
const RACES = [
  { name: 'Human', strong: 'Balanced; levels up 10% faster', weak: 'No special affinity', h: 1.75, life: 80, xp: 1.1, mag: 1, phy: 1, hp: 1, spd: 1 },
  { name: 'Elf', strong: '+30% spell power, +25% mana', weak: '-15% physical strength', h: 1.85, life: 400, xp: 1, mag: 1.3, phy: .85, hp: 1, spd: 1, ears: 'elf' },
  { name: 'Beastkin', strong: '+30% strength, +20% speed', weak: '-20% mana', h: 1.9, life: 90, xp: 1, mag: .8, phy: 1.3, hp: 1, spd: 1.2, ears: 'beast' },
  { name: 'Dwarf', strong: 'Earth magic and defence; +30% health', weak: '-15% speed', h: 1.35, life: 250, xp: 1, mag: 1, phy: 1, hp: 1.3, spd: .85 },
  { name: 'Spiritborn', strong: 'One chosen element at +50%', weak: '-30% to the opposite element', h: 1.7, life: 150, xp: 1, mag: 1.15, phy: 1, hp: 1, spd: 1, halo: true },
];
const CLASSES = [
  { name: 'Mage', weapon: 'Staff', skills: 'Spirit Bolt, Mana Shield', color: 0x5a4fd0, magic: true },
  { name: 'Swordsman', weapon: 'Sword', skills: 'Rising Slash, Parry', color: 0xc9ced8 },
  { name: 'Martial Artist', weapon: 'Fists', skills: 'Iron Palm, Stone Skin', color: 0xcc5a33 },
  { name: 'Elementalist', weapon: 'Element', skills: 'Element Burst, Element Ward', color: 0x33b39a, magic: true },
];
const ELEMENTS = [['Fire', 0xff6a2a], ['Water', 0x3aa0ff], ['Wind', 0x9ff0c8], ['Earth', 0xc09050], ['Lightning', 0xf2f25a]];
const LOOKS = ['Short hair', 'Long hair'];
const REALMS = [
  { name: 'Mortal Shell', min: 1, max: 9, bonus: 0 },
  { name: 'Awakened Vein', min: 10, max: 19, bonus: 20 },
  { name: 'Flowing Core', min: 20, max: 29, bonus: 50 },
  { name: 'Radiant Soul', min: 30, max: 39, bonus: 100 },
  { name: 'Sky Sovereign', min: 40, max: 50, bonus: 200 },
];
const realmIdx = lv => REALMS.reduce((a, r, i) => lv >= r.min ? i : a, 0);
const xpToNext = lv => Math.round(40 * Math.pow(lv, 1.45));
const lifespan = L => RACES[L.race].life + REALMS.slice(0, realmIdx(L.level) + 1).reduce((a, r) => a + r.bonus, 0);
const smooth = t => t * t * (3 - 2 * t);
const growth = age => age >= ADULT_AGE ? 1 : .5 + .5 * smooth(Math.min(1, Math.max(0, (age - START_AGE) / (ADULT_AGE - START_AGE))));
const heightOf = L => RACES[L.race].h * growth(L.age);
const maxHp = L => (80 + L.level * 12) * RACES[L.race].hp;
const stoop = age => Math.min(12, Math.max(0, (age - 60) * .4));

// ================= SAVE =================
const KEY = 'ninefold-life-v1';
const store = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } },
  set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { } },
  erase() { try { localStorage.removeItem(KEY); } catch (e) { } },
};

// ================= STATE =================
let L = null, phase = 'loading', lastLife = null, timeSpeed = 1;
let fp = false, torchOn = false, brightness = 1, lightStyle = 0;
const isTouch = matchMedia('(pointer:coarse)').matches;

// ================= RENDERER =================
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, isTouch ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .9;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xa8c0d8, .0085);
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, .05, 2000);
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); });

const sky = new Sky(); sky.scale.setScalar(4000); scene.add(sky);
const skyU = sky.material.uniforms;
skyU.turbidity.value = 6; skyU.rayleigh.value = 1.6; skyU.mieCoefficient.value = .004; skyU.mieDirectionalG.value = .8;
const hemi = new THREE.HemisphereLight(0xcfe3ff, 0x5a6a3a, .6); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 2.4);
sun.castShadow = true; sun.shadow.mapSize.set(isTouch ? 1536 : 2048, isTouch ? 1536 : 2048);
Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 38, bottom: -38, near: 1, far: 300 });
sun.shadow.bias = -.0004; sun.shadow.normalBias = .04;
scene.add(sun, sun.target);
const moon = new THREE.DirectionalLight(0x9fb4ff, .3); scene.add(moon);
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene(); const envSky = new Sky(); envSky.scale.setScalar(100); envScene.add(envSky);
let envRT = null, envHour = -99;
const stars = (() => {
  const g = new THREE.BufferGeometry(), a = [];
  for (let i = 0; i < 1500; i++) { const t = Math.random() * Math.PI * 2, u = Math.random() * .95 + .05, r = 900; a.push(r * Math.cos(t) * Math.sqrt(1 - u * u), r * u, r * Math.sin(t) * Math.sqrt(1 - u * u)); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, fog: false, transparent: true, depthWrite: false }));
  scene.add(m); return m;
})();
const moonDisc = new THREE.Mesh(new THREE.SphereGeometry(18, 24, 12), new THREE.MeshBasicMaterial({ color: 0xe8eeff, fog: false }));
scene.add(moonDisc);

// ================= PROCEDURAL TEXTURES =================
function canvasTex(size, draw, repeat = 1, srgb = true) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'); draw(g, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(1234);
function noise(g, s, n, alpha, light) { for (let i = 0; i < n; i++) { const v = light ? 255 : 0; g.fillStyle = `rgba(${v},${v},${v},${rnd() * alpha})`; g.fillRect(rnd() * s, rnd() * s, 1 + rnd() * 2, 1 + rnd() * 2); } }
const TEX = {};
TEX.wood = canvasTex(512, (g, s) => {
  g.fillStyle = '#7a4e2c'; g.fillRect(0, 0, s, s);
  for (let p = 0; p < 4; p++) {
    const y0 = p * s / 4; g.fillStyle = ['#7d512e', '#734a29', '#82562f', '#6f4627'][p]; g.fillRect(0, y0, s, s / 4);
    for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(40,20,8,${.1 + rnd() * .2})`; g.lineWidth = .6 + rnd(); g.beginPath(); const y = y0 + rnd() * s / 4; g.moveTo(0, y); for (let x = 0; x <= s; x += 16) g.lineTo(x, y + Math.sin(x * .02 + i) * 2 + (rnd() - .5) * 1.5); g.stroke(); }
    g.fillStyle = 'rgba(20,10,4,.6)'; g.fillRect(0, y0, s, 2);
    for (let k = 0; k < 2; k++) { const kx = rnd() * s, ky = y0 + 10 + rnd() * (s / 4 - 20); g.fillStyle = 'rgba(45,22,8,.5)'; g.beginPath(); g.ellipse(kx, ky, 7, 4, 0, 0, 7); g.fill(); }
  }
  noise(g, s, 4000, .08, false);
});
TEX.darkwood = canvasTex(512, (g, s) => { g.drawImage(TEX.wood.image, 0, 0); g.fillStyle = 'rgba(25,12,5,.55)'; g.fillRect(0, 0, s, s); });
TEX.plaster = canvasTex(512, (g, s) => {
  g.fillStyle = '#e7dcc4'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${150 + rnd() * 60},${130 + rnd() * 50},${100 + rnd() * 40},${rnd() * .12})`; g.beginPath(); g.arc(rnd() * s, rnd() * s, 4 + rnd() * 30, 0, 7); g.fill(); }
  noise(g, s, 9000, .09, false); noise(g, s, 4000, .1, true);
});
TEX.stone = canvasTex(512, (g, s) => {
  g.fillStyle = '#6d6a64'; g.fillRect(0, 0, s, s);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) {
    const x = c * s / 6 + (r % 2) * s / 12, y = r * s / 8, w = s / 6 - 6, h = s / 8 - 6, v = 95 + rnd() * 50;
    g.fillStyle = `rgb(${v},${v - 4},${v - 10})`; g.beginPath(); g.roundRect(x + 3, y + 3, w, h, 10); g.fill();
    g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(x + 6, y + 5, w - 8, 4);
  }
  noise(g, s, 8000, .15, false);
});
TEX.cobble = canvasTex(512, (g, s) => {
  g.fillStyle = '#5b544b'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 420; i++) { const x = rnd() * s, y = rnd() * s, r = 10 + rnd() * 9, v = 95 + rnd() * 40;
    g.fillStyle = `rgb(${v},${v - 8},${v - 20})`; g.beginPath(); g.ellipse(x, y, r, r * (.7 + rnd() * .3), rnd() * 3, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.05)'; g.beginPath(); g.ellipse(x - 2, y - 3, r * .6, r * .4, 0, 0, 7); g.fill(); }
  noise(g, s, 6000, .12, false);
}, 1);
TEX.roof = canvasTex(512, (g, s) => {
  g.fillStyle = '#5a2a1c'; g.fillRect(0, 0, s, s);
  const rows = 10, cols = 8;
  for (let r = 0; r < rows; r++) for (let c = 0; c <= cols; c++) {
    const x = c * s / cols - (r % 2) * s / cols / 2, y = r * s / rows, w = s / cols - 3, h = s / rows + 8, v = rnd() * 30;
    g.fillStyle = `rgb(${130 + v},${55 + v / 2},${38 + v / 3})`; g.beginPath(); g.roundRect(x, y, w, h, [0, 0, 14, 14]); g.fill();
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, y + h - 4, w, 4);
  }
  noise(g, s, 6000, .12, false);
});
TEX.grass = canvasTex(512, (g, s) => {
  g.fillStyle = '#4f7a35'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${40 + rnd() * 50},${90 + rnd() * 60},${25 + rnd() * 30},${rnd() * .25})`; g.beginPath(); g.arc(rnd() * s, rnd() * s, 6 + rnd() * 40, 0, 7); g.fill(); }
  for (let i = 0; i < 14000; i++) { const x = rnd() * s, y = rnd() * s; g.strokeStyle = `rgba(${60 + rnd() * 80},${110 + rnd() * 90},${30 + rnd() * 40},${.4 + rnd() * .4})`; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - .5) * 3, y - 3 - rnd() * 5); g.stroke(); }
}, 60);
TEX.dirt = canvasTex(512, (g, s) => {
  g.fillStyle = '#8a7152'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${90 + rnd() * 60},${70 + rnd() * 40},${45 + rnd() * 30},${rnd() * .35})`; g.beginPath(); g.arc(rnd() * s, rnd() * s, 3 + rnd() * 25, 0, 7); g.fill(); }
  for (let i = 0; i < 500; i++) { const v = 100 + rnd() * 80; g.fillStyle = `rgb(${v},${v - 10},${v - 25})`; g.beginPath(); g.arc(rnd() * s, rnd() * s, 1 + rnd() * 3, 0, 7); g.fill(); }
  noise(g, s, 8000, .15, false);
}, 1);
TEX.bark = canvasTex(256, (g, s) => {
  g.fillStyle = '#4a3222'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(${20 + rnd() * 30},${12 + rnd() * 20},${6},${.5 + rnd() * .5})`; g.lineWidth = 1 + rnd() * 3; g.beginPath(); const x = rnd() * s; g.moveTo(x, 0); for (let y = 0; y <= s; y += 12) g.lineTo(x + Math.sin(y * .05 + i) * 4, y); g.stroke(); }
  noise(g, s, 3000, .2, true);
});
TEX.needles = canvasTex(256, (g, s) => {
  g.fillStyle = '#1d4a2a'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 5000; i++) { const x = rnd() * s, y = rnd() * s, a = rnd() * 6.3; g.strokeStyle = `rgba(${20 + rnd() * 50},${70 + rnd() * 80},${30 + rnd() * 40},.7)`; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 5, y + Math.sin(a) * 5); g.stroke(); }
});
TEX.quilt = canvasTex(512, (g, s) => {
  const cols = ['#2f4f8f', '#7a2e3a', '#c9a14a', '#3b6e4f', '#e4dccb', '#5b3a7a'];
  const n = 6, w = s / n;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    g.fillStyle = cols[(r * 2 + c * 3 + (r * c) % 2) % cols.length]; g.fillRect(c * w, r * w, w, w);
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.setLineDash([4, 4]); g.lineWidth = 2; g.strokeRect(c * w + 5, r * w + 5, w - 10, w - 10);
    g.setLineDash([]); g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(c * w + w / 2, r * w + 12); g.lineTo(c * w + w - 12, r * w + w / 2); g.lineTo(c * w + w / 2, r * w + w - 12); g.lineTo(c * w + 12, r * w + w / 2); g.fill();
  }
  for (let i = 0; i < s; i += 3) { g.fillStyle = 'rgba(0,0,0,.05)'; g.fillRect(0, i, s, 1); g.fillRect(i, 0, 1, s); }
});
TEX.linen = canvasTex(256, (g, s) => { g.fillStyle = '#efe9dc'; g.fillRect(0, 0, s, s); for (let i = 0; i < s; i += 2) { g.fillStyle = 'rgba(120,100,70,.06)'; g.fillRect(0, i, s, 1); g.fillRect(i, 0, 1, s); } noise(g, s, 3000, .05, false); });
TEX.rug = canvasTex(512, (g, s) => {
  g.fillStyle = '#7a2420'; g.fillRect(0, 0, s, s);
  g.strokeStyle = '#d8b25a'; g.lineWidth = 14; g.strokeRect(24, 24, s - 48, s - 48);
  g.strokeStyle = '#1f3a5a'; g.lineWidth = 8; g.strokeRect(52, 52, s - 104, s - 104);
  for (let i = 0; i < 5; i++) { g.fillStyle = ['#d8b25a', '#1f3a5a', '#e8dcc0'][i % 3]; g.beginPath(); const c = s / 2, r = 150 - i * 28; g.moveTo(c, c - r); g.lineTo(c + r, c); g.lineTo(c, c + r); g.lineTo(c - r, c); g.fill(); }
  for (let i = 0; i < s; i += 2) { g.fillStyle = 'rgba(0,0,0,.06)'; g.fillRect(0, i, s, 1); }
  noise(g, s, 6000, .08, true);
});
TEX.books = canvasTex(256, (g, s) => { let x = 0; while (x < s) { const w = 8 + rnd() * 14; g.fillStyle = `hsl(${rnd() * 360},${30 + rnd() * 40}%,${20 + rnd() * 25}%)`; g.fillRect(x, 0, w, s); g.fillStyle = 'rgba(230,200,120,.6)'; g.fillRect(x + 2, s * .2, w - 4, 3); g.fillRect(x + 2, s * .75, w - 4, 3); x += w + 1; } });
TEX.water = canvasTex(256, (g, s) => { g.fillStyle = '#808080'; g.fillRect(0, 0, s, s); for (let i = 0; i < 400; i++) { g.strokeStyle = `rgba(255,255,255,${rnd() * .15})`; g.lineWidth = 2; g.beginPath(); const x = rnd() * s, y = rnd() * s; g.arc(x, y, 5 + rnd() * 25, 0, 3); g.stroke(); } }, 8, false);

const mats = {};
function M(key, make) { return mats[key] || (mats[key] = make()); }
const std = (o) => new THREE.MeshStandardMaterial(Object.assign({ roughness: .85 }, o));
const repTex = (t, rx, ry) => { const c = t.clone(); c.needsUpdate = true; c.repeat.set(rx, ry); return c; };
const MAT = {
  wood: std({ map: TEX.wood, roughness: .7 }),
  darkwood: std({ map: TEX.darkwood, roughness: .65 }),
  beam: std({ map: repTex(TEX.darkwood, .3, 2), roughness: .75 }),
  plaster: std({ map: repTex(TEX.plaster, 2, 1.2), roughness: .95 }),
  stone: std({ map: repTex(TEX.stone, 3, .6), roughness: .95 }),
  roof: std({ map: repTex(TEX.roof, 3, 2), roughness: .8, side: THREE.DoubleSide }),
  floor: std({ map: repTex(TEX.wood, 3, 3), roughness: .6 }),
  quilt: std({ map: TEX.quilt, roughness: .95 }),
  linen: std({ map: TEX.linen, roughness: 1 }),
  rug: std({ map: TEX.rug, roughness: 1 }),
  iron: std({ color: 0x2a2a2e, metalness: .8, roughness: .45 }),
  brass: std({ color: 0xc9a14a, metalness: .9, roughness: .3 }),
  glass: std({ color: 0x223344, roughness: .1, metalness: .2, emissive: 0xffa860, emissiveIntensity: 0 }),
  candle: std({ color: 0xf3ead2, roughness: .6 }),
  flame: new THREE.MeshBasicMaterial({ color: 0xffc060 }),
  bark: std({ map: repTex(TEX.bark, 1, 3) }),
  needles: std({ map: TEX.needles, roughness: .95 }),
  cloth: (c) => M('cloth' + c, () => std({ color: c, roughness: .95 })),
};

// ================= WORLD HELPERS =================
const colliders = [];   // axis-aligned boxes in XZ: {x0,x1,z0,z1,y1}
function addCol(x, z, w, d, y1 = 9, ry = 0) {
  const rw = Math.abs(Math.cos(ry)) * w + Math.abs(Math.sin(ry)) * d, rd = Math.abs(Math.sin(ry)) * w + Math.abs(Math.cos(ry)) * d;
  const c = { x0: x - rw / 2, x1: x + rw / 2, z0: z - rd / 2, z1: z + rd / 2, y1 }; colliders.push(c); return c;
}
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = scene, shadow = true) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
}
const rbox = (w, h, d, r = .03, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001));
const boxG = (w, h, d) => new THREE.BoxGeometry(w, h, d);
// Box UVs scaled to world size so textures don't stretch.
function worldUV(geo, scale = 1) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
    if (ay > .5) uv.setXY(i, p.getX(i) * scale, p.getZ(i) * scale);
    else if (ax > .5) uv.setXY(i, p.getZ(i) * scale, p.getY(i) * scale);
    else uv.setXY(i, p.getX(i) * scale, p.getY(i) * scale);
  }
  uv.needsUpdate = true; return geo;
}
const turned = (h, r, seg = 12) => { // a turned (lathe) bedpost / table leg profile
  const pts = []; const prof = [[0, 0], [1, 0], [1, .05], [.7, .08], [.75, .2], [.55, .3], [.6, .7], [.85, .78], [.6, .85], [.7, .93], [.4, 1], [0, 1.04]];
  for (const [a, b] of prof) pts.push(new THREE.Vector2(a * r, b * h));
  return new THREE.LatheGeometry(pts, seg);
};

// ================= GROUND =================
{
  const g = new THREE.PlaneGeometry(600, 600, 150, 150); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), d = Math.max(Math.abs(x), Math.abs(z));
    let h = Math.sin(x * .05) * Math.cos(z * .04) * .8 + Math.sin(x * .013 + z * .017) * 2;
    h *= Math.min(1, Math.max(0, (d - 26) / 30));   // flat village
    if (Math.abs(x) < 4 && z > 0 && z < 90) h *= .2;  // flat path
    if (Math.hypot(x - 70, z - 60) < 24) h = Math.min(h, 0); // lake basin flat
    p.setY(i, h);
  }
  g.computeVertexNormals();
  const m = mesh(g, std({ map: TEX.grass, roughness: 1 }), 0, 0, 0, scene, false);
  m.name = 'ground';
}
const groundY = (x, z) => { // matches the displacement above
  const d = Math.max(Math.abs(x), Math.abs(z));
  let h = Math.sin(x * .05) * Math.cos(z * .04) * .8 + Math.sin(x * .013 + z * .017) * 2;
  h *= Math.min(1, Math.max(0, (d - 26) / 30)); if (Math.abs(x) < 4 && z > 0 && z < 90) h *= .2; if (Math.hypot(x - 70, z - 60) < 24) h = Math.min(h, 0);
  return h;
};
{ // cobbled village square with a soft edge, and a dirt path to the forest
  const sq = new THREE.CircleGeometry(19, 64); sq.rotateX(-Math.PI / 2);
  const t = repTex(TEX.cobble, 9, 9); mesh(sq, std({ map: t, roughness: .9, color: 0xb8ab98 }), 0, .03, 0, scene, false);
  const path = new THREE.PlaneGeometry(4.2, 80, 1, 40); path.rotateX(-Math.PI / 2);
  const pp = path.attributes.position; for (let i = 0; i < pp.count; i++) { const z = pp.getZ(i); pp.setX(i, pp.getX(i) + Math.sin(z * .08) * .8); }
  mesh(path, std({ map: repTex(TEX.dirt, 1, 18), roughness: 1, polygonOffset: true, polygonOffsetFactor: -1 }), 0, .04, 56, scene, false);
}

const interactables = [];
const hint = (pos, range, prompt, use) => interactables.push({ pos, range, prompt, use });
const zones = [];
const lights = { windows: [], lanterns: [], candles: [] };

// ================= YOUR HOME (detailed interior) =================
const HOME = new THREE.Vector3(-10, 0, -9);
let door, doorOpen = false, doorCol, bedSpot, chairSpot;
{
  const H = HOME, w = 9, d = 8, h = 3.2, t = .25, F = H.z + d / 2; // front faces the village (+z)
  const room = new THREE.Group(); room.position.copy(H); scene.add(room);
  // stone foundation and plank floor
  mesh(worldUV(boxG(w + .5, .5, d + .5), .8), MAT.stone, 0, .0, 0, room);
  mesh(boxG(w - .1, .06, d - .1), MAT.floor, 0, .28, 0, room, false);
  const wall = (ww, x, z, ry, hh = h, y = .25 + hh / 2) => { const g = worldUV(boxG(ww, hh, t), .5); const m = mesh(g, MAT.plaster, x, y, z, room); m.rotation.y = ry; return m; };
  wall(w, 0, -d / 2, 0); wall(d, -w / 2, 0, Math.PI / 2); wall(d, w / 2, 0, Math.PI / 2);
  wall(w / 2 - .8, -w / 4 - .4, d / 2, 0); wall(w / 2 - .8, w / 4 + .4, d / 2, 0); wall(1.6, 0, d / 2, 0, .9, .25 + h - .45);
  wall(3.2, 1.2, 1.4, Math.PI / 2, h - .3, .25 + (h - .3) / 2); // your room's partition
  // timber framing on the outside
  const beam = (bw, bh, bd, x, y, z, rz = 0) => { const m = mesh(boxG(bw, bh, bd), MAT.beam, x, y, z, room); m.rotation.z = rz; return m; };
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) beam(.28, h, .28, sx * w / 2, .25 + h / 2, sz * d / 2);
  beam(w + .3, .22, .3, 0, .4, d / 2 + .02); beam(w + .3, .22, .3, 0, h + .2, d / 2 + .02); beam(w + .3, .22, .3, 0, h + .2, -d / 2 - .02);
  for (const sx of [-1, 1]) { beam(.18, h, .18, sx * 1.0, .25 + h / 2, d / 2 + .06); beam(.15, 2.2, .15, sx * 3.2, 1.8, d / 2 + .06, sx * .55); }
  // window with glowing panes and shutters
  for (const [x, z, ry] of [[-w / 2 - .02, -1.5, Math.PI / 2], [w / 2 + .02, -1.8, Math.PI / 2], [-2.8, d / 2 + .02, 0]]) {
    const wg = new THREE.Group(); wg.position.set(x, 1.85, z); wg.rotation.y = ry; room.add(wg);
    const pane = mesh(boxG(1.1, 1.0, .06), MAT.glass.clone(), 0, 0, 0, wg, false); lights.windows.push(pane.material);
    mesh(boxG(1.3, .1, .14), MAT.darkwood, 0, .55, 0, wg); mesh(boxG(1.3, .1, .2), MAT.darkwood, 0, -.55, .03, wg);
    mesh(boxG(.08, 1.1, .1), MAT.darkwood, 0, 0, .02, wg); mesh(boxG(1.1, .06, .1), MAT.darkwood, 0, 0, .02, wg);
    for (const s of [-1, 1]) { const sh = mesh(worldUV(boxG(.55, 1.1, .05), 1), MAT.wood, s * .95, 0, .1, wg); sh.rotation.y = s * .25; }
  }
  // roof: two sloped planes with shingles, ridge beam, chimney
  const rl = Math.hypot(w / 2 + .6, 1.8) + .1;
  for (const s of [-1, 1]) { const r = mesh(boxG(rl, .12, d + 1.2), MAT.roof, s * (w / 4 + .15), h + .25 + .95, 0, room); r.rotation.z = -s * Math.atan2(1.8, w / 2 + .6); }
  mesh(boxG(.25, .25, d + 1.3), MAT.beam, 0, h + .25 + 1.85, 0, room);
  for (const s of [-1, 1]) { const gable = new THREE.Shape(); gable.moveTo(-w / 2, 0); gable.lineTo(w / 2, 0); gable.lineTo(0, 1.8); gable.lineTo(-w / 2, 0);
    const gg = new THREE.ExtrudeGeometry(gable, { depth: .2, bevelEnabled: false }); const gm = mesh(gg, MAT.plaster, 0, h + .25, s * (d / 2) - (s > 0 ? .2 : 0), room); }
  mesh(worldUV(boxG(.9, 2.6, .9), .8), MAT.stone, w / 2 - 1.2, h + 1.6, -d / 2 + 1, room);
  mesh(boxG(.6, .06, d - .2), MAT.darkwood, 0, h + .2, 0, room); // ceiling beam inside
  for (let i = -3; i <= 3; i++) mesh(boxG(w - .3, .16, .16), MAT.darkwood, 0, h + .12, i * 1.1, room, false);
  mesh(boxG(w - .3, .05, d - .3), MAT.wood, 0, h + .28, 0, room, false);
  // colliders
  addCol(H.x, H.z - d / 2, w, t); addCol(H.x - w / 2, H.z, t, d); addCol(H.x + w / 2, H.z, t, d);
  addCol(H.x - w / 4 - .4, F, w / 2 - .8, t); addCol(H.x + w / 4 + .4, F, w / 2 - .8, t); addCol(H.x + 1.2, H.z + 1.4, t, 3.2);
  // the door: planks, iron straps, ring handle, on a hinge
  const hinge = new THREE.Group(); hinge.position.set(H.x - .8, .25, F); scene.add(hinge);
  door = new THREE.Group(); door.position.x = .8; hinge.add(door);
  for (let i = 0; i < 6; i++) mesh(worldUV(boxG(.26, 2.3, .08), 1), MAT.wood, -.66 + i * .265, 1.15, 0, door);
  for (const y of [.4, 1.9]) mesh(boxG(1.5, .08, .03), MAT.iron, 0, y, .055, door);
  const ring = mesh(new THREE.TorusGeometry(.07, .012, 8, 20), MAT.brass, .55, 1.15, .1, door);
  door.userData.hinge = hinge;
  doorCol = addCol(H.x, F, 1.6, .2, 2.4);
  hint(new THREE.Vector3(H.x, 0, F), 2.2, () => doorOpen ? 'E: Close the door' : 'E: Open the door', () => { doorOpen = !doorOpen; doorCol.off = doorOpen; });
  // ---- Your room: carved four-poster bed ----
  const bx = 2.9, bz = -2.3, bed = new THREE.Group(); bed.position.set(bx, .28, bz); room.add(bed);
  for (const [px, pz, ph] of [[-.75, -1.15, 1.6], [.75, -1.15, 1.6], [-.75, 1.15, .95], [.75, 1.15, .95]]) mesh(turned(ph, .07), MAT.darkwood, px, 0, pz, bed);
  const panel = (pw, ph, z, y) => { mesh(rbox(pw, ph, .06, .02), MAT.darkwood, 0, y, z, bed); mesh(rbox(pw - .16, ph - .16, .04, .02), MAT.wood, 0, y, z + (z < 0 ? .03 : -.03), bed);
    for (let i = 0; i < 4; i++) mesh(new THREE.CylinderGeometry(.025, .025, ph - .25, 8), MAT.darkwood, -pw / 2 + .2 + i * (pw - .4) / 3, y, z + (z < 0 ? .05 : -.05), bed); };
  panel(1.44, .8, -1.15, 1.0); panel(1.44, .4, 1.15, .55);
  for (const s of [-1, 1]) mesh(rbox(.06, .18, 2.3, .02), MAT.darkwood, s * .72, .32, 0, bed);
  mesh(rbox(1.42, .1, 2.24, .02), MAT.wood, 0, .28, 0, bed);
  mesh(rbox(1.36, .22, 2.12, .08, 4), MAT.linen, 0, .45, 0, bed);               // mattress
  { // draped patchwork quilt
    const q = new THREE.PlaneGeometry(1.62, 1.55, 30, 30); q.rotateX(-Math.PI / 2); const qp = q.attributes.position;
    for (let i = 0; i < qp.count; i++) { const x = qp.getX(i), z = qp.getZ(i), ax = Math.abs(x);
      let y = .02 + Math.sin(z * 9 + x * 3) * .008 + Math.sin(x * 13) * .004;
      if (ax > .68) { const over = ax - .68; y -= over * 1.4; qp.setX(i, Math.sign(x) * (.69 + over * .12)); }
      qp.setY(i, y); }
    q.computeVertexNormals(); mesh(q, MAT.quilt, 0, .565, .3, bed);
    const fold = mesh(rbox(1.42, .05, .22, .02), MAT.linen, 0, .58, -.48, bed); fold.rotation.x = -.05;
  }
  for (const s of [-1, 1]) { const pg = new THREE.SphereGeometry(.3, 24, 12); pg.scale(1, .22, .6); const pp = pg.attributes.position;
    for (let i = 0; i < pp.count; i++) { const y = pp.getY(i); pp.setY(i, y * (1 - Math.pow(Math.abs(pp.getX(i)) / .3, 4) * .5)); }
    pg.computeVertexNormals(); const pil = mesh(pg, MAT.linen, s * .33, .64, -.82, bed); pil.rotation.x = -.25; }
  // bedside table with candle and book
  const nt = new THREE.Group(); nt.position.set(bx - 1.2, .28, bz - .9); room.add(nt);
  for (const [a, b] of [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]]) mesh(turned(.55, .03, 8), MAT.darkwood, a, 0, b, nt);
  mesh(rbox(.5, .05, .5, .015), MAT.wood, 0, .58, 0, nt); mesh(rbox(.44, .16, .4, .015), MAT.wood, 0, .47, .02, nt);
  mesh(new THREE.SphereGeometry(.015, 8, 6), MAT.brass, 0, .47, .23, nt);
  mesh(new THREE.CylinderGeometry(.07, .08, .02, 16), MAT.brass, .08, .61, 0, nt); mesh(new THREE.CylinderGeometry(.025, .025, .14, 12), MAT.candle, .08, .69, 0, nt);
  const flame = mesh(new THREE.SphereGeometry(.018, 8, 6), MAT.flame, .08, .78, 0, nt, false); flame.scale.y = 2;
  const candle = new THREE.PointLight(0xffb060, 0, 5, 2); candle.position.set(bx - 1.12, 1.15, bz - .9); room.add(candle); lights.candles.push({ l: candle, f: flame, base: 1.4 });
  mesh(rbox(.22, .05, .3, .01), MAT.cloth(0x5a2020), -.1, .625, 0, nt);
  // rug, wardrobe and bookshelf
  const rug = mesh(new THREE.PlaneGeometry(1.8, 1.2), MAT.rug, bx - .4, .315, bz + 1.6, room, false); rug.rotation.x = -Math.PI / 2;
  const wd = new THREE.Group(); wd.position.set(w / 2 - .45, .28, -.2); wd.rotation.y = -Math.PI / 2; room.add(wd);
  mesh(rbox(1.2, 2.1, .6, .03), MAT.darkwood, 0, 1.05, 0, wd); for (const s of [-1, 1]) { mesh(rbox(.54, 1.8, .04, .02), MAT.wood, s * .29, 1.1, .31, wd); mesh(new THREE.SphereGeometry(.025, 8, 6), MAT.brass, s * .06, 1.1, .34, wd); }
  mesh(rbox(1.3, .1, .66, .03), MAT.darkwood, 0, 2.12, 0, wd);
  const bs = new THREE.Group(); bs.position.set(-w / 2 + .3, .28, -2.6); bs.rotation.y = Math.PI / 2; room.add(bs);
  mesh(rbox(1.4, 2, .35, .02), MAT.darkwood, 0, 1, -.05, bs);
  for (let i = 0; i < 4; i++) { mesh(boxG(1.32, .04, .32), MAT.wood, 0, .15 + i * .5, 0, bs); const bk = mesh(boxG(1.2, .32, .22), std({ map: TEX.books }), 0, .33 + i * .5, .02, bs); }
  // living area: table, chairs, bowl, hearth
  const tbl = new THREE.Group(); tbl.position.set(-2.4, .28, 1.2); room.add(tbl);
  mesh(rbox(1.7, .07, 1.0, .02), MAT.wood, 0, .78, 0, tbl); for (const [a, b] of [[-.7, -.38], [.7, -.38], [-.7, .38], [.7, .38]]) mesh(turned(.75, .045, 10), MAT.darkwood, a, 0, b, tbl);
  mesh(new THREE.SphereGeometry(.13, 20, 10, 0, 6.3, Math.PI / 2, Math.PI / 2), std({ color: 0xd8cbb0, roughness: .5, side: THREE.DoubleSide }), 0, .94, 0, tbl).rotation.x = Math.PI;
  mesh(new THREE.CylinderGeometry(.11, .11, .01, 20), MAT.cloth(0xf0f0e8), 0, .9, 0, tbl);
  const chairG = (parent, x, z, ry) => { const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; parent.add(c);
    mesh(rbox(.46, .05, .44, .015), MAT.wood, 0, .46, 0, c); for (const [a, b] of [[-.19, -.18], [.19, -.18], [-.19, .18], [.19, .18]]) mesh(new THREE.CylinderGeometry(.022, .026, .46, 8), MAT.darkwood, a, .23, b, c);
    for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.022, .022, .55, 8), MAT.darkwood, s * .19, .74, -.2, c);
    for (const y of [.7, .88]) mesh(rbox(.42, .07, .03, .01), MAT.wood, 0, y, -.2, c); return c; };
  chairG(tbl, 0, -.75, 0); chairG(tbl, -1.15, 0, Math.PI / 2);
  chairSpot = new THREE.Vector3(H.x - 2.4, .74, H.z + .45);
  const hearth = new THREE.Group(); hearth.position.set(-1.0, .28, -d / 2 + .5); room.add(hearth);
  mesh(worldUV(boxG(1.8, 1.4, .8), 1.2), MAT.stone, 0, .7, 0, hearth); mesh(boxG(1.0, .7, .5), std({ color: 0x110a06 }), 0, .45, .18, hearth, false);
  mesh(boxG(2.0, .12, .9), MAT.darkwood, 0, 1.45, 0, hearth);
  for (let i = 0; i < 3; i++) { const lg = mesh(new THREE.CylinderGeometry(.06, .06, .6, 8), MAT.bark, -.15 + i * .15, .2, .25, hearth); lg.rotation.z = Math.PI / 2; lg.rotation.y = (i - 1) * .4; }
  const fire = new THREE.PointLight(0xff7a30, 1.5, 7, 2); fire.position.set(H.x - 1, .9, H.z - d / 2 + 1.2); scene.add(fire); lights.candles.push({ l: fire, base: 1.5 });
  const embers = mesh(new THREE.SphereGeometry(.18, 10, 6), new THREE.MeshBasicMaterial({ color: 0xff6a20 }), 0, .3, .25, hearth, false); embers.scale.y = .4;
  const lamp = new THREE.PointLight(0xffc98a, 0, 10, 2); lamp.position.set(H.x, h - .3, H.z); scene.add(lamp); lights.lamp = lamp;
  addCol(H.x + bx, H.z + bz, 1.6, 2.4, .62);   // bed: you can stand on it
  addCol(H.x - 2.4, H.z + 1.2, 1.7, 1.0, .85); addCol(H.x - 1, H.z - d / 2 + .5, 1.8, .8, 1.5);
  addCol(H.x + w / 2 - .45, H.z - .2, .6, 1.2, 2.2); addCol(H.x - w / 2 + .3, H.z - 2.6, .35, 1.4, 2);
  bedSpot = new THREE.Vector3(H.x + bx, .86, H.z + bz + .15);
  hint(bedSpot, 1.9, () => pose === 'lie' ? 'E: Sleep until morning · R: Get up' : 'E: Lie down on your bed', () => { if (pose !== 'lie') setPose('lie'); else sleep(); });
  hint(chairSpot, 1.6, () => 'E: Sit and eat a meal', () => { setPose('sit', chairSpot, 0); L.energy = 100; toast('You eat a warm bowl of rice. Energy restored.'); });
}

// ================= OTHER BUILDINGS =================
function house(x, z, w, d, h, ry = 0, wallMat = MAT.plaster) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
  mesh(worldUV(boxG(w + .4, .6, d + .4), .8), MAT.stone, 0, .1, 0, g);
  mesh(worldUV(boxG(w, h, d), .5), wallMat, 0, .4 + h / 2, 0, g);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(boxG(.26, h, .26), MAT.beam, sx * w / 2, .4 + h / 2, sz * d / 2, g);
  for (const sz of [-1, 1]) { mesh(boxG(w + .3, .2, .28), MAT.beam, 0, .5, sz * (d / 2 + .02), g); mesh(boxG(w + .3, .2, .28), MAT.beam, 0, h + .35, sz * (d / 2 + .02), g);
    for (let i = 1; i < 4; i++) mesh(boxG(.16, h, .16), MAT.beam, -w / 2 + i * w / 4, .4 + h / 2, sz * (d / 2 + .05), g); }
  const rh = Math.min(2.4, w * .35), rl = Math.hypot(w / 2 + .6, rh) + .1;
  for (const s of [-1, 1]) { const r = mesh(boxG(rl, .12, d + 1.2), MAT.roof, s * (w / 4 + .15), h + .4 + rh / 2, 0, g); r.rotation.z = -s * Math.atan2(rh, w / 2 + .6); }
  for (const s of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(0, rh); sh.lineTo(-w / 2, 0);
    mesh(new THREE.ExtrudeGeometry(sh, { depth: .15, bevelEnabled: false }), MAT.plaster, 0, h + .4, s * d / 2 - (s > 0 ? .15 : 0), g); }
  mesh(boxG(.24, .24, d + 1.3), MAT.beam, 0, h + .4 + rh, 0, g);
  mesh(worldUV(boxG(.8, 1.8, .8), .8), MAT.stone, w / 4, h + rh, -d / 4, g);
  // front door and windows (front = +z)
  const dg = new THREE.Group(); dg.position.set(0, .4, d / 2 + .03); g.add(dg);
  for (let i = 0; i < 5; i++) mesh(boxG(.24, 2.1, .06), MAT.wood, -.48 + i * .24, 1.05, 0, dg);
  mesh(boxG(1.4, .12, .2), MAT.beam, 0, 2.15, 0, dg);
  for (const s of [-1, 1]) { const wg = new THREE.Group(); wg.position.set(s * w * .3, 1.95, d / 2 + .04); g.add(wg);
    const pane = mesh(boxG(.9, .85, .05), MAT.glass.clone(), 0, 0, 0, wg, false); lights.windows.push(pane.material);
    mesh(boxG(1.05, .09, .12), MAT.darkwood, 0, .47, 0, wg); mesh(boxG(1.1, .09, .2), MAT.darkwood, 0, -.47, .03, wg); mesh(boxG(.06, .9, .08), MAT.darkwood, 0, 0, .02, wg);
    mesh(boxG(.9, .2, .25), MAT.wood, 0, -.6, .1, wg); for (let k = 0; k < 5; k++) mesh(new THREE.SphereGeometry(.07, 8, 6), MAT.cloth([0xd84a4a, 0xf0c040, 0xe070b0][k % 3]), -.32 + k * .16, -.45, .12, wg); }
  const c = addCol(x, z, w + .4, d + .4, 9, ry); return g;
}
house(10, -11, 8, 7, 4, 0);      // Elder's Hall
house(13, 9.5, 6, 5, 3.4, -Math.PI / 2);  // Smithy
house(-13, 10, 6, 5, 3.4, Math.PI / 2);   // Neighbour
house(-16, -24, 6, 5, 3.2, 0.3);
house(16, -25, 6, 5, 3.2, -0.3);
house(24, 2, 6, 5, 3.2, -Math.PI / 2);
// smithy: anvil, forge with glowing coals
{ const a = new THREE.Group(); a.position.set(9.5, 0, 7.5); scene.add(a);
  mesh(new THREE.CylinderGeometry(.25, .3, .55, 10), MAT.bark, 0, .27, 0, a); mesh(rbox(.7, .2, .28, .04), MAT.iron, 0, .65, 0, a); mesh(new THREE.ConeGeometry(.14, .35, 8), MAT.iron, .45, .68, 0, a).rotation.z = Math.PI / 2;
  mesh(worldUV(boxG(1.2, .9, 1.2), 1), MAT.stone, 9.5, .45, 11, scene); mesh(new THREE.CylinderGeometry(.42, .42, .05, 16), new THREE.MeshBasicMaterial({ color: 0xff5a10 }), 9.5, .92, 11, scene, false);
  const forge = new THREE.PointLight(0xff7a30, 2, 7, 2); forge.position.set(9.5, 1.4, 11); scene.add(forge); lights.candles.push({ l: forge, base: 2 });
  addCol(9.5, 11, 1.2, 1.2, .9); addCol(9.5, 7.5, .7, .4, .75); }
// stone well with roof and bucket
{ const w = new THREE.Group(); w.position.set(-4, 0, 3); scene.add(w);
  const ring = new THREE.CylinderGeometry(1, 1.05, .9, 24, 1, true); worldUV(ring, 1); mesh(ring, std({ map: repTex(TEX.stone, 3, .6), side: THREE.DoubleSide }), 0, .45, 0, w);
  mesh(new THREE.TorusGeometry(1, .1, 8, 32), MAT.stone, 0, .92, 0, w).rotation.x = Math.PI / 2;
  mesh(new THREE.CircleGeometry(.95, 24), std({ color: 0x0a1820, roughness: .1, metalness: .4 }), 0, .4, 0, w, false).rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) mesh(boxG(.12, 1.7, .12), MAT.darkwood, s * .9, 1.6, 0, w);
  mesh(new THREE.CylinderGeometry(.06, .06, 2, 8), MAT.darkwood, 0, 2.1, 0, w).rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) { const r = mesh(boxG(1.4, .06, 1.6), MAT.roof, 0, 2.6, s * .45, w); r.rotation.x = s * .5; }
  mesh(new THREE.CylinderGeometry(.14, .11, .22, 12), MAT.wood, .3, 1.5, 0, w); mesh(new THREE.CylinderGeometry(.005, .005, .6, 4), MAT.iron, .3, 1.85, 0, w);
  addCol(-4, 3, 2.1, 2.1, .95); }
// market stalls with awnings, produce crates and baskets
[0xb3352c, 0x2f6ea8, 0xc99a2a].forEach((c, i) => {
  const s = new THREE.Group(); s.position.set((i - 1) * 5.5, 0, 11); scene.add(s);
  mesh(rbox(3, .9, 1.1, .03), MAT.wood, 0, .45, 0, s); mesh(rbox(3.1, .06, 1.2, .02), MAT.darkwood, 0, .93, 0, s);
  for (const x of [-1.45, 1.45]) for (const z of [-.6, .6]) mesh(new THREE.CylinderGeometry(.05, .05, 2.6, 8), MAT.darkwood, x, 1.3, z, s);
  const cloth = new THREE.PlaneGeometry(3.4, 1.8, 16, 8); cloth.rotateX(-Math.PI / 2 + .25); const cp = cloth.attributes.position;
  for (let k = 0; k < cp.count; k++) cp.setY(k, cp.getY(k) + Math.sin(cp.getX(k) * 2.2) * .05);
  cloth.computeVertexNormals();
  const stripes = canvasTex(128, (g, sz) => { for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#efe6d2' : '#' + c.toString(16).padStart(6, '0'); g.fillRect(k * sz / 8, 0, sz / 8, sz); } });
  mesh(cloth, std({ map: stripes, side: THREE.DoubleSide }), 0, 2.55, 0, s);
  const fruit = [0xd23a2a, 0xf0b030, 0x6aa83a, 0xe8742a][i % 4];
  for (let k = 0; k < 3; k++) { const cr = new THREE.Group(); cr.position.set(-1 + k, .96, 0); s.add(cr);
    mesh(rbox(.7, .25, .5, .02), MAT.wood, 0, .12, 0, cr);
    for (let n = 0; n < 9; n++) mesh(new THREE.SphereGeometry(.07, 10, 8), std({ color: [fruit, 0x8a2a5a, 0xe8d26a][k], roughness: .5 }), -.22 + (n % 3) * .22, .27, -.14 + Math.floor(n / 3) * .14, cr); }
  addCol((i - 1) * 5.5, 11, 3, 1.1, .95);
});
// training yard: fenced, two straw dummies
const dummies = [];
{ const Y = new THREE.Vector3(-2, 0, -14);
  const sand = new THREE.PlaneGeometry(8, 6); sand.rotateX(-Math.PI / 2); mesh(sand, std({ map: repTex(TEX.dirt, 3, 2), roughness: 1 }), Y.x, .045, Y.z, scene, false);
  for (let i = 0; i <= 8; i++) for (const z of [-3]) mesh(new THREE.CylinderGeometry(.06, .07, 1, 8), MAT.darkwood, Y.x - 4 + i, .5, Y.z + z, scene);
  for (const y of [.45, .85]) mesh(boxG(8.1, .08, .06), MAT.wood, Y.x, y, Y.z - 3, scene);
  addCol(Y.x, Y.z - 3, 8.2, .2, 1);
  for (let i = 0; i < 2; i++) {
    const g = new THREE.Group(); g.position.set(Y.x - 2 + i * 4, 0, Y.z); scene.add(g);
    mesh(new THREE.CylinderGeometry(.07, .08, 1.9, 10), MAT.darkwood, 0, .95, 0, g);
    const straw = std({ color: 0xcfb064, roughness: 1 });
    mesh(new THREE.CylinderGeometry(.22, .26, .8, 14), straw, 0, 1.2, 0, g);
    mesh(new THREE.SphereGeometry(.2, 16, 12), straw, 0, 1.8, 0, g);
    mesh(new THREE.CylinderGeometry(.05, .05, 1.2, 8), MAT.darkwood, 0, 1.4, 0, g).rotation.z = Math.PI / 2;
    for (const y of [.95, 1.45]) mesh(new THREE.TorusGeometry(.24, .02, 6, 20), std({ color: 0x6a4a2a }), 0, y, 0, g).rotation.x = Math.PI / 2;
    mesh(new THREE.CylinderGeometry(.35, .4, .1, 14), MAT.darkwood, 0, .05, 0, g);
    const cd = { t: 0 }; g.userData.cd = cd; dummies.push(g);
    hint(g.position, 2.2, () => 'E or click: Train (strike the dummy)', () => { if (cd.t > 0) return; if (L.energy < 3) { toast('Too tired to train. Eat or sleep first.'); return; } cd.t = .35; L.energy -= 2; gainXp(6, 'training'); g.rotation.set((Math.random() - .5) * .4, 0, (Math.random() - .5) * .4); swing = .3; });
    addCol(g.position.x, g.position.z, .5, .5, 2);
  }
}
// meditation stone with glowing runes
const stonePos = new THREE.Vector3(4, 0, -4);
const runeRing = (() => {
  const g = new THREE.CylinderGeometry(1.15, 1.3, .45, 32); const m = mesh(g, std({ map: repTex(TEX.stone, 2, .3), roughness: .8 }), stonePos.x, .22, stonePos.z);
  const runes = canvasTex(512, (c, s) => { c.clearRect(0, 0, s, s); c.strokeStyle = '#bfe4ff'; c.lineWidth = 6; c.beginPath(); c.arc(s / 2, s / 2, s * .44, 0, 7); c.stroke(); c.beginPath(); c.arc(s / 2, s / 2, s * .36, 0, 7); c.stroke();
    c.font = 'bold 40px serif'; c.fillStyle = '#bfe4ff'; c.textAlign = 'center'; for (let i = 0; i < 12; i++) { c.save(); c.translate(s / 2, s / 2); c.rotate(i / 12 * Math.PI * 2); c.fillText('ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ'[i], 0, -s * .38); c.restore(); }
    c.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; c.lineTo(s / 2 + Math.cos(a) * s * .3, s / 2 + Math.sin(a) * s * .3); } c.closePath(); c.stroke(); });
  const disc = mesh(new THREE.CircleGeometry(1.4, 48), new THREE.MeshBasicMaterial({ map: runes, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), stonePos.x, .46, stonePos.z, scene, false);
  disc.rotation.x = -Math.PI / 2;
  const glow = new THREE.PointLight(0x8ac0ff, 1.2, 6, 2); glow.position.set(4, 1.2, -4); scene.add(glow);
  return disc;
})();
let meditating = false, medTick = 0;
const atGate = () => L && L.level === REALMS[realmIdx(L.level)].max && L.level < MAX_LEVEL && L.xp >= xpToNext(L.level);
hint(stonePos, 2.2, () => atGate() ? 'E: Attempt a breakthrough' : (meditating ? 'Meditating… (move to stop)' : 'E: Meditate'),
  () => { if (atGate()) { breakthrough(); return; } setPose('sit', new THREE.Vector3(4, .45, -4)); meditating = true; });
// lantern posts
for (const [x, z] of [[-17, -8], [17, -6], [-12, 17], [12, 16], [-6, -3], [6, 4], [2, 22], [-2, 34]]) {
  const p = new THREE.Group(); p.position.set(x, 0, z); scene.add(p);
  mesh(new THREE.CylinderGeometry(.07, .1, 2.8, 8), MAT.darkwood, 0, 1.4, 0, p); mesh(boxG(.5, .06, .06), MAT.darkwood, .2, 2.7, 0, p);
  mesh(new THREE.CylinderGeometry(.12, .16, .3, 6), MAT.iron, .4, 2.45, 0, p); const gl = mesh(new THREE.CylinderGeometry(.11, .11, .22, 6), std({ color: 0xffd28a, emissive: 0xffa040, emissiveIntensity: 0 }), .4, 2.45, 0, p, false);
  lights.lanterns.push(gl.material); addCol(x, z, .2, .2, 3);
}
const villageLights = [new THREE.PointLight(0xffb060, 0, 26, 1.6), new THREE.PointLight(0xffb060, 0, 26, 1.6)];
villageLights[0].position.set(-6, 5, -2); villageLights[1].position.set(8, 5, 6); villageLights.forEach(l => scene.add(l));

// ================= NATURE: pines, grass, flowers, rocks =================
const treeCam = [];
{
  const spots = [];
  for (let i = 0; i < 520; i++) { const x = rnd() * 240 - 120, z = rnd() * 100 + 34; if (Math.abs(x) < 4.5) continue; if (Math.hypot(x - 70, z - 60) < 25) continue; spots.push([x, z, .8 + rnd() * 1.0]); }
  for (let i = 0; i < 160; i++) { const a = rnd() * Math.PI * 2, r = 38 + rnd() * 90, x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 30) continue; spots.push([x, z, .7 + rnd() * .7]); }
  // canopy: stacked, jagged, drooping cones merged into one pine geometry
  const parts = [];
  for (let j = 0; j < 5; j++) {
    const r = 2.1 - j * .36, hh = 2.2 - j * .18, cg = new THREE.ConeGeometry(r, hh, 14, 3, false); const cp = cg.attributes.position;
    for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), y = cp.getY(i), z = cp.getZ(i), a = Math.atan2(z, x);
      const jag = 1 + Math.sin(a * 7 + j) * .12 + Math.sin(a * 13) * .06; if (y < hh / 2 - .01) { cp.setX(i, x * jag); cp.setZ(i, z * jag); cp.setY(i, y - (Math.hypot(x, z) / r) * .35); } }
    cg.translate(0, 2.6 + j * 1.25, 0); cg.computeVertexNormals(); parts.push(cg);
  }
  const canopy = mergeGeometries(parts.map(g => g.toNonIndexed()));
  const trunkG = new THREE.CylinderGeometry(.12, .3, 7, 8); trunkG.translate(0, 3.5, 0);
  const needleMat = std({ map: TEX.needles, roughness: .95 });
  const trunks = new THREE.InstancedMesh(trunkG, MAT.bark, spots.length), cones = new THREE.InstancedMesh(canopy, needleMat, spots.length);
  trunks.castShadow = cones.castShadow = true; cones.receiveShadow = true;
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(), cc = new THREE.Color(), e = new THREE.Euler();
  spots.forEach(([x, z, k], i) => {
    const y = groundY(x, z) - .1; q.setFromEuler(e.set(0, rnd() * 6.3, 0)); m4.compose(v.set(x, y, z), q, s.set(k, k * (.9 + rnd() * .3), k));
    trunks.setMatrixAt(i, m4); cones.setMatrixAt(i, m4); cones.setColorAt(i, cc.setHSL(.33 + rnd() * .06, .35 + rnd() * .2, .55 + rnd() * .2));
    colliders.push({ x0: x - .35 * k, x1: x + .35 * k, z0: z - .35 * k, z1: z + .35 * k, y1: 20 }); treeCam.push({ x, z, r: 2.6 * k, y0: y + 1.6 * k });
  });
  scene.add(trunks, cones);
  // grass tufts (instanced crossed blades) around the village, flowers and rocks
  const blade = new THREE.PlaneGeometry(.08, .45, 1, 3); blade.translate(0, .22, 0); const bp = blade.attributes.position;
  for (let i = 0; i < bp.count; i++) { const y = bp.getY(i); bp.setX(i, bp.getX(i) * (1 - y / .5)); bp.setZ(i, y * y * .4); }
  const tuft = mergeGeometries([0, 1, 2, 3, 4].map(k => blade.clone().rotateY(k * 1.26).translate(Math.cos(k) * .05, 0, Math.sin(k) * .05)));
  const grassMat = std({ color: 0x5e8a3a, roughness: 1, side: THREE.DoubleSide });
  grassMat.onBeforeCompile = sh => { sh.uniforms.uTime = grassTime; sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvec4 wp = instanceMatrix * vec4(0.,0.,0.,1.);\ntransformed.x += sin(uTime*1.7 + wp.x*.6 + wp.z*.4) * .06 * position.y * 2.;'); };
  const N = isTouch ? 3500 : 7000, grass = new THREE.InstancedMesh(tuft, grassMat, N);
  for (let i = 0; i < N; i++) { let x, z; do { x = rnd() * 120 - 60; z = rnd() * 110 - 50; } while (Math.hypot(x, z) < 19.5 || (Math.abs(x) < 3 && z > 0) || Math.hypot(x - 70, z - 60) < 21 || (x > -15 && x < -5 && z > -13.5 && z < -4.5));
    const k = .7 + rnd() * .8; m4.compose(v.set(x, groundY(x, z), z), q.setFromEuler(e.set(0, rnd() * 6, 0)), s.set(k, k, k)); grass.setMatrixAt(i, m4); grass.setColorAt(i, cc.setHSL(.24 + rnd() * .06, .45, .32 + rnd() * .15)); }
  grass.receiveShadow = true; scene.add(grass);
  const petal = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.06, 0), std({ roughness: .6 }), 700);
  for (let i = 0; i < 700; i++) { let x, z; do { x = rnd() * 100 - 50; z = rnd() * 90 - 45; } while (Math.hypot(x, z) < 20 || Math.hypot(x - 70, z - 60) < 21); m4.compose(v.set(x, groundY(x, z) + .3, z), q, s.set(1, .6, 1)); petal.setMatrixAt(i, m4); petal.setColorAt(i, cc.setHSL([0, .12, .6, .8][i % 4] + rnd() * .04, .7, .65)); }
  scene.add(petal);
  const rock = new THREE.IcosahedronGeometry(1, 1); const rp = rock.attributes.position; for (let i = 0; i < rp.count; i++) rp.setXYZ(i, rp.getX(i) * (1 + (rnd() - .5) * .35), rp.getY(i) * (.6 + (rnd() - .5) * .3), rp.getZ(i) * (1 + (rnd() - .5) * .35)); rock.computeVertexNormals();
  const rocks = new THREE.InstancedMesh(rock, std({ map: repTex(TEX.stone, .5, .5), color: 0x9a9a92 }), 60);
  for (let i = 0; i < 60; i++) { let x, z; do { x = rnd() * 160 - 80; z = rnd() * 150 - 50; } while (Math.hypot(x, z) < 22 || Math.abs(x) < 4); const k = .3 + rnd() * .9; m4.compose(v.set(x, groundY(x, z), z), q.setFromEuler(e.set(0, rnd() * 6, 0)), s.set(k, k, k)); rocks.setMatrixAt(i, m4); }
  rocks.castShadow = rocks.receiveShadow = true; scene.add(rocks);
}
const grassTime = { value: 0 };
// Mistveil Lake with reeds, mist and a red shrine on an island
{
  const lake = new THREE.Mesh(new THREE.CircleGeometry(21, 64), new THREE.MeshStandardMaterial({ color: 0x1e4a6a, roughness: .06, metalness: .1, normalMap: TEX.water, normalScale: new THREE.Vector2(.25, .25), transparent: true, opacity: .92 }));
  lake.rotation.x = -Math.PI / 2; lake.position.set(70, .05, 60); scene.add(lake); lights.lake = lake;
  const isl = mesh(new THREE.CylinderGeometry(3, 3.4, .6, 24), std({ map: repTex(TEX.grass, 2, 2) }), 70, .1, 60);
  const sh = new THREE.Group(); sh.position.set(70, .4, 60); scene.add(sh);
  const red = std({ color: 0xb4261c, roughness: .5 });
  for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.14, .16, 2.8, 12), red, s * 1.2, 1.4, 1.5, sh);
  const top = new THREE.Shape(); top.moveTo(-1.9, 0); top.quadraticCurveTo(0, -.35, 1.9, 0); top.lineTo(1.9, .22); top.quadraticCurveTo(0, -.1, -1.9, .22); top.lineTo(-1.9, 0);
  mesh(new THREE.ExtrudeGeometry(top, { depth: .3, bevelEnabled: false }), std({ color: 0x1a1a1a }), 0, 2.9, 1.35, sh);
  mesh(boxG(2.8, .18, .25), red, 0, 2.45, 1.5, sh);
  mesh(rbox(1.4, 1.2, 1.2, .05), std({ map: TEX.darkwood }), 0, .6, -.6, sh); const sroof = mesh(new THREE.ConeGeometry(1.3, .8, 4), MAT.roof, 0, 1.6, -.6, sh); sroof.rotation.y = Math.PI / 4;
  const bridge = new THREE.Group(); bridge.position.set(70, 0, 47); scene.add(bridge);
  for (let i = 0; i < 22; i++) mesh(boxG(1.4, .08, .3), MAT.wood, 0, .35, -5 + i * .5, bridge);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) mesh(new THREE.CylinderGeometry(.06, .06, 1.2, 6), MAT.darkwood, s * .7, .5, -5 + i * 2.1, bridge);
  for (let i = 0; i < 80; i++) { const a = rnd() * 6.3, r = 20 + rnd() * 2, x = 70 + Math.cos(a) * r, z = 60 + Math.sin(a) * r; mesh(new THREE.CylinderGeometry(.01, .02, .9 + rnd() * .6, 4), std({ color: 0x6a7a3a }), x, .5, z, scene, false); }
  const mist = new THREE.Mesh(new THREE.CircleGeometry(24, 48), new THREE.MeshBasicMaterial({ color: 0xdde8f0, transparent: true, opacity: .16, depthWrite: false }));
  mist.rotation.x = -Math.PI / 2; mist.position.set(70, 1.0, 60); scene.add(mist);
  hint(new THREE.Vector3(70, 0, 60), 3.2, () => 'E: Pray at the hidden shrine', () => { if (!L.shrine) { L.shrine = 1; gainXp(120, 'the hidden shrine'); toast('A cool calm washes over you. The lake spirit blesses you.'); } else toast('The shrine is silent. Its blessing is already yours.'); });
}
// distant mountains: Emberstone Hills and Skyreach Peak
for (const [x, z, r, h, c] of [[-160, 200, 70, 80, 0x5a6476], [-40, 260, 100, 140, 0x5f6a7c], [100, 270, 85, 190, 0x67728a], [190, 170, 60, 70, 0x7a4a3a], [230, 60, 55, 60, 0x6a3a2a]]) {
  const g = new THREE.ConeGeometry(r, h, 24, 8); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = 1 + Math.sin(p.getY(i) * .1 + Math.atan2(p.getZ(i), p.getX(i)) * 5) * .08; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
  g.computeVertexNormals(); const m = mesh(g, std({ color: c, roughness: 1, flatShading: true }), x, h / 2 - 2, z, scene, false);
  if (h > 120) { const cap = new THREE.Mesh(new THREE.ConeGeometry(r * .3, h * .3, 24), std({ color: 0xf0f4ff, flatShading: true })); cap.position.set(x, h - 2 - h * .15 + 1, z); scene.add(cap); }
}
for (const [x, z, w, d] of [[0, -150, 320, 2], [0, 150, 320, 2], [-150, 0, 2, 320], [150, 0, 2, 320]]) colliders.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, y1: 99 });
zones.push({ name: 'Willowmere Village', test: p => Math.abs(p.x) < 26 && Math.abs(p.z) < 30 });
zones.push({ name: 'Mistveil Lake', test: p => Math.hypot(p.x - 70, p.z - 60) < 27 });
zones.push({ name: 'Whisperpine Forest', test: p => p.z > 34 });
zones.push({ name: 'Village Outskirts', test: () => true });

// ================= CHARACTERS (anime VRM models) =================
// Two free anime-style models (VRM Public License): "Seed-san" by VirtualCast, Inc. and the VRM 1.0 sample by pixiv Inc.
const loader = new GLTFLoader(); loader.register(p => new VRMLoaderPlugin(p));
const BASE = {};   // look index -> { gltf, vrm }
const HIDE_A = /robo|backpack|green_emit|anim_logo|glass/i;
function prepVRM(vrm, look) {
  VRMUtils.rotateVRM0(vrm);
  vrm.scene.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    if (look === 0 && (HIDE_A.test(o.name) || mats.some(m => HIDE_A.test(m.name)))) o.visible = false; } });
  // the robot arm is its own mesh node in look 0
  if (look === 0) vrm.scene.traverse(o => { if (/robo_arm/i.test(o.name)) o.visible = false; });
}
// Rig that poses the raw skeleton in model space, so cloned characters can share one loaded model.
class Rig {
  constructor(root, boneNames) {
    this.root = root; this.b = {}; this.rest = {}; this.pw = {};
    root.updateMatrixWorld(true);
    const rootInv = new THREE.Quaternion(); root.getWorldQuaternion(rootInv).invert();
    for (const [hb, name] of Object.entries(boneNames)) {
      const o = root.getObjectByName(name); if (!o) continue;
      this.b[hb] = o; this.rest[hb] = o.quaternion.clone();
      const pq = new THREE.Quaternion(); o.parent.getWorldQuaternion(pq); this.pw[hb] = rootInv.clone().multiply(pq);
    }
    this.tmp = new THREE.Quaternion(); this.e = new THREE.Euler();
  }
  // rotate a humanoid bone by Euler angles expressed in the model's own (T-pose) space
  set(hb, x = 0, y = 0, z = 0) {
    const o = this.b[hb]; if (!o) return;
    const q = this.tmp.setFromEuler(this.e.set(x, y, z, 'XYZ'));
    const pw = this.pw[hb];
    o.quaternion.copy(pw).invert().multiply(q).multiply(pw).multiply(this.rest[hb]);
  }
}
function humanBoneNames(vrm) {
  const out = {};
  for (const hb of ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head', 'leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'rightUpperLeg', 'rightLowerLeg', 'rightFoot',
    'leftShoulder', 'leftUpperArm', 'leftLowerArm', 'leftHand', 'rightShoulder', 'rightUpperArm', 'rightLowerArm', 'rightHand',
    'leftThumbProximal', 'leftIndexProximal', 'leftMiddleProximal', 'leftRingProximal', 'leftLittleProximal',
    'rightThumbProximal', 'rightIndexProximal', 'rightMiddleProximal', 'rightRingProximal', 'rightLittleProximal',
    'leftIndexIntermediate', 'leftMiddleIntermediate', 'leftRingIntermediate', 'leftLittleIntermediate',
    'rightIndexIntermediate', 'rightMiddleIntermediate', 'rightRingIntermediate', 'rightLittleIntermediate']) {
    const n = vrm.humanoid.getRawBoneNode(hb); if (n) out[hb] = n.name;
  }
  return out;
}
// Procedural animation: idle breathing, walk/run cycle, sit, lie, attack swing, meditation.
function animate(rig, st, t) {
  const w = st.walk || 0, run = st.run ? 1 : 0, ph = st.phase || 0;
  const sw = Math.sin(ph), sw2 = Math.sin(ph * 2);
  const breathe = Math.sin(t * 1.6) * .02;
  const amp = (run ? .75 : .5) * w;
  rig.set('hips', 0, 0, 0);
  rig.set('spine', (run ? .12 : .03) * w + breathe + (st.stoop || 0), sw * .05 * w, 0);
  rig.set('chest', breathe, -sw * .08 * w, 0);
  rig.set('neck', -(st.stoop || 0) * .6, 0, 0);
  rig.set('head', st.lookDown || 0, st.headYaw || 0, Math.sin(t * .7) * .02);
  let lul = -sw * amp, rul = sw * amp, lll = Math.max(0, -Math.cos(ph)) * amp * 1.2 + .02, rll = Math.max(0, Math.cos(ph)) * amp * 1.2 + .02;
  let la = -1.2, ra = 1.2, lax = sw * amp * .8, rax = -sw * amp * .8, lle = -.15 - w * .2, rle = .15 + w * .2;
  if (st.pose === 'sit') { lul = rul = -1.45; lll = rll = 1.45; lax = rax = -.35; lle = -.5; rle = .5; }
  if (st.pose === 'meditate') { lul = rul = -1.4; lll = rll = 2.3; la = -1.15; ra = 1.15; lax = rax = -.5; lle = -1; rle = 1; }
  if (st.pose === 'lie') { lul = rul = .02; lll = rll = .05; la = -1.3; ra = 1.3; lax = rax = 0; }
  rig.set('leftUpperLeg', lul, 0, st.pose === 'meditate' ? .5 : 0); rig.set('rightUpperLeg', rul, 0, st.pose === 'meditate' ? -.5 : 0);
  rig.set('leftLowerLeg', lll, 0, 0); rig.set('rightLowerLeg', rll, 0, 0);
  rig.set('leftFoot', -lll * .3, 0, 0); rig.set('rightFoot', -rll * .3, 0, 0);
  const atk = st.swing > 0 ? Math.sin((1 - st.swing / .3) * Math.PI) : 0;
  rig.set('leftUpperArm', lax, 0, la + breathe); rig.set('rightUpperArm', rax - atk * 1.6, atk * .4, ra - breathe - atk * .6);
  rig.set('leftLowerArm', 0, lle, 0); rig.set('rightLowerArm', 0, rle + atk * .4, 0);
  // relaxed, gently curled fingers (fists for martial artists)
  const curl = st.fist ? 1.3 : .35;
  for (const f of ['Index', 'Middle', 'Ring', 'Little']) { rig.set('left' + f + 'Proximal', 0, 0, curl); rig.set('right' + f + 'Proximal', 0, 0, -curl); rig.set('left' + f + 'Intermediate', 0, 0, curl * .8); rig.set('right' + f + 'Intermediate', 0, 0, -curl * .8); }
  rig.set('leftThumbProximal', 0, -.3, 0); rig.set('rightThumbProximal', 0, .3, 0);
  return sw2;
}

// Player
const player = new THREE.Group(); scene.add(player);
let pv = null;   // {vrm, rig, holder, modelHeight, extras}
const torch = new THREE.PointLight(0xffa860, 0, 16, 1.5); torch.castShadow = false; scene.add(torch);
let torchFlame;
{ torchFlame = new THREE.Group(); const stick = new THREE.Mesh(new THREE.CylinderGeometry(.025, .03, .55, 8), MAT.darkwood); stick.position.y = -.2; torchFlame.add(stick);
  const f = new THREE.Mesh(new THREE.ConeGeometry(.06, .2, 8), new THREE.MeshBasicMaterial({ color: 0xffa030 })); f.position.y = .15; torchFlame.add(f); torchFlame.visible = false; }

async function loadBase(look, onProgress) {
  if (BASE[look]) return BASE[look];
  const A = window.NINEFOLD_ASSETS || {}; const url = [A.heroA || 'assets/hero-a.vrm', A.heroB || 'assets/hero-b.vrm'][look];
  const gltf = await loader.loadAsync(url, onProgress);
  const vrm = gltf.userData.vrm; prepVRM(vrm, look);
  vrm.scene.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(vrm.scene);
  BASE[look] = { gltf, vrm, height: box.max.y - box.min.y, names: humanBoneNames(vrm), url };
  return BASE[look];
}
async function freshVRM(look) { // a full, independent VRM (spring-bone hair, blinking) for the player
  const base = BASE[look]; const gltf = await loader.loadAsync(base.url); const vrm = gltf.userData.vrm; prepVRM(vrm, look); return vrm;
}
function tintMaterials(root, rules) {
  root.traverse(o => { if (!o.isMesh) return; const arr = Array.isArray(o.material) ? o.material : [o.material];
    const out = arr.map(m => { for (const [re, col] of rules) if (re.test(m.name)) { const c = m.clone(); if (c.color) c.color.multiply(new THREE.Color(col)); if (c.uniforms && c.uniforms.litFactor) c.uniforms.litFactor.value.multiply(new THREE.Color(col)); if (c.shadeColorFactor) c.shadeColorFactor.multiply(new THREE.Color(col)); return c; } return m; });
    o.material = Array.isArray(o.material) ? out : out[0]; });
}
function attachExtras(rig, R, C, elemColor) {
  const head = rig.b.head, hand = rig.b.rightHand, extras = [];
  if (R.ears === 'elf') for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.018, .11, 8), std({ color: 0xf6dcc8, roughness: .6 })); e.position.set(s * .075, .07, -.005); e.rotation.z = -s * 1.25; head.add(e); extras.push(e); }
  if (R.ears === 'beast') for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.04, .1, 4), std({ color: 0x6a4a3a, roughness: .9 })); e.position.set(s * .055, .2, -.01); e.rotation.z = -s * .25; head.add(e); extras.push(e);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(.025, .07, 4), std({ color: 0xf0b0a0 })); inner.position.set(0, -.005, .012); e.add(inner); }
  if (R.halo) { const h = new THREE.Mesh(new THREE.TorusGeometry(.12, .006, 8, 40), new THREE.MeshBasicMaterial({ color: elemColor })); h.position.set(0, .25, -.02); h.rotation.x = Math.PI / 2 - .2; head.add(h); extras.push(h); h.userData.halo = true; }
  let weapon = null;
  if (C.name === 'Mage') { weapon = new THREE.Group(); const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.014, .018, 1.5, 8), MAT.darkwood); weapon.add(shaft);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(.05, 16, 12), std({ color: 0x9f8fff, emissive: 0x6a5aff, emissiveIntensity: 2 })); orb.position.y = .8; weapon.add(orb);
    for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.TorusGeometry(.06, .006, 6, 16, 2), MAT.brass); p.position.y = .78; p.rotation.y = i * 2.1; weapon.add(p); } }
  if (C.name === 'Swordsman') { weapon = new THREE.Group(); const bs = new THREE.Shape(); bs.moveTo(-.022, 0); bs.lineTo(.022, 0); bs.lineTo(.018, .72); bs.lineTo(0, .8); bs.lineTo(-.018, .72); bs.lineTo(-.022, 0);
    const blade = new THREE.Mesh(new THREE.ExtrudeGeometry(bs, { depth: .006, bevelEnabled: true, bevelSize: .004, bevelThickness: .003, bevelSegments: 1 }), std({ color: 0xe8edf5, metalness: 1, roughness: .2 })); blade.position.set(0, .06, -.003); weapon.add(blade);
    weapon.add(Object.assign(new THREE.Mesh(rbox(.16, .02, .03, .008), MAT.brass), { position: new THREE.Vector3(0, .06, 0) }));
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(.013, .013, .14, 8), std({ color: 0x3a2014 })); grip.position.y = -.02; weapon.add(grip); }
  if (C.name === 'Elementalist') { weapon = new THREE.Mesh(new THREE.IcosahedronGeometry(.045, 1), std({ color: elemColor, emissive: elemColor, emissiveIntensity: 2.5 })); weapon.userData.float = true; }
  if (weapon && hand) { // held in the right hand, pointing forward/up
    hand.add(weapon); weapon.position.set(-.06, -.01, .02);
    if (C.name === 'Mage') { weapon.rotation.set(0, 0, Math.PI / 2); weapon.position.set(-.05, 0, .02); }
    if (C.name === 'Swordsman') weapon.rotation.set(Math.PI / 2, 0, Math.PI / 2);
    if (C.name === 'Elementalist') weapon.position.set(-.1, .02, .06);
    extras.push(weapon);
  }
  return { extras, weapon };
}
async function buildPlayerBody() {
  if (pv) { player.remove(pv.holder); VRMUtils.deepDispose(pv.vrm.scene); pv = null; }
  const look = L.look || 0, R = RACES[L.race], C = CLASSES[L.cls];
  const base = await loadBase(look);
  const vrm = await freshVRM(look);
  vrm.humanoid.autoUpdateHumanBones = false;
  const elemColor = L.elem >= 0 ? ELEMENTS[L.elem][1] : 0x9fd0ff;
  tintMaterials(vrm.scene, [[look === 0 ? /^huku|wear_metal/i : /Tops_01/i, new THREE.Color(C.color).lerp(new THREE.Color(0xffffff), .25)]]);
  const holder = new THREE.Group(); holder.add(vrm.scene); player.add(holder);
  const rig = new Rig(vrm.scene, humanBoneNames(vrm));
  const ex = attachExtras(rig, R, C, elemColor);
  const aura = new THREE.Mesh(new THREE.SphereGeometry(.7, 24, 16), new THREE.MeshBasicMaterial({ color: C.magic ? 0x9a8aff : 0xffc860, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  aura.position.y = .85; aura.scale.y = 1.4; holder.add(aura);
  if (rig.b.leftHand) rig.b.leftHand.add(torchFlame);
  torchFlame.position.set(.06, .02, .02);
  pv = { vrm, rig, holder, modelHeight: base.height, aura, ...ex, st: { phase: 0 }, blinkT: 2 };
}

// Villagers
const npcs = [];
function makeNPC(base, rules, scale) {
  const root = SkeletonUtils.clone(base.vrm.scene); tintMaterials(root, rules);
  const holder = new THREE.Group(); holder.add(root); holder.scale.setScalar(scale / base.height); scene.add(holder);
  const rig = new Rig(root, base.names); return { holder, rig };
}
const NPCDEF = [
  ['Granny Lio', 'your guardian', [-7, -1.2], [-12, -10.5], 1, [[/HAIR/i, 0xffffff], [/Tops/i, 0x8a5a9a]], 1.5, true],
  ['Elder Varn', 'village elder', [10, -6], [10, -11], 0, [[/^hair/i, 0xf4f4f4], [/^huku|wear/i, 0xc9b48a]], 1.68, true],
  ['Brakka', 'the smith', [10.5, 6.5], [13, 9.5], 0, [[/^hair/i, 0x553322], [/^huku|wear/i, 0x8a5a3a]], 1.85, false],
  ['Mira', 'the herbalist', [5.5, 9.6], [-13, 10], 1, [[/HAIR/i, 0xc06a3a], [/Tops/i, 0x7ac08a]], 1.62, false],
  ['Tomo', 'a village child', [-3, -10], [-13, 10.5], 0, [[/^hair/i, 0xffb070], [/^huku|wear/i, 0xffb070]], 1.0, false],
];
const DIALOGUE = {
  'Granny Lio': () => [
    { line: `Ah, little ${L.name}! You grow taller every day. Have you eaten?`, opts: [['How do I become strong?', 1], ['Tell me about this world.', 2], ['Goodbye, Granny.']] },
    { line: "Strength doesn't come with age, child. Old Pell down the road is seventy and can't lift a bucket. Train at the dummies, meditate at the stone, and your level will rise.", opts: [["I'll go train now.", -1, () => gainXp(10, "Granny's advice")]] },
    { line: "This is the Azure Cradle, under the first of nine skies. North lies Whisperpine Forest. Beyond it to the east, Mistveil Lake. Don't go near the spirit foxes until you're stronger!", opts: [["What's beyond the lake?", 3], ['Thank you.']] },
    { line: 'The Emberstone Hills, the old Hollowcrown Ruins, and Skyreach Peak where the sect lives. Only those who pass the Ascension Trial see the second sky.', opts: [['One day I will.']] },
  ],
  'Elder Varn': () => [
    { line: `You walk the ${REALMS[realmIdx(L.level)].name} realm, level ${L.level}. Do you wish to know about the path?`, opts: [['What are the realms?', 1], ['How do breakthroughs work?', 2], ['Not now, Elder.']] },
    { line: 'Mortal Shell, Awakened Vein, Flowing Core, Radiant Soul, Sky Sovereign. Each realm adds years to your life. Without cultivation, a body withers at its natural age.', opts: [['I understand.', -1, () => gainXp(15, "the Elder's teaching")]] },
    { line: 'When you reach the peak of a realm, sit at the meditation stone and push through. If you fail, you lose some progress, but never your life.', opts: [['Thank you, Elder.']] },
  ],
  'Brakka': () => [
    { line: `A ${CLASSES[L.cls].name}, eh? I'll forge you a better ${CLASSES[L.cls].weapon.toLowerCase()} once your arms can hold it. Bring me 40 coins.`, opts: [[`I have ${L.coins} coins.`, 1], ['Later.']] },
    { line: L.coins >= 40 ? 'Ha! That will do.' : 'Not enough. Hunt spirit foxes in the forest; their pelts sell well.', opts: L.coins >= 40 ? [['Forge it! (40 coins)', -1, () => { L.coins -= 40; L.gear = (L.gear || 0) + 1; toast('Brakka forges you a finer weapon. Your attacks hit harder.'); }]] : [['Got it.']] },
  ],
  'Mira': () => [{ line: 'Herbs, pills, salves! Need healing?', opts: [['Heal me (5 coins)', -1, () => { if (L.coins >= 5) { L.coins -= 5; L.hp = maxHp(L); toast("Mira's salve heals you fully."); } else toast('Not enough coins.'); }], ['Just looking.']] }],
  'Tomo': () => [{ line: L.age < 12 ? 'Race you to the training yard! Last one there is a slime!' : "We're not kids anymore, huh? I'm going to join the Skyreach Sect one day.", opts: [["You're on!", -1, () => gainXp(5, 'playing with Tomo')], ['Maybe later.']] }],
};
function spawnNPCs() {
  for (const [name, role, work, home, look, rules, h, old] of NPCDEF) {
    const { holder, rig } = makeNPC(BASE[look], rules, h);
    holder.position.set(work[0], 0, work[1]);
    const n = { name, role, g: holder, rig, work: new THREE.Vector3(work[0], 0, work[1]), home: new THREE.Vector3(home[0], 0, home[1]), talk: DIALOGUE[name], st: { phase: rnd() * 6 }, old, child: name === 'Tomo' };
    npcs.push(n);
    hint(holder.position, 2.3, () => asleep(n) ? `${name} is asleep` : `E: Talk to ${name}`, () => { if (asleep(n)) toast(`${name} is sleeping. Come back in the morning.`); else openDialog(n); });
  }
}
const asleep = n => L && (L.hour < 6 || L.hour > 21.5) && n.g.position.distanceTo(n.home) < .8;

// Spirit foxes (animated glTF): "Fox" by PixelMannen (CC0) and tomkranis (CC-BY 4.0), via Khronos glTF samples.
const foxes = [];
async function spawnFoxes() {
  const gltf = await loader.loadAsync((window.NINEFOLD_ASSETS || {}).fox || 'assets/fox.glb');
  const box = new THREE.Box3().setFromObject(gltf.scene); const len = box.max.z - box.min.z || box.max.x - box.min.x;
  const k = 1.3 / len;
  for (const [x, z, lv] of [[-15, 62, 3], [18, 72, 5], [-30, 86, 7], [8, 96, 9], [40, 80, 8], [-55, 70, 6]]) {
    const g = new THREE.Group(); g.position.set(x, groundY(x, z), z); scene.add(g);
    const m = SkeletonUtils.clone(gltf.scene); m.scale.setScalar(k * (1 + lv * .04)); g.add(m);
    m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.material = o.material.clone(); } });
    const mixer = new THREE.AnimationMixer(m); const clip = n => gltf.animations.find(a => a.name === n) || gltf.animations[0];
    const acts = { idle: mixer.clipAction(clip('Survey')), walk: mixer.clipAction(clip('Walk')), run: mixer.clipAction(clip('Run')) };
    acts.idle.play();
    const eyes = new THREE.PointLight(0x9fe0ff, .6, 3, 2); eyes.position.set(0, .6, .5); g.add(eyes);
    foxes.push({ g, m, mixer, acts, cur: 'idle', home: new THREE.Vector3(x, 0, z), lv, hp: 30 + lv * 15, max: 30 + lv * 15, cd: 0, dead: 0 });
  }
}
function foxAct(f, name) { if (f.cur === name) return; f.acts[name].reset().fadeIn(.2).play(); f.acts[f.cur].fadeOut(.2); f.cur = name; }

// ================= PLAYER PHYSICS & POSE =================
const pos = new THREE.Vector3(), vel = new THREE.Vector3();
let yaw = Math.PI, pitch = .2, dist = 4.2, jumps = 0, pose = 'stand';
function setPose(p, at) { pose = p; if (at) pos.copy(at); if (p !== 'sit') meditating = false; }
function blocked(x, z, r, y) {
  for (const c of colliders) { if (c.off) continue; if (y >= c.y1 - .05) continue; if (x + r > c.x0 && x - r < c.x1 && z + r > c.z0 && z - r < c.z1) return c; }
  return null;
}
function floorAt(x, z, r, y) {
  let g = groundY(x, z);
  if (x > HOME.x - 4.6 && x < HOME.x + 4.6 && z > HOME.z - 4.1 && z < HOME.z + 4.1) g = Math.max(g, .31);
  for (const c of colliders) { if (c.off || c.y1 > 1.2) continue; if (x + r > c.x0 && x - r < c.x1 && z + r > c.z0 && z - r < c.z1 && y >= c.y1 - .35) g = Math.max(g, c.y1); }
  return g;
}

// ================= INPUT =================
const keys = {}; let mouseDown = false, lastMX = 0, lastMY = 0;
const touchMove = { x: 0, y: 0 }; let touchRun = false;
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') { if (e.key === 'Enter' && phase === 'create') $('born').click(); return; }
  const k = e.key.toLowerCase(); keys[k] = true;
  if (phase !== 'play') return;
  if (k === 'escape') { e.preventDefault(); escapeKey(); return; }
  if (anyOverlay()) { if (k === 'l' && lightOpen) toggleLight(); return; }
  if (k === 'v') toggleCam(); if (k === 'e') useNearest(); if (k === 't') toggleTorch(); if (k === 'l') toggleLight();
  if (k === 'r' && pose !== 'stand') setPose('stand', pose === 'lie' ? new THREE.Vector3(HOME.x + 1.6, .31, HOME.z - 2.2) : null);
  if (k === ' ') { e.preventDefault(); jump(); }
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
const cv = renderer.domElement;
cv.addEventListener('mousedown', e => {
  if (phase !== 'play' || anyOverlay()) return; mouseDown = true; lastMX = e.clientX; lastMY = e.clientY;
  if (e.button === 0) attack();
  if (fp && document.pointerLockElement !== cv) { try { const p = cv.requestPointerLock(); if (p && p.catch) p.catch(() => { }); } catch (err) { } }
});
addEventListener('mouseup', () => mouseDown = false);
addEventListener('mousemove', e => {
  if (phase !== 'play' || anyOverlay()) return;
  let dx = 0, dy = 0;
  if (document.pointerLockElement === cv) { dx = e.movementX; dy = e.movementY; } else if (mouseDown) { dx = e.clientX - lastMX; dy = e.clientY - lastMY; }
  lastMX = e.clientX; lastMY = e.clientY;
  yaw -= dx * .004; pitch = Math.max(fp ? -1.3 : -.4, Math.min(1.3, pitch + dy * .004));
});
cv.addEventListener('wheel', e => { dist = Math.max(1.4, Math.min(12, dist + Math.sign(e.deltaY) * .5)); }, { passive: true });
{ const st = $('stick'), knob = st.querySelector('i'); let id = null, cx = 0, cy = 0;
  st.addEventListener('pointerdown', e => { id = e.pointerId; const r = st.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; st.setPointerCapture(id); });
  st.addEventListener('pointermove', e => { if (e.pointerId !== id) return; let dx = e.clientX - cx, dy = e.clientY - cy; const m = Math.hypot(dx, dy); if (m > 50) { dx *= 50 / m; dy *= 50 / m; }
    knob.style.transform = `translate(${dx}px,${dy}px)`; touchMove.x = dx / 50; touchMove.y = -dy / 50; });
  const end = () => { id = null; knob.style.transform = ''; touchMove.x = touchMove.y = 0; };
  st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  let lid = null, lx = 0, ly = 0;
  cv.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') return; lid = e.pointerId; lx = e.clientX; ly = e.clientY; });
  cv.addEventListener('pointermove', e => { if (e.pointerId !== lid) return; yaw -= (e.clientX - lx) * .007; pitch = Math.max(fp ? -1.3 : -.4, Math.min(1.3, pitch + (e.clientY - ly) * .007)); lx = e.clientX; ly = e.clientY; });
  cv.addEventListener('pointerup', e => { if (e.pointerId === lid) lid = null; });
  $('touch').addEventListener('click', e => { const k = e.target.dataset.k; if (!k || phase !== 'play' || anyOverlay()) return;
    if (k === 'e') useNearest(); if (k === 'jump') jump(); if (k === 'atk') attack(); if (k === 'v') toggleCam(); if (k === 'l') toggleLight();
    if (k === 'run') { touchRun = !touchRun; e.target.classList.toggle('on', touchRun); } });
}
function jump() { if (pose !== 'stand') { setPose('stand', pose === 'lie' ? new THREE.Vector3(HOME.x + 1.6, .31, HOME.z - 2.2) : null); return; } const maxJ = realmIdx(L.level) >= 2 ? 2 : 1; if (jumps < maxJ) { vel.y = Math.sqrt(2 * 9.81 * (1.0 + L.level * .02)); jumps++; } }
function toggleCam() { fp = !fp; if (!fp && document.pointerLockElement) document.exitPointerLock(); $('cross').style.display = fp ? 'block' : 'none'; toast(fp ? 'First-person view' : 'Third-person view'); }
function toggleTorch() { torchOn = !torchOn; $('lpTorch').classList.toggle('on', torchOn); }
let lightOpen = false;
function toggleLight() { lightOpen = !lightOpen; $('lightp').style.display = lightOpen ? 'block' : 'none'; if (lightOpen) syncLightPanel(); }
function nearest() { let best = null, bd = 1e9; for (const it of interactables) { const d = Math.hypot(it.pos.x - pos.x, it.pos.z - pos.z); if (d < it.range && d < bd) { best = it; bd = d; } } return best; }
function useNearest() { const it = nearest(); if (it) it.use(); }
let atkCd = 0, swing = 0; const bolts = [];
function attack() {
  if (!L) return;
  const near = nearest(); if (near && near.prompt().includes('dummy')) { near.use(); return; }
  if (L.energy < 2) { toast('Too tired to fight.'); return; }
  if (atkCd > 0) return; atkCd = .5; swing = .3; L.energy -= 1.5;
  const R = RACES[L.race], C = CLASSES[L.cls];
  let power = C.magic ? R.mag : R.phy; if (C.name === 'Elementalist' && R.name === 'Spiritborn') power *= 1.5;
  const dmg = (8 + L.level * 3) * power * (1 + (L.gear || 0) * .25), reach = C.magic ? 12 : 3;
  const fwd = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
  let best = null, bd = reach;
  for (const f of foxes) { if (f.dead > 0) continue; const to = f.g.position.clone().sub(pos); to.y = 0; const d = to.length(); if (d < bd && to.normalize().dot(fwd) > .3) { best = f; bd = d; } }
  if (C.magic) castBolt(best, dmg); else if (best) hitFox(best, dmg);
}
function castBolt(target, dmg) {
  const el = L.elem >= 0 ? ELEMENTS[L.elem][1] : 0x9f8fff;
  const m = new THREE.Mesh(new THREE.SphereGeometry(.14, 12, 8), new THREE.MeshBasicMaterial({ color: el })); m.position.set(pos.x, pos.y + heightOf(L) * .75, pos.z); scene.add(m);
  const l = new THREE.PointLight(el, 2, 6, 2); m.add(l);
  const dir = target ? target.g.position.clone().add(new THREE.Vector3(0, .5, 0)).sub(m.position).normalize() : new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
  bolts.push({ m, dir, t: 0, target, dmg });
}
function hitFox(f, dmg) { f.hp -= dmg; f.flash = .2; if (f.hp <= 0) { f.dead = 45; f.g.visible = false; const c = 4 + f.lv; L.coins += c; gainXp(25 + f.lv * 8, 'defeated a spirit fox'); toast(`The spirit fox fades into mist. You find ${c} coins.`); } }

// ================= LIFE, LEVELS, DEATH =================
let pulse = 0, hurt = 0;
function gainXp(n, why) {
  if (L.level >= MAX_LEVEL) return;
  L.xp += Math.round(n * RACES[L.race].xp);
  const before = L.level;
  while (L.xp >= xpToNext(L.level) && L.level < MAX_LEVEL) {
    const R = REALMS[realmIdx(L.level)];
    if (L.level === R.max) { L.xp = xpToNext(L.level); if (!L.gateToast) { toast('You have reached the peak of your realm. Meditate at the stone to break through.'); L.gateToast = 1; } break; }
    L.xp -= xpToNext(L.level); L.level++; L.hp = maxHp(L);
  }
  if (L.level > before) { toast(`Level ${L.level}! (${why})`); pulse = 1; }
}
function breakthrough() {
  if (Math.random() < .7) { L.xp = 0; L.level++; L.hp = maxHp(L); L.gateToast = 0; pulse = 2; const R = REALMS[realmIdx(L.level)]; banner(`${R.name} realm`); toast(`Breakthrough! Lifespan is now ${lifespan(L)} years.${realmIdx(L.level) === 2 ? ' You can double jump.' : ''}`); }
  else { L.xp = Math.round(L.xp * .66); toast('The breakthrough failed. Your energy scatters, but you are unharmed.'); }
}
function sleep() {
  let hours = ((7 - L.hour) + 24) % 24; if (hours < 1) hours += 24;
  L.age += hours / 24 * SEC_PER_DAY / SEC_PER_YEAR; L.hour = 7; L.day++; L.hp = maxHp(L); L.energy = 100; save();
  const f = $('fade'); f.style.opacity = 1; setTimeout(() => f.style.opacity = 0, 900);
  toast(`You slept ${hours.toFixed(0)} hours. Day ${L.day}, age ${L.age.toFixed(1)}.`);
  if (L.age >= lifespan(L)) die('old age');
}
function damage(n, src) { if (phase !== 'play') return; L.hp -= n; hurt = .3; if (L.hp <= 0) die(src); }
function die(cause) {
  if (phase !== 'play') return;
  lastLife = { name: L.name, race: RACES[L.race].name, cls: CLASSES[L.cls].name, realm: REALMS[realmIdx(L.level)].name, level: L.level, age: Math.floor(L.age), cause, regions: L.regions };
  store.erase(); L = null; phase = 'rebirth'; closeAll(); player.visible = false;
  if (document.pointerLockElement) document.exitPointerLock();
  $('summary').innerHTML = [`<b style="font-size:19px">${esc(lastLife.name)}, ${lastLife.race} ${lastLife.cls}</b>`, `Died of ${esc(cause)} at age ${lastLife.age}.`, `Reached level ${lastLife.level}, ${lastLife.realm} realm.`, `Regions found: ${lastLife.regions.length ? lastLife.regions.map(esc).join(', ') : 'none'}.`].map(l => `<div style="margin:4px 0">${l}</div>`).join('');
  show('rebirth');
}
function save() { if (L) { L.px = pos.x; L.py = pos.y; L.pz = pos.z; L.yaw = yaw; store.set(L); } }
setInterval(save, 20000); addEventListener('pagehide', save); addEventListener('beforeunload', save);

let currentZone = null;
async function begin(life, restore) {
  L = life; if (L.look === undefined) L.look = 0;
  show('loading'); $('loadMsg').textContent = 'Preparing your body…';
  await buildPlayerBody();
  phase = 'play'; player.visible = true;
  if (restore && L.px !== undefined) { pos.set(L.px, L.py || 0, L.pz); yaw = L.yaw ?? Math.PI; }
  else { pos.set(HOME.x + 1.5, .31, HOME.z + 1.5); yaw = 0; }
  setPose('stand'); hideScreens();
  ['hud', 'keys'].forEach(i => $(i).style.display = 'block');
  if (isTouch) { $('stick').style.display = 'block'; $('touch').style.display = 'grid'; $('keys').style.display = 'none'; }
  $('topbtn').style.display = 'flex'; currentZone = null;
  toast(restore ? `Welcome back, ${L.name}. Time has waited for you.` : `You are born in Willowmere Village as a ${RACES[L.race].name} ${CLASSES[L.cls].name}.`);
  save();
}

// ================= UI =================
function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('show', s.id === id)); }
function hideScreens() { document.querySelectorAll('.screen').forEach(s => s.classList.remove('show')); }
const anyOverlay = () => document.querySelector('.screen.show') || dialog || lightOpen;
function closeAll() { dialog = null; $('dialog').style.display = 'none'; lightOpen = false; $('lightp').style.display = 'none'; hideScreens(); ['hud', 'keys', 'prompt', 'cross', 'stick', 'touch', 'topbtn'].forEach(i => $(i).style.display = 'none'); }
function toast(msg) { const d = document.createElement('div'); d.textContent = msg; $('toasts').appendChild(d); setTimeout(() => d.remove(), 5000); while ($('toasts').children.length > 4) $('toasts').firstChild.remove(); }
let bannerT; function banner(t) { const b = $('banner'); b.textContent = t; b.style.opacity = 1; clearTimeout(bannerT); bannerT = setTimeout(() => b.style.opacity = 0, 3200); }
let cRace = 0, cCls = 0, cElem = 0, cLook = 0;
function renderCreate() {
  $('looks').innerHTML = LOOKS.map((r, i) => `<button data-i="${i}" class="${i === cLook ? 'on' : ''}">${r}</button>`).join('');
  $('races').innerHTML = RACES.map((r, i) => `<button data-i="${i}" class="${i === cRace ? 'on' : ''}">${r.name}</button>`).join('');
  $('classes').innerHTML = CLASSES.map((c, i) => `<button data-i="${i}" class="${i === cCls ? 'on' : ''}">${c.name}</button>`).join('');
  $('elems').innerHTML = ELEMENTS.map((e, i) => `<button data-i="${i}" class="${i === cElem ? 'on' : ''}">${e[0]}</button>`).join('');
  const r = RACES[cRace], c = CLASSES[cCls];
  $('raceNote').textContent = `Strong: ${r.strong}. Weak: ${r.weak}. Adult height ${r.h} m, natural lifespan ${r.life} years.`;
  $('classNote').textContent = `Weapon: ${c.weapon}. Starting skills: ${c.skills}.`;
  $('elemWrap').style.display = (r.name === 'Spiritborn' || c.name === 'Elementalist') ? 'block' : 'none';
}
const pick = (id, f) => $(id).onclick = e => { if (e.target.dataset.i) { f(+e.target.dataset.i); renderCreate(); } };
pick('looks', i => cLook = i); pick('races', i => cRace = i); pick('classes', i => cCls = i); pick('elems', i => cElem = i);
$('born').onclick = () => {
  const useEl = RACES[cRace].name === 'Spiritborn' || CLASSES[cCls].name === 'Elementalist';
  const life = { name: ($('cname').value.trim() || 'Wanderer').slice(0, 20), look: cLook, race: cRace, cls: cCls, elem: useEl ? cElem : -1, age: START_AGE, hour: 8, day: 1, level: 1, xp: 0, hp: 0, energy: 100, coins: 10, regions: [] };
  life.hp = maxHp(life); begin(life, false);
};
$('reborn').onclick = () => { phase = 'create'; renderCreate(); show('create'); };
function escapeKey() {
  if ($('confirm').classList.contains('show')) { hideScreens(); return; }
  if (dialog) { closeDialog(); return; } if (lightOpen) { toggleLight(); return; }
  if ($('menu').classList.contains('show')) hideScreens(); else { if (document.pointerLockElement) document.exitPointerLock(); renderSpeeds(); show('menu'); }
}
$('tMenu').onclick = () => { if (phase === 'play') { renderSpeeds(); show('menu'); } };
$('mResume').onclick = hideScreens; $('mCam').onclick = () => { hideScreens(); toggleCam(); }; $('mLight').onclick = () => { hideScreens(); toggleLight(); };
function renderSpeeds() { $('speeds').innerHTML = [1, 10, 60].map(s => `<button data-s="${s}" class="${s === timeSpeed ? 'on' : ''}">×${s}</button>`).join(''); }
$('speeds').onclick = e => { if (e.target.dataset.s) { timeSpeed = +e.target.dataset.s; renderSpeeds(); } };
const END = ['Do you want to end this life?', 'Your level, items and progress will be lost forever. Continue?', 'There is no way back. This cannot be undone. Are you sure?', 'Final confirmation: type END to end this life.'];
let endStep = 0;
function renderEnd() { $('cStep').textContent = `Confirmation ${endStep} of 4`; $('cText').textContent = END[endStep - 1]; const last = endStep === 4;
  $('cType').style.display = last ? 'block' : 'none'; $('cYes').textContent = last ? 'End this life' : 'Yes'; $('cYes').disabled = last && $('cType').value.trim().toUpperCase() !== 'END'; if (last) setTimeout(() => $('cType').focus(), 50); }
$('mEnd').onclick = () => { endStep = 1; $('cType').value = ''; renderEnd(); show('confirm'); };
$('cType').oninput = renderEnd; $('cNo').onclick = () => { endStep = 0; hideScreens(); };
$('cYes').onclick = () => { if (endStep < 4) { endStep++; renderEnd(); } else { endStep = 0; die('their own choice'); } };
let dialog = null;
function openDialog(n) { dialog = { n, nodes: n.talk(), i: 0 }; renderDialog(); $('dialog').style.display = 'block'; if (document.pointerLockElement) document.exitPointerLock(); }
function closeDialog() { dialog = null; $('dialog').style.display = 'none'; }
function renderDialog() { const node = dialog.nodes[dialog.i]; $('dWho').textContent = `${dialog.n.name}, ${dialog.n.role}`; $('dLine').textContent = node.line; $('dOpts').innerHTML = node.opts.map((o, i) => `<button data-i="${i}">${esc(o[0])}</button>`).join(''); }
$('dOpts').onclick = e => { const i = e.target.dataset.i; if (i === undefined) return; const o = dialog.nodes[dialog.i].opts[+i]; if (o[2]) o[2](); if (o[1] === undefined || o[1] < 0) closeDialog(); else { dialog.i = o[1]; renderDialog(); } };
const STYLES = [['Natural', 0xffffff], ['Warm', 0xffdcb3], ['Cool', 0xc4e2ff], ['Mystic', 0xd0a8ff]];
$('styles').innerHTML = STYLES.map((s, i) => `<button data-i="${i}">${s[0]}</button>`).join('');
function syncLightPanel() { $('lpTime').value = L.hour; $('lpHour').textContent = fmtHour(L.hour); $('lpBV').textContent = brightness.toFixed(2); [...$('styles').children].forEach((b, i) => b.classList.toggle('on', i === lightStyle)); }
$('lpTime').oninput = e => { L.hour = +e.target.value; syncLightPanel(); };
$('lpBright').oninput = e => { brightness = +e.target.value; syncLightPanel(); };
$('styles').onclick = e => { if (e.target.dataset.i) { lightStyle = +e.target.dataset.i; syncLightPanel(); } };
$('lpTorch').onclick = toggleTorch; $('lpClose').onclick = toggleLight;
const fmtHour = h => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')}`;
function hud() {
  const R = RACES[L.race], C = CLASSES[L.cls], ri = realmIdx(L.level), need = xpToNext(L.level);
  const bar = (v, c) => `<div class="bar"><i style="width:${Math.max(0, Math.min(100, v * 100)).toFixed(1)}%;background:${c}"></i></div>`;
  $('hud').innerHTML = `<b>${esc(L.name)}</b> · ${R.name} ${C.name}${L.elem >= 0 ? ` (${ELEMENTS[L.elem][0]})` : ''}
   <div class="bl" style="margin-top:4px"><span>Age <b>${L.age.toFixed(1)}</b> / ${lifespan(L)}</span><span>Height ${heightOf(L).toFixed(2)} m</span></div>
   <div class="bl" style="margin-top:4px;color:var(--gold)"><span><b>Level ${L.level}</b> · ${REALMS[ri].name}</span><span>${L.xp}/${need} XP</span></div>${bar(L.xp / need, '#f1c86a')}
   <div class="bl"><span>Health</span><span>${Math.ceil(L.hp)}/${Math.round(maxHp(L))}</span></div>${bar(L.hp / maxHp(L), '#d8473a')}
   <div class="bl"><span>Energy</span><span>${Math.round(L.energy)}</span></div>${bar(L.energy / 100, '#4aa8e8')}
   <div class="bl"><span>Day ${L.day}, ${fmtHour(L.hour)}</span><span>${L.coins} coins · ${fp ? '1st' : '3rd'} person</span></div>
   ${timeSpeed > 1 ? `<div class="bl" style="color:#ff9a7a"><span>Preview speed ×${timeSpeed}</span></div>` : ''}`;
}

// ================= MAIN LOOP =================
const clock = new THREE.Clock();
let hudT = 0, regionT = 0;
const tmpC = new THREE.Color(), camTarget = new THREE.Vector3(), tv = new THREE.Vector3();
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
  grassTime.value = t;
  if (phase === 'play' && L) update(dt, t);
  lighting(L ? L.hour : 17.2, t, dt);
  for (const n of npcs) if (phase !== 'play') animate(n.rig, n.st, t);
  if (phase !== 'play') { const a = t * .04; camera.position.set(Math.sin(a) * 30, 9, Math.cos(a) * 30 - 2); camera.lookAt(0, 2.5, 0); }
  renderer.render(scene, camera);
}
function update(dt, t) {
  const sdt = dt * timeSpeed;
  L.age += sdt / SEC_PER_YEAR; L.hour += sdt * 24 / SEC_PER_DAY; if (L.hour >= 24) { L.hour -= 24; L.day++; }
  L.energy = Math.max(0, L.energy - sdt * .05);
  if (L.age >= lifespan(L)) { die('old age'); return; }
  const R = RACES[L.race], H = heightOf(L), ri = realmIdx(L.level);
  let mx = 0, mz = 0;
  if (!anyOverlay()) { if (keys.w || keys.arrowup) mz += 1; if (keys.s || keys.arrowdown) mz -= 1; if (keys.a || keys.arrowleft) mx += 1; if (keys.d || keys.arrowright) mx -= 1; mx += -touchMove.x; mz += touchMove.y; }
  const mlen = Math.hypot(mx, mz);
  if (mlen > .1 && pose !== 'stand') setPose('stand', pose === 'lie' ? new THREE.Vector3(HOME.x + 1.6, .31, HOME.z - 2.2) : null);
  const running = (keys.shift || touchRun) && L.energy > 1;
  const speed = (2.6 + L.level * .04 + (ri >= 1 ? 1.2 : 0)) * R.spd * (running ? 1.9 : 1) * (.7 + .3 * growth(L.age));
  let moving = false;
  if (mlen > .1) {
    const fx = Math.sin(yaw), fz = Math.cos(yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw);
    const k = Math.min(1, mlen) / mlen, dx = (fx * mz + rx * mx) * k * speed * dt, dz = (fz * mz + rz * mx) * k * speed * dt;
    const r = .22;
    if (!blocked(pos.x + dx, pos.z, r, pos.y)) pos.x += dx; if (!blocked(pos.x, pos.z + dz, r, pos.y)) pos.z += dz;
    const face = Math.atan2(dx, dz); let df = face - player.rotation.y; df = Math.atan2(Math.sin(df), Math.cos(df));
    if (!fp) player.rotation.y += df * Math.min(1, 10 * dt);
    if (running) L.energy = Math.max(0, L.energy - dt * 1.5); moving = true;
  }
  if (fp) player.rotation.y = yaw;
  if (pose === 'stand') {
    const g = floorAt(pos.x, pos.z, .15, pos.y);
    vel.y -= 9.81 * dt; pos.y += vel.y * dt;
    if (pos.y <= g) { if (vel.y < -14) damage(Math.round((-vel.y - 14) * 6), 'a fall'); pos.y = g; vel.y = 0; jumps = 0; }
  }
  // body: size from age only; children get slightly larger heads
  if (pv) {
    const s = H / pv.modelHeight; pv.holder.scale.setScalar(s); if (Math.abs(s - (pv.lastScale || 0)) > .02) { pv.lastScale = s; pv.needReset = true; }
    const st = pv.st; st.walk = moving && pose === 'stand' ? 1 : Math.max(0, (st.walk || 0) - dt * 5); st.run = running && moving;
    st.phase += dt * (running ? 11 : 7.5) * (moving ? 1 : 0) / Math.max(.6, s);
    st.pose = pose === 'sit' ? (meditating ? 'meditate' : 'sit') : pose; st.swing = swing; st.stoop = stoop(L.age) * Math.PI / 180; st.fist = CLASSES[L.cls].name === 'Martial Artist';
    animate(pv.rig, st, t);
    const headK = 1 + (1 - growth(L.age)) * .45; if (pv.rig.b.head) pv.rig.b.head.scale.setScalar(headK);
    pv.holder.position.set(0, st.walk > .1 ? Math.abs(Math.sin(st.phase)) * .03 : 0, 0); pv.holder.rotation.set(0, 0, 0);
    if (pose === 'lie') { pv.holder.rotation.x = -Math.PI / 2; pv.holder.position.set(0, .05, -H / 2 + .1); player.rotation.y = Math.PI; }
    if (pose === 'sit') pv.holder.position.y = meditating ? -.02 : -H * .26;
    // blinking and expressions
    pv.blinkT -= dt; const em = pv.vrm.expressionManager;
    if (em) { let b = 0; if (pv.blinkT < .15) b = 1 - Math.abs(pv.blinkT / .075 - 1); if (pv.blinkT < 0) pv.blinkT = 2 + Math.random() * 3; em.setValue('blink', pose === 'lie' && sleeping ? 1 : Math.max(0, b));
      em.setValue('happy', pulse > 0 ? Math.min(1, pulse) : 0); em.setValue('angry', swing > 0 ? .4 : 0); em.setValue('sad', hurt > 0 ? .6 : 0); }
    if (pv.needReset) { pv.vrm.scene.updateMatrixWorld(true); pv.vrm.springBoneManager?.reset(); pv.needReset = false; }
    // expressions only: spring-bone hair physics is unstable at low frame rates, so hair keeps its modelled shape
    pv.vrm.expressionManager?.update(); pv.vrm.nodeConstraintManager?.update();
    pv.holder.visible = !fp;
    for (const e of pv.extras) { if (e.userData.halo) e.rotation.z += dt; if (e.userData.float) e.position.y = .02 + Math.sin(t * 3) * .02; }
    pv.aura.material.opacity = (ri >= 3 ? .1 + .04 * Math.sin(t * 3) : 0) + (pulse > 0 ? pulse * .2 : 0) + (meditating ? .08 + .05 * Math.sin(t * 4) : 0);
  }
  if (pv && pv.lastPos && pv.lastPos.distanceTo(pos) > .8) pv.vrm.springBoneManager?.reset();
  if (pv) (pv.lastPos ||= new THREE.Vector3()).copy(pos);
  player.position.copy(pos);
  pulse = Math.max(0, pulse - dt); swing = Math.max(0, swing - dt); atkCd -= dt; hurt = Math.max(0, hurt - dt);
  torchFlame.visible = torchOn; if (torchOn) { torchFlame.getWorldPosition(tv); torch.position.copy(tv).add(new THREE.Vector3(0, .25, 0)); torch.intensity = 3 + Math.sin(t * 20) * .3; } else torch.intensity = 0;
  if (door) { const h = door.userData.hinge; h.rotation.y += ((doorOpen ? 1.7 : 0) - h.rotation.y) * Math.min(1, 8 * dt); }
  dummies.forEach(g => { g.rotation.x *= .9; g.rotation.z *= .9; g.userData.cd.t -= dt; });
  if (meditating) { medTick += dt; if (medTick > 1) { medTick = 0; gainXp(3, 'meditation'); } }
  runeRing.rotation.z += dt * .3;
  // villagers: work by day, home at night
  const working = L.hour >= 7 && L.hour < 19;
  for (const n of npcs) {
    const goal = working ? n.work : n.home, g = n.g, to = goal.clone().sub(g.position); to.y = 0;
    const talking = dialog && dialog.n === n, mv = to.length() > .3 && !talking;
    if (mv) { to.normalize(); g.position.addScaledVector(to, 1.4 * dt); g.rotation.y = Math.atan2(to.x, to.z); }
    else if (talking) { g.rotation.y = Math.atan2(pos.x - g.position.x, pos.z - g.position.z); }
    else if (g.position.distanceTo(pos) < 4) { const want = Math.atan2(pos.x - g.position.x, pos.z - g.position.z); let d = want - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * Math.min(1, 3 * dt); }
    g.position.y = groundY(g.position.x, g.position.z);
    n.st.walk = mv ? 1 : 0; if (mv) n.st.phase += dt * 7; n.st.stoop = n.old ? .25 : 0;
    animate(n.rig, n.st, t + n.st.phase * .1);
    g.visible = !asleep(n);
    if (n.child) { const k = Math.min(1.6, .95 + (L.age - START_AGE) * .04); g.scale.setScalar(k / BASE[0].height); }
  }
  if (dialog && dialog.n.g.position.distanceTo(pos) > 5) closeDialog();
  // spirit foxes
  for (const f of foxes) {
    f.mixer.update(dt);
    if (f.dead > 0) { f.dead -= dt; if (f.dead <= 0) { f.hp = f.max; f.g.position.copy(f.home); f.g.visible = true; } continue; }
    const to = pos.clone().sub(f.g.position); to.y = 0; const d = to.length();
    const night = L.hour < 5 || L.hour > 20, aggro = night ? 16 : 11;
    const goal = d < aggro && pose === 'stand' ? pos : f.home;
    const dir = goal.clone().sub(f.g.position); dir.y = 0; const dl = dir.length();
    if (dl > 1.3) { dir.normalize(); const sp = d < aggro ? 3.6 : 1.6; f.g.position.addScaledVector(dir, sp * dt); f.g.rotation.y = Math.atan2(dir.x, dir.z); foxAct(f, d < aggro ? 'run' : 'walk'); }
    else { foxAct(f, 'idle'); if (d < aggro) f.g.rotation.y = Math.atan2(to.x, to.z); }
    f.g.position.y = groundY(f.g.position.x, f.g.position.z) + (f.flash > 0 ? .1 : 0); if (f.flash > 0) f.flash -= dt;
    f.cd -= dt; if (d < 1.6 && f.cd <= 0 && !anyOverlay()) { f.cd = 1.4; damage(6 + f.lv * 2, 'a spirit fox'); }
  }
  if (phase !== 'play') return;
  for (let i = bolts.length - 1; i >= 0; i--) { const b = bolts[i]; b.t += dt; const step = 20 * dt;
    if (b.target && b.target.dead <= 0) { const tp = b.target.g.position.clone().setY(b.target.g.position.y + .5); b.dir = tp.clone().sub(b.m.position).normalize(); if (b.m.position.distanceTo(tp) < step + .6) { hitFox(b.target, b.dmg); b.t = 9; } }
    b.m.position.addScaledVector(b.dir, step); if (b.t > 1.3) { scene.remove(b.m); bolts.splice(i, 1); } }
  regionT -= dt; if (regionT <= 0) { regionT = .5; const z = zones.find(z => z.test(pos)).name;
    if (z !== currentZone) { const isNew = !L.regions.includes(z); if (isNew) L.regions.push(z); if (currentZone !== null || isNew) banner((isNew ? 'Discovered: ' : '') + z); currentZone = z; } }
  // camera
  const eye = pose === 'lie' ? .9 : H * .92;
  if (fp) {
    camera.position.set(pos.x + Math.sin(yaw) * .1, pos.y + eye, pos.z + Math.cos(yaw) * .1);
    camTarget.set(pos.x + Math.sin(yaw) * Math.cos(pitch), pos.y + eye - Math.sin(pitch), pos.z + Math.cos(yaw) * Math.cos(pitch)); camera.lookAt(camTarget);
  } else {
    const head = new THREE.Vector3(pos.x, pos.y + eye, pos.z); let dd = dist * (.6 + .4 * growth(L.age));
    const back = new THREE.Vector3(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
    const inside = pos.x > HOME.x - 4.6 && pos.x < HOME.x + 4.6 && pos.z > HOME.z - 4.1 && pos.z < HOME.z + 4.1;
    for (let s = .3; s < dd; s += .2) { const p = head.clone().addScaledVector(back, s);
      if (blocked(p.x, p.z, .12, p.y) || treeCam.some(c => p.y > c.y0 && Math.hypot(p.x - c.x, p.z - c.z) < c.r) || (inside && p.y > 3.2) || p.y < groundY(p.x, p.z) + .2) { dd = Math.max(.5, s - .25); break; } }
    camera.position.copy(head).addScaledVector(back, dd); camera.lookAt(head);
  }
  hudT -= dt; if (hudT <= 0) { hudT = .2; hud(); }
  const it = !anyOverlay() && nearest(); $('prompt').style.display = it ? 'block' : 'none'; if (it) $('prompt').textContent = it.prompt();
  if (lightOpen) { $('lpTime').value = L.hour; $('lpHour').textContent = fmtHour(L.hour); }
}
let sleeping = false;
const sunDir = new THREE.Vector3();
function lighting(hour, t, dt) {
  const a = (hour - 6) / 12 * Math.PI, sy = Math.sin(a), sx = Math.cos(a);
  const day = Math.max(0, Math.min(1, sy * 3 + .1)), duskK = Math.max(0, 1 - Math.abs(sy) * 3.5) * (hour > 4 && hour < 20 ? 1 : 0);
  const tint = new THREE.Color(STYLES[lightStyle][1]);
  sunDir.set(sx, Math.max(sy, -.3), .35).normalize();
  skyU.sunPosition.value.copy(sunDir);
  const center = phase === 'play' ? pos : new THREE.Vector3();
  sun.position.copy(center).addScaledVector(sunDir, 120); sun.target.position.copy(center);
  moon.position.copy(center).addScaledVector(sunDir, -120);
  sun.intensity = 2.6 * day * brightness; sun.color.setRGB(1, .97, .92).lerp(tmpC.set(0xff9a5a), duskK).multiply(tint);
  moon.intensity = .8 * (1 - day) * brightness; moon.color.set(0x9fb4ff).multiply(tint);
  hemi.intensity = (.35 + .4 * day) * brightness; hemi.color.set(0xcfe3ff).lerp(tmpC.set(0x2a3a70), 1 - day).multiply(tint);
  hemi.groundColor.set(0x5a6a3a).lerp(tmpC.set(0x101820), 1 - day);
  renderer.toneMappingExposure = (.75 + .2 * day) * brightness;
  sky.visible = sy > -.25;
  scene.background = sy > -.25 ? null : tmpC.set(0x060914).clone().multiply(tint);
  const fogC = new THREE.Color(0x0a1022).lerp(tmpC.set(0xa8c0d8), day).lerp(tmpC.set(0xe0a080), duskK * .5).multiply(tint);
  scene.fog.color.copy(fogC); scene.fog.density = .0075 + (1 - day) * .006;
  moonDisc.position.copy(camera.position).addScaledVector(sunDir, -800); moonDisc.visible = sy < .1;
  stars.material.opacity = Math.max(0, 1 - day * 1.6); stars.position.copy(camera.position);
  // reflections/ambient from the sky, refreshed as the hour changes
  if (Math.abs(hour - envHour) > .5 || envRT === null) {
    envHour = hour; envSky.material.uniforms.sunPosition.value.copy(sunDir);
    for (const k of ['turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG']) envSky.material.uniforms[k].value = skyU[k].value;
    if (envRT) envRT.dispose(); envRT = pmrem.fromScene(envScene, 0, .1, 1000);
    scene.environment = envRT.texture;
  }
  scene.environmentIntensity = (.15 + .55 * day) * brightness;
  const night = 1 - day;
  lights.lanterns.forEach(m => m.emissiveIntensity = night * 3);
  lights.windows.forEach(m => m.emissiveIntensity = night * 1.6);
  villageLights.forEach(l => l.intensity = night * 6 * brightness);
  if (lights.lamp) lights.lamp.intensity = (.6 + night * 2.2) * brightness;
  for (const c of lights.candles) { const f = .85 + Math.sin(t * 13 + c.base) * .08 + Math.sin(t * 7.3) * .07; c.l.intensity = c.base * f * (.5 + night) * brightness * 2; if (c.f) c.f.scale.set(1, 2 * f, 1); }
}

// ================= START =================
async function start() {
  renderCreate();
  const prog = {}; const upd = () => { const v = Object.values(prog); const got = v.reduce((a, b) => a + b.l, 0), tot = v.reduce((a, b) => a + (b.t || 0), 0);
    $('loadMsg').textContent = tot ? `Loading characters… ${(got / 1e6).toFixed(1)} of ${(tot / 1e6).toFixed(1)} MB` : 'Loading characters…'; };
  const track = k => e => { prog[k] = { l: e.loaded, t: e.total }; upd(); };
  try {
    await Promise.all([loadBase(0, track(0)), loadBase(1, track(1))]);
    spawnNPCs(); await spawnFoxes();
  } catch (err) { $('loadMsg').textContent = 'Could not load the characters: ' + err.message; console.error(err); return; }
  const saved = store.get();
  if (saved && saved.name) await begin(saved, true); else { phase = 'create'; show('create'); }
}
frame(); start();
window.__game = { get L() { return L; }, set speed(s) { timeSpeed = s; }, pos, setYaw: v => { yaw = v; }, setPitch: v => { pitch = v; }, toggleCam, die, gainXp, get phase() { return phase; }, setPose };
