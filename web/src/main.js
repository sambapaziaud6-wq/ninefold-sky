// Ascension of the Ninefold Sky — Chapter One browser preview.
// Bundled with esbuild into web/game.js (see web/build.mjs).
import { makeDragon, updateDragon, breathe } from './dragon.js';
import { raceLook, ageLook, ageShawl, tickTails, RACE_CLOTH, BEAST_KEYS, BEAST_LINES, BLOODLINES, rollBloodline } from './races.js';
import { makeMonster, MONSTER_KINDS } from './monsters.js';
import { makeQuad, makeSerpent, makeWyvernForm, makeEagleForm, transformFX, DRAGON_KINDS } from './beastforms.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';
import { ecoNew, ecoDay, ecoKill, fed, SPECIES as ECO_SPECIES, SP, HABITATS, LEVEL, heads, trend } from './ecosystem.js';
import { makeVariant, TIERS, TIER_LV, TIER_HP, SHAPES } from './variants.js';
import { calendar, sunInfo, solarHour, seasonLook, moonLight, moonName, baseTemp, diurnal, WEATHER, weatherAt, SEASON_NAME } from './climate.js';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ================= DESIGN DATA (matches the design document) =================
const SEC_PER_YEAR = 600, SEC_PER_DAY = 1440, START_AGE = 3, ADULT_AGE = 20, MAX_LEVEL = 50;
const RACES = [
  { name: 'Human', strong: 'Balanced; levels up 10% faster; learns every skill 25% faster; resists sickness and poison a little', weak: 'No special affinity', h: 1.75, life: 80, xp: 1.1, mag: 1, phy: 1, hp: 1, spd: 1 },
  { name: 'Elf', strong: '+30% spell power, +25% mana; by far the best danger sense; see farther; resist curses (35%), poison (30%) and falls', weak: '-15% physical strength; take 10% more from blows and fire', h: 1.85, life: 400, xp: 1, mag: 1.3, phy: .85, hp: 1, spd: 1, ears: 'elf' },
  { name: 'Beastkin', strong: '+30% strength, +20% speed; see much farther; heal twice as fast; resist cold (45%) and falls (40%)', weak: '-20% mana; take 15% more from fire', h: 1.9, life: 90, xp: 1, mag: .8, phy: 1.3, hp: 1, spd: 1.2, ears: 'beast' },
  { name: 'Dwarf', strong: 'Best crafters and miners; earth magic; +30% health; resist poison (50%), fire (45%) and blows (20%)', weak: '-15% speed', h: 1.35, life: 250, xp: 1, mag: 1, phy: 1, hp: 1.3, spd: .85 },
  { name: 'Spiritborn', strong: 'One chosen element at +50%; resist dark magic (50%); faster energy and meditation', weak: '-30% to the opposite element', h: 1.7, life: 150, xp: 1, mag: 1.15, phy: 1, hp: 1, spd: 1, halo: true },
];
const CLASSES = [
  { name: 'Mage', weapon: 'Staff', skills: 'Spirit Bolt, Mana Shield', color: 0x5a4fd0, magic: true },
  { name: 'Weapon Master', weapon: 'Any weapon: sword, spear or bow', skills: 'Rising Slash, Parry', color: 0xc9ced8 },
  { name: 'Martial Artist', weapon: 'Fists', skills: 'Iron Palm, Stone Skin', color: 0xcc5a33 },
  { name: 'Elementalist', weapon: 'Element', skills: 'Element Burst, Element Ward', color: 0x33b39a, magic: true },
];
const ELEMENTS = [['Fire', 0xff6a2a], ['Water', 0x3aa0ff], ['Wind', 0x9ff0c8], ['Earth', 0xc09050], ['Lightning', 0xf2f25a]];
const LOOKS = ['Male', 'Female'];
// ---- outfits, items, guild ranks, jobs (see the design doc: guilds, materials, clothes) ----
const OUTFITS = {
  village: { name: 'Village clothes', tint: 0xe0d2b4, note: 'Simple linen clothes. No bonus.' },
  traveler: { name: "Traveler's coat", price: 60, tint: 0x7a6650, acc: 'cape', accCol: 0x2f5a44, note: '+5% move speed', speed: 1.05 },
  hunter: { name: "Hunter's leathers", price: 120, tint: 0x8a5e3a, acc: 'pads', accCol: 0x6a4424, note: '+10 max health', hp: 10 },
  scholar: { name: "Scholar's robe", price: 150, tint: 0x3a4c86, acc: 'robe', accCol: 0x2c3a70, note: '+10% meditation XP', med: 1.1 },
  festival: { name: 'Festival silks', price: 220, tint: 0xe0607a, acc: 'sash', accCol: 0xf0c040, note: 'Villagers like you more (small XP when you greet them)' },
  sect: { name: 'Azure Pine robe', merit: 120, tint: 0x6a96e8, acc: 'robe', accCol: 0xe8f0ff, note: '+10% XP from sect missions' },
};
const ITEMS = {
  war_token: { name: 'War-token of a camp chief', tier: 'Fine', price: 0, note: 'proof for a bounty' }, sealed_letter: { name: 'Sealed letter', tier: '', note: 'do not break the seal' }, heirloom: { name: 'Jade hairpin (heirloom)', tier: 'Fine', price: 0, note: 'return it to its family' }, keepsake: { name: 'Carved bead bracelet', tier: '', note: 'something of the missing person\'s' },
  carrier_bird: { name: 'Carrier bird', tier: 'Fine', price: 40, note: 'carries your letters faster than any rider (grounded in storms)' },
  copper: { name: 'Copper ore', tier: 'Common', price: 4, ore: 1 },
  iron: { name: 'Iron ore', tier: 'Fine', price: 10, ore: 1 },
  starsilver: { name: 'Starsilver', tier: 'Rare', price: 45, ore: 1 },
  dewleaf: { name: 'Dewleaf', tier: 'Common', price: 3 },
  moonpetal: { name: 'Moonpetal', tier: 'Fine', price: 9 },
  emberroot: { name: 'Emberroot', tier: 'Fine', price: 8 },
  silverfern: { name: 'Silverfern', tier: 'Fine', price: 7 },
  berries: { name: 'Sweetberries', tier: 'Common', price: 1, use: 'Eat', note: 'restores energy' },
  browncap: { name: 'Brown cap mushroom', tier: 'Common', price: 2, use: 'Eat', note: 'edible' },
  redcap: { name: 'Red cap mushroom', tier: 'Common', price: 6, use: 'Eat', note: 'poisonous! Mira buys them for medicine' },
  foxcore: { name: 'Fox spirit core', tier: 'Fine', price: 7 },
  tusk: { name: 'Goblin tusk', tier: 'Common', price: 5 },
  healpill: { name: 'Healing pill', tier: 'Fine', use: 'Use', note: 'restores all health' },
  spiritpill: { name: 'Spirit-gathering pill', tier: 'Rare', use: 'Use', note: 'a burst of XP' },
  parcel: { name: 'Sealed parcel', tier: '' },
};
const TIERCOL = { Common: '#d8d8d8', Fine: '#7ee08a', Rare: '#7ab8ff', Treasure: '#f1c86a' };
const RANKS = [{ name: 'Copper', jobs: 0, lv: 1 }, { name: 'Iron', jobs: 3, lv: 5 }, { name: 'Silver', jobs: 8, lv: 12 }, { name: 'Gold', jobs: 15, lv: 22 }, { name: 'Jade', jobs: 25, lv: 32 }];
const UPG = [null, { coins: 20, ore: { copper: 2 } }, { coins: 40, ore: { copper: 3 } }, { coins: 60, ore: { iron: 2 } }, { coins: 90, ore: { iron: 4 } }, { coins: 150, ore: { iron: 3, starsilver: 1 } }];
const QUESTS = [
  { id: 'trial', board: 'trial', type: 'trial', need: 1, title: 'Trial of Foundation', text: 'Defeat a worthy foe: a camp chief or a monster near your level.', xp: 0 },
  { id: 'fox2', board: 'guild', rank: 0, type: 'hunt', target: 'fox', need: 2, title: 'Thin the spirit foxes', text: 'Foxes raid the hen houses at the forest edge. Defeat 2 spirit foxes in Whisperpine Forest.', coins: 18, xp: 40 },
  { id: 'dew3', board: 'guild', rank: 0, type: 'gather', target: 'dewleaf', need: 3, title: 'Dewleaf for the herb shop', text: 'Bring 3 Dewleaf. It grows beside the forest path. You need a sickle.', coins: 15, xp: 25 },
  { id: 'berry', board: 'guild', rank: 0, type: 'gather', target: 'berries', need: 6, title: 'Sweetberries for the bakery', text: 'Pick 6 Sweetberries from the bushes around the village and the forest.', coins: 10, xp: 15 },
  { id: 'cop3', board: 'guild', rank: 0, type: 'gather', target: 'copper', need: 3, title: 'Copper for the smithy', text: 'Bring 3 Copper ore from the rocks in the Emberstone Hills, west of the village. Needs a pickaxe and the mining lesson.', coins: 22, xp: 30 },
  { id: 'deliv', board: 'guild', rank: 0, type: 'deliver', need: 1, title: 'Deliver a parcel', text: 'Carry a sealed parcel and hand it over by talking to them.', coins: 10, xp: 20 },
  { id: 'gob4', board: 'guild', rank: 1, type: 'hunt', target: 'goblin', need: 4, title: 'Goblins in the Warren', text: 'Goblins from Hollowroot Warren stole grain. Defeat 4 goblins.', coins: 40, xp: 90 },
  { id: 'iron2', board: 'guild', rank: 1, type: 'gather', target: 'iron', need: 2, title: 'Iron from the deep', text: 'Bring 2 Iron ore. It is found in the deeper chambers of Hollowroot Warren.', coins: 35, xp: 50 },
  { id: 'moon2', board: 'guild', rank: 1, type: 'gather', target: 'moonpetal', need: 2, title: 'Moonpetals at night', text: 'Bring 2 Moonpetals from the shore of Mistveil Lake. They only open after dark.', coins: 30, xp: 45 },
  { id: 'clear', board: 'guild', rank: 2, type: 'clear', need: 1, title: 'Clear Hollowroot Warren', text: 'Reach the deepest chamber and defeat Gnarltooth, the goblin chieftain.', coins: 90, xp: 220 },
  { id: 's_fox', board: 'sect', type: 'hunt', target: 'fox', need: 3, title: 'Guard the herb terraces', text: 'Spirit foxes dig up the sect herb beds. Defeat 3.', merit: 40, xp: 60 },
  { id: 's_gob', board: 'sect', type: 'hunt', target: 'goblin', need: 5, title: 'Temper your blade on goblins', text: 'Defeat 5 goblins in Hollowroot Warren.', merit: 60, xp: 120 },
  { id: 's_iron', board: 'sect', type: 'gather', target: 'iron', need: 3, title: 'Ore for the sect forge', text: 'Bring 3 Iron ore for the sect forge.', merit: 50, xp: 70 },
  { id: 's_ember', board: 'sect', type: 'gather', target: 'emberroot', need: 2, title: 'Emberroot for the pill hall', text: 'Bring 2 Emberroot from the Emberstone Hills.', merit: 35, xp: 50 },
];
const WEAPONS = {
  practice_sword: { name: 'Wooden practice sword', kind: 'sword', pow: .8, price: 15, wood: 1 },
  rusty_sword: { name: 'Rusty old sword', kind: 'sword', pow: 1.0 },
  iron_sword: { name: 'Iron longsword', kind: 'sword', pow: 1.3, price: 90 },
  wraps: { name: 'Cloth fist wraps', kind: 'fist', pow: .9, price: 10 },
  gauntlets: { name: 'Iron gauntlets', kind: 'fist', pow: 1.3, price: 80 },
  apprentice_staff: { name: "Apprentice's staff", kind: 'staff', pow: .85, price: 20 },
  oak_staff: { name: 'Spirit-oak staff', kind: 'staff', pow: 1.3, price: 95 },
  wooden_spear: { name: 'Ash-wood spear', kind: 'spear', pow: .85, price: 18, wood: 1 },
  iron_spear: { name: 'Iron-tipped spear', kind: 'spear', pow: 1.3, price: 95 },
  hunting_bow: { name: 'Hunting bow', kind: 'bow', pow: .85, price: 25, wood: 1 },
  longbow: { name: 'Yew longbow', kind: 'bow', pow: 1.3, price: 100 },
  focus: { name: 'Focus crystal', kind: 'focus', pow: .9, price: 25 },
  spirit_focus: { name: 'Spirit crystal', kind: 'focus', pow: 1.3, price: 95 },
  iron_dagger: { name: 'Iron dagger', kind: 'dagger', pow: .7, price: 35 },
  willow_wand: { name: 'Willow wand', kind: 'wand', pow: .95, price: 40 },
  moon_mirror: { name: 'Moonlit mirror', kind: 'focus', pow: 1.2, price: 160 },
};
// what you can hold in the second hand: a dagger to strike twice, or a focus (wand, mirror, crystal) to make spells stronger
const OFF_KINDS = ['dagger', 'wand', 'focus'], FOCUS_KINDS = ['staff', 'focus', 'wand'];
const CLASS_KIND = ['staff', 'sword', 'fist', 'focus'];
// a Weapon Master is the fighter who can pick up any weapon: each kind is its own skill that grows the more you use it
const PATH_KINDS = [['staff'], ['sword', 'spear', 'bow'], ['fist'], ['focus']], suits = (c, k) => PATH_KINDS[c].includes(k);
const STARTER = ['apprentice_staff', 'practice_sword', 'wraps', 'focus'], HEIRLOOM = ['oak_staff', 'iron_sword', 'gauntlets', 'spirit_focus'];
const SKILLS = { dagger: 'Dagger', sword: 'Swordplay', spear: 'Spear', bow: 'Archery', fist: 'Fist fighting', magic: 'Spellcasting', mining: 'Mining', herbalism: 'Herbalism', alchemy: 'Alchemy', smithing: 'Smithing', riding: 'Riding', persuasion: 'Persuasion', stealth: 'Stealth', hunting: 'Hunting', evasion: 'Evasion', listening: 'Eavesdropping', cipher: 'Ciphers' };
const MED_SPOTS = [{ name: 'the rune stone', x: 4, z: -4, lv: 1, mult: 1, y: .45 }, { name: 'the lake shrine stone', x: 51, z: 66, lv: 5, mult: 1.5, y: .3 }, { name: 'the ember vent', x: -48, z: 4, lv: 10, mult: 2, y: .3 }];
const WARREN = { x: -26, z: 46 };
const NODE_SPOTS = [
  ['copper', -42, -6], ['copper', -47, 8], ['copper', -50, -18], ['copper', -38, -26], ['copper', 395.5, -4.5], ['copper', 405.5, 3],
  ['iron', 394.5, -21], ['iron', 406, -18.5], ['iron', 396.5, -50], ['starsilver', 412, -51],
  ['dewleaf', 6.5, 40], ['dewleaf', -7.5, 46], ['dewleaf', 8.5, 57], ['dewleaf', -8.5, 64], ['dewleaf', 6, 74], ['dewleaf', -7, 86],
  ['moonpetal', 47.2, 60], ['moonpetal', 54, 44], ['moonpetal', 88, 75], ['moonpetal', 70, 82.6],
  ['emberroot', -44, 2], ['emberroot', -53, -10], ['emberroot', -41, -15],
  ['silverfern', -15, 58], ['silverfern', 20, 66], ['silverfern', -30, 78],
];
const PLANT_LOOK = { dewleaf: { leaf: 0x6fbf5a }, moonpetal: { leaf: 0x4f8f6a }, emberroot: { leaf: 0x8a4a2a }, silverfern: { leaf: 0x7aa898 } };
function fixLife(l) { if (l.look === undefined) l.look = 0; l.outfit ||= 'village'; l.wardrobe ||= ['village']; l.inv ||= {}; l.tools ||= {}; l.skills ||= {}; l.quests ||= []; l.merit ||= 0; l.nodes ||= {}; l.chest ||= {}; l.gear ||= 0; l.liked ||= {}; l.sk ||= {}; l.rel ||= {}; l.keys ||= []; l.held ||= []; l.dead ||= []; l.found ||= {}; l.bounty ||= 0; l.charges ||= []; l.herd ||= [{ name: 'Bramble', sex: 'mare', born: l.age - 8 }, { name: 'Ash', sex: 'stallion', born: l.age - 6 }, { name: 'Pip', sex: 'foal', born: l.age - .4 }, { name: 'Clover', sex: 'mare', born: l.age - 5 }]; if (l.horse === true) l.horse = 'Clover'; if (l.weapon === undefined) { l.weapon = STARTER[l.cls]; } l.weapons ||= (l.weapon ? [l.weapon] : []); return l; }
const REALMS = [
  { name: 'Forged Body', min: 1, max: 9, bonus: 0 },
  { name: 'First Breath', min: 10, max: 19, bonus: 20 },
  { name: 'Rising Wind', min: 20, max: 29, bonus: 50 },
  { name: 'Twin Path', min: 30, max: 39, bonus: 100 },
  { name: 'Open Sky', min: 40, max: 50, bonus: 200 },
];
const realmIdx = lv => REALMS.reduce((a, r, i) => lv >= r.min ? i : a, 0);
const xpToNext = lv => Math.round(40 * Math.pow(lv, 1.45));
const lifespan = L => RACES[L.race].life + REALMS.slice(0, realmIdx(L.level) + 1).reduce((a, r) => a + r.bonus, 0) + (L.lifeBonus || 0);
const smooth = t => t * t * (3 - 2 * t);
const growth = age => age >= ADULT_AGE ? 1 : .5 + .5 * smooth(Math.min(1, Math.max(0, (age - START_AGE) / (ADULT_AGE - START_AGE))));
const heightOf = L => RACES[L.race].h * growth(L.age);
const maxHp = L => (80 + L.level * 12) * RACES[L.race].hp + ((L.outfit && OUTFITS[L.outfit].hp) || 0) + (L.bodyT || 0);
const stoop = age => Math.min(12, Math.max(0, (age - 60) * .4));

// ================= SAVE =================
const KEY = 'ninefold-life-v1';
const store = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } },
  set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { } },
  erase() { try { localStorage.removeItem(KEY); } catch (e) { } cloud.erase(); },
};
// Cloud save: the browser's own storage can be wiped by the app, so each player's life is also kept in their Claude
// account (one private document per signed-in player). You come back where you left off, unless you died or quit.
const cloud = { db: null, uid: null, ready: null, last: 0, busy: false,
  init() { return this.ready ||= (async () => { try { if (!window.claude || !claude.use) return false; const timeout = new Promise(r => setTimeout(() => r(null), 12000));
    const [db, user] = await Promise.race([Promise.all([claude.use('db'), claude.use('user')]), timeout.then(() => [null, null])]); if (!db || !user) return false;
    this.uid = await user.id(); this.db = db; return !!this.uid; } catch (e) { console.warn('cloud', e); return false; } })(); },
  doc() { return this.db.doc(`data/users/${this.uid}/game`); },
  async get() { if (!await this.init()) return null; try { const snap = await Promise.race([this.doc().get(), new Promise(r => setTimeout(() => r(null), 10000))]); if (!snap || !snap.exists) return null; const d = snap.data(); return d && d.life ? JSON.parse(d.life) : null; } catch (e) { console.warn('cloud get', e); return null; } },
  async set(v, force) { const now = Date.now(); if (this.busy || (!force && now - this.last < 15000)) return; if (!await this.init()) return; this.busy = true; this.last = now;
    try { await this.doc().set({ life: JSON.stringify(v), savedAt: now }); } catch (e) { console.warn('cloud set', e); } this.busy = false; },
  async erase() { if (!await this.init()) return; try { await this.doc().set({ life: '', savedAt: Date.now() }); } catch (e) { } },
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
function addPlat(x, z, w, d, y0, y1) { const c = addCol(x, z, w, d, y1); c.y0 = y0; c.plat = true; return c; } // a floor you can stand on at any height (steps, treehouse floors)
function addRing(x, z, r, y0, y1, gapA = 0, gap = .9, seg = 18) { // a round wall made of short pieces, with a doorway gap at angle gapA (0 = +z)
  for (let i = 0; i < seg; i++) { const a = (i + .5) / seg * Math.PI * 2; let d = Math.atan2(Math.sin(a - gapA), Math.cos(a - gapA)); if (Math.abs(d) < gap / 2) continue;
    const c = addCol(x + Math.sin(a) * r, z + Math.cos(a) * r, Math.max(.35, 2 * Math.PI * r / seg * Math.abs(Math.cos(a)) + .25), Math.max(.35, 2 * Math.PI * r / seg * Math.abs(Math.sin(a)) + .25), y1); c.y0 = y0; } }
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

// ================= RIVER =================
// The Silverrun flows from the northern peaks into Mistveil Lake and out to the east. Water shapes everything near it:
// the valley floor flattens, plants grow thicker and greener on the banks, and willows and reeds line the shore.
const RIVER = [[24, 175], [30, 150], [40, 128], [50, 106], [60, 86], [66, 74], [70, 60], [86, 50], [108, 42], [130, 30], [155, 18], [185, 6]].map(([x, z]) => new THREE.Vector2(x, z));
const RIVER_W = 4.3; // half-width of the water
function riverDist(x, z) { let best = 1e9; for (let i = 0; i < RIVER.length - 1; i++) { const a = RIVER[i], b = RIVER[i + 1], abx = b.x - a.x, abz = b.y - a.y, t = Math.max(0, Math.min(1, ((x - a.x) * abx + (z - a.y) * abz) / (abx * abx + abz * abz))); const dx = x - a.x - abx * t, dz = z - a.y - abz * t, d = dx * dx + dz * dz; if (d < best) best = d; } return Math.sqrt(best); }
// how wet the soil is: 1 on the banks, fading to 0 about 30 m away (the lake counts too)
const wetness = (x, z) => Math.max(0, 1 - Math.min(riverDist(x, z), Math.max(0, Math.hypot(x - 70, z - 60) - 21)) / 30);
function riverShape(x, z, h) { const d = riverDist(x, z); if (d > 16) return h; const k = Math.min(1, Math.max(0, (d - 6) / 10)); h *= k * k * (3 - 2 * k); // flat valley floor
  if (d < 5.2) h = Math.min(h, -1.15 * (1 - (d / 5.2) ** 2)); return h; }
// ================= KINGDOMS AND VILLAGES =================
// Population follows the usual fantasy pattern: humans are many and spread out in lots of villages; elves are few,
// long-lived and keep to one forest realm; dwarves are fewer still and live in one mountain kingdom. A village is
// bound by its kingdom's law first, then by its own chief's rules.
const KINGDOMS = {
  varendell: { name: 'Kingdom of Varendell', ruler: 'King Aldous of Varenhold', law: ['Killing, assault and theft are crimes. The guards need a witness to arrest you, must tell you the charge, and you may stand trial.', 'Children under 12 cannot be charged with a crime; their family answers for them.', 'Anyone may travel the king\'s roads by day or night.', 'Nobles may carry swords in town. Commoners keep blades sheathed.'] },
  silverleaf: { name: 'the Silverleaf Concord', ruler: 'the Elder Council of Silverbough', law: ['Felling a living tree inside elven land is a crime.', 'Outsiders are welcome only between dawn and dusk.', 'Killing and theft are judged by the Elder Council.', 'Elves come of age at 12 for the lantern rule, but count as adults only at 100.'] },
  ashmane: { name: 'the Ashmane clans', ruler: 'Aurelion, the Dragon King', law: ['Strength is respected: outsiders must be level 10 or stronger to enter a clan camp.', 'A duel agreed by both fighters is not a crime.', 'Theft is punished by exile from every clan camp.', 'Children run free from age 5.'] },
  accord: { name: 'the Free City of Accord', ruler: 'the Council of Five Peoples', law: ['Every people is equal here: human, elf, beastkin, dwarf and spiritborn. Insulting another people is a fineable offence.', 'Each people holds one seat on the Council; the Speaker changes every year.', 'Killing, assault and theft are crimes, judged by a court with one judge from each people.', 'Beastkin may take beast form in the city, but not inside the market hall.'] },
  cloudstep: { name: 'the Cloudstep Order', ruler: 'the Abbot of Cloudstep', law: ['The hermitage belongs to no king; it shelters anyone who comes in peace.', 'No blood may be spilled on the terraces.', 'Spiritborn novices stay on the terraces until they are 5.', 'Theft from a hermit is answered by banishment from every shrine.'] },
  ironhold: { name: 'Ironhold Deeps', ruler: 'Forge-lord Thrain of Deepforge', law: ['Outsiders pay a 5-coin gate toll the first time they enter.', 'Fire magic is forbidden inside the halls.', 'Breaking a contract is a crime, as bad as theft.', 'Young dwarves may not leave the hold before 15: the tunnels are dangerous.'] },
};
const VILLAGES = [
  { id: 'lanternleaf', name: 'Lanternleaf', kingdom: 'silverleaf', race: 1, x: -45, z: -235, r: 40, size: 'village', minAge: 5, guardName: 'Sentinel Faelan',
    rules: ['Children of Lanternleaf stay inside the lantern ring until they are 5.', 'Outsiders may visit only by day (6:00 to 19:30).', 'Do not climb the giant trees without an elf to guide you.'],
    entry: () => (L.hour < 6 || L.hour > 19.5) ? 'The lanterns are lit. Outsiders wait until dawn.' : null, welcome: 'Walk softly, stranger. Read the rules at the lantern gate.',
    greet: 'Welcome under the old trees.', chiefLine: 'You were born under these lanterns. Stay inside them until your twelfth year.', guardLine: 'You may walk here by daylight. Mind the rules at the gate.',
    lore: 'We came from Silverbough, far to the south, four hundred years ago. Few elves are born, and each birth is a festival. That is why we guard our children so closely.' },
  { id: 'ashmane', name: 'Ashmane Camp', kingdom: 'ashmane', race: 2, x: 215, z: -215, r: 34, size: 'camp', minAge: 5, guardName: 'Kesh',
    rules: ['Clan children stay inside the palisade until they are 5.', 'Outsiders must be level 10 to enter.', 'Speak to the Chieftain before you trade.'],
    entry: () => L.level < 10 ? `You are too weak to walk among us (level ${L.level}). Come back at level 10.` : null, welcome: 'You are strong enough. Enter, and respect the Chieftain.',
    greet: 'You smell of the road.', chiefLine: 'You were born a cub of this clan. Grow strong inside the palisade first.', guardLine: 'Strength earned you the gate. Do not waste it.',
    lore: 'The Ashmane are a war-clan of the plains. We follow the herds, fight the steppe wolves and answer to no king.' },
  { id: 'deepforge', name: 'Deepforge', kingdom: 'ironhold', race: 3, x: -210, z: -60, r: 30, size: 'kingdom hold', minAge: 5, guardName: 'Gunna',
    rules: ['Outsiders pay a 5-coin toll at the gate the first time.', 'Young dwarves stay in the hold until they are 5.', 'No fire magic near the forge.'],
    entry: () => { if (L.liked.toll_deepforge) return null; if (L.coins < 5) return 'The toll is 5 coins. Come back when you have it.'; L.coins -= 5; L.liked.toll_deepforge = 1; toast('You pay the 5-coin gate toll.'); return null; }, welcome: 'Toll paid. Welcome to Deepforge, capital of the Ironhold Deeps.',
    greet: 'Hmph. A surface-dweller.', chiefLine: 'You were born under the mountain. The tunnels wait until you are fifteen.', guardLine: 'Mind your feet and your manners.',
    lore: 'Ironhold Deeps is the only dwarf kingdom. Deepforge is its capital and its heart. Most of our people live below; what you see is only the front door.' },
  { id: 'brookhollow', name: 'Brookhollow', kingdom: 'varendell', race: 0, x: 48, z: -98, r: 50, size: 'village', minAge: 5, guardName: 'Reeve Hanna',
    rules: ['Open to all travellers.', 'Keep gates shut so the sheep do not wander.', 'Help with the harvest and you eat at the reeve\'s table.'],
    entry: () => null, welcome: 'Welcome to Brookhollow. Mind the sheep.',
    greet: 'A traveller! Come in, come in.', chiefLine: 'Born here and raised on our bread. Off you go and see the world when you want.', guardLine: 'All are welcome here.',
    lore: 'Brookhollow is one of a dozen farming hamlets around Willowmere. We grow the wheat that feeds the whole valley and send our taxes to Varenhold.' },
];
// the wider world: more human villages close to Willowmere, the royal capital far down the king's road,
// the elven capital deep in the old forest, and the Spiritborn hermitage on the eastern heights
{ const V_ = o => VILLAGES.push(Object.assign({ entry: () => null, minAge: 5, greet: 'Welcome, traveller.', guardLine: 'Keep the peace and you are welcome.' }, o));
  V_({ id: 'redbarrow', name: 'Redbarrow', kingdom: 'varendell', race: 0, x: -120, z: -150, r: 52, size: 'village', guardName: 'Sergeant Wulf',
    rules: ['Open to all travellers.', 'The Red Hart inn shuts its door at midnight.', 'No hunting in the reeve\'s woods without leave.'], welcome: 'Welcome to Redbarrow. The Red Hart serves till midnight.',
    chiefLine: 'Born in Redbarrow and raised on its bread. Go and see the world whenever you like.', lore: 'Redbarrow stands on old mounds of red earth. We fell timber for Deepforge and trade grain with Willowmere.' });
  V_({ id: 'thornfield', name: 'Thornfield', kingdom: 'varendell', race: 0, x: 120, z: -40, r: 55, size: 'village', guardName: 'Reeve Osric',
    rules: ['Open to all travellers.', 'Close the hedge gates behind you.', 'Do not chase the wild horses into the fields.'], welcome: 'Thornfield welcomes you. Mind the hedges.',
    chiefLine: 'You grew up between our hedges. The road is open to you.', lore: 'Thornfield is a hamlet of hedge-farmers and horse-catchers. The wild herd grazes just west of us.' });
  V_({ id: 'ferncross', name: 'Ferncross', kingdom: 'varendell', race: 0, x: 150, z: -330, r: 55, size: 'village', guardName: 'Reeve Dalla',
    rules: ['Open to all travellers.', 'Do not touch the windmill sails.', 'Pay the miller in grain or coin.'], welcome: 'Ferncross! Flour for the whole south comes from our mill.',
    chiefLine: 'Raised by the mill. Off you go whenever you wish.', lore: 'Ferncross grinds grain for the south of the kingdom. Our windmill is the tallest building between here and Varenhold.' });
  V_({ id: 'stonebridge', name: 'Stonebridge', kingdom: 'varendell', race: 0, x: 20, z: -420, r: 50, size: 'village', guardName: 'Warden Joss',
    rules: ['Open to all travellers.', 'A road toll of 1 coin keeps the king\'s road repaired (it is taken from your purse).', 'Carts keep to the left.'],
    entry: () => { if (L.liked.toll_stonebridge) return null; if (L.coins < 1) return 'The road toll is 1 coin.'; L.coins -= 1; L.liked.toll_stonebridge = 1; toast('You pay the 1-coin road toll.'); return null; },
    welcome: 'Toll paid. Stonebridge, halfway to the capital!', chiefLine: 'Born on the king\'s road. Every traveller passes your door.', lore: 'Stonebridge is a road village halfway between Willowmere and Varenhold. Messengers change horses here.' });
  V_({ id: 'accord', name: 'Accord', kingdom: 'accord', race: 0, mixed: true, x: -150, z: 190, r: 50, size: 'free city of all peoples', guardName: 'Watch-sergeant Brannoc',
    rules: ['Open to every people.', 'Insulting another people is fined.', 'Weapons stay sheathed in the market.'], welcome: 'Welcome to Accord, where every people lives as one.',
    greet: 'Whoever you are, you are welcome in Accord.', chiefLine: 'Born in Accord: your neighbours are of every people.', guardLine: 'Every people is equal here. Keep the peace.',
    lore: 'Accord was founded after the Long War by five refugees, one from each people. It answers to no king; a council of five rules it, one seat for each people.' });
  V_({ id: 'varenhold', name: 'Varenhold', kingdom: 'varendell', race: 0, x: 40, z: -700, r: 75, size: 'royal capital', guardName: 'Captain of the City Watch',
    rules: ['The city gates close from 22:00 to 5:00.', 'Only nobles and the City Watch may carry drawn weapons in the streets.', 'Market taxes are collected at the stalls.', 'The keep is closed to commoners without an invitation.'],
    entry: () => (L.hour >= 22 || L.hour < 5) ? 'The gates of Varenhold are shut for the night. Come back at dawn.' : null, welcome: 'Welcome to Varenhold, seat of King Aldous.',
    greet: 'You stand in the king\'s city.', chiefLine: 'You were born within the king\'s walls. The city is yours to grow up in.', guardLine: 'Keep your blade sheathed inside the walls.',
    lore: 'Varenhold is the royal capital of Varendell: thousands of people, the king\'s keep, the great market and the Royal Academy. Every village of the kingdom sends its taxes here.' });
  V_({ id: 'silverbough', name: 'Silverbough', kingdom: 'silverleaf', race: 1, x: -190, z: -560, r: 65, size: 'elven capital', minAge: 5, guardName: 'Warden Aelindra',
    rules: ['Outsiders may enter only by day, and only once they reach level 8.', 'Elf children stay inside the moon-lanterns until they are 5.', 'Never break a branch of the Moon Tree.'],
    entry: () => (L.hour < 6 || L.hour > 19.5) ? 'Silverbough sleeps. Outsiders wait for the dawn.' : L.level < 8 ? `The wardens let only proven travellers in (level 8). You are level ${L.level}.` : null,
    welcome: 'The Elder Council permits your visit. Walk softly under the Moon Tree.', greet: 'Few outsiders see the Moon Tree.', chiefLine: 'Child of Silverbough, the lanterns are your boundary until your twelfth year.', guardLine: 'The Council watches. Behave.',
    lore: 'Silverbough is the heart of the Silverleaf Concord. The Elder Council meets beneath the Moon Tree, which was old before the first human kingdom.' });
  V_({ id: 'cloudstep', name: 'Cloudstep Hermitage', kingdom: 'cloudstep', race: 4, x: 235, z: 90, r: 26, size: 'hermitage', minAge: 5, guardName: 'Brother Ishan',
    rules: ['Speak softly: the hermits are meditating.', 'No weapon may be drawn on the terraces.', 'Anyone may meditate on the cloud terrace.'], welcome: 'Peace on your path. Sit with us on the cloud terrace.',
    greet: 'The wind brought you here.', chiefLine: 'You were born among the clouds. Stay on the terraces until you are ten.', guardLine: 'Breathe slowly. You are among friends.',
    lore: 'The Spiritborn are born where the world\'s energy gathers. The hermits of Cloudstep raise them and teach them to hear their element.' });
}
const WILLOW = { id: 'willowmere', name: 'Willowmere', kingdom: 'varendell', race: 0, x: 0, z: 0, r: 46, size: 'village', minAge: 5, guardName: 'Captain Dorran',
  rules: ['Open to all travellers.', 'The guild hall is open to anyone; registering costs 5 coins.', 'No fighting in the market square.'] };
function villageFlat(x, z, h) { for (const V of VILLAGES) { const d = Math.hypot(x - V.x, z - V.z); if (d < V.r + 18) { const k = Math.min(1, Math.max(0, (d - V.r) / 18)); h *= k * k * (3 - 2 * k); } } return h; }
// ================= TERRITORIES (Samba): the beastkin and the demons keep to their own lands =================
const TERRITORY = { beast: { x: 205, z: -230, r: 150, name: 'Ashmane Steppe · beastkin lands' }, demon: { x: 205, z: -560, r: 115, name: 'The Ember Wastes · demon lands' } };
const inLand = (k, x, z) => Math.hypot(x - TERRITORY[k].x, z - TERRITORY[k].z) < TERRITORY[k].r;
// ================= GROUND =================
{
  const g = new THREE.PlaneGeometry(600, 1100, 240, 440); g.rotateX(-Math.PI / 2); g.translate(0, 0, -250); // the world reaches far south now, to the capitals
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), d = Math.max(Math.abs(x), Math.abs(z));
    let h = Math.sin(x * .05) * Math.cos(z * .04) * .8 + Math.sin(x * .013 + z * .017) * 2;
    h *= Math.min(1, Math.max(0, (d - 26) / 30));   // flat village
    if (Math.abs(x) < 4 && z > 0 && z < 90) h *= .2;  // flat path
    if (Math.hypot(x - 70, z - 60) < 24) h = Math.min(h, 0); // lake basin flat
    h = riverShape(x, z, h); h = villageFlat(x, z, h);
    p.setY(i, h);
  }
  g.computeVertexNormals();
  // the land's colour tells you whose it is: golden steppe grass for the beastkin, scorched ash for the demons
  const cols = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); c.setRGB(1, 1, 1);
    const db = Math.hypot(x - TERRITORY.demon.x, z - TERRITORY.demon.z) / TERRITORY.demon.r, bb = Math.hypot(x - TERRITORY.beast.x, z - TERRITORY.beast.z) / TERRITORY.beast.r;
    if (bb < 1.15) { const k = Math.min(1, (1.15 - bb) / .3); c.lerp(new THREE.Color(1.55, 1.2, .42), k * .9); }
    if (db < 1.15) { const k = Math.min(1, (1.15 - db) / .3), n = Math.sin(x * .7) * Math.cos(z * .6) * .5 + .5; c.lerp(new THREE.Color(.7 + n * .35, .14 + n * .05, .07), k); }
    cols.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const m = mesh(g, std({ map: TEX.grass, roughness: 1, vertexColors: true }), 0, 0, 0, scene, false);
  m.name = 'ground';
}
const groundY = (x, z) => { // matches the displacement above
  if (x > 350 || x < -350) return 0; // Hollowroot Warren caves and house interiors
  const d = Math.max(Math.abs(x), Math.abs(z));
  let h = Math.sin(x * .05) * Math.cos(z * .04) * .8 + Math.sin(x * .013 + z * .017) * 2;
  h *= Math.min(1, Math.max(0, (d - 26) / 30)); if (Math.abs(x) < 4 && z > 0 && z < 90) h *= .2; if (Math.hypot(x - 70, z - 60) < 24) h = Math.min(h, 0);
  return villageFlat(x, z, riverShape(x, z, h));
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
  addCol(H.x + bx, H.z + bz, 1.6, 2.4, .78);   // bed: jump to climb on
  addCol(H.x + bx - 1.2, H.z + bz - .9, .55, .55, 9);  // bedside table
  addCol(H.x + w / 2 - .45, H.z - .2, .7, 1.25, 9);      // wardrobe
  addCol(H.x - w / 2 + .3, H.z - 2.6, .45, 1.45, 9);     // bookshelf
  addCol(H.x - 2.4, H.z + .45, .5, .5, .8); addCol(H.x - 3.55, H.z + 1.2, .5, .5, .8); // chairs
  addCol(H.x - 2.4, H.z + 1.2, 1.7, 1.0, .85); addCol(H.x - 1, H.z - d / 2 + .5, 1.8, .8, 1.5);
  addCol(H.x + w / 2 - .45, H.z - .2, .6, 1.2, 2.2); addCol(H.x - w / 2 + .3, H.z - 2.6, .35, 1.4, 2);
  bedSpot = new THREE.Vector3(H.x + bx, .86, H.z + bz + .15);
  hint(bedSpot, 1.9, () => pose === 'lie' ? 'E: Sleep until morning' : 'E: Lie down on your bed', () => { if (pose !== 'lie') setPose('lie'); else sleep(); });
  hint(chairSpot, 1.6, () => 'E: Sit and eat a meal', () => { setPose('sit', chairSpot, 0); L.energy = 100; toast('You eat a warm bowl of rice. Energy restored.'); });
}

// ================= OTHER BUILDINGS =================
// ---- doors: every front door is on a hinge and swings open when someone (you or a villager) goes through it ----
let HP = null; // when set, new houses go into this group (so far-away towns can be hidden)
const DOORS = [], DOORWAY_MAT = new THREE.MeshBasicMaterial({ map: (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#3a2414'); gr.addColorStop(.62, '#6a4424'); gr.addColorStop(.63, '#4a2e18'); gr.addColorStop(1, '#2a180c'); g.fillStyle = gr; g.fillRect(0, 0, 128, 256);
  const lg = g.createRadialGradient(64, 90, 4, 64, 90, 90); lg.addColorStop(0, 'rgba(255,200,120,.55)'); lg.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = lg; g.fillRect(0, 0, 128, 256);
  g.fillStyle = '#2a1a0e'; g.fillRect(18, 150, 70, 8); g.fillRect(24, 158, 6, 40); g.fillRect(76, 158, 6, 40); g.fillStyle = '#7a5a3a'; g.fillRect(90, 60, 26, 90); g.fillStyle = '#c8a070'; for (let i = 0; i < 4; i++) g.fillRect(92, 66 + i * 21, 22, 3);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })() });
function addDoor(hinge, x, z, front, ry) { const o = front + 1.1; const D = { hinge, x: x + Math.sin(ry) * o, z: z + Math.cos(ry) * o, t: 0 }; DOORS.push(D); return D; }
const doorNear = (x, z, r = 2.5) => { let b = null, bd = r; for (const D of DOORS) { const d = Math.hypot(D.x - x, D.z - z); if (d < bd) { b = D; bd = d; } } return b; };
function swingDoor(D, secs = 2.2) { if (D) D.t = Math.max(D.t, secs); }
function updateDoors(dt) { for (const D of DOORS) { if (D.t > 0) D.t -= dt; if (D.col) D.col.off = D.t > 0; const want = D.t > 0 ? -1.45 * (D.dir || 1) : 0; D.hinge.rotation.y += (want - D.hinge.rotation.y) * Math.min(1, 6 * dt); } }
function house(x, z, w, d, h, ry = 0, wallMat = MAT.plaster) {
  const g = new THREE.Group(); g.position.set(x, groundY(x, z) * 0, z); g.rotation.y = ry; (HP || scene).add(g);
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
  mesh(boxG(1.22, 2.12, .02), DOORWAY_MAT, 0, .4 + 1.06, d / 2 + .015, g, false);  // the dark doorway behind the door
  const hg = new THREE.Group(); hg.position.set(-.6, .4, d / 2 + .05); g.add(hg); const dg = new THREE.Group(); dg.position.x = .6; hg.add(dg);
  for (let i = 0; i < 5; i++) mesh(boxG(.24, 2.1, .06), MAT.wood, -.48 + i * .24, 1.05, 0, dg);
  mesh(boxG(.9, .07, .03), MAT.iron, 0, .45, .04, dg); mesh(boxG(.9, .07, .03), MAT.iron, 0, 1.7, .04, dg); mesh(new THREE.TorusGeometry(.06, .012, 6, 16), MAT.iron, .4, 1.05, .06, dg);
  mesh(boxG(1.4, .12, .2), MAT.beam, 0, 2.55, d / 2 + .05, g);
  addDoor(hg, x, z, d / 2, ry);
  for (const s of [-1, 1]) { const wg = new THREE.Group(); wg.position.set(s * w * .3, 1.95, d / 2 + .04); g.add(wg);
    const pane = mesh(boxG(.9, .85, .05), MAT.glass.clone(), 0, 0, 0, wg, false); lights.windows.push(pane.material);
    mesh(boxG(1.05, .09, .12), MAT.darkwood, 0, .47, 0, wg); mesh(boxG(1.1, .09, .2), MAT.darkwood, 0, -.47, .03, wg); mesh(boxG(.06, .9, .08), MAT.darkwood, 0, 0, .02, wg);
    mesh(boxG(.9, .2, .25), MAT.wood, 0, -.6, .1, wg); for (let k = 0; k < 5; k++) mesh(new THREE.SphereGeometry(.07, 8, 6), MAT.cloth([0xd84a4a, 0xf0c040, 0xe070b0][k % 3]), -.32 + k * .16, -.45, .12, wg); }
  if (h > 5) { mesh(boxG(w + .3, .22, .3), MAT.beam, 0, 3.1, d / 2 + .04, g); for (const s of [-1, 0, 1]) { const wg = new THREE.Group(); wg.position.set(s * w * .3, 4.3, d / 2 + .04); g.add(wg);
    const pane = mesh(boxG(.8, .95, .05), MAT.glass.clone(), 0, 0, 0, wg, false); lights.windows.push(pane.material); mesh(boxG(.95, .09, .12), MAT.darkwood, 0, .52, 0, wg); mesh(boxG(1, .09, .2), MAT.darkwood, 0, -.52, .03, wg); mesh(boxG(.06, .95, .08), MAT.darkwood, 0, 0, .02, wg); }
    for (const s of [-1, 1]) { const wg = new THREE.Group(); wg.position.set(s * (w / 2 + .03), 4.3, 0); wg.rotation.y = s * Math.PI / 2; g.add(wg); const pane = mesh(boxG(.8, .95, .05), MAT.glass.clone(), 0, 0, 0, wg, false); lights.windows.push(pane.material); } }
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
  if (i === 0) { // Threadwell tailor: folded cloth stacks and a rack of garments
    for (let k = 0; k < 6; k++) for (let j = 0; j < 4; j++) mesh(rbox(.36, .06, .28, .02), MAT.cloth([0xd84a6a, 0x3a4c86, 0xe8d8b0, 0x2f5a44, 0x8a5e3a, 0xf0c040][(k + j) % 6]), -1.2 + k * .48, 1.0 + j * .065, (j % 2) * .03, s);
    mesh(new THREE.CylinderGeometry(.02, .02, 2.6, 6), MAT.brass, 0, 2.05, -.45, s).rotation.z = Math.PI / 2;
    for (let k = 0; k < 6; k++) { const gm = new THREE.Mesh(new THREE.CylinderGeometry(.12, .26, .8, 10, 1, true), std({ color: [0xe0607a, 0x3a4c86, 0x7a6650, 0x6a96e8, 0x8a5e3a, 0xf0d0a0][k], roughness: .9, side: THREE.DoubleSide })); gm.position.set(-1.1 + k * .44, 1.62, -.45); gm.scale.z = .45; s.add(gm); }
    addCol((i - 1) * 5.5, 11, 3, 1.1, .95); return; }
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

// lantern posts
for (const [x, z] of [[-17, -8], [17, -6], [-12, 17], [12, 16], [-6, -3], [6, 4], [2, 22], [-2, 34]]) {
  const p = new THREE.Group(); p.position.set(x, 0, z); scene.add(p);
  mesh(new THREE.CylinderGeometry(.07, .1, 2.8, 8), MAT.darkwood, 0, 1.4, 0, p); mesh(boxG(.5, .06, .06), MAT.darkwood, .2, 2.7, 0, p);
  mesh(new THREE.CylinderGeometry(.12, .16, .3, 6), MAT.iron, .4, 2.45, 0, p); const gl = mesh(new THREE.CylinderGeometry(.11, .11, .22, 6), std({ color: 0xffd28a, emissive: 0xffa040, emissiveIntensity: 0 }), .4, 2.45, 0, p, false);
  lights.lanterns.push(gl.material); addCol(x, z, .2, .2, 3);
}
const villageLights = [new THREE.PointLight(0xffb060, 0, 26, 1.6), new THREE.PointLight(0xffb060, 0, 26, 1.6)];
villageLights[0].position.set(-6, 5, -2); villageLights[1].position.set(8, 5, 6); villageLights.forEach(l => scene.add(l));

// a cluster of leaf cards on a squashed shell: the leafy shape used for shrubs, ferns and crowns instead of solid blobs
function leafCluster(n, card, sx, sy, sz, seed = 5, droop = 0) { let sd = seed; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647; const gs = [];
  for (let i = 0; i < n; i++) { const th = r() * Math.PI * 2, ph = Math.acos(1 - r() * 1.3), rad = .55 + r() * .5, g = new THREE.PlaneGeometry(card, card); g.translate(0, card / 2, 0);
    g.applyQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6.3 * (1 - droop) + droop * (Math.PI / 2 + .5), th, r() * 6.3 * (1 - droop)))); g.translate(Math.sin(ph) * Math.cos(th) * rad * sx, Math.cos(ph) * rad * sy, Math.sin(ph) * Math.sin(th) * rad * sz); gs.push(g); }
  return mergeGeometries(gs); }
// ================= NATURE: pines, grass, flowers, rocks =================
const treeCam = [], TREE_COLS = [], SWAY_MATS = [], CANOPY = [], ROAD_PTS = [], CROWN_CARDS = []; let LEAF_MAT, BUILD_BROAD;
const WORLD_ROADS = [[[48, -98], [40, -200], [30, -300], [20, -392]], [[20, -448], [30, -560], [40, -622]], [[-8, -420], [-80, -470], [-140, -505], [-160, -515]],
  [[20, -6], [60, -20], [100, -36]], [[-70, -30], [-95, -80], [-112, -122]], [[120, -120], [140, -220], [150, -308]], [[138, -36], [190, 22], [218, 66]],
  // trade roads (Samba, 2026-12-18): every town links to its neighbours so merchants can travel between them
  [[10, -38], [28, -68], [44, -86]], [[-42, -8], [-110, -30], [-178, -50]], [[-30, 36], [-80, 100], [-128, 168]], [[-112, -176], [-82, -204], [-64, -220]], [[138, -60], [176, -128], [202, -186]]];
function nearRoad(x, z) { let best = 1e9; for (const R of WORLD_ROADS) for (let i = 0; i < R.length - 1; i++) { const [ax, az] = R[i], [bx, bz] = R[i + 1], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return best; }
{
  const spots = [], broad = [];
  for (let i = 0; i < 400 && broad.length < 90; i++) { const x = 20 + rnd() * 170, z = rnd() * 180, d = riverDist(x, z); if (d < 6.5 || d > 15 || Math.hypot(x - 70, z - 60) < 24 || Math.abs(x) > 148 || Math.abs(z) > 148) continue; broad.push([x, z, .85 + rnd() * .5]); }
  for (let i = 0; i < 900; i++) { const x = rnd() * 240 - 120, z = rnd() * 100 + 34; if (Math.abs(x) < 4.5) continue;
    const rd = riverDist(x, z); if (rd < 7 || rnd() > Math.min(1, Math.max(.15, (Math.hypot(x, z) - 30) / 75)) * (rd < 16 ? .35 : 1)) continue; if (Math.hypot(x - 70, z - 60) < 25 || Math.hypot(x - WARREN.x, z - WARREN.z) < 8 || NODE_SPOTS.some(n => Math.hypot(x - n[1], z - n[2]) < 2.2) || MED_SPOTS.some(m => Math.hypot(x - m.x, z - m.z) < 4)) continue; spots.push([x, z, .8 + rnd() * 1.0]); }
  for (let i = 0; i < 160; i++) { const a = rnd() * Math.PI * 2, r = 38 + rnd() * 90, x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 30 || VILLAGES.some(V => Math.hypot(x - V.x, z - V.z) < V.r + 6) || NODE_SPOTS.some(n => Math.hypot(x - n[1], z - n[2]) < 2.5) || MED_SPOTS.some(m => Math.hypot(x - m.x, z - m.z) < 4) || (x > 14 && x < 28 && z > -16 && z < -4)) continue; broad.push([x, z, .7 + rnd() * .6]); }
  // the south: mixed forest between the villages and along the king's road, thickest around the elven capital
  for (let i = 0; i < 900; i++) { const x = rnd() * 560 - 280, z = -290 - rnd() * 490; if (VILLAGES.some(V => Math.hypot(x - V.x, z - V.z) < V.r + 7) || nearRoad(x, z) < 5 || inLand('demon', x, z)) continue;
    const elfwood = Math.hypot(x + 190, z + 560) < 170; if (!elfwood && rnd() < .45) continue; (rnd() < (elfwood ? .35 : .6) ? spots : broad).push([x, z, .85 + rnd() * .6]); }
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
  const needleMat = std({ map: TEX.needles, roughness: .95 }); SWAY_MATS.push({ mat: needleMat, amp: .012, stiff: 2.5, fl: .4 });
  const trunks = new THREE.InstancedMesh(trunkG, MAT.bark, spots.length), cones = new THREE.InstancedMesh(canopy, needleMat, spots.length);
  trunks.castShadow = cones.castShadow = true; cones.receiveShadow = true;
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(), cc = new THREE.Color(), e = new THREE.Euler();
  spots.forEach(([x, z, k], i) => {
    const y = groundY(x, z) - .1; q.setFromEuler(e.set(0, rnd() * 6.3, 0)); m4.compose(v.set(x, y, z), q, s.set(k, k * (.9 + rnd() * .3), k));
    trunks.setMatrixAt(i, m4); cones.setMatrixAt(i, m4); cones.setColorAt(i, cc.setHSL(.33 + rnd() * .06, .35 + rnd() * .2, .55 + rnd() * .2));
    { const c = { x0: x - .35 * k, x1: x + .35 * k, z0: z - .35 * k, z1: z + .35 * k, y1: 20, tree: { x, y, z, q: q.clone(), s: s.clone(), i, meshes: [trunks, cones], hp: 140 * k * k } }; colliders.push(c); TREE_COLS.push(c); } treeCam.push({ x, z, r: 2.6 * k, y0: y + 1.6 * k });
  });
  scene.add(trunks, cones);
  // Broadleaf trees grown from botany rules (Prusinkiewicz's positional models): a tapering trunk that bends back
  // toward the light, side branches placed around the axis at the golden angle (137.5°), branch length following
  // the crown outline (longest in the lower-middle crown), thinner and shorter at each order, leaf sprigs only on the outer twigs.
  const TPL = [{ h: 5.2, crown: .55, spread: 1.0, leaf: [0x5c8a36, .26], tilt: .9 }, { h: 6.4, crown: .45, spread: .75, leaf: [0x7a9a3a, .22], tilt: .7 }, { h: 4.6, crown: .6, spread: 1.25, leaf: [0x4a7a30, .3], tilt: 1.05 }];
  const leafTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    const leafAt = (x, y, a, L, W) => { g.save(); g.translate(x, y); g.rotate(a); const gr = g.createLinearGradient(0, -W, 0, W); gr.addColorStop(0, '#d8f0b0'); gr.addColorStop(.5, '#ffffff'); gr.addColorStop(1, '#b8d890'); g.fillStyle = gr;
      g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(L * .3, -W, L * .75, -W * .8, L, 0); g.bezierCurveTo(L * .75, W * .8, L * .3, W, 0, 0); g.fill();
      g.strokeStyle = 'rgba(120,150,80,.8)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(L * .97, 0); g.stroke(); // midrib
      g.lineWidth = .8; for (let k = 1; k < 6; k++) { const u = k / 6 * L; for (const sgn of [-1, 1]) { g.beginPath(); g.moveTo(u, 0); g.quadraticCurveTo(u + L * .08, sgn * W * .35, u + L * .14, sgn * W * .6 * Math.sin(Math.PI * k / 6)); g.stroke(); } } g.restore(); };
    g.strokeStyle = '#6a5a3a'; g.lineWidth = 3; g.beginPath(); g.moveTo(128, 250); g.quadraticCurveTo(120, 140, 132, 20); g.stroke();
    for (let i = 0; i < 9; i++) { const y = 230 - i * 23, sd = i % 2 ? 1 : -1; leafAt(126 + sd * 2, y, -Math.PI / 2 + sd * (.75 - i * .04), 70 - i * 3, 22 - i); } // alternate leaves along the twig
    leafAt(132, 26, -Math.PI / 2, 52, 18); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; })();
  const leafMat = std({ map: leafTex, alphaTest: .45, side: THREE.DoubleSide, roughness: .8 }); LEAF_MAT = leafMat; SWAY_MATS.push({ mat: leafMat, amp: .018, stiff: 1.5, fl: 1.2 });
  const up = new THREE.Vector3(0, 1, 0);
  const buildBroad = (T, seed) => {
    let sd = seed; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const wood = [], leaves = [];
    const seg = (a, b, r0, r1) => { const d = b.clone().sub(a), L = d.length(); const g = new THREE.CylinderGeometry(r1, r0, L, 7, 1, true); g.translate(0, L / 2, 0);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, d.normalize())); g.translate(a.x, a.y, a.z); wood.push(g); };
    const sprig = (p, dir) => { for (let k = 0; k < 6; k++) { const sz = (1.0 + r() * .5) * T.spread; const g = new THREE.PlaneGeometry(sz, sz); g.translate(0, sz / 2, 0);
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6.3, r() * 6.3, r() * 6.3)); g.applyQuaternion(q); g.translate(p.x + (r() - .5) * .9, p.y + (r() - .5) * .7, p.z + (r() - .5) * .9); leaves.push(g); } };
    const grow = (p, dir, len, rad, order) => {
      const n = 4, pts = [p.clone()]; let d = dir.clone();
      for (let i = 1; i <= n; i++) { d.lerp(up, order === 0 ? .25 : .12).add(new THREE.Vector3(r() - .5, 0, r() - .5).multiplyScalar(.25)).normalize(); pts.push(pts[i - 1].clone().addScaledVector(d, len / n)); }
      for (let i = 0; i < n; i++) seg(pts[i], pts[i + 1], rad * (1 - i / n * .7), rad * (1 - (i + 1) / n * .7));
      if (order >= 2) { sprig(pts[n], d); sprig(pts[n - 1], d); return; }
      const kids = order === 0 ? 9 : 5; let az = r() * 6.3;
      for (let k = 0; k < kids; k++) { const u = order === 0 ? 1 - T.crown + T.crown * (k + .5) / kids : .25 + .7 * (k + .5) / kids; az += 2.39996; // golden angle
        const at = Math.min(n - 1, Math.floor(u * n)), f = u * n - at, base = pts[at].clone().lerp(pts[at + 1], f);
        const ax = pts[at + 1].clone().sub(pts[at]).normalize(), side = new THREE.Vector3(Math.cos(az), 0, Math.sin(az)), ins = order === 0 ? T.tilt * (1.1 - u * .5) : .7;
        const cd = ax.clone().multiplyScalar(Math.cos(ins)).addScaledVector(side, Math.sin(ins)).normalize();
        const shape = order === 0 ? Math.sin(Math.PI * Math.min(1, (1 - u) / T.crown * .9 + .1)) : 1 - u * .6; // crown outline: longest low in the crown
        grow(base, cd, len * (order === 0 ? .62 : .55) * (.55 + .45 * shape) * T.spread * (.85 + r() * .3), rad * (1 - u * .6) * .55, order + 1); }
      sprig(pts[n], d); };
    grow(new THREE.Vector3(0, -.2, 0), new THREE.Vector3((r() - .5) * .15, 1, (r() - .5) * .15).normalize(), T.h, .26, 0);
    // root flare where the trunk meets the ground
    for (let k = 0; k < 5; k++) { const a = k * 1.256 + r() * .4; seg(new THREE.Vector3(0, .5, 0), new THREE.Vector3(Math.cos(a) * .55, -.15, Math.sin(a) * .55), .16, .05); }
    return { wood: mergeGeometries(wood), leaves: mergeGeometries(leaves) };
  }; BUILD_BROAD = buildBroad;
  TPL.forEach((T, ti) => { const mine = broad.filter((_, i) => i % TPL.length === ti); if (!mine.length) return; const G = buildBroad(T, 1234 + ti * 777);
    const W = new THREE.InstancedMesh(G.wood, MAT.bark, mine.length), Lf = new THREE.InstancedMesh(G.leaves, leafMat, mine.length); W.castShadow = Lf.castShadow = true; Lf.receiveShadow = true;
    mine.forEach(([x, z, k], i) => { const y = groundY(x, z) - .05; q.setFromEuler(e.set(0, rnd() * 6.3, 0)); m4.compose(v.set(x, y, z), q, s.set(k, k * (.9 + rnd() * .2), k)); W.setMatrixAt(i, m4); Lf.setMatrixAt(i, m4);
      Lf.setColorAt(i, cc.setHex(T.leaf[0]).offsetHSL(rnd() * .03, 0, (rnd() - .5) * .08)); { const c = { x0: x - .3 * k, x1: x + .3 * k, z0: z - .3 * k, z1: z + .3 * k, y1: 20, tree: { x, y, z, q: q.clone(), s: s.clone(), i, meshes: [W, Lf], hp: 110 * k * k } }; colliders.push(c); TREE_COLS.push(c); } treeCam.push({ x, z, r: 2.8 * k, y0: y + 1.8 * k }); });
    scene.add(W, Lf); });
  // grass tufts (instanced crossed blades) around the village, flowers and rocks
  const blade = new THREE.PlaneGeometry(.08, .45, 1, 3); blade.translate(0, .22, 0); const bp = blade.attributes.position;
  for (let i = 0; i < bp.count; i++) { const y = bp.getY(i); bp.setX(i, bp.getX(i) * (1 - y / .5)); bp.setZ(i, y * y * .4); }
  const tuft = mergeGeometries([0, 1, 2, 3, 4].map(k => blade.clone().rotateY(k * 1.26).translate(Math.cos(k) * .05, 0, Math.sin(k) * .05)));
  const grassMat = std({ color: 0x5e8a3a, roughness: 1, side: THREE.DoubleSide });
  grassMat.onBeforeCompile = sh => { sh.uniforms.uTime = grassTime; sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvec4 wp = instanceMatrix * vec4(0.,0.,0.,1.);\ntransformed.x += sin(uTime*1.7 + wp.x*.6 + wp.z*.4) * .06 * position.y * 2.;'); };
  seasonize(grassMat, 'grass'); const N = isTouch ? 3500 : 7000, grass = new THREE.InstancedMesh(tuft, grassMat, N);
  for (let i = 0; i < N; i++) { let x, z; do { x = rnd() * 120 - 60; z = rnd() * 110 - 50; } while (Math.hypot(x, z) < 19.5 || (Math.abs(x) < 3 && z > 0) || Math.hypot(x - 70, z - 60) < 21 || (x > -15 && x < -5 && z > -13.5 && z < -4.5));
    const k = .7 + rnd() * .8; m4.compose(v.set(x, groundY(x, z), z), q.setFromEuler(e.set(0, rnd() * 6, 0)), s.set(k, k, k)); grass.setMatrixAt(i, m4); grass.setColorAt(i, cc.setHSL(.24 + rnd() * .06, .45, .32 + rnd() * .15)); }
  grass.receiveShadow = true; scene.add(grass);
  const RG = isTouch ? 1800 : 3500, rgrass = new THREE.InstancedMesh(tuft, grassMat, RG);
  for (let i = 0; i < RG; i++) { let x, z, d; do { const k = Math.floor(rnd() * (RIVER.length - 1)), t = rnd(), a = RIVER[k], b = RIVER[k + 1], ang = rnd() * 6.3, r = 5 + rnd() * 16; x = a.x + (b.x - a.x) * t + Math.cos(ang) * r; z = a.y + (b.y - a.y) * t + Math.sin(ang) * r; d = riverDist(x, z); } while (d < 5 || Math.hypot(x - 70, z - 60) < 21);
    const k = .9 + rnd() * .9; m4.compose(v.set(x, groundY(x, z), z), q.setFromEuler(e.set(0, rnd() * 6, 0)), s.set(k, k * 1.2, k)); rgrass.setMatrixAt(i, m4); rgrass.setColorAt(i, cc.setHSL(.26 + rnd() * .05, .55, .3 + rnd() * .12)); }
  rgrass.receiveShadow = true; scene.add(rgrass);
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
  const lake = new THREE.Mesh(new THREE.CircleGeometry(21, 64), new THREE.MeshStandardMaterial({ color: 0x1e4a6a, roughness: .12, metalness: 0, envMapIntensity: .12, normalMap: TEX.water, normalScale: new THREE.Vector2(.25, .25), transparent: true, opacity: .92 }));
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
{ // the river's water: a ribbon along a smooth curve, slightly below the banks
  const curve = new THREE.CatmullRomCurve3(RIVER.map(p => new THREE.Vector3(p.x, 0, p.y))), N = 260, pos3 = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) { const t = i / N, c = curve.getPointAt(t), tg = curve.getTangentAt(t), nx = -tg.z, nz = tg.x, w = RIVER_W * (.85 + .25 * Math.sin(t * 23));
    pos3.push(c.x + nx * w, -.32, c.z + nz * w, c.x - nx * w, -.32, c.z - nz * w); uv.push(0, t * 60, 1, t * 60); if (i < N) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(pos3, 3)); rg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); rg.setIndex(idx); rg.computeVertexNormals();
  const wn = TEX.water.clone(); wn.wrapS = wn.wrapT = THREE.RepeatWrapping; wn.needsUpdate = true; lights.riverTex = wn;
  const river = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ color: 0x24526c, roughness: .22, metalness: 0, envMapIntensity: .12, normalMap: wn, normalScale: new THREE.Vector2(.35, .35), transparent: true, opacity: .9 })); river.receiveShadow = true; scene.add(river);
  // reeds and rushes on the wet banks
  const reed = new THREE.CylinderGeometry(.008, .016, 1.3, 4).translate(0, .65, 0), cat = new THREE.CylinderGeometry(.03, .03, .16, 6).translate(0, 1.25, 0), rgeo = mergeGeometries([reed.toNonIndexed(), cat.toNonIndexed()]);
  const RN = isTouch ? 500 : 900, reeds = new THREE.InstancedMesh(rgeo, std({ color: 0x7a8a42, roughness: .9 }), RN); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3(), cc = new THREE.Color();
  for (let i = 0; i < RN; i++) { const t = rnd(), c = curve.getPointAt(t), tg = curve.getTangentAt(t), side = rnd() < .5 ? 1 : -1, off = RIVER_W + .2 + rnd() * 2.2, x = c.x - tg.z * off * side, z = c.z + tg.x * off * side;
    m4.compose(v.set(x, groundY(x, z) - .05, z), q.setFromEuler(e.set((rnd() - .5) * .3, rnd() * 6, (rnd() - .5) * .3)), sc.setScalar(.7 + rnd() * .6)); reeds.setMatrixAt(i, m4); reeds.setColorAt(i, cc.setHSL(.15 + rnd() * .08, .4, .45 + rnd() * .2)); }
  scene.add(reeds);
  // stepping stones where the forest path meets the river, so you can cross dry-footed
  for (let i = 0; i < 7; i++) { const t = .2; const c = curve.getPointAt(t), tg = curve.getTangentAt(t), o = -RIVER_W + i * RIVER_W * 2 / 6; const x = c.x - tg.z * o, z = c.z + tg.x * o; const st = mesh(rockGeo(.5, 90 + i), std({ map: repTex(TEX.stone, .5, .5), color: 0x9a9a92 }), x, -.45, z); st.scale.y = .55; }
}
// distant mountains: Emberstone Hills and Skyreach Peak
for (const [x, z, r, h, c] of [[-160, 200, 70, 80, 0x5a6476], [-40, 260, 100, 140, 0x5f6a7c], [100, 270, 85, 190, 0x67728a], [190, 170, 60, 70, 0x7a4a3a], [230, 60, 55, 60, 0x6a3a2a]]) {
  const g = new THREE.ConeGeometry(r, h, 24, 8); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = 1 + Math.sin(p.getY(i) * .1 + Math.atan2(p.getZ(i), p.getX(i)) * 5) * .08; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
  g.computeVertexNormals(); const m = mesh(g, std({ color: c, roughness: 1, flatShading: true }), x, h / 2 - 2, z, scene, false);
  if (h > 120) { const cap = new THREE.Mesh(new THREE.ConeGeometry(r * .3, h * .3, 24), std({ color: 0xf0f4ff, flatShading: true })); cap.position.set(x, h - 2 - h * .15 + 1, z); scene.add(cap); }
}
for (const [x, z, w, d] of [[0, -790, 570, 2], [0, 150, 570, 2], [-285, -320, 2, 950], [285, -320, 2, 950]]) colliders.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, y1: 99 });
zones.push({ name: 'Hollowroot Warren', test: p => p.x > 350 });
zones.push({ name: TERRITORY.demon.name, test: p => Math.abs(p.x) < 350 && inLand('demon', p.x, p.z) });
zones.push({ name: TERRITORY.beast.name, test: p => Math.abs(p.x) < 350 && inLand('beast', p.x, p.z) && !VILLAGES.some(V => Math.hypot(p.x - V.x, p.z - V.z) < V.r) });
zones.push({ name: 'Emberstone Hills', test: p => p.x < -34 && p.z < 30 && p.z > -45 });
zones.push({ name: 'Willowmere Village', test: p => Math.abs(p.x) < 26 && Math.abs(p.z) < 30 });
zones.push({ name: 'Mistveil Lake', test: p => Math.hypot(p.x - 70, p.z - 60) < 27 });
zones.push({ name: 'Whisperpine Forest', test: p => p.z > 34 });
zones.push({ name: 'Village Outskirts', test: p => Math.hypot(p.x, p.z) < 90 }); zones.push({ name: 'The wilds of Varendell', test: () => true });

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
      let o = null; root.traverse(c => { if (!o && c.name === name && c.isBone) o = c; }); if (!o) o = root.getObjectByName(name); if (!o) continue; // a mesh can share a bone's name (look 0 has a mesh called head_1)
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
const HEADS = [[0, 4], [1, 4.3], [3, 5], [6, 5.7], [10, 6.3], [15, 7], [18, 7.5]];
function headsTall(age) { for (let i = 1; i < HEADS.length; i++) if (age < HEADS[i][0]) { const [a0, h0] = HEADS[i - 1], [a1, h1] = HEADS[i]; return h0 + (h1 - h0) * (age - a0) / (a1 - a0); } return 7.5; }
// ---- ageing that changes the body's shape, not just its size (Samba's ageing spec) ----
// Studied from how people really age (proportion charts used by artists and anatomy texts): a toddler's head is a fifth of its
// height and its legs are short; a teenager's hands and feet grow first; the middle-aged waist thickens and the back starts to lean;
// elders lose height, stoop, bend at the knee and take short steps; the very old shuffle with a cane. Our own system, built on bones.
const AGE_ST = [[2, 'Infant'], [5, 'Toddler'], [10, 'Child'], [16, 'Adolescent'], [25, 'Young adult'], [40, 'In their prime'], [55, 'Middle-aged'], [70, 'Elder'], [1e9, 'Ancient']];
const ageStage = v => AGE_ST.findIndex(s => v < s[0]);
// how much a realm slows the years the body shows (index = realm: Forged Body, First Breath, Rising Wind, Twin Path, Open Sky, then higher skies)
const REALM_AGE = [1, .5, .33, .2, .1, .05, .02, .005, 0];
// each people ages on its own curve: the human age its body looks like at a real age
function humanEq(race, a, life) { if (a <= 18) return a;
  if (race === 1) { const end = Math.max(120, (life || 340) - 100), e0 = 18 + (end - 18) * .1; return a < end ? 18 + (a - 18) * .1 : e0 + (a - end) * (80 - e0) / 100; } // elves: a tenth of the human pace, then they age gracefully in their last century
  if (race === 2) return 18 + (a - 18) * 1.25; // beastkin live fast
  if (race === 3) return a < 70 ? 18 + (a - 18) * .7 : 54 + (a - 70) * 32 / Math.max(30, (life || 200) - 70); // dwarves: weathered from 50, grey beards by 70, strong to the end
  if (race === 4) return 18 + (a - 18) * .6; // spiritborn
  return a; }
// a cultivator keeps the face they had when they reached a slowing realm (the appearance anchor); after it, the body ages at the realm's pace
function visAge(eq, ri, anchor) { if (!ri || eq <= 20) return eq; const a = Math.max(20, Math.min(eq, anchor)); return a + (eq - a) * REALM_AGE[Math.min(ri, 8)]; }
function playerVis() { const life = lifespan(L), eq = humanEq(L.race, L.age, life), ri = realmIdx(L.level);
  if (L.visA === undefined || L.visAt === undefined) { L.visA = eq; L.visAt = L.age; }
  const d = eq - humanEq(L.race, L.visAt, life); if (d > 0) L.visA += d * (L.visA < 20 ? 1 : REALM_AGE[ri]); else if (d < 0) L.visA = eq; L.visAt = L.age;
  if (ri >= 1 && L.anchor === undefined && L.visA >= 18) L.anchor = Math.round(L.visA);
  return L.visA; }
const ramp = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));
// everything the body does differently at a visible age v
// frail: how worn the body is, as a human age (85 x the share of the lifespan used). Samba's rule: stooping, slowing and weakness
// follow each person's own lifespan, which grows with their level, so a strong 90-year-old with years ahead still walks upright.
const frailAge = (age, life) => 85 * age / Math.max(1, life);
function ageForm(v, female, frail = v) {
  const elder = ramp(frail, 55, 72), anc = ramp(frail, 70, 86), mid = ramp(v, 38, 56), teen = ramp(v, 10, 13) * (1 - ramp(v, 16, 19)), tod = 1 - ramp(v, 4, 6.5), kid = 1 - ramp(v, 9, 15), young = 1 - ramp(v, 2, 12);
  return { v, stage: ageStage(v), elder, anc, tod,
    leg: 1 - .15 * young, arm: 1 - .1 * young, // a small child's legs and arms are short for its body
    sh: (1 - .13 * kid) * (female ? 1 : 1 + .06 * ramp(v, 13, 19)) * (1 - .05 * elder), // narrow child shoulders, a young man's broaden, an elder's narrow
    belly: 1 + .12 * tod + .07 * mid * (female ? .6 : 1) - .04 * anc, // a toddler's round belly, the middle-aged waist, the thin very old
    ext: 1 + .1 * teen, // hands and feet grow first in the growth spurt
    stoop: .1 * teen + .05 * mid + .16 * elder + .24 * anc, knee: .12 * elder + .2 * anc,
    stride: 1 - .38 * elder - .3 * anc + .1 * kid * (1 - tod), spd: 1 - .25 * elder - .3 * anc,
    armsOut: tod, waddle: tod, tremor: anc, cane: false, shawl: frail >= 72,
    shrink: 1 - .03 * elder - .035 * anc, // the spine settles: a few centimetres of height go
    grey: Math.min(1, ramp(v, 30, 62) * .85 + ramp(v, 62, 76) * .15), skin: ramp(v, 40, 78),
    face: ramp(v, 45, 85), kidFace: 1 - ramp(v, 6, 14) };
}
// Samba's rule: a cane only in the last years of life, whatever the face shows: 10 years left, 5 for beastkin (they stay strong longer)
const caneDue = (race, left) => left <= (race === 2 ? 5 : 10);
const ageComp = F => 1 / (1 - .5 * (1 - F.leg)); // keep the body at its height when the legs are short (the trunk and head make up the rest)
const _aq = new THREE.Quaternion(), _av = new THREE.Vector3();
function axisIn(rig, hb, x, y, z) { return _av.set(x, y, z).applyQuaternion(_aq.copy(rig.pw[hb]).invert()).normalize().clone(); }
function ageShape(rig, F) { const key = [F.leg, F.arm, F.sh, F.belly, F.ext, F.shrink].map(x => x.toFixed(3)).join(); if (rig._ageKey === key) return; rig._ageKey = key;
  const b = rig.b; rig.p0 ||= {}; const P = hb => b[hb] ? (rig.p0[hb] ||= b[hb].position.clone()) : null;
  for (const s of ['left', 'right']) { if (b[s + 'UpperLeg']) b[s + 'UpperLeg'].scale.setScalar(F.leg); if (b[s + 'Foot']) b[s + 'Foot'].scale.setScalar(F.ext);
    if (b[s + 'UpperArm']) { b[s + 'UpperArm'].scale.setScalar(F.arm); const p = P(s + 'UpperArm'), ax = axisIn(rig, s + 'UpperArm', 1, 0, 0); b[s + 'UpperArm'].position.copy(p).addScaledVector(ax, p.dot(ax) * (F.sh - 1)); }
    if (b[s + 'Hand']) b[s + 'Hand'].scale.setScalar(F.ext); }
  if (b.spine && b.chest) { b.spine.scale.setScalar(F.belly); b.chest.scale.setScalar(1 / F.belly); }
  if (b.hips) { const p = P('hips'), up = axisIn(rig, 'hips', 0, 1, 0); b.hips.position.copy(p).addScaledVector(up, -p.dot(up) * (1 - F.leg) * .96); }
  rig.root.scale.y = F.shrink; }
// the face: elders' lids and brows droop and the mouth corners fall; small children have big dark eyes
const FACE_OLD = { face_relax: .45, eye_small: .2, eye_brow_down: .3, Fcl_EYE_Sorrow: .3, Fcl_BRW_Sorrow: .35, Fcl_MTH_Down: .22 }, FACE_KID = { eye_black_big: .5 };
function ageFace(root, F, keep) { let M = root.userData.ageMorphs;
  if (!M) { M = root.userData.ageMorphs = []; root.traverse(m => { if (!m.isMesh || !m.morphTargetDictionary || !m.morphTargetInfluences) return; const ids = [];
    for (const [k, i] of Object.entries(m.morphTargetDictionary)) { const nm = k.split('.').pop(); if (FACE_OLD[nm]) ids.push([i, FACE_OLD[nm], 0]); if (FACE_KID[nm]) ids.push([i, FACE_KID[nm], 1]); } if (ids.length) M.push([m, ids]); }); }
  const o = Math.pow(F.face, 1.3), kd = F.kidFace; for (const [m, ids] of M) for (const [i, w, kid] of ids) { const x = w * (kid ? kd : o); m.morphTargetInfluences[i] = keep ? Math.max(m.morphTargetInfluences[i], x) : x; } }
// the whole look in one call: bones, face, hair and skin, and the shawl of the very old
function ageApply(o, root, rig, F, female, seed) { ageShape(rig, F); ageFace(root, F, o === pv);
  if (o.greyK === undefined || Math.abs(o.greyK - F.grey) > .03 || Math.abs((o.skinK || 0) - F.skin) > .05) { ageLook(root, F.grey, F.skin); o.greyK = F.grey; o.skinK = F.skin; }
  if (F.shawl && !o.shawl) { o.shawl = ageShawl(root, rig, [0x8a7a68, 0x6a5a6a, 0x5a6a5a, 0x9a8a6a, 0x7a5a4a][Math.floor((seed || .5) * 5) % 5]) || true; } }
// an elder's walking stick: from the right hand to the ground a little ahead, swinging forward with each step
const CANE_MAT = new THREE.MeshStandardMaterial({ color: 0x6a4a2e, roughness: .75 }), _c1 = new THREE.Vector3(), _c2 = new THREE.Vector3(), _UP = new THREE.Vector3(0, 1, 0);
function caneTick(o, holder, rig, yaw, st, on) {
  if (!on || !rig.b.rightHand) { if (o.cane) o.cane.visible = false; return; }
  if (!o.cane) { const g = new THREE.Group(), c = new THREE.Mesh(new THREE.CylinderGeometry(.011, .014, 1, 7), CANE_MAT); c.position.y = .5; c.castShadow = true; g.add(c);
    const k = new THREE.Mesh(new THREE.TorusGeometry(.03, .011, 6, 10, Math.PI), CANE_MAT); k.position.y = 1; g.add(k); g.userData.knob = k; scene.add(g); o.cane = g; }
  const g = o.cane; g.visible = true; rig.b.rightHand.getWorldPosition(_c1); holder.getWorldPosition(_c2);
  const f = .14 + Math.sin(st.phase || 0) * .1 * (st.walk || 0), fx = Math.sin(yaw), fz = Math.cos(yaw);
  const bx = _c1.x + fx * f - fz * .03, bz = _c1.z + fz * f + fx * .03, by = _c2.y;
  g.position.set(bx, by, bz); _c1.sub(g.position); const len = Math.max(.3, _c1.length()); g.quaternion.setFromUnitVectors(_UP, _c1.divideScalar(len)); g.scale.set(1, len + .02, 1); g.userData.knob.scale.set(1, 1 / (len + .02), 1); g.userData.knob.rotation.y = yaw; }
function animate(rig, st, t) {
  const w = st.walk || 0, run = st.runK !== undefined ? st.runK : st.run ? 1 : 0, ph = st.phase || 0;
  const sw = Math.sin(ph), sw2 = Math.sin(ph * 2);
  const breathe = Math.sin(t * 1.6) * .02 * (1 + run * 1.5);
  const amp = (.5 + .25 * run) * w * (st.stride || 1), idle = 1 - Math.min(1, w * 2);
  // gait from human biomechanics: the pelvis turns with the swinging leg and drops on the unsupported side,
  // the shoulders counter-rotate, the trunk leans forward more when running
  // standing still, the weight drifts slowly from one leg to the other (idle sway), as in any good idle loop
  if (st.idlePh === undefined) st.idlePh = Math.random() * 6; const shift = Math.sin(t * .45 + st.idlePh) * idle;
  const wd = st.waddle || 0; rig.set('hips', 0, sw * (.08 + .04 * run + .06 * wd) * w, Math.cos(ph) * (.035 + .09 * wd) * w + shift * .03);
  rig.set('spine', (.03 + .11 * run) * w + breathe + (st.stoop || 0), -sw * .06 * w, -Math.cos(ph) * .02 * w - shift * .02);
  rig.set('chest', breathe, -sw * (.09 + .05 * run) * w, 0);
  rig.set('neck', -(st.stoop || 0) * .6, 0, 0);
  // head stabilisation: the eyes stay level while the body leans and bobs
  rig.set('head', (st.lookDown || 0) - (st.leanF || 0) * .8 - (.03 + .11 * run) * w * .7 + (st.tremor ? Math.sin(t * 11.3) * .012 * st.tremor : 0), st.headYaw || 0, Math.sin(t * .7) * .02 - (st.leanS || 0) * .6);
  let lul = -sw * amp, rul = sw * amp, lll = Math.max(0, -Math.cos(ph)) * amp * (1.8 + .4 * run) + .02 + .1 * w, rll = Math.max(0, Math.cos(ph)) * amp * (1.8 + .4 * run) + .02 + .1 * w;
  let la = -1.2, ra = 1.2, lax = sw * amp * .8, rax = -sw * amp * .8, lle = -.15 - w * .2 - run * w * .9, rle = .15 + w * .2 + run * w * .9;
  if (st.pose === 'sit') { lul = rul = -1.45; lll = rll = 1.45; lax = rax = -.35; lle = -.5; rle = .5; }
  if (st.pose === 'meditate') { lul = rul = -1.4; lll = rll = 2.3; la = -1.15; ra = 1.15; lax = rax = -.5; lle = -1; rle = 1; }
  if (st.pose === 'ride') { lul = rul = -1.2; lll = rll = 1.4; lax = rax = -.5; lle = -.6; rle = .6; }
  if (st.pose === 'lie') { lul = rul = .02; lll = rll = .05; la = -1.3; ra = 1.3; lax = rax = 0; }
  if (st.pose === 'crouch') { lul = -1.05 - sw * amp * .5; rul = -1.05 + sw * amp * .5; lll = 1.6 + Math.max(0, -Math.cos(ph)) * amp * .6; rll = 1.6 + Math.max(0, Math.cos(ph)) * amp * .6; lax = rax = -.45; lle = -.7; rle = .7; }
  if (st.pose === 'kneel') { lul = -1.45; lll = 1.5; rul = .15; rll = 1.65; lax = -.5; rax = -.2; lle = -.9; rle = .4; }
  if (st.pose === 'prone') { lul = rul = .05 + sw * amp * .3; lll = rll = .15 + Math.max(0, Math.cos(ph)) * amp * .5; la = -.4; ra = .4; lax = -2.4 + sw * amp * .5; rax = -2.4 - sw * amp * .5; lle = -.9; rle = .9; }
  if (st.pose === 'roll') { lul = rul = -1.7; lll = rll = 2.3; lax = rax = -1.1; la = -.6; ra = .6; lle = -1.6; rle = 1.6; }
  if (st.pose === 'climb') { const c = Math.sin(st.tt || 0) * (st.climbMove || 0); lul = -.9 + c * .5; rul = -.9 - c * .5; lll = 1.2 - c * .4; rll = 1.2 + c * .4; lax = -2.5 - c * .4; rax = -2.5 + c * .4; la = -.35; ra = .35; lle = -.5; rle = .5; }
  if (!st.pose || st.pose === 'stand') { // the body's age: an elder's bent knees and stick, a toddler's arms held out for balance
    const kn = st.knee || 0; lul -= kn * .45; rul -= kn * .45; lll += kn; rll += kn;
    if (st.armsOut) { la += .5 * st.armsOut; ra -= .5 * st.armsOut; lax -= .25 * st.armsOut; rax -= .25 * st.armsOut; }
    if (st.cane) { rax = -.42 - sw * amp * .2; ra = 1.12; rle = .75; } }
  if (st.bend) { lul -= 1.0 * st.bend; rul -= 1.0 * st.bend; lll += 1.45 * st.bend; rll += 1.45 * st.bend; }
  if (st.ikL || st.ikR) { const kL = st.ikL || 0, kR = st.ikR || 0; lul -= kL * .5; lll += kL; rul -= kR * .5; rll += kR; } // inverse kinematics: bend the knee so the foot meets the ground
  rig.set('leftUpperLeg', lul, 0, st.pose === 'meditate' ? .5 : st.pose === 'ride' ? .55 : .1 * wd); rig.set('rightUpperLeg', rul, 0, st.pose === 'meditate' ? -.5 : st.pose === 'ride' ? -.55 : -.1 * wd);
  rig.set('leftLowerLeg', lll, 0, 0); rig.set('rightLowerLeg', rll, 0, 0);
  rig.set('leftFoot', -lll * .3 - lul * .3 * w, 0, 0); rig.set('rightFoot', -rll * .3 - rul * .3 * w, 0, 0); // heel strike, then toe-off
  const atk = st.swing > 0 ? Math.sin((1 - st.swing / .3) * Math.PI) : 0;
  if (st.fist && atk > 0) { // a straight punch: the shoulder lifts the arm forward and the elbow straightens as the fist drives out
    const L1 = st.punchSide < 0 ? atk : 0, R1 = st.punchSide < 0 ? 0 : atk;
    rig.set('leftUpperArm', lax - L1 * 1.35, -L1 * .5, la + breathe + L1 * 1.0); rig.set('rightUpperArm', rax - R1 * 1.35, R1 * .5, ra - breathe - R1 * 1.0);
    rig.set('leftLowerArm', 0, lle * (1 - L1) - (1 - L1) * .9 * (st.punchSide > 0 ? 1 : 0), 0); rig.set('rightLowerArm', 0, rle * (1 - R1) + (1 - R1) * .9 * (st.punchSide < 0 ? 1 : 0), 0);
  } else {
  const rch = st.reach || 0, ru = st.reachUp || 0; // reach: the hand goes to the handle, the fruit, the item
  rig.set('leftUpperArm', lax, 0, la + breathe); rig.set('rightUpperArm', rax * (1 - rch) - atk * 1.6 - rch * (1.25 + ru), atk * .4 + rch * .3, ra - breathe - atk * .6 - rch * .95);
  rig.set('leftLowerArm', 0, lle, 0); rig.set('rightLowerArm', 0, (rle + atk * .4) * (1 - rch * .85), 0); }
  // relaxed, gently curled fingers (fists for martial artists)
  const curl = st.fist ? 1.3 : .35;
  // Fingers only flex toward the palm. In T-pose the palms face down, and the arm is lowered with a negative Z turn on the
  // left side, so the left fingers also curl with negative Z and the right ones with positive Z. Each joint bends a little
  // more than the one before it (MCP < PIP), the little finger curls most, the index least, like a relaxed human hand.
  const FK = { Index: .8, Middle: .95, Ring: 1.05, Little: 1.15 };
  for (const f of ['Index', 'Middle', 'Ring', 'Little']) { const c = curl * FK[f];
    rig.set('left' + f + 'Proximal', 0, 0, -c * .8); rig.set('right' + f + 'Proximal', 0, 0, c * .8);
    rig.set('left' + f + 'Intermediate', 0, 0, -c); rig.set('right' + f + 'Intermediate', 0, 0, c);
    rig.set('left' + f + 'Distal', 0, 0, -c * .6); rig.set('right' + f + 'Distal', 0, 0, c * .6); }
  rig.set('leftThumbProximal', 0, -.3, 0); rig.set('rightThumbProximal', 0, .3, 0);
  if (st.art) artPose(rig, st, t);
  return sw2;
}

// Player
const player = new THREE.Group(); scene.add(player);
let pv = null;   // {vrm, rig, holder, modelHeight, extras}
let PAF = null;  // the player's age form (ageForm) this frame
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
  if (R.halo) { const h = new THREE.Mesh(new THREE.TorusGeometry(.12, .006, 8, 40), new THREE.MeshBasicMaterial({ color: elemColor })); h.position.set(0, .25, -.02); h.rotation.x = Math.PI / 2 - .2; head.add(h); extras.push(h); h.userData.halo = true; }
  const weapon = mountWeapon(rig, elemColor); if (weapon) extras.push(weapon);
  return { extras, weapon };
}
function makeWeapon(id, elemColor = 0x9fd0ff) {
  const W = WEAPONS[id]; if (!W) return null; let weapon = null; const strong = W.pow >= 1.25;
  if (W.kind === 'staff') { weapon = new THREE.Group(); const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.014, .018, 1.5, 8), strong ? std({ map: TEX.bark, color: 0x9a8a6a }) : MAT.darkwood); weapon.add(shaft);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(strong ? .06 : .04, 16, 12), std({ color: 0x9f8fff, emissive: 0x6a5aff, emissiveIntensity: strong ? 2.5 : 1.2 })); orb.position.y = .8; weapon.add(orb);
    if (strong) for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.TorusGeometry(.07, .006, 6, 16, 2), MAT.brass); p.position.y = .78; p.rotation.y = i * 2.1; weapon.add(p); } }
  if (W.kind === 'sword') { weapon = new THREE.Group(); const bs = new THREE.Shape(); const L2 = strong ? .82 : .72; bs.moveTo(-.022, 0); bs.lineTo(.022, 0); bs.lineTo(.018, L2); bs.lineTo(0, L2 + .08); bs.lineTo(-.018, L2); bs.lineTo(-.022, 0);
    const bm = W.wood ? std({ map: TEX.wood, color: 0xc0a070, roughness: .8 }) : id === 'rusty_sword' ? std({ color: 0x8a6a50, metalness: .6, roughness: .7 }) : std({ color: 0xe8edf5, metalness: 1, roughness: .2 });
    const blade = new THREE.Mesh(new THREE.ExtrudeGeometry(bs, { depth: W.wood ? .014 : .006, bevelEnabled: true, bevelSize: .004, bevelThickness: .003, bevelSegments: 1 }), bm); blade.position.set(0, .06, -.003); weapon.add(blade);
    const guard = new THREE.Mesh(rbox(.16, .02, .03, .008), W.wood ? MAT.darkwood : MAT.brass); guard.position.set(0, .06, 0); weapon.add(guard);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(.013, .013, .14, 8), std({ color: 0x3a2014 })); grip.position.y = -.02; weapon.add(grip);
    const pommel = new THREE.Mesh(new THREE.SphereGeometry(.018, 10, 8), W.wood ? MAT.darkwood : MAT.brass); pommel.position.y = -.1; weapon.add(pommel); }
  if (W.kind === 'spear') { weapon = new THREE.Group(); const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.016, .018, 1.9, 8), std({ map: TEX.wood, color: 0xb08a5a, roughness: .8 })); shaft.position.y = .35; weapon.add(shaft);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(.032, .22, 4), strong ? std({ color: 0xe0e6ee, metalness: 1, roughness: .25 }) : std({ color: 0x8a6a40, roughness: .7 })); tip.position.y = 1.41; weapon.add(tip);
    const bind = new THREE.Mesh(new THREE.CylinderGeometry(.021, .021, .06, 8), std({ color: 0x3a2014 })); bind.position.y = 1.28; weapon.add(bind); }
  if (W.kind === 'bow') { weapon = new THREE.Group(); const arc = .62; const limb = new THREE.Mesh(new THREE.TorusGeometry(arc, .014, 6, 24, 1.5), std({ map: TEX.wood, color: strong ? 0x7a4a2a : 0xa07a4a, roughness: .7 })); limb.rotation.z = Math.PI - .75; limb.position.x = arc * .73; weapon.add(limb);
    const a = 1.5 / 2, h = Math.sin(a) * arc; const str = new THREE.Mesh(new THREE.CylinderGeometry(.002, .002, h * 2, 4), std({ color: 0xeeeadc })); str.position.x = arc * .73 - Math.cos(a) * arc; weapon.add(str);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .1, 8), std({ color: 0x3a2014 })); grip.position.x = arc * .73 - arc; weapon.add(grip); weapon.children.forEach(c => c.position.x -= arc * .73 - arc); }
  if (W.kind === 'focus') { weapon = new THREE.Mesh(new THREE.IcosahedronGeometry(strong ? .055 : .04, 1), std({ color: elemColor, emissive: elemColor, emissiveIntensity: strong ? 2.8 : 1.4 })); weapon.userData.float = true; }
  if (W.kind === 'dagger') { weapon = makeWeapon('iron_sword'); weapon.scale.setScalar(.45); }
  if (W.kind === 'wand') { weapon = makeWeapon('apprentice_staff'); weapon.scale.setScalar(.28); }
  if (W.kind === 'fist') { weapon = new THREE.Group();
    const m = std({ color: strong ? 0x8a8f98 : 0xe8dcc0, metalness: strong ? .9 : 0, roughness: strong ? .3 : .9 }); const w = new THREE.Mesh(new THREE.CylinderGeometry(.045, .042, .07, 12, 1, true), m); w.rotation.z = Math.PI / 2; weapon.add(w); }
  return weapon;
}
let drawn = false, drawT = 0;
function mountWeapon(rig, elemColor) {
  const hand = rig.b.rightHand; if (!L.weapon || !hand) return null; const W = WEAPONS[L.weapon], weapon = makeWeapon(L.weapon, elemColor); if (!weapon) return null;
  if (!drawn && W.kind !== 'fist') { // stowed: sword in a scabbard at the left hip, spear, staff and bow across the back, crystal in a belt pouch
    const hips = rig.b.hips, back = rig.b.upperChest || rig.b.chest || rig.b.spine || hips; weapon.userData.float = false;
    if (W.kind === 'sword') { hips.add(weapon); weapon.position.set(.16, .02, .03); weapon.rotation.set(Math.PI + .45, 0, -.12);
      const sc = new THREE.Mesh(new THREE.CylinderGeometry(.03, .022, W.pow >= 1.25 ? .86 : .76, 8), std({ color: 0x3a2418, roughness: .8 })); sc.scale.z = .45; sc.position.y = .5; weapon.add(sc); weapon.children.forEach(c => { if (c !== sc && c.position.y > .05) c.visible = false; }); }
    else if (W.kind === 'focus') { hips.add(weapon); weapon.scale.setScalar(.7); weapon.position.set(-.17, -.02, .06); }
    else { back.add(weapon); weapon.position.set(0, .02, -.16); weapon.rotation.set(0, 0, W.kind === 'bow' ? -.5 : .6); }
    return weapon; }
  hand.add(weapon); weapon.position.set(-.06, -.01, .02);
  if (W.kind === 'staff') { weapon.rotation.set(0, 0, Math.PI / 2); weapon.position.set(-.05, 0, .02); }
  if (W.kind === 'spear') weapon.rotation.set(SWORD_ROT[0], SWORD_ROT[1], SWORD_ROT[2]);
  if (W.kind === 'sword') weapon.rotation.set(SWORD_ROT[0], SWORD_ROT[1], SWORD_ROT[2]);
  if (W.kind === 'bow') { hand.remove(weapon); (rig.b.leftHand || hand).add(weapon); weapon.position.set(.06, 0, .02); weapon.rotation.set(-2.192, -1.124, .626); }
  if (W.kind === 'focus') weapon.position.set(-.1, .02, .06);
  if (W.kind === 'fist') { weapon.position.set(.02, 0, 0); const lw = makeWeapon(L.weapon); if (rig.b.leftHand) { rig.b.leftHand.add(lw); lw.position.set(-.02, 0, 0); weapon.userData.pair = lw; } }
  return weapon;
}
const SWORD_ROT = [-.1, .119, -1.745]; // measured: the blade points forward and a little up from the fist, the way a fighter holds it
function remountWeapon() { if (!pv) return; if (pv.weapon) { if (pv.weapon.userData.pair) pv.weapon.userData.pair.parent.remove(pv.weapon.userData.pair); pv.weapon.parent.remove(pv.weapon); pv.extras = pv.extras.filter(e => e !== pv.weapon); }
  const el = L.elem >= 0 ? ELEMENTS[L.elem][1] : 0x9fd0ff; pv.weapon = mountWeapon(pv.rig, el); if (pv.weapon) pv.extras.push(pv.weapon);
  if (pv.offW) { pv.offW.parent && pv.offW.parent.remove(pv.offW); pv.extras = pv.extras.filter(e => e !== pv.offW); pv.offW = null; }
  if (L.off && WEAPONS[L.off] && pv.rig.b.leftHand) { const o = makeWeapon(L.off, el); if (o) { if (drawn) { pv.rig.b.leftHand.add(o); o.position.set(.06, -.01, .02); if (WEAPONS[L.off].kind === 'dagger') o.rotation.set(SWORD_ROT[0], -SWORD_ROT[1], -SWORD_ROT[2]); if (WEAPONS[L.off].kind === 'wand') o.rotation.set(0, 0, -Math.PI / 2); } else { (pv.rig.b.hips).add(o); o.position.set(-.15, .02, .05); o.rotation.set(Math.PI + .3, 0, .2); } pv.offW = o; pv.extras.push(o); } } }
function drawWeapon() { drawT = 8; if ((!L.weapon && !L.off) || drawn) return; drawn = true; remountWeapon(); }
function sheathe(quiet) { drawT = 0; if (!drawn) return; drawn = false; remountWeapon(); if (!quiet && L.weapon) toast(`You put your ${WEAPONS[L.weapon].name.toLowerCase()} away. Your hands are free.`); }
function equipWeapon(id) {
  L.weapon = id; drawn = false; if (!pv) return;
  if (pv.weapon) { if (pv.weapon.userData.pair) pv.weapon.userData.pair.parent.remove(pv.weapon.userData.pair); pv.weapon.parent.remove(pv.weapon); pv.extras = pv.extras.filter(e => e !== pv.weapon); }
  const el = L.elem >= 0 ? ELEMENTS[L.elem][1] : 0x9fd0ff; pv.weapon = mountWeapon(pv.rig, el); if (pv.weapon) pv.extras.push(pv.weapon);
  toast(id ? `You carry your ${WEAPONS[id].name.toLowerCase()} ${WEAPONS[id].kind === 'sword' ? 'at your hip' : WEAPONS[id].kind === 'fist' ? 'on your hands' : WEAPONS[id].kind === 'focus' ? 'in your belt pouch' : 'on your back'}. Press Attack and you draw it.` : 'You put your weapon away.');
}

let bodyTok = 0;
async function buildPlayerBody() { // two quick calls must not leave two bodies on the player: only the newest build is kept
  const tok = ++bodyTok;
  const look = L.look || 0, R = RACES[L.race], C = CLASSES[L.cls];
  const base = await loadBase(look);
  const vrm = await freshVRM(look);
  if (tok !== bodyTok) { VRMUtils.deepDispose(vrm.scene); return; }
  if (pv) { player.remove(pv.holder); VRMUtils.deepDispose(pv.vrm.scene); pv = null; }
  for (const c of [...player.children]) if (c.userData.body) player.remove(c);
  vrm.humanoid.autoUpdateHumanBones = false;
  const elemColor = L.elem >= 0 ? ELEMENTS[L.elem][1] : 0x9fd0ff;
  const holder = new THREE.Group(); holder.userData.body = true; holder.add(vrm.scene); player.add(holder);
  const rig = new Rig(vrm.scene, humanBoneNames(vrm));
  const ex = attachExtras(rig, R, C, elemColor);
  if (L.race === 2 && !BLOODLINES[L.beast]) { L.beast = rollBloodline(Math.random()); L.bornBeast = Math.random() < .25; if (L.beast === 'dragon') L.dragonKind = ['storm', 'fire', 'frost'][Math.floor(Math.random() * 3)]; const B = BLOODLINES[L.beast];
    setTimeout(() => toast(`You are of the ${B.rank === 1 ? DRAGON_KINDS[L.dragonKind].title : B.title} bloodline (rank ${B.rank} of 5${B.rank === 1 ? ', the blood of the Dragon King' : ''}). ${L.bornBeast ? `You were born in beast shape; you can take human shape at level ${B.formLv}.` : `At level ${B.formLv} you can take ${B.title.toLowerCase()} form.`}`), 4500); }
  const RL = raceLook({ root: vrm.scene, rig, race: L.race, seed: fhash(L.name || 'me'), beast: L.beast, elem: elemColor, female: look === 1, beard: look !== 1, robe: 0x6f9a78, cape: 0x2e4a3a, hair: 0x8a4a22 });
  const aura = new THREE.Mesh(new THREE.SphereGeometry(.7, 24, 16), new THREE.MeshBasicMaterial({ color: C.magic ? 0x9a8aff : 0xffc860, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  aura.position.y = .85; aura.scale.y = 1.4; holder.add(aura);
  if (rig.b.leftHand) rig.b.leftHand.add(torchFlame);
  torchFlame.position.set(.06, .02, .02);
  pv = { vrm, rig, holder, modelHeight: base.height, aura, ...ex, st: { phase: 0 }, blinkT: 2, raceParts: RL };
  pv.body = measureBody(); applyOutfit();
  if (FORM) setForm(false, true); if (L.race === 2 && (L.form === 'beast' || (L.bornBeast && L.level < (BLOODLINES[L.beast] || {}).formLv))) setForm(true, true);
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
  ['Wen', 'the tailor', [-5.5, 9.7], [-15.2, -21], 1, [[/HAIR/i, 0x2a2a3a], [/Tops/i, 0xe0607a], [/Bottoms/i, 0x3a2a4a]], 1.6, false],
  ['Hessa', 'guild receptionist', [-400, -2.4], [16.5, -21.5], 1, [[/HAIR/i, 0x8a3a2a], [/Tops/i, 0x7a6650], [/Bottoms/i, 0x3a3028]], 1.68, false],
  ['Kaelen', 'sect envoy', [6.6, -7.2], [16.5, -21.5], 0, [[/^hair/i, 0x203050], [/^huku|wear/i, 0x6a96e8]], 1.82, false],
  ['Tomo', 'a village child', [-3, -10], [-13, 10.5], 0, [[/^hair/i, 0xffb070], [/^huku|wear/i, 0xffb070]], 1.0, false],
];
const DIALOGUE = {
  'Granny Lio': () => [
    { line: `Ah, little ${L.name}! You grow taller every day. Have you eaten?`, opts: [['How do I become strong?', 1], ['Tell me about this world.', 2], ['How do I earn money?', 4], ['Goodbye, Granny.']] },
    { line: "Strength doesn't come with age, child. Old Pell down the road is seventy and can't lift a bucket. Train at the dummies, meditate at the stone, and your level will rise.", opts: [["I'll go train now.", -1, () => gainXp(10, "Granny's advice")]] },
    { line: "This is the Azure Cradle, under the first of nine skies. North lies Whisperpine Forest. Beyond it to the east, Mistveil Lake. Don't go near the spirit foxes until you're stronger!", opts: [["What's beyond the lake?", 3], ['Thank you.']] },
    { line: 'The Emberstone Hills, the old Hollowcrown Ruins, and Skyreach Peak where the sect lives. Only those who pass the Ascension Trial see the second sky.', opts: [['One day I will.']] },
    { line: 'The Lantern Road Guild, the stone hall on the west side of the square, pays for honest jobs. Wen sells clothes at the red stall, and your closet is by your bed.', opts: [['Thank you, Granny.']] },
  ],
  'Elder Varn': () => [
    { line: `You walk the ${REALMS[realmIdx(L.level)].name} realm, level ${L.level}. Do you wish to know about the path?`, opts: [['What are the realms?', 1], ['How do breakthroughs work?', 2], ['Is there a house for sale?', 3], ['Any trouble in the village?', 4], ['Not now, Elder.']] },
    { line: 'Fifteen realms are known. The first five are Forged Body, First Breath, Rising Wind, Twin Path and Open Sky. Each realm adds years to your life. Without cultivation, a body withers at its natural age.', opts: [['I understand.', -1, () => gainXp(15, "the Elder's teaching")]] },
    { line: 'When you reach the peak of a realm, sit at the meditation stone and push through. If you fail, you lose some progress, but never your life.', opts: [['Thank you, Elder.']] },
    L.house ? { line: 'You already own the east cottage. Keep it tidy.', opts: [['I will.']] } : { line: `The east cottage stands empty, the one with the sign by the door. 800 coins and it is yours for this whole life. You have ${L.coins}.`, opts: L.coins >= 800 ? [['Buy it (800 coins)', -1, () => { L.coins -= 800; L.house = true; drawCottageSign(); banner('Your own home'); toast('The Elder hands you an iron key. The east cottage is yours: a bed, a closet and a storage chest.'); }], ['Not yet.']] : [['I will save up.']] },
    { line: "Goblins. They nest in Hollowroot Warren under the dead giant tree, west of the forest path. They've been stealing grain. The Lantern Road Guild pays for every one you put down. Don't go in below level 3.", opts: [['I will deal with them.', -1, () => gainXp(5, 'news of the goblins')]] },
  ],
  'Brakka': () => [
    { line: `A ${CLASSES[L.cls].name}, eh? Tools, lessons, and I'll make your weapon sing if you bring me ore and coin.`, opts: [['Show me your wares', -1, smithShop], ['Where do I find ore?', 1], ['Later.']] },
    { line: 'Copper sits in the red rocks of the Emberstone Hills, west of here. Iron and starsilver are deeper, in the goblin caves. Buy a pickaxe and let me teach you to swing it.', opts: [['Thanks.']] },
  ],
  'Mira': () => [{ line: 'Herbs, pills, salves! The forest is full of medicine, if you know which plants to pick. Careful with red-capped mushrooms: they bite back.', opts: [['Show me your shop', -1, herbShop], ['What grows around here?', 1], ['Just looking.']] },
    { line: 'Dewleaf by the forest path, moonpetal on the lake shore after dark, emberroot and red soil in the Emberstone Hills, silverfern deep among the pines. Berries and brown caps are good to eat. Foxglove and red caps are poison.', opts: [['Thank you, Mira.']] }],
  'Wen': () => [{ line: L.outfit === 'festival' ? 'Oh, my silks look lovely on you!' : 'Threadwell clothes, stitched by hand. Anything you buy, I send to your closet at home.', opts: [['Show me the clothes', -1, tailorShop], ['Not today.']] }],
  'Hessa': () => [{ line: L.guild ? `Welcome back, ${RANKS[L.guild.rank].name}-rank ${L.name}. The board has fresh notices every morning.` : 'The Lantern Road Guild takes anyone willing to work, even little ones for errands. Register here for a guild card. Then bring me notices from the board, or pick a job I offer you.', opts: [['Reception desk', -1, reception], ['How do ranks work?', 1], ['Goodbye.']] },
    { line: 'Copper, Iron, Silver, Gold, Jade. Finish jobs and grow stronger, and I stamp a better badge. Higher ranks get the goblin bounties and the Warren clearing.', opts: [['Understood.']] }],
  'Kaelen': () => L.sect || L.menial ? [{ line: `${SECT_RANKS[srank()].name} ${L.name}. The Mission Pavilion has work, and the sect rewards effort with merit. You have earned ${L.meritTotal || 0} merit for the sect.`, opts: [['Show me sect missions', -1, () => openBoard('sect')], ['Merit exchange', -1, meritShop], ...sectTalk(), ['Farewell.']] }]
    : L.level >= 10 ? [{ line: 'Your spirit veins have opened. The Azure Pine Sect on Skyreach Peak would take you as an outer disciple. Will you join?', opts: [['I will join the sect.', -1, () => { L.sect = true; L.srank = 1; giveRobe('sect'); banner('Azure Pine Sect'); toast('You are now an outer disciple of the Azure Pine Sect. Sect missions pay merit.'); }], ['Not yet.']] }]
    : [{ line: `I look for children whose spirit veins have awakened. You are level ${L.level}. Reach level 10, the First Breath realm, and I will test you.`, opts: [...(L.level >= 5 && L.age >= 10 ? [['Let me serve as a menial disciple until then.', -1, () => { L.menial = true; L.srank = 0; giveRobe('sect_menial'); banner('Menial disciple'); toast('Kaelen hands you a grey tunic. "Chores first. Merit earned now counts toward your rise."'); }]] : []), ['What does the sect offer?', 1], ['I will train.']] }, { line: 'Teaching, manuals, robes, and the road up Skyreach Peak. Disciples earn merit from sect missions, not coins.', opts: [['I understand.']] }],
  'Tomo': () => [{ line: L.age < 12 ? 'Race you to the training yard! Last one there is a slime!' : "We're not kids anymore, huh? I'm going to join the Skyreach Sect one day.", opts: [["You're on!", -1, () => gainXp(5, 'playing with Tomo')], ['Maybe later.']] }],
};
function spawnNPCs() {
  for (const [name, role, work, home, look, rules, h, old] of NPCDEF) {
    const { holder, rig } = makeNPC(BASE[look], rules, h);
    holder.position.set(work[0], 0, work[1]);
    const n = { name, role, g: holder, rig, work: new THREE.Vector3(work[0], 0, work[1]), home: new THREE.Vector3(home[0], 0, home[1]), talk: DIALOGUE[name], st: { phase: rnd() * 6 }, old, child: name === 'Tomo' };
    registerNPC(n, NPC_EXTRA_INFO[name] || {});
  }
  for (const d of EXTRA_NPCS) { const { holder, rig } = makeNPC(BASE[d.look], d.rules, d.h); holder.position.set(d.route[0][0], 0, d.route[0][1]);
    const n = { name: d.name, role: d.role, g: holder, rig, route: d.route.map(([x, z]) => new THREE.Vector3(x, 0, z)), ri: 0, wait: 0, work: new THREE.Vector3(d.route[0][0], 0, d.route[0][1]), home: new THREE.Vector3(d.home[0], 0, d.home[1]), talk: () => roleTalk(n), st: { phase: rnd() * 6 }, old: d.old };
    if (d.prop) addProp(n, d.prop); registerNPC(n, d); }
  spawnVillageNPCs();
}
function registerNPC(n, d) {
  Object.assign(n, { kind: 'npc', lv: d.lv || 3, hp: 0, max: 0, dead: 0, grade: d.guard ? 'Village guard' : 'Villager', guard: !!d.guard, teach: d.teach, house: d.house, nightOwl: !!d.guard, info: d });
  n.max = n.hp = 40 + n.lv * (n.guard ? 25 : 10); npcs.push(n);
  hint(n.g.position, 2.3, () => n.dead > 0 ? '' : asleep(n) ? `${n.name} is asleep` : `E: Talk to ${n.name}`, () => { if (n.dead > 0) return; if (asleep(n)) toast(`${n.name} is sleeping. Come back in the morning.`); else openDialog(n); });
}
const asleep = n => L && !n.nightOwl && (L.hour < 6 || L.hour > 21.5) && n.g.position.distanceTo(n.home) < .8;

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
    foxes.push({ kind: 'fox', name: 'Spirit fox', grade: 'Common beast', g, m, mixer, acts, cur: 'idle', home: new THREE.Vector3(x, 0, z), lv, hp: 30 + lv * 15, max: 30 + lv * 15, cd: 0, dead: 0 });
  }
}
function foxAct(f, name) { if (f.cur === name) return; f.acts[name].reset().fadeIn(.2).play(); f.acts[f.cur].fadeOut(.2); f.cur = name; }


// ================= GUILD, SECT, SHOPS, MATERIALS, PLANTS, DUNGEON =================
// ---- generic panel (shops, closet, quest boards, bag) ----
let panel = null;
function openPanel(title, render) { panel = { title, render, at: pos.clone() }; renderPanel(); $('panel').style.display = 'block'; if (document.pointerLockElement) document.exitPointerLock(); }
function closePanel() { panel = null; $('panel').style.display = 'none'; }
function renderPanel() {
  if (!panel) return; const { head, rows } = panel.render(); panel.rows = rows;
  $('pTitle').textContent = panel.title; $('pHead').innerHTML = head || '';
  $('pRows').innerHTML = rows.length ? rows.map((r, i) => `<div class="prow"><div class="pt"><b${r.col ? ` style="color:${r.col}"` : ''}>${esc(r.label)}</b>${r.sub ? `<div class="small">${r.sub}</div>` : ''}</div>${r.btn ? `<button data-i="${i}"${r.off ? ' disabled' : ''}>${esc(r.btn)}</button>` : ''}</div>`).join('') : '<div class="small" style="padding:8px 0">Nothing here yet.</div>';
}
$('pRows').onclick = e => { const i = e.target.dataset.i; if (i === undefined || !panel) return; const r = panel.rows[+i]; if (!r || r.off) return; r.act(); if (L) save(); renderPanel(); };
$('pClose').onclick = closePanel;

// ---- items ----
const count = k => L.inv[k] || 0;
function give(k, n = 1, quiet) { L.inv[k] = count(k) + n; if (!quiet) toast(`+${n} ${ITEMS[k].name}`); }
function take(k, n = 1) { L.inv[k] = count(k) - n; if (L.inv[k] <= 0) delete L.inv[k]; }
const costText = c => Object.entries(c).map(([k, n]) => `${n} ${ITEMS[k].name}`).join(' + ');
const canPay = c => Object.entries(c).every(([k, n]) => count(k) >= n);
function sellRows(filter) {
  return Object.keys(L.inv).filter(k => ITEMS[k] && ITEMS[k].price && filter(k)).map(k => { const n = count(k), p = ITEMS[k].price;
    return { label: `${ITEMS[k].name} ×${n}`, col: TIERCOL[ITEMS[k].tier], sub: `${ITEMS[k].tier} · sells for ${p} coins each`, btn: `Sell all (${n * p})`, act: () => { L.coins += n * p; take(k, n); toast(`Sold ${n} ${ITEMS[k].name} for ${n * p} coins.`); } }; });
}
function usePill(k) {
  if (CORE_XP[k]) return absorbCore(k);
  if (k.startsWith('d_') || ['spirit_rice', 'spirit_meat', 'wine', 'lotus_seed', 'ember_peach'].includes(k)) return eatFood(k);
  take(k, 1);
  if (k === 'healpill') { L.hp = maxHp(L); toast('Warmth spreads through you. Health restored.'); }
  if (k === 'spiritpill') gainXp(40 + L.level * 15, 'a spirit-gathering pill');
  if (ITEMS[k] && ITEMS[k].fruit) { L.energy = Math.min(100, L.energy + 20); L.hp = Math.min(maxHp(L), L.hp + 5); toast(`${ITEMS[k].name}: crisp and sweet. +20 energy.`); }
  if (k === 'berries') { L.energy = Math.min(100, L.energy + 25); toast('Sweet and juicy. +25 energy.'); }
  if (k === 'browncap') { L.energy = Math.min(100, L.energy + 15); L.hp = Math.min(maxHp(L), L.hp + 10); toast('A nutty, earthy taste. +15 energy.'); }
  // diet marks a people (Samba's lore notes): beastkin thrive on meat, elves barely touch it, dwarves have iron stomachs
  if (k === 'meat') { const g = [20, 6, 40, 25, 12][L.race], hp = [5, 0, 15, 8, 3][L.race]; L.energy = Math.min(100, L.energy + g); L.hp = Math.min(maxHp(L), L.hp + hp);
    toast(L.race === 2 ? `You tear into the raw meat. Your beast blood loves it. +${g} energy, +${hp} health.` : L.race === 1 ? `Elves seldom eat flesh. You force a little down. +${g} energy.` : L.race === 3 ? `Raw? A dwarf's stomach can handle anything. +${g} energy.` : L.race === 4 ? `Spiritborn need little food. +${g} energy.` : `Tough and raw, but it fills you. +${g} energy.`);
    if (L.race === 0 && Math.random() < .2) damage(6, 'bad raw meat', 'poison'); }
  if (k === 'berries' && L.race === 1) { L.energy = Math.min(100, L.energy + 15); L.hp = Math.min(maxHp(L), L.hp + 8); toast('Forest fruit suits elves best: +15 more energy.'); }
  if (k === 'redcap') { toast('Your stomach twists. That mushroom was poisonous!'); damage(25, 'a poisonous mushroom', 'poison'); }
}

// ---- quests (Lantern Road Guild board and the Azure Pine Sect pavilion) ----
const DELIVER_TO = ['Elder Varn', 'Brakka', 'Mira', 'Granny Lio'];
const questDef = id => QUESTS.find(q => q.id === id) || bDef(id) || { id, type: 'gone', need: 1, title: 'Finished contract', board: 'none' };
const qProgress = a => { const q = questDef(a.id); if (q.type === 'bounty') return q.B.done ? 1 : 0; if (q.type === 'gone') return 1; if (q.type === 'trial') return L.trial ? 1 : 0; return q.type === 'gather' ? Math.min(q.need, count(q.target)) : a.have; };
const qDone = a => qProgress(a) >= questDef(a.id).need;
const qTitle = (q, a) => q.type === 'deliver' ? `${q.title} to ${a ? a.to : DELIVER_TO[L.day % 4]}` : q.title;
const reward = q => [q.coins ? `${q.coins} coins` : '', q.merit ? `${q.merit} merit` : '', `${q.xp} XP`].filter(Boolean).join(', ');
// ---- the mission tracker: what to do, where to go (an arrow and a light beam at the place), hide or show it any time ----
const QPLACE = { fox: ['Whisperpine Forest, south of the village', 10, 70], goblin: ['Hollowroot Warren, the cave in the forest', WARREN.x, WARREN.z], iron: ['Hollowroot Warren', WARREN.x, WARREN.z], clear: ['Hollowroot Warren', WARREN.x, WARREN.z],
  copper: ['the red rocks of the Emberstone Hills, west', -44, -8], emberroot: ['the Emberstone Hills, west', -46, -6], dewleaf: ['beside the forest path, south', 0, 50], moonpetal: ['the shore of Mistveil Lake (they open at night)', 60, 52], berries: ['the berry bushes around the village and forest', -27, -14] };
let trackIdx = 0, trackHidden = localStorage.getItem('ninefold.trackHidden') === '1';
const beam = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 60, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: .28, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); beam.visible = false; scene.add(beam);
function questGoal(a) { const q = questDef(a.id), done = qDone(a); if (q.type === 'bounty') return bGoal(q.B); if (q.type === 'gone') return { what: 'Finished.', where: '', x: pos.x, z: pos.z };
  if (q.type === 'trial') { if (done) { let m = null, bd = 1e9; for (const s of MED_SPOTS) { const d = Math.hypot(s.x - pos.x, s.z - pos.z); if (d < bd && L.level >= s.lv) { bd = d; m = s; } } return { what: 'Trial won. Meditate at a stone to face the tribulation.', where: m ? m.name : '', x: m ? m.x : 0, z: m ? m.z : 0 }; }
    const f = trialFoe(); return f ? { what: `Defeat ${f.name.toLowerCase()} (level ${f.lv}${f.tier ? ', camp chief' : ''}).`, where: f.camp ? `${f.camp.kind} camp` : '', x: f.g.position.x, z: f.g.position.z } : { what: 'No worthy foe is near. Explore the wilds.', where: '', x: pos.x, z: pos.z }; }
  if (done) { if (q.board === 'guild') return { what: 'Report to the reception desk inside the guild hall.', where: 'the guild hall', x: -19.3, z: 1 };
    const k = npcs.find(n => n.name === 'Kaelen'); return { what: 'Report to Kaelen at the sect.', where: 'Kaelen', x: k ? k.g.position.x : 0, z: k ? k.g.position.z : 0 }; }
  if (q.type === 'deliver') { const n = npcs.find(n => n.name === a.to); return { what: `Talk to ${a.to} to hand over the parcel.`, where: a.to, x: n ? n.g.position.x : 0, z: n ? n.g.position.z : 0 }; }
  const P = QPLACE[q.target || q.type] || ['', 0, 0]; let x = P[1], z = P[2];
  if (q.type === 'gather') { let bd = 1e9; for (const f of [...FORAGE, ...NODES]) { const k = f.kind || f.type || (f.it && f.item); if (k !== q.target || !f.g || !f.g.visible) continue; const d = Math.hypot(f.g.position.x - pos.x, f.g.position.z - pos.z); if (d < bd && Math.abs(f.g.position.x) < 350) { bd = d; x = f.g.position.x; z = f.g.position.z; } } }
  const verb = q.type === 'hunt' ? `Defeat ${q.need - qProgress(a)} more` : q.type === 'gather' ? `Collect ${q.need - qProgress(a)} more` : 'Reach the deepest chamber and defeat Gnarltooth';
  return { what: `${verb}${q.type === 'clear' ? '' : ' ' + (q.target === 'fox' ? 'spirit foxes' : q.target === 'goblin' ? 'goblins' : (ITEMS[q.target] ? ITEMS[q.target].name : q.target))}.`, where: P[0], x, z }; }
function updateTracker() { const el = $('qtrack'); if (!L || phase !== 'play' || !L.quests.length || anyOverlay()) { el.style.display = 'none'; beam.visible = false; return; }
  el.style.display = 'block'; trackIdx %= L.quests.length; const a = L.quests[trackIdx], q = questDef(a.id), G = questGoal(a);
  if (trackHidden) { el.className = 'hid'; el.innerHTML = `<button data-q="show">📜 Mission</button>`; beam.visible = false; return; }
  const inside = Math.abs(pos.x) > 350, dx = G.x - pos.x, dz = G.z - pos.z, d = Math.hypot(dx, dz), ang = Math.atan2(dx, dz) - yaw; // 0 = straight ahead
  el.className = ''; el.innerHTML = `<div class="qt"><b>${esc(qTitle(q, a))}</b><span>${qDone(a) ? '✔' : qProgress(a) + '/' + q.need}</span></div><div class="qw">${esc(G.what)}</div>
    ${inside ? '<div class="qd">You are inside. Go outside to follow the arrow.</div>' : d < 6 ? '<div class="qd">You are here.</div>' : `<div class="qd"><i style="transform:rotate(${(-ang * 180 / Math.PI).toFixed(0)}deg)">▲</i> ${Math.round(d)} m${G.where ? ' · ' + esc(G.where) : ''}</div>`}
    <div class="qb">${L.quests.length > 1 ? `<button data-q="next">Next mission (${trackIdx + 1}/${L.quests.length})</button>` : ''}<button data-q="hide">Hide</button></div>`;
  beam.visible = !inside && d > 6; if (beam.visible) beam.position.set(G.x, groundY(G.x, G.z) + 30, G.z); }
$('qtrack').addEventListener('pointerdown', e => { const k = e.target.dataset && e.target.dataset.q; if (!k) return; e.preventDefault(); e.stopPropagation();
  if (k === 'hide') { trackHidden = true; toast('Mission hidden. Tap "Mission" at the top to see it again.'); } if (k === 'show') trackHidden = false; if (k === 'next') trackIdx++; localStorage.setItem('ninefold.trackHidden', trackHidden ? '1' : '0'); updateTracker(); });
function accept(q) {
  if (q.board === 'guild' && !L.guild) { L.guild = { rank: 0, jobs: 0 }; toast('You sign the guild ledger. You are now a Copper-rank adventurer.'); }
  const a = { id: q.id, have: 0 }; if (q.type === 'deliver') { a.to = DELIVER_TO[L.day % 4]; give('parcel', 1, true); toast(`You take a sealed parcel for ${a.to}.`); }
  L.quests.push(a); trackIdx = L.quests.length - 1; trackHidden = false; toast(`Job accepted: ${qTitle(q, a)}. Follow the arrow at the top of the screen.`);
}
function abandon(a) { L.quests = L.quests.filter(x => x !== a); if (questDef(a.id).type === 'deliver' && count('parcel')) take('parcel'); toast('You tear the notice and pin it back on the board.'); }
function completeQuest(a) {
  const q = questDef(a.id);
  if (q.type === 'gather') take(q.target, q.need);
  L.quests = L.quests.filter(x => x !== a); (L.doneDay ||= {})[q.id] = L.day;
  if (q.coins) L.coins += q.coins; if (q.merit) { L.merit += q.merit; L.meritTotal = (L.meritTotal || 0) + q.merit; } deed(4 + (q.rank || 0) * 2, `finished the job "${q.title}"`);
  gainXp(Math.round(q.xp * (q.board === 'sect' && L.outfit === 'sect' ? 1.1 : 1)), q.title);
  toast(`Reward collected: ${reward(q)}.`);
  if (q.board === 'guild') { L.guild.jobs++; const nx = RANKS[L.guild.rank + 1];
    if (nx && L.guild.jobs >= nx.jobs && L.level >= nx.lv) { L.guild.rank++; banner(`${nx.name} rank adventurer`); toast(`The clerk stamps your guild badge. You are now ${nx.name} rank: harder, better-paid jobs are open.`); } }
}
function questKill(kind) {
  for (const a of L.quests) { const q = questDef(a.id); if ((q.type === 'hunt' && (q.target === kind || (kind === 'boss' && q.target === 'goblin'))) || (q.type === 'clear' && kind === 'boss')) {
    if (a.have < q.need) { a.have++; if (a.have >= q.need) toast(`Job done: ${q.title}. Report it at the ${q.board === 'guild' ? 'guild reception desk' : 'sect pavilion (talk to Kaelen)'}.`); } } }
}
function openBoard(kind) {
  openPanel(kind === 'guild' ? 'Lantern Road Guild · Quest board' : 'Azure Pine Sect · Mission Pavilion', () => {
    const rank = L.guild ? L.guild.rank : 0, rows = [];
    for (const a of L.quests) { const q = questDef(a.id); if (q.board !== kind) continue; const done = qDone(a);
      rows.push({ label: '▶ ' + qTitle(q, a), col: done ? '#7ee08a' : '#f1c86a', sub: `${esc(q.text)} Progress ${qProgress(a)}/${q.need}. Reward: ${reward(q)}.`, btn: done ? 'Collect reward' : 'Give up', act: () => done ? completeQuest(a) : abandon(a) }); }
    for (const q of QUESTS) { if (q.board !== kind || L.quests.some(a => a.id === q.id)) continue;
      const today = L.doneDay && L.doneDay[q.id] === L.day, locked = kind === 'guild' && q.rank > rank, full = L.quests.length >= 4;
      rows.push({ label: qTitle(q), sub: `${kind === 'guild' ? `<b>${RANKS[q.rank].name}</b> · ` : ''}${esc(q.text)} Reward: ${reward(q)}.${locked ? ` <i>Needs ${RANKS[q.rank].name} rank.</i>` : ''}${today ? ' <i>Done today; a new notice goes up tomorrow.</i>' : ''}${full && !locked && !today ? ' <i>You already carry 4 jobs.</i>' : ''}`,
        btn: 'Accept', off: locked || today || full, act: () => accept(q) }); }
    let head;
    if (kind === 'guild') { const nx = L.guild && RANKS[L.guild.rank + 1];
      head = L.guild ? `<div>Rank <b>${RANKS[L.guild.rank].name}</b> · ${L.guild.jobs} jobs done${nx ? ` · ${nx.name} rank needs ${nx.jobs} jobs and level ${nx.lv}` : ''}</div>` : '<div>Not registered yet. Accepting a job signs you into the guild ledger.</div>';
      head += '<div>Gather jobs: bring the items in your bag. Hunt jobs: defeat the beasts after accepting.</div>'; }
    else head = `<div>Merit <b>${L.merit}</b>. Sect missions pay merit, spent at Kaelen's merit exchange.</div>`;
    return { head, rows };
  });
}

// ---- shops ----
const WEAPON_WORD = { Staff: 'staff', Sword: 'sword', Fists: 'gauntlets', Element: 'focus crystal' };
function tailorShop() {
  openPanel('Threadwell tailor', () => ({ head: `<div>You have <b>${L.coins}</b> coins. Clothes you buy are sent to the closet in your home.</div>`,
    rows: Object.entries(OUTFITS).filter(([k, o]) => o.price).map(([k, o]) => { const own = L.wardrobe.includes(k);
      return { label: o.name, sub: `${o.price} coins · ${o.note}`, btn: own ? 'Owned' : 'Buy', off: own || L.coins < o.price, act: () => { L.coins -= o.price; L.wardrobe.push(k); toast(`You bought the ${o.name}. It is waiting in your closet at home.`); } }; }) }));
}
function openCloset() {
  openPanel('Your closet', () => ({ head: '<div>Choose what to wear. New clothes come from the Threadwell tailor on the market square.</div>',
    rows: L.wardrobe.map(k => ({ label: OUTFITS[k].name, sub: OUTFITS[k].note, btn: L.outfit === k ? 'Wearing' : 'Wear', off: L.outfit === k, act: () => { L.outfit = k; applyOutfit(); toast(`You change into your ${OUTFITS[k].name.toLowerCase()}.`); } })) }));
}
function smithShop() {
  openPanel("Brakka's smithy", () => { const rows = [], g = L.gear || 0; const w = L.weapon ? WEAPONS[L.weapon].name.toLowerCase() : 'weapon';
    const buy = (label, sub, price0, owned, act) => { const price = Math.round(price0 * priceMul()); rows.push({ label, sub: `${price} coins · ${sub}`, btn: owned ? 'Owned' : 'Buy', off: owned || L.coins < price, act: () => { L.coins -= price; act(); } }); };
    buy('Pickaxe', 'breaks ore rocks', 40, L.tools.pickaxe, () => { L.tools.pickaxe = 1; toast('You buy a sturdy iron pickaxe.'); });
    buy('Sickle', 'cuts herbs without killing the plant', 25, L.tools.sickle, () => { L.tools.sickle = 1; toast('You buy a small curved sickle.'); });
    for (const id of ['practice_sword', 'iron_sword', 'iron_dagger', 'wooden_spear', 'iron_spear', 'hunting_bow', 'longbow', 'wraps', 'gauntlets']) { const W = WEAPONS[id], own = L.weapons.includes(id); rows.push({ label: W.name, sub: `${W.price} coins · ${W.kind} weapon, power ×${W.pow}${suits(L.cls, W.kind) ? ' · suits your path' : ''}`, btn: own ? 'Owned' : 'Buy', off: own || L.coins < W.price, act: () => { L.coins -= W.price; L.weapons.push(id); if (!L.weapon) equipWeapon(id); toast(`You buy the ${W.name}.${L.weapon === id ? ' You hold it now.' : ' Equip it from your bag.'}`); } }); }
    buy('Mining lesson', 'learn to find the seam in a rock', 30, L.skills.mining, () => { L.skills.mining = 1; gainXp(20, 'a mining lesson'); toast('Brakka shows you where to strike. You can now mine ore.'); });
    if (g < 5) { const u0 = UPG[g + 1], half = L.fate && L.fate.secret === 3, u1 = half ? { coins: Math.ceil(u0.coins / 2), ore: Object.fromEntries(Object.entries(u0.ore).map(([k, n]) => [k, Math.ceil(n / 2)])) } : u0, dw = L.race === 3, u = dw ? { coins: Math.ceil(u1.coins * .6 * priceMul()), ore: Object.fromEntries(Object.entries(u1.ore).map(([k, n]) => [k, Math.max(1, n - 1)])) } : { coins: Math.ceil(u1.coins * priceMul()), ore: u1.ore }; rows.push({ label: `Upgrade your ${w} to +${g + 1}`, sub: `${u.coins} coins + ${costText(u.ore)} · each step adds ${dw ? '32% damage (you work the anvil beside Brakka: dwarf hands waste less ore)' : '25% damage'}${repTag()}`, btn: 'Forge', off: L.coins < u.coins || !canPay(u.ore),
      act: () => { L.coins -= u.coins; for (const [k, n] of Object.entries(u.ore)) take(k, n); L.gear = g + 1; practice('smithing', dw ? 10 : 4); toast(dw ? `You and Brakka fold the steel together. Your ${w} is +${g + 1}, dwarf-forged.` : `Brakka hammers your ${w} to +${g + 1}. It hits harder now.`); } }); }
    else rows.push({ label: `Your ${w} is +5`, sub: 'Brakka has nothing left to teach this steel.' });
    rows.push(...forgeRows());
    for (const t of TECHS.filter(t => t.skill !== 'magic')) { const own = (L.techs || {})[t.id] !== undefined, price = Math.round(t.price * priceMul()); rows.push({ label: `Scroll: ${t.name}`, sub: `${price} coins · ${GRADES[t.grade]}-grade ${t.el} ${SKILLS[t.skill].toLowerCase()} technique${t.realm ? ` · needs the ${REALMS[t.realm].name} realm to study` : ''}`, btn: own ? 'Owned' : 'Buy', off: own || L.coins < price, act: () => { L.coins -= price; (L.techs ||= {})[t.id] = 0; toast(`You buy the ${t.name}. Study it from your bag, once a day.`); } }); }
    rows.push(...sellRows(k => ['copper', 'iron', 'starsilver', 'tusk'].includes(k)));
    return { head: `<div>You have <b>${L.coins}</b> coins. Your ${w} is +${g}. Brakka buys ore and goblin tusks.</div>`, rows }; });
}
function herbShop() {
  openPanel("Mira's herb shop", () => { const rows = [], al = L.skills.alchemy;
    rows.push({ label: 'Salve treatment', sub: '5 coins · heals you fully', btn: 'Heal', off: L.coins < 5, act: () => { L.coins -= 5; L.hp = maxHp(L); toast("Mira's salve heals you fully."); } });
    rows.push({ label: 'Alchemy lesson', sub: '50 coins · learn to brew pills from herbs', btn: al ? 'Learned' : 'Learn', off: al || L.coins < 50, act: () => { L.coins -= 50; L.skills.alchemy = 1; gainXp(30, 'an alchemy lesson'); toast('Mira teaches you to read the heat of a pill furnace.'); } });
    for (const [k, c] of [['healpill', { dewleaf: 2 }], ['spiritpill', { moonpetal: 2, emberroot: 1 }]]) rows.push({ label: `Brew: ${ITEMS[k].name}`, sub: `${costText(c)}${al ? '' : ' · needs the alchemy lesson'}`, btn: 'Brew', off: !al || !canPay(c), act: () => { for (const [i, n] of Object.entries(c)) take(i, n); give(k, rnd() < skill('alchemy') / 120 + (L.race === 3 ? .35 : 0) ? 2 : 1); practice('alchemy', L.race === 3 ? 6 : 3); gainXp(10, 'alchemy'); } });
    rows.push(...sellRows(k => ['dewleaf', 'moonpetal', 'emberroot', 'foxcore', 'redcap', 'browncap', 'berries', 'silverfern'].includes(k)));
    return { head: `<div>You have <b>${L.coins}</b> coins. Mira buys herbs, mushrooms and fox spirit cores.</div>`, rows }; });
}
function guildCounter() { reception(); return;
  openPanel('Lantern Road Guild · Counter', () => ({ head: `<div>${L.guild ? `Rank <b>${RANKS[L.guild.rank].name}</b> · ${L.guild.jobs} jobs done.` : 'You are not registered. Accept a job on the board to sign the ledger.'} The guild buys any material.</div>`,
    rows: [{ label: 'Quest board', sub: 'Jobs refresh every morning.', btn: 'Open', act: () => openBoard('guild') }, ...sellRows(() => true)] }));
}
function meritShop() {
  openPanel('Azure Pine Sect · Merit exchange', () => ({ head: `<div>Merit <b>${L.merit}</b></div>`, rows: [
    { label: 'Azure Pine robe', sub: `${OUTFITS.sect.merit} merit · ${OUTFITS.sect.note}`, btn: L.wardrobe.includes('sect') ? 'Owned' : 'Exchange', off: L.wardrobe.includes('sect') || L.merit < OUTFITS.sect.merit, act: () => { L.merit -= OUTFITS.sect.merit; L.wardrobe.push('sect'); toast('You receive a blue disciple robe. It is in your closet at home.'); } },
    { label: 'Pine-breath manual', sub: '80 merit · +25% XP while meditating', btn: L.manual ? 'Learned' : 'Exchange', off: L.manual || L.merit < 80, act: () => { L.merit -= 80; L.manual = true; toast('You memorize the Pine-breath manual. Meditation is faster now.'); } }] }));
}

// ================= ARTIFACTS: grades, the realm gate, forging, spirits and the natal bond =================
// Our own ladder for the Ninefold Sky. Weapons and treasures share these names with materials and herbs, so rarity reads the same.
const GRADES = ['Ordinary', 'Earth', 'Heaven', 'Mysterious', 'Spirit', 'First Star', 'Star Sovereign', 'Falling Night', 'Silent Heaven'];
const GRADE_MUL = [1, 1.15, 1.3, 1.5, 1.9, 2.5, 3.3, 4.4, 6];
const GRADE_GATE = [0, 0, 1, 1, 2, 3, 4, 5, 5]; // the realm you need to wake its true power (realms 0-4 exist in chapter one)
const SUBTIER = { 3: ['Low', 'Middle', 'High'], 4: ['Low', 'Middle', 'High'], 5: ['Low', 'Middle', 'High', 'Peak'], 7: ['Low', 'Middle', 'High'] };
const QUENCH = [[1, 'single-fold', 1], [10, 'tenfold', 1.08], [50, 'fiftyfold', 1.16], [100, 'hundredfold', 1.26], [200, 'two-hundredfold', 1.36]]; // folds of quenching and refining
const MATERIALS = { wood: ['Seasoned wood', .9, 0], copper: ['Copper', .92, 0], iron: ['Pig iron', 1, 0], steel: ['Bloom steel', 1.1, 0], pattern: ['Patterned steel', 1.22, 1], starsilver: ['Starsilver', 1.35, 2], skyiron: ['Sky-iron (no longer mined)', 1.5, 3] }; // [name, power, smith realm needed]
const ART_BASE = { // the starting state of each weapon you can own
  practice_sword: { g: 0, q: 0, m: 'wood' }, rusty_sword: { g: 3, sub: 0, q: 3, m: 'skyiron', ancient: 1, spirit: 'dormant', hidden: 1 }, iron_sword: { g: 0, q: 1, m: 'iron' },
  wraps: { g: 0, q: 0, m: 'wood' }, gauntlets: { g: 0, q: 1, m: 'iron' }, apprentice_staff: { g: 0, q: 0, m: 'wood' }, oak_staff: { g: 1, q: 1, m: 'wood' },
  wooden_spear: { g: 0, q: 0, m: 'wood' }, iron_spear: { g: 0, q: 1, m: 'iron' }, hunting_bow: { g: 0, q: 0, m: 'wood' }, longbow: { g: 1, q: 1, m: 'wood' },
  focus: { g: 0, q: 0, m: 'wood' }, spirit_focus: { g: 2, q: 0, m: 'wood' }, iron_dagger: { g: 0, q: 1, m: 'iron' }, willow_wand: { g: 1, q: 0, m: 'wood' }, moon_mirror: { g: 2, q: 1, m: 'steel' } };
function art(id) { L.arts ||= {}; if (!L.arts[id]) L.arts[id] = Object.assign({ kills: 0, spirit: 'none' }, ART_BASE[id] || { g: 0, q: 0, m: 'iron' }); return L.arts[id]; }
function gradeName(a) { const sub = SUBTIER[a.g]; return GRADES[a.g] + (sub ? ' ' + sub[Math.min(sub.length - 1, a.sub || 0)] : '') + ' grade'; }
const senseCap = () => 1 + realmIdx(L.level) * 2 + (L.race === 1 || L.race === 4 ? 1 : 0); // divine sense: how many artifact grades you can keep awake at once
const senseCost = id => id && WEAPONS[id] ? art(id).g : 0;
// the true power of one weapon in your hands right now
function weaponPower(id) { const W = WEAPONS[id]; if (!W) return { pow: 0 }; const a = art(id), M = MATERIALS[a.m] || MATERIALS.iron, Q = QUENCH[a.q || 0];
  const hiddenNow = !!a.hidden && skill(FOCUS_KINDS.includes(W.kind) ? 'magic' : W.kind) < 25;
  const g = hiddenNow ? 0 : a.g, gated = realmIdx(L.level) < GRADE_GATE[g];
  let pow = W.pow * (hiddenNow ? 1 : M[1] * Q[2]) * (gated && !a.force ? 1 : GRADE_MUL[g] * (1 + .05 * (a.sub || 0)));
  if (a.spirit === 'awake') pow *= 1.15 + Math.min(.3, (a.kills || 0) / 2000);
  if (L.natal === id) pow *= 1.2;
  const used = senseCost(L.weapon) + senseCost(L.off), cap = senseCap(); if (used > cap) pow *= Math.max(.5, cap / used); // too many awake artifacts: they share your divine sense
  return { pow, gated, hiddenNow, g }; }
function focusMul() { let best = 0; for (const id of [L.weapon, L.off]) { const W = WEAPONS[id]; if (W && FOCUS_KINDS.includes(W.kind)) best = Math.max(best, weaponPower(id).pow); } return best || .55; } // spells cast without a focus in hand are weaker
function artNote(id) { const W = WEAPONS[id], a = art(id), P = weaponPower(id);
  if (P.hiddenNow) return `${W.kind} · looks worthless... but something stirs inside it. (Train ${W.kind === 'sword' ? 'swordplay' : 'its skill'} to 25 to understand it.)`;
  return `${W.kind} · ${gradeName(a)} · ${QUENCH[a.q || 0][1]} ${MATERIALS[a.m] ? MATERIALS[a.m][0].toLowerCase() : ''}${a.ancient ? ' · ancient' : ''}${a.spirit === 'awake' ? ' · spirit awake' : a.spirit === 'dormant' ? ' · a sleeping spirit' : ''}${L.natal === id ? ' · natal bond' : ''} · power ×${P.pow.toFixed(2)}${P.gated ? ` · <span style="color:#ff9a7a">sealed: needs the ${REALMS[GRADE_GATE[P.g]].name} realm${a.force ? ', forced (backlash!)' : ''}</span>` : ''}`; }
function artKill(id) { if (!id) return; const a = art(id); a.kills = (a.kills || 0) + 1;
  if (a.hidden && !weaponPower(id).hiddenNow && !a.revealed) { a.revealed = 1; banner('An ancient blade'); toast(`Now you understand it: your ${WEAPONS[id].name.toLowerCase()} is an ancient ${gradeName(a)} artifact of sky-iron, folded a hundred times by smiths whose methods are lost.`); }
  if (a.spirit === 'dormant' && a.kills >= 40 && realmIdx(L.level) >= 1 && !weaponPower(id).hiddenNow) { a.spirit = 'awake'; banner('Artifact spirit awakens'); toast(`Your ${WEAPONS[id].name.toLowerCase()} hums. A spirit that slept for ages wakes inside it and grows with every battle.`); } }
// ---- technique scrolls: how you fight. Graded like artifacts, each with an element; you study them, and your species and class set how fast ----
const TECHS = [
  { id: 'leaf_sword', name: 'Drifting Leaf Sword Art', grade: 1, el: 'Wood', skill: 'sword', mul: 1.15, price: 60 },
  { id: 'river_spear', name: 'Rising River Spear Form', grade: 1, el: 'Water', skill: 'spear', mul: 1.15, price: 60 },
  { id: 'hawk_eye', name: 'Hawk-Eye Archery', grade: 1, el: 'Wind', skill: 'bow', mul: 1.15, price: 60 },
  { id: 'iron_body', name: 'Iron Bell Body', grade: 1, el: 'Metal', skill: 'fist', mul: 1.15, price: 60 },
  { id: 'ember_palm', name: 'Ember Palm Incantation', grade: 1, el: 'Fire', skill: 'magic', mul: 1.15, price: 70 },
  { id: 'twin_fang', name: 'Twin Fang Dagger Steps', grade: 1, el: 'Wind', skill: 'dagger', mul: 1.2, price: 55 },
  { id: 'thunder_edge', name: 'Nine Thunder Edge', grade: 2, el: 'Lightning', skill: 'sword', mul: 1.3, price: 220, realm: 1 },
  { id: 'moon_tide', name: 'Moon Tide Mantra', grade: 2, el: 'Yin', skill: 'magic', mul: 1.3, price: 240, realm: 1 } ];
// materials and herbs use the same grade names as artifacts, so you can compare rarity at a glance
const MAT_GRADE = { copper: 0, iron: 0, dewleaf: 0, berries: 0, browncap: 0, redcap: 0, tusk: 0, moonpetal: 1, silverfern: 1, emberroot: 1, healpill: 1, starsilver: 2, foxcore: 2, spiritpill: 2 };
function techMul(sk) { let m = 1; for (const t of TECHS) if ((L.techs || {})[t.id] >= 100 && t.skill === sk) m = Math.max(m, t.mul); return m; }
function studyTech(t) { L.techs ||= {}; const key = 'study_' + t.id; if (L.liked[key] === L.day) { toast('Your mind is full. Study again tomorrow.'); return; }
  if (t.realm && realmIdx(L.level) < t.realm) { toast(`The words swim on the page. You need the ${REALMS[t.realm].name} realm to grasp this ${GRADES[t.grade]}-grade art.`); return; }
  L.liked[key] = L.day; const gain = Math.round(22 * learnRate(t.skill) / (1 + t.grade * .3)); L.techs[t.id] = Math.min(100, (L.techs[t.id] || 0) + gain); L.energy = Math.max(0, L.energy - 15);
  toast(L.techs[t.id] >= 100 ? `You master the ${t.name}! Your ${SKILLS[t.skill].toLowerCase()} strikes ${Math.round((t.mul - 1) * 100)}% harder.` : `You study the ${t.name}: ${L.techs[t.id]}% understood.`); }
function techRows() { const own = TECHS.filter(t => (L.techs || {})[t.id] !== undefined); return own.map(t => ({ label: `${t.name} (${GRADES[t.grade]} grade, ${t.el})`, sub: `${SKILLS[t.skill]} technique · ${L.techs[t.id] >= 100 ? `mastered: +${Math.round((t.mul - 1) * 100)}%` : `${L.techs[t.id]}% understood · one study a day`}`, btn: L.techs[t.id] >= 100 ? 'Mastered' : 'Study', off: L.techs[t.id] >= 100, act: () => studyTech(t) })); }
// a weapon with Brakka: fold it more times (quench and refine) or reforge it in a better metal. Harder metals need a stronger smith.
function forgeRows() { const rows = [], id = L.weapon; if (!id) return rows; const W = WEAPONS[id], a = art(id); if (a.ancient || W.wood || ['staff', 'focus', 'wand'].includes(W.kind)) return rows;
  const smithRealm = Math.max(1, Math.floor(skill('smithing') / 30)); // Brakka is First Breath; your own smithing can carry it further
  if ((a.q || 0) < 4) { const nq = (a.q || 0) + 1, need = nq >= 3 ? 1 : 0, cost = [0, 25, 60, 120, 220][nq], ore = nq >= 3 ? { iron: nq } : { copper: nq + 1 };
    rows.push({ label: `Fold your ${W.name.toLowerCase()} ${QUENCH[nq][0]} times (${QUENCH[nq][1]})`, sub: `${cost} coins + ${costText(ore)} · quenched and refined again and again: harder and tougher (×${QUENCH[nq][2]})${need > smithRealm ? ' · needs a smith of the First Breath realm' : ''}`, btn: 'Fold', off: L.coins < cost || !Object.entries(ore).every(([k, n]) => count(k) >= n) || need > smithRealm,
      act: () => { L.coins -= cost; for (const [k, n] of Object.entries(ore)) take(k, n); a.q = nq; practice('smithing', 3 + nq); toast(`The hammer rings for hours. Your ${W.name.toLowerCase()} is now ${QUENCH[nq][1]}.`); } }); }
  for (const [m, ore, cost] of [['steel', { iron: 3 }, 60], ['pattern', { iron: 5 }, 140], ['starsilver', { starsilver: 3 }, 260]]) { if ((MATERIALS[a.m] || MATERIALS.iron)[1] >= MATERIALS[m][1]) continue; const M = MATERIALS[m];
    rows.push({ label: `Reforge it in ${M[0].toLowerCase()}`, sub: `${cost} coins + ${costText(ore)} · power ×${M[1]}${M[2] > smithRealm ? ` · too hard for this forge: needs a smith of the ${REALMS[M[2]].name} realm` : ''}${m === 'starsilver' ? ' · conducts qi: the blade can be raised a grade' : ''}`, btn: 'Reforge', off: L.coins < cost || !Object.entries(ore).every(([k, n]) => count(k) >= n) || M[2] > smithRealm,
      act: () => { L.coins -= cost; for (const [k, n] of Object.entries(ore)) take(k, n); a.m = m; if (m === 'starsilver' && a.g < 2) a.g++; practice('smithing', 8); toast(`Your ${W.name.toLowerCase()} is reborn in ${M[0].toLowerCase()}.${m === 'starsilver' ? ` It rises to ${gradeName(a)}.` : ''}`); } }); break; }
  return rows; }
function weaponRows() { const r = []; for (const id of L.weapons) { const W = WEAPONS[id], a = art(id), offOk = OFF_KINDS.includes(W.kind) && L.weapon !== id;
    r.push({ label: W.name + (L.off === id ? ' (second hand)' : ''), col: '#f1c86a', sub: artNote(id), btn: L.weapon === id ? 'Holding' : 'Main hand', off: L.weapon === id, act: () => { if (L.off === id) L.off = null; equipWeapon(id); } });
    if (offOk) r.push({ label: `↳ ${W.name} in your second hand`, sub: W.kind === 'dagger' ? 'Strike twice: the dagger follows every blow.' : 'A focus in hand makes every spell stronger.', btn: L.off === id ? 'Take back' : 'Second hand', act: () => { L.off = L.off === id ? null : id; remountWeapon(); toast(L.off ? `You hold the ${W.name.toLowerCase()} in your other hand.` : 'Your second hand is free.'); } });
    const P = weaponPower(id); if (P.gated && !P.hiddenNow) r.push({ label: `↳ Force the ${W.name.toLowerCase()}'s power`, sub: 'Your realm is too low to wake it. Forcing it gives full power, but every strike hurts you too.', btn: a.force ? 'Stop forcing' : 'Force it', act: () => { a.force = !a.force; } });
    if (a.g >= 1 && L.natal !== id && !P.hiddenNow) r.push({ label: `↳ Bond the ${W.name.toLowerCase()} as your natal artifact`, sub: `Only one at a time. +20% power and it leaps to your hand instantly. Costs 40 energy${L.natal ? `; breaks your bond with the ${WEAPONS[L.natal].name.toLowerCase()}` : ''}.`, btn: 'Bond', off: L.energy < 40, act: () => { L.energy -= 40; L.natal = id; banner('Natal bond'); toast(`You pour your blood and qi into the ${W.name.toLowerCase()}. It is part of you now.`); } }); }
  if (L.heirloom && !L.weapons.includes(L.heirloom)) { const W = WEAPONS[L.heirloom], ok = L.age >= (L.heirAge || 16); r.push({ label: `Family weapon: ${W.name}`, sub: ok ? 'Your family says you are ready. It is yours.' : `Your family keeps it until you are ${L.heirAge || 16}.`, btn: ok ? 'Take it' : 'Wait', off: !ok, act: () => { L.weapons.push(L.heirloom); toast(`Your family hands you the ${W.name}. Equip it from your bag.`); } }); }
  if (L.weapon) r.push({ label: 'Put your weapon away', sub: 'Fight bare-handed', btn: 'Unequip', act: () => equipWeapon(null) }); if (!L.weapons.length) r.push({ label: 'No weapon', sub: 'Buy one from Brakka (swords, spears, bows, fist weapons) or Sable (staffs, crystals), or find one in the wild.' }); return r; }
function skillRow() { const s = Object.keys(SKILLS).filter(k => skill(k) > 0).map(k => `${SKILLS[k]} ${skill(k)}`); return { label: 'Skills (grow with practice)', sub: s.length ? s.join(' · ') : 'None yet. Fight, gather, ride and talk to improve.' }; }
function relRow() { const known = Object.keys(L.rel).sort((a, b) => rel(b) - rel(a)).slice(0, 8); return { label: 'People you know', sub: known.length ? known.map(n => `${esc(n)}: ${relName(n)}`).join(' · ') : 'Talk to people to get to know them.' }; }
function openBag() {
  openPanel('Your bag', () => {
    const rows = [...stoneRows(), { label: 'Cook a meal', sub: 'Cooked food gives its full effect; raw food under half', btn: 'Cook', act: openCook }, { label: 'Clothes and robes', sub: `Wearing: ${(OUTFITS[L.outfit] || OUTFITS.village).name}${srank() >= 0 ? ` · sect rank: ${SECT_RANKS[srank()].name}` : ''}`, btn: 'Change', act: changeClothes }, { label: 'Arts (techniques with their own buttons)', sub: `${Object.keys(L.mv || {}).length} learned${(L.scrolls || []).length ? ` · ${L.scrolls.length} scroll${L.scrolls.length > 1 ? 's' : ''}` : ''}`, btn: 'Open', act: openArts }, ...weaponRows(), ...techRows(), skillRow(), relRow(), ...Object.keys(L.inv).filter(k => ITEMS[k]).sort().map(k => { const it = ITEMS[k], n = count(k);
      const r = { label: `${it.name} ×${n}`, col: TIERCOL[it.tier], sub: it.tier ? `${MAT_GRADE[k] !== undefined ? GRADES[MAT_GRADE[k]] + '-grade material · ' : ''}${it.tier}${it.note ? ' · ' + it.note : ''}${it.price ? ` · sells for ${it.price} coins` : ''}` : 'Job item' };
      if (it.use) { r.btn = it.use; r.act = () => usePill(k); } return r; })];
    const tools = [L.tools.pickaxe && 'pickaxe', L.tools.sickle && 'sickle'].filter(Boolean).join(', ') || 'none';
    const skills = [L.skills.mining && 'mining', L.skills.alchemy && 'alchemy'].filter(Boolean).join(', ') || 'none';
    const quests = L.quests.map(a => { const q = questDef(a.id); return `<div>▸ ${esc(qTitle(q, a))}: ${qProgress(a)}/${q.need}</div>`; }).join('');
    return { head: `<div class="bl"><span><b>${L.coins}</b> coins${L.sect ? ` · <b>${L.merit}</b> merit` : ''}</span><span>${L.weapon ? esc(WEAPONS[L.weapon].name) + ' +' + (L.gear || 0) : 'No weapon'}</span></div>
      <div class="bl"><span>Guild: ${L.guild ? RANKS[L.guild.rank].name + ' rank' : 'not registered'}</span><span>Sect: ${L.sect ? 'Azure Pine disciple' : 'none'}</span></div>
      <div class="bl"><span>Tools: ${tools}</span><span>Skills: ${skills}</span></div>
      <div class="bl"><span>Standing here: ${(() => { const V = villageAt(pos) || nearestVillage(pos); return V ? esc(V.name) + ' sees you as ' + repName(repAt(V.id)).toLowerCase() : '—'; })()}</span><span>Fame ${Math.round(L.fame || 0)} · Infamy ${Math.round(L.infamy || 0)}${L.title ? ' · ' + esc(L.title) : ''}</span></div>
      <div class="bl"><span>Sight ${Math.round(SIGHT.far)} m</span><span>Danger sense ${Math.round(senseRange())} m</span></div>
      <div class="bl"><span>Your body: ${Object.entries(RESIST[L.race]).filter(([k, v]) => v).map(([k, v]) => `${DMG_NAME[k]} ${v > 0 ? '-' : '+'}${Math.round(Math.abs(v) * 100)}%`).join(', ')}</span></div>
      <div class="bl"><span>Wearing: ${OUTFITS[L.outfit].name}</span><span>${L.house ? 'Owns the east cottage' : 'Lives with Granny Lio'}</span></div>${quests ? '<div style="margin-top:4px;color:var(--gold)">Jobs</div>' + quests : ''}`, rows };
  });
}

// ---- signs and boards drawn on canvas ----
function signTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.userData = { c, g }; return t; }
function woodBg(g, w, h, base = '#4a3220') { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(0,0,0,${.05 + rnd() * .1})`; g.lineWidth = 1 + rnd() * 2; g.beginPath(); const y = rnd() * h; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + rnd() * 8 - 4, w * .7, y + rnd() * 8 - 4, w, y + rnd() * 6 - 3); g.stroke(); } g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); }
function carved(g, text, x, y, size, col = '#f1c86a') { g.font = `700 ${size}px Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(0,0,0,.6)'; g.fillText(text, x + 2, y + 2); g.fillStyle = col; g.fillText(text, x, y); }
function signBoard(w, h, tex, x, y, z, ry, parent = scene) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); mesh(rbox(w + .1, h + .1, .08, .02), MAT.darkwood, 0, 0, -.03, g); const f = mesh(new THREE.PlaneGeometry(w, h), std({ map: tex, roughness: .8 }), 0, 0, .015, g, false); return g; }

// ---- Lantern Road Guild hall, west side of the square ----
const GUILD = new THREE.Vector3(-23, 0, 1);
{
  house(GUILD.x, GUILD.z, 10, 7, 4.6, Math.PI / 2, MAT.stone);
  const sign = signTex(512, 128, (g, w, h) => { woodBg(g, w, h); carved(g, 'LANTERN ROAD GUILD', w / 2 + 30, h / 2 + 4, 40);
    g.fillStyle = '#f1c86a'; g.beginPath(); g.moveTo(44, 30); g.lineTo(76, 30); g.lineTo(82, 98); g.lineTo(38, 98); g.closePath(); g.fill(); g.fillStyle = '#ffeaa0'; g.fillRect(50, 44, 20, 40); });
  signBoard(3.4, .85, sign, GUILD.x + 3.75, 3.55, GUILD.z, Math.PI / 2);
  for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.set(GUILD.x + 3.9, 2.6, GUILD.z + s * 1.1); scene.add(p);
    mesh(new THREE.CylinderGeometry(.12, .16, .32, 6), MAT.iron, 0, 0, 0, p); const gl = mesh(new THREE.CylinderGeometry(.1, .1, .24, 6), std({ color: 0xffd28a, emissive: 0xffa040, emissiveIntensity: 0 }), 0, 0, 0, p, false); lights.lanterns.push(gl.material); }
  // the quest board: posts, little roof, notices pinned to cork
  const B = new THREE.Group(); B.position.set(-17.4, 0, 5.2); B.rotation.y = Math.PI / 2 - .35; scene.add(B);
  for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.07, .09, 2.6, 8), MAT.darkwood, s * 1.05, 1.3, 0, B);
  const notes = signTex(512, 384, (g, w, h) => { g.fillStyle = '#7a5634'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd() > .5 ? 255 : 0},${rnd() > .5 ? 200 : 0},0,.08)`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
    carved(g, 'JOBS · BOUNTIES', w / 2, 30, 30, '#ffe7b0');
    for (let i = 0; i < 7; i++) { const x = 30 + (i % 4) * 120 + rnd() * 10, y = 62 + Math.floor(i / 4) * 160 + rnd() * 14, nw = 100, nh = 130; g.save(); g.translate(x + nw / 2, y + nh / 2); g.rotate((rnd() - .5) * .12);
      g.fillStyle = ['#efe3c4', '#f4ead2', '#e8d8b0'][i % 3]; g.fillRect(-nw / 2, -nh / 2, nw, nh); g.fillStyle = '#5a3a20'; g.font = '700 13px Georgia'; g.textAlign = 'center'; g.fillText(['WANTED', 'GATHER', 'BOUNTY', 'DELIVER', 'HELP', 'ORE', 'GOBLINS'][i], 0, -nh / 2 + 18);
      g.fillStyle = 'rgba(60,40,20,.55)'; for (let l = 0; l < 6; l++) g.fillRect(-nw / 2 + 10, -nh / 2 + 32 + l * 13, nw - 20 - rnd() * 30, 3); g.fillStyle = '#b02a20'; g.beginPath(); g.arc(0, -nh / 2 + 4, 5, 0, 7); g.fill(); g.restore(); } });
  signBoard(2.0, 1.5, notes, 0, 1.75, 0, 0, B);
  for (const s of [-1, 1]) { const r = mesh(boxG(2.5, .06, .7), MAT.roof, 0, 2.72, s * .18, B); r.rotation.x = s * .5; }
  addCol(-17.4, 5.2, 1.0, 1.0, 3);
  hint(new THREE.Vector3(-16.6, 0, 5.5), 2.2, () => 'E: Read the quest board', () => guildBoard());
}
// ---- tailor stall sign and sect banner ----
{
  const t = signTex(512, 128, (g, w, h) => { woodBg(g, w, h, '#5a2a30'); carved(g, 'THREADWELL', w / 2, h / 2 - 8, 46, '#ffe0e8'); carved(g, 'tailor · clothes for every life', w / 2, h / 2 + 34, 20, '#f6c8d0'); });
  signBoard(2.2, .55, t, -5.5, 3.25, 11.62, Math.PI);
  const ban = signTex(128, 384, (g, w, h) => { g.fillStyle = '#2c4c9a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8f0ff'; g.fillRect(8, 8, w - 16, 4); g.fillRect(8, h - 12, w - 16, 4);
    g.fillStyle = '#e8f0ff'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(w / 2, 90 + i * 34); g.lineTo(w / 2 - 22 - i * 8, 130 + i * 34); g.lineTo(w / 2 + 22 + i * 8, 130 + i * 34); g.fill(); } g.fillRect(w / 2 - 5, 226, 10, 26);
    g.font = '700 22px Georgia'; g.textAlign = 'center'; g.fillText('AZURE', w / 2, 300); g.fillText('PINE', w / 2, 326); });
  const bp = new THREE.Group(); bp.position.set(7.6, 0, -8); scene.add(bp);
  mesh(new THREE.CylinderGeometry(.05, .06, 3.4, 8), MAT.darkwood, 0, 1.7, 0, bp); mesh(new THREE.CylinderGeometry(.03, .03, .8, 6), MAT.darkwood, 0, 3.2, 0, bp).rotation.z = Math.PI / 2;
  const cloth = new THREE.PlaneGeometry(.7, 2.1, 1, 10); const cp = cloth.attributes.position; for (let i = 0; i < cp.count; i++) cp.setZ(i, Math.sin(cp.getY(i) * 3) * .04); cloth.computeVertexNormals();
  const bm = mesh(cloth, std({ map: ban, side: THREE.DoubleSide, roughness: .9 }), .0, 2.12, .05, bp); bm.rotation.y = -.6; addCol(7.6, -8, .2, .2, 4);
}

// ---- the east cottage (for sale) ----
let cottageSign;
function drawCottageSign() { const { g } = cottageSign.userData, w = 384, h = 192; woodBg(g, w, h, '#5a4028');
  if (L && L.house) { carved(g, 'HOME OF', w / 2, 60, 30, '#ffe7b0'); carved(g, (L.name || '').toUpperCase().slice(0, 14), w / 2, 120, 40); }
  else { carved(g, 'FOR SALE', w / 2, 62, 44); carved(g, '800 coins · ask the Elder', w / 2, 128, 24, '#ffe7b0'); } cottageSign.needsUpdate = true; }
{
  cottageSign = signTex(384, 192, () => { }); drawCottageSign();
  const p = new THREE.Group(); p.position.set(20.3, 0, 4.6); p.rotation.y = -Math.PI / 2 + .4; scene.add(p);
  mesh(new THREE.CylinderGeometry(.05, .06, 1.6, 8), MAT.darkwood, 0, .8, 0, p); signBoard(.9, .45, cottageSign, 0, 1.4, .06, 0, p);
  if (0) hint(new THREE.Vector3(21, 0, 2), 2.0, () => L.house ? 'E: Enter your cottage' : 'For sale: 800 coins. Ask Elder Varn.', () => L.house ? openCottage() : toast('The door is locked. Elder Varn handles land in the village.'));
}
function openCottage() {
  openPanel('Your cottage', () => ({ head: '<div>A quiet room with a bed, a closet and a storage chest. It is yours for this whole life.</div>', rows: [
    { label: 'Sleep until morning', sub: 'Restores health and energy', btn: 'Sleep', act: () => { closePanel(); sleep(); } },
    { label: 'Closet', sub: `${L.wardrobe.length} outfits`, btn: 'Open', act: () => openCloset() },
    { label: 'Storage chest', sub: Object.keys(L.chest).length ? Object.entries(L.chest).map(([k, n]) => `${ITEMS[k].name} ×${n}`).join(', ') : 'Empty', btn: 'Store all materials', off: !Object.keys(L.inv).some(k => ITEMS[k].price), act: () => { for (const k of Object.keys(L.inv)) if (ITEMS[k].price) { L.chest[k] = (L.chest[k] || 0) + count(k); delete L.inv[k]; } toast('You store your materials in the chest.'); } },
    { label: 'Take everything from the chest', btn: 'Take', off: !Object.keys(L.chest).length, act: () => { for (const [k, n] of Object.entries(L.chest)) give(k, n, true); L.chest = {}; toast('You take everything from the chest.'); } }] }));
}
// a closet in your room at Granny's house (the wardrobe by the wall)
hint(new THREE.Vector3(HOME.x + 3.6, 0, HOME.z - .2), 1.5, () => 'E: Open your closet', () => openCloset());

// ---- gathering: ore rocks and herbs ----
const NODES = [];
function rockGeo(r, seed, detail = 1) {
  const g = new THREE.IcosahedronGeometry(r, detail), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + Math.sin(v.x * 5 + seed) * .13 + Math.sin(v.y * 7 + seed * 2) * .1 + Math.sin(v.z * 6 + seed * 3) * .1; v.multiplyScalar(k); if (v.y < 0) v.y *= .35; p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return g;
}
const ORE_MAT = { copper: std({ color: 0xd8854a, metalness: .85, roughness: .35 }), iron: std({ color: 0xa4aab4, metalness: .9, roughness: .3 }), starsilver: std({ color: 0xd8f0ff, emissive: 0x6fc0ff, emissiveIntensity: 1.6, metalness: .5, roughness: .15 }) };
const rockMat = std({ map: TEX.stone, color: 0xb0a494, roughness: .9 });
const leafMat = c => M('leaf' + c, () => std({ color: c, roughness: .7, side: THREE.DoubleSide }));
const leafG = (() => { const g = new THREE.SphereGeometry(.12, 10, 6); g.scale(.55, .12, 1); g.translate(0, 0, .11); return g; })();
function addNode(kind, x, z) {
  const y = groundY(x, z), g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  const rock = ITEMS[kind].ore, rk = rnd() * 100;
  if (rock) {
    const r = kind === 'starsilver' ? .8 : .65; const m = mesh(rockGeo(r, rk), rockMat, 0, .05, 0, g); m.rotation.y = rk;
    for (let i = 0; i < (kind === 'starsilver' ? 9 : 7); i++) { const d = new THREE.Vector3(rnd() - .5, rnd() * .7 + .1, rnd() - .5).normalize();
      const n = mesh(new THREE.OctahedronGeometry(kind === 'starsilver' ? .13 : .12), ORE_MAT[kind], d.x * r * .9, .05 + d.y * r * .4, d.z * r * .9, g); n.rotation.set(rnd() * 3, rnd() * 3, 0); n.scale.y = kind === 'starsilver' ? 2 : 1.2; }
    addCol(x, z, r * 1.6, r * 1.6, .7);
  } else {
    const P = PLANT_LOOK[kind];
    for (let i = 0; i < 8; i++) { const lf = mesh(leafG, leafMat(P.leaf), 0, .04 + (i % 3) * .03, 0, g); lf.rotation.set(-.35 - (i % 3) * .2, i / 8 * Math.PI * 2 + rnd() * .3, 0, 'YXZ'); lf.scale.setScalar(.9 + rnd() * .5); }
    if (kind === 'dewleaf') for (let i = 0; i < 6; i++) mesh(new THREE.SphereGeometry(.018, 8, 6), std({ color: 0xcfefff, roughness: 0, metalness: .1, transparent: true, opacity: .7 }), (rnd() - .5) * .3, .1, (rnd() - .5) * .3, g, false);
    if (kind === 'moonpetal') { mesh(new THREE.CylinderGeometry(.008, .01, .35, 5), leafMat(0x3f7a5a), 0, .18, 0, g); const fl = new THREE.Group(); fl.position.y = .36; g.add(fl);
      const pm = std({ color: 0xe8f0ff, emissive: 0x8fb0ff, emissiveIntensity: 0, roughness: .4, side: THREE.DoubleSide }); g.userData.glow = pm;
      for (let i = 0; i < 6; i++) { const p = mesh(leafG, pm, 0, 0, 0, fl, false); p.scale.set(.6, 1, .6); p.rotation.set(-.6, i / 6 * Math.PI * 2, 0, 'YXZ'); } }
    if (kind === 'emberroot') { const b = mesh(new THREE.SphereGeometry(.1, 12, 8), std({ color: 0xc8401a, emissive: 0x601000, emissiveIntensity: .5, roughness: .6 }), 0, .03, 0, g); b.scale.set(1, .7, 1); }
    if (kind === 'silverfern') for (let i = 0; i < 5; i++) { const f = mesh(new THREE.PlaneGeometry(.12, .55), std({ color: 0xbcd8d0, metalness: .4, roughness: .4, side: THREE.DoubleSide }), 0, .25, 0, g, false); f.rotation.set(-.4, i * 1.25, 0, 'YXZ'); }
  }
  const n = { id: kind + NODES.length, kind, g, rock };
  n.it = { pos: g.position, range: rock ? 1.7 : 1.4, prompt: () => nodePrompt(n), use: () => harvest(n) }; interactables.push(n.it); NODES.push(n);
}
const nodeFresh = n => (L.nodes[n.id] || -1) !== L.day && (n.rock || !ECO || fhash(n.id + ':' + L.day) < Math.min(1, 1.15 * ecoX(n.kind, habitatAt(n.g.position.x, n.g.position.z) || 'forest')));
function nodePrompt(n) { const it = ITEMS[n.kind];
  if (n.rock) return !L.tools.pickaxe ? `${it.name} rock · needs a pickaxe (Brakka)` : !L.skills.mining ? `${it.name} rock · needs the mining lesson (Brakka)` : `E: Mine ${it.name}`;
  if (n.kind === 'moonpetal' && L.hour > 5.5 && L.hour < 19) return 'Moonpetal · its flower only opens at night';
  return L.tools.sickle ? `E: Cut ${it.name}` : `${it.name} · needs a sickle (Brakka)`; }
function harvest(n) {
  if (!nodeFresh(n)) return; const it = ITEMS[n.kind];
  if (n.rock ? !(L.tools.pickaxe && L.skills.mining) : !L.tools.sickle) { toast(nodePrompt(n)); return; }
  if (n.kind === 'moonpetal' && L.hour > 5.5 && L.hour < 19) { toast('The moonpetal is closed tight. Come back after dark.'); return; }
  if (L.energy < 3) { toast('Too tired. Eat or sleep first.'); return; }
  L.energy -= n.rock ? 4 : 1.5; swing = .3;
  const got = n.kind === 'starsilver' ? 1 : n.rock ? 1 + (rnd() < .5 ? 1 : 0) : 1 + (rnd() < .4 ? 1 : 0);
  const sk = n.rock ? 'mining' : 'herbalism', bonus = rnd() < skill(sk) / 150 ? 1 : 0; practice(sk, 2); give(n.kind, got + bonus); if (!n.rock) ecoTake(n.kind, n.g.position.x, n.g.position.z, 30); gainXp(n.rock ? 6 : 3, n.rock ? 'mining' : 'herb gathering'); L.nodes[n.id] = L.day; refreshNodes();
}
function refreshNodes() { if (!L) return; for (const n of NODES) { const f = nodeFresh(n); n.g.visible = f || n.rock; n.it.range = f ? (n.rock ? 1.7 : 1.4) : 0;
  if (n.rock) n.g.children.forEach((c, i) => { if (i > 0) c.visible = f; }); } }
for (const [k, x, z] of NODE_SPOTS) addNode(k, x, z);

// ---- living ecosystem: many plant species, mixed by place ----
// Gatherable wild food (berries, mushrooms) plus scenery species. Some are useful, some poisonous, some just grow.
const FORAGE = [];
function forage(kind, x, z) {
  const y = groundY(x, z), g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rnd() * 6; scene.add(g);
  if (kind === 'berries') { const bush = mesh(rockGeo(.45, rnd() * 50, 2), std({ color: 0x3f6a2e, roughness: .9 }), 0, .35, 0, g); bush.scale.set(1, .8, 1);
    const bm = std({ color: 0x3a2a8a, roughness: .3 }); for (let i = 0; i < 14; i++) { const d = new THREE.Vector3(rnd() - .5, rnd() * .8, rnd() - .5).normalize(); mesh(new THREE.SphereGeometry(.035, 8, 6), bm, d.x * .45, .35 + d.y * .32, d.z * .45, g, false); } g.userData.fruit = g.children.slice(1); }
  else { const red = kind === 'redcap';
    for (let i = 0; i < 3 + Math.floor(rnd() * 3); i++) { const s = .6 + rnd() * .7, ox = (rnd() - .5) * .4, oz = (rnd() - .5) * .4;
      mesh(new THREE.CylinderGeometry(.022 * s, .03 * s, .12 * s, 8), std({ color: 0xf0e6d0 }), ox, .06 * s, oz, g, false);
      const cap = mesh(new THREE.SphereGeometry(.07 * s, 14, 8, 0, 6.3, 0, Math.PI / 2), std({ color: red ? 0xc8241a : 0x8a5a32, roughness: .6 }), ox, .11 * s, oz, g, false); cap.scale.y = .7;
      if (red) for (let k = 0; k < 5; k++) { const a = rnd() * 6.3, r = rnd() * .05 * s; mesh(new THREE.SphereGeometry(.009 * s, 6, 4), std({ color: 0xffffff }), ox + Math.cos(a) * r, .11 * s + .035 * s, oz + Math.sin(a) * r, g, false); } } }
  const f = { id: 'f' + FORAGE.length, kind, g }; FORAGE.push(f);
  f.it = { pos: g.position, range: 1.3, prompt: () => kind === 'berries' ? 'E: Pick sweetberries' : kind === 'redcap' ? 'E: Pick the red-capped mushrooms' : 'E: Pick the brown mushrooms', use: () => {
    if ((L.nodes[f.id] || -1) === L.day) return; L.nodes[f.id] = L.day; const n = 2 + Math.floor(rnd() * 3); give(kind, n); gainXp(1, 'foraging'); refreshForage(); } };
  interactables.push(f.it);
}
function refreshForage() { if (!L) return; for (const f of FORAGE) { const fresh = (L.nodes[f.id] || -1) !== L.day; f.it.range = fresh ? 1.3 : 0; if (f.kind === 'berries') f.g.userData.fruit.forEach(b => b.visible = fresh); else f.g.visible = fresh; } }
{
  // forest floor: berries near clearings, brown caps under pines, poisonous red caps mixed in
  for (let i = 0; i < 26; i++) { const x = (rnd() - .5) * 120, z = 40 + rnd() * 80; if (Math.abs(x) < 3 || Math.hypot(x - 70, z - 60) < 23 || Math.hypot(x - WARREN.x, z - WARREN.z) < 7) continue; forage(i % 3 === 0 ? 'berries' : i % 3 === 1 ? 'browncap' : 'redcap', x, z); }
  for (const [x, z] of [[-27, -14], [27, 20], [-30, 22], [24, -22]]) forage('berries', x, z);
  // scenery species, instanced: ferns, thistles, foxgloves, bluebells, clover, saplings, reeds, stones, fallen logs
  const spp = [];
  const fern = (() => { const parts = []; for (let i = 0; i < 9; i++) { const f = new THREE.PlaneGeometry(.16, .7, 1, 4); const p = f.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k) + .35; p.setX(k, p.getX(k) * (1 - y / .8)); p.setZ(k, y * y * .5); p.setY(k, y); } f.rotateX(-.5); f.rotateY(i / 9 * Math.PI * 2); parts.push(f); } return mergeGeometries(parts); })();
  const stalk = (h, r, petals, pr) => { const parts = [new THREE.CylinderGeometry(.01, .014, h, 5).translate(0, h / 2, 0)]; for (let i = 0; i < petals; i++) { const b = new THREE.SphereGeometry(pr, 8, 6); b.scale(1, 1.4, 1); const a = i * 2.4, y = h * (.55 + .45 * i / petals); b.translate(Math.cos(a) * r, y, Math.sin(a) * r); parts.push(b); } return mergeGeometries(parts.map(g => g.toNonIndexed())); };
  const sapling = (() => { // a young tree: thin whip with alternate leafy sprigs up the stem (golden-angle spacing)
    const parts = [new THREE.CylinderGeometry(.02, .045, 1.5, 6, 1, true).translate(0, .75, 0).toNonIndexed()];
    for (let i = 0; i < 9; i++) { const y = .55 + i * .11, a = i * 2.39996, sz = .5 - i * .025; const g = new THREE.PlaneGeometry(sz, sz).translate(0, sz / 2, 0);
      g.rotateZ(-.9 + i * .05).rotateY(a).translate(Math.cos(a) * .03, y, Math.sin(a) * .03); parts.push(g.toNonIndexed()); }
    const top = new THREE.PlaneGeometry(.45, .45).translate(0, 1.5 + .22, 0); parts.push(top.toNonIndexed(), top.clone().rotateY(Math.PI / 2).toNonIndexed());
    return mergeGeometries([parts[0], mergeGeometries(parts.slice(1))], true); })();
  const thistle = (() => { const parts = [new THREE.CylinderGeometry(.012, .016, .8, 5).translate(0, .4, 0)]; for (let i = 0; i < 3; i++) parts.push(new THREE.SphereGeometry(.06, 8, 6).translate((i - 1) * .08, .78 + (i % 2) * .08, 0)); return mergeGeometries(parts.map(g => g.toNonIndexed())); })();
  const clover = (() => { const parts = []; for (let i = 0; i < 12; i++) { const l = new THREE.CircleGeometry(.05, 8); l.rotateX(-Math.PI / 2); l.translate(Math.cos(i * 2.4) * .14 * Math.sqrt(i / 12), .03 + rnd() * .02, Math.sin(i * 2.4) * .14 * Math.sqrt(i / 12)); parts.push(l); } return mergeGeometries(parts); })();
  const log = new THREE.CylinderGeometry(.28, .32, 4, 10).rotateZ(Math.PI / 2).translate(0, .25, 0);
  const SPECIES = [
    { name: 'fern', wet: 1, geo: fern, mat: std({ color: 0x4f8a3a, side: THREE.DoubleSide, roughness: .8 }), n: 700, where: 'forest', s: [.7, 1.5], hue: [.26, .34] },
    { name: 'foxglove', wet: 1, geo: stalk(.8, .05, 9, .035), mat: std({ color: 0xc860b0, roughness: .6 }), n: 160, where: 'edge', s: [.7, 1.2], hue: [.85, .92] },
    { name: 'bluebell', wet: 1, geo: stalk(.3, .04, 5, .025), mat: std({ color: 0x6a7ae0, roughness: .6 }), n: 420, where: 'forest', s: [.8, 1.3], hue: [.62, .7] },
    { name: 'thistle', geo: thistle, mat: std({ color: 0x9a5ab0, roughness: .8 }), n: 160, where: 'meadow', s: [.7, 1.2], hue: [.76, .82] },
    { name: 'clover', geo: clover, mat: std({ color: 0x4a8a3a, roughness: .9, side: THREE.DoubleSide }), n: 600, where: 'meadow', s: [.8, 1.6], hue: [.27, .32] },
    { name: 'buttercup', geo: stalk(.25, .03, 4, .03), mat: std({ color: 0xf0d040, roughness: .5 }), n: 500, where: 'meadow', s: [.8, 1.2], hue: [.13, .15] },
    { name: 'sapling', geo: sapling, mat: [MAT.bark, (() => { const m = LEAF_MAT.clone(); m.color.setHex(0x6a9a42); return m; })()], n: 110, where: 'edge', s: [.6, 1.3], hue: [.22, .3] },
    { name: 'riverfern', geo: fern, mat: std({ color: 0x3f8a3a, side: THREE.DoubleSide, roughness: .8 }), n: 500, where: 'river', s: [.9, 1.7], hue: [.27, .33] },
    { name: 'marigold', geo: stalk(.35, .04, 5, .04), mat: std({ color: 0xf0c030, roughness: .5 }), n: 260, where: 'river', s: [.8, 1.2], hue: [.12, .14] },
    { name: 'log', geo: log, mat: std({ map: repTex(TEX.bark, 3, 1), color: 0x8a7a6a }), n: 40, where: 'forest', s: [.6, 1.1], hue: [.08, .1] },
  ];
  const where = { river: () => { const i = Math.floor(rnd() * (RIVER.length - 1)), t = rnd(), a = RIVER[i], b = RIVER[i + 1], ang = rnd() * 6.3, r = 6 + rnd() * 12; return [a.x + (b.x - a.x) * t + Math.cos(ang) * r, a.y + (b.y - a.y) * t + Math.sin(ang) * r]; }, forest: () => [(rnd() - .5) * 230, 38 + rnd() * 95], edge: () => { const a = rnd() * Math.PI * 2, r = 22 + rnd() * 25; return [Math.cos(a) * r, Math.sin(a) * r]; }, meadow: () => { const a = rnd() * Math.PI * 2, r = 20 + rnd() * 40; return [Math.cos(a) * r, Math.sin(a) * r * .8]; } };
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3(), cc = new THREE.Color();
  for (const S of SPECIES) { const n = isTouch ? Math.floor(S.n * .6) : S.n, im = new THREE.InstancedMesh(S.geo, S.mat, n); im.castShadow = S.name === 'sapling' || S.name === 'log'; im.receiveShadow = true; let k = 0;
    // clustered: plants of one kind grow in patches, like a real meadow
    let cx = 0, cz = 0, left = 0;
    while (k < n) { if (left <= 0) { [cx, cz] = where[S.where](); left = 4 + Math.floor(rnd() * 12); }
      const x = cx + (rnd() - .5) * 6, z = cz + (rnd() - .5) * 6; left--;
      if (riverDist(x, z) < 5.6) continue; if (S.wet && rnd() > .3 + .7 * wetness(x, z)) continue;
      if ((Math.abs(x) < 3.2 && z > 0 && z < 96) || Math.hypot(x, z) < 19.5 || Math.hypot(x - 70, z - 60) < 21.5 || Math.hypot(x - WARREN.x, z - WARREN.z) < 6 || (x > -27 && x < -16 && z > -5 && z < 8) || (x > -15 && x < -5 && z > -13.5 && z < -4.5)) { if (rnd() < .02) left = 0; continue; }
      const sc = S.s[0] + rnd() * (S.s[1] - S.s[0]); m4.compose(v.set(x, groundY(x, z) - (S.name === 'log' ? .05 : 0), z), q.setFromEuler(e.set(0, rnd() * 6.3, 0)), s.set(sc, sc, sc)); im.setMatrixAt(k, m4);
      im.setColorAt(k, cc.setHSL(1, 0, 1).setHSL(S.hue[0] + rnd() * (S.hue[1] - S.hue[0]), .2 + rnd() * .3, .75 + rnd() * .25)); k++; }
    scene.add(im); }
}

// ---- Hollowroot Warren: the goblin dungeon (its caves sit far east, under their own roof) ----
const CH = [{ x: 400, z: 0, r: 8 }, { x: 400, z: -22, r: 9.5 }, { x: 404, z: -46, r: 11 }];
const SEGS = [[400, 12.5, 400, 6], [400, -6, 400, -14], [400, -30, 403, -37]];
function segDist(x, z, [x0, z0, x1, z1]) { const dx = x1 - x0, dz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - x0 - dx * t, z - z0 - dz * t); }
function inWarren(x, z) { for (const c of CH) if (Math.hypot(x - c.x, z - c.z) < c.r - .5) return true; for (const s of SEGS) if (segDist(x, z, s) < 1.3) return true; return false; }
const WALL = { y1: 99 };
const warrenLights = [];
{
  const pts = [];
  for (const c of CH) { const R = c.r + .9, n = Math.ceil(2 * Math.PI * R / 1.15); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, x = c.x + Math.cos(a) * R, z = c.z + Math.sin(a) * R; if (SEGS.some(s => segDist(x, z, s) < 2.4)) continue; pts.push([x, z]); } }
  for (const s of SEGS) { const [x0, z0, x1, z1] = s, len = Math.hypot(x1 - x0, z1 - z0), nx = -(z1 - z0) / len, nz = (x1 - x0) / len;
    for (let t = 0; t <= len + .01; t += 1.05) for (const sd of [-1, 1]) { const x = x0 + (x1 - x0) * t / len + nx * sd * 2.2, z = z0 + (z1 - z0) * t / len + nz * sd * 2.2; if (CH.some(c => Math.hypot(x - c.x, z - c.z) < c.r + .4)) continue; pts.push([x, z]); } }
  pts.push([400, 14], [398.5, 13.8], [401.5, 13.8]);
  const geo = rockGeo(1, 7, 2), mat = std({ map: TEX.stone, color: 0x6a5e54, roughness: 1 });
  const im = new THREE.InstancedMesh(geo, mat, pts.length * 3); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3(); let k = 0;
  for (const [x, z] of pts) for (let l = 0; l < 3; l++) { const sc = 1.1 + rnd() * .6; m4.compose(v.set(x + (rnd() - .5) * .4, .5 + l * 1.6, z + (rnd() - .5) * .4), q.setFromEuler(e.set(rnd() * 3, rnd() * 3, rnd() * 3)), s.set(sc * 1.2, sc * (1.3 + rnd() * .5), sc * 1.2)); im.setMatrixAt(k++, m4); }
  im.receiveShadow = true; scene.add(im);
  const floor = new THREE.PlaneGeometry(60, 80, 30, 40); floor.rotateX(-Math.PI / 2); const fp2 = floor.attributes.position; for (let i = 0; i < fp2.count; i++) fp2.setY(i, (rnd() - .5) * .05); floor.computeVertexNormals();
  mesh(floor, std({ map: repTex(TEX.dirt, 12, 16), color: 0x8a7464, roughness: 1 }), 402, 0, -20, scene, false);
  const ceil = new THREE.PlaneGeometry(60, 80, 40, 50); ceil.rotateX(Math.PI / 2); const cp = ceil.attributes.position; for (let i = 0; i < cp.count; i++) cp.setY(i, Math.sin(cp.getX(i) * .7) * .4 + Math.cos(cp.getZ(i) * .5) * .4 + rnd() * .3); ceil.computeVertexNormals();
  mesh(ceil, std({ map: repTex(TEX.stone, 10, 12), color: 0x5a5048, roughness: 1 }), 402, 4.8, -20, scene, false);
  const stal = new THREE.InstancedMesh(new THREE.ConeGeometry(.18, 1.2, 7).rotateX(Math.PI).translate(0, -.6, 0), mat, 90); k = 0;
  while (k < 90) { const x = 390 + rnd() * 26, z = -58 + rnd() * 70; if (!inWarren(x, z)) continue; const sc = .5 + rnd(); m4.compose(v.set(x, 4.9, z), q.identity(), s.set(sc, sc * (.6 + rnd()), sc)); stal.setMatrixAt(k++, m4); }
  scene.add(stal);
  // glowing crystal clusters (no lights, emissive only)
  const cm = std({ color: 0x7ff0e0, emissive: 0x30c0b0, emissiveIntensity: 1.8, roughness: .2, metalness: .2 });
  for (const [x, z] of [[393, 3], [407, -3], [391.5, -24], [408.5, -18], [394, -48], [414, -40], [410, -56], [399, 9]]) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    for (let i = 0; i < 6; i++) { const c = mesh(new THREE.OctahedronGeometry(.18), cm, (rnd() - .5) * .6, .3, (rnd() - .5) * .6, g, false); c.scale.y = 3 + rnd() * 3; c.rotation.set((rnd() - .5) * .8, rnd() * 3, (rnd() - .5) * .8); } }
  // goblin camp: campfire, grain sacks, bones; boss throne and chest
  const camp = new THREE.Group(); camp.position.set(400, 0, -1); scene.add(camp);
  for (let i = 0; i < 8; i++) mesh(rockGeo(.16, i), rockMat, Math.cos(i / 8 * 6.28) * .6, .05, Math.sin(i / 8 * 6.28) * .6, camp);
  for (let i = 0; i < 4; i++) { const lg = mesh(new THREE.CylinderGeometry(.05, .06, .8, 7), MAT.bark, 0, .12, 0, camp); lg.rotation.set(Math.PI / 2 - .3, i * .8, 0, 'YXZ'); }
  const fl = new THREE.Group(); fl.position.y = .15; camp.add(fl); for (const [r, h, c] of [[.2, .45, 0xff5a10], [.13, .6, 0xff9a30], [.07, .5, 0xffe080]]) { const f = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false })); f.position.y = h / 2; fl.add(f); }
  addCol(400, -1, 1.3, 1.3, .3);
  for (const [x, z] of [[395, -27], [396, -28.5], [405, -17.5]]) { const sk = mesh(new THREE.SphereGeometry(.35, 12, 10), std({ color: 0xb8a07a, roughness: 1 }), x, .3, z); sk.scale.set(1, 1.2, .9); }
  const throne = new THREE.Group(); throne.position.set(404, 0, -54.5); scene.add(throne);
  mesh(rockGeo(1.2, 9), rockMat, 0, .4, 0, throne); mesh(rbox(1.4, 1.8, .4, .1), rockMat, 0, 1.4, -.6, throne);
  for (let i = 0; i < 5; i++) mesh(new THREE.ConeGeometry(.06, .5, 6), std({ color: 0xe8e0c8 }), -.6 + i * .3, 2.5, -.6, throne);
  const chest = new THREE.Group(); chest.position.set(407, 0, -53.5); chest.rotation.y = -.6; scene.add(chest);
  mesh(rbox(1, .55, .6, .03), MAT.wood, 0, .28, 0, chest); const lid = new THREE.Group(); lid.position.set(0, .56, -.3); chest.add(lid);
  mesh(new THREE.CylinderGeometry(.3, .3, 1, 12, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), MAT.wood, 0, 0, .3, lid); for (const x of [-.35, .35]) mesh(boxG(.06, .58, .62), MAT.iron, x, .28, 0, chest);
  addCol(407, -53.5, 1, 1, .6); addCol(404, -54.8, 2, 1.8, 3);
  hint(new THREE.Vector3(407, 0, -52.6), 1.8, () => L.dun.chest ? 'The chest is empty until tomorrow' : L.dun.boss ? "E: Open Gnarltooth's chest" : "A locked chest. Gnarltooth carries the key.", () => {
    if (!L.dun.boss || L.dun.chest) return; L.dun.chest = true; lid.rotation.x = -1.6; L.coins += 60; give('iron', 2, true); give('copper', 3, true); if (rnd() < .5) give('starsilver', 1, true);
    if (rnd() < .4) { const w = HEIRLOOM[L.cls]; if (!L.weapons.includes(w)) { L.weapons.push(w); toast(`Among the loot: a ${WEAPONS[w].name}! Equip it from your bag.`); } }
    toast("Inside: 60 coins, iron and copper ore" + (count('starsilver') ? ', and a sliver of starsilver!' : '.')); gainXp(40, 'clearing the Warren'); });
  chest.userData.lid = lid;
  // ladder of roots back up to the forest, with a shaft of daylight
  for (let i = 0; i < 7; i++) mesh(new THREE.CylinderGeometry(.04, .04, 1.2, 6), MAT.darkwood, 400, .4 + i * .6, 13.2, scene).rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.05, .05, 4.6, 6), MAT.darkwood, 400 + s * .6, 2.3, 13.2);
  const shaft = mesh(new THREE.CylinderGeometry(.9, 1.6, 4.8, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: .12, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }), 400, 2.4, 12.6, scene, false);
  hint(new THREE.Vector3(400, 0, 11.4), 1.8, () => 'E: Climb out of the Warren', () => leaveWarren());
  for (const [x, z, c] of [[400, 2, 0xff9a40], [400, -22, 0xff8a40], [404, -46, 0xff6a30]]) { const l = new THREE.PointLight(c, 0, 18, 1.6); l.position.set(x, 3, z); l.visible = false; scene.add(l); warrenLights.push(l); }
  warrenLights[0].userData.fire = fl;
}
// the entrance: a dead giant tree with a cave mouth between its roots
{
  const W = WARREN, y0 = groundY(W.x, W.z), g = new THREE.Group(); g.position.set(W.x, y0, W.z); scene.add(g);
  const tg = new THREE.CylinderGeometry(2.3, 3.4, 8, 20, 6, true); const tp = tg.attributes.position;
  for (let i = 0; i < tp.count; i++) { const a = Math.atan2(tp.getZ(i), tp.getX(i)), k = 1 + Math.sin(a * 6) * .08 + Math.sin(tp.getY(i) * 1.3 + a * 3) * .05; tp.setX(i, tp.getX(i) * k); tp.setZ(i, tp.getZ(i) * k); if (tp.getY(i) > 3.9) tp.setY(i, tp.getY(i) + Math.sin(a * 5) * .9); }
  tg.computeVertexNormals(); mesh(tg, std({ map: repTex(TEX.bark, 4, 3), color: 0x7a6a5a, side: THREE.DoubleSide }), 0, 4, 0, g);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + .2; if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < .45) continue;
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(Math.cos(a) * 2.4, 1.6, Math.sin(a) * 2.4), new THREE.Vector3(Math.cos(a) * 3.6, .9, Math.sin(a) * 3.6), new THREE.Vector3(Math.cos(a) * 5, -.3, Math.sin(a) * 5)]);
    mesh(new THREE.TubeGeometry(curve, 12, .42, 8), MAT.bark, 0, 0, 0, g); }
  for (const a of [-.5, .5]) { const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(2.6, 3, a * 2.4), new THREE.Vector3(3.6, 1.5, a * 3), new THREE.Vector3(4.2, -.2, a * 3.4)]); mesh(new THREE.TubeGeometry(curve, 12, .5, 8), MAT.bark, 0, 0, 0, g); }
  const mouth = mesh(new THREE.CircleGeometry(1.6, 24, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0x050302 }), 3.25, 0, 0, g, false); mouth.rotation.y = Math.PI / 2;
  const dark = mesh(new THREE.SphereGeometry(1.7, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x020101, side: THREE.BackSide }), 2.4, 0, 0, g, false); dark.scale.set(1, 1, .9);
  for (let i = 0; i < 6; i++) mesh(rockGeo(.5 + rnd() * .4, i + 20), rockMat, 3.4 + rnd() * 1.5, .1, (i - 2.5) * .9, g);
  const warn = signTex(384, 256, (c, w, h) => { woodBg(c, w, h, '#4a2a18'); carved(c, 'HOLLOWROOT', w / 2, 52, 40, '#ffe7b0'); carved(c, 'WARREN', w / 2, 100, 40, '#ffe7b0'); carved(c, 'GOBLINS · KEEP OUT', w / 2, 158, 28, '#ff8a6a'); carved(c, 'guild advises level 3+', w / 2, 208, 22, '#f1c86a'); });
  const sp = new THREE.Group(); sp.position.set(W.x + 6.5, groundY(W.x + 6.5, W.z + 3.2), W.z + 3.2); sp.rotation.y = Math.PI / 2 - .5; scene.add(sp);
  mesh(new THREE.CylinderGeometry(.06, .07, 1.7, 8), MAT.darkwood, 0, .85, 0, sp); const sb = signBoard(1.1, .74, warn, 0, 1.45, .07, 0, sp); sb.rotation.z = .08;
  addCol(W.x, W.z, 6.6, 6.6, 20);
  hint(new THREE.Vector3(W.x + 4.4, 0, W.z), 2.4, () => 'E: Enter Hollowroot Warren (goblin dungeon)', () => enterWarren());
}
function fadeTo(f) { const el = $('fade'); el.style.opacity = 1; setTimeout(() => { f(); setTimeout(() => el.style.opacity = 0, 150); }, 600); }
function enterWarren() { if (riding) dismount(); fadeTo(() => { syncWarren(); setPose('stand'); pos.set(400, 0, 10.4); vel.set(0, 0, 0); yaw = Math.PI; toast('Hollowroot Warren. Goblins are Common beasts; their chieftain Gnarltooth is a Spirit beast. Press T for your torch.'); }); }
function leaveWarren() { fadeTo(() => { pos.set(WARREN.x + 4.6, groundY(WARREN.x + 4.6, WARREN.z), WARREN.z); vel.set(0, 0, 0); yaw = Math.PI / 2; }); }

// ---- goblins (anime model, green skin, big ears, crude clubs) ----
const goblins = [];
const GOB = [[398, -2.5, 2], [402.5, 1.5, 2], [401, -4.8, 3], [396.5, -20, 4], [403.5, -24.5, 4], [399.5, -27, 5], [400.5, -42, 6], [408.5, -45, 6], [404, -51, 9, 1]];
function spawnGoblins() {
  const base = BASE[0], skin = std({ color: 0x7aa858, roughness: .7 });
  GOB.forEach(([x, z, lv, boss], i) => {
    const { holder, rig } = makeNPC(base, [[/body_bake|^arm_mat|^eye$/i, 0x7ac050], [/^hair/i, 0x2a3018], [/^huku|wear/i, boss ? 0x5a2a20 : 0x6a5434]], boss ? 1.8 : 1.0 + lv * .02);
    holder.position.set(x, 0, z); holder.visible = false;
    const head = rig.b.head; if (head) for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.04, .24, 8), skin); e.position.set(s * .1, .07, -.01); e.rotation.z = -s * 1.35; e.rotation.x = .2; head.add(e); }
    const club = new THREE.Group(); const c1 = new THREE.Mesh(new THREE.CylinderGeometry(boss ? .07 : .045, .025, boss ? .8 : .55, 8), MAT.bark); c1.position.y = boss ? .35 : .22; club.add(c1);
    for (let k = 0; k < (boss ? 6 : 3); k++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(.015, .07, 5), MAT.iron); sp.position.set(Math.cos(k * 2) * .05, (boss ? .55 : .35) + k * .03, Math.sin(k * 2) * .05); sp.rotation.z = Math.cos(k * 2) * -1.4; club.add(sp); }
    if (rig.b.rightHand) { rig.b.rightHand.add(club); club.position.set(-.06, -.01, .02); club.rotation.set(Math.PI / 2, 0, Math.PI / 2); }
    if (boss && head) for (let k = 0; k < 7; k++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(.018, .1, 5), std({ color: 0xe8e0c8 })); const a = k / 7 * Math.PI * 2; sp.position.set(Math.cos(a) * .09, .2, Math.sin(a) * .09); head.add(sp); }
    const max = boss ? 420 : 30 + lv * 10;
    goblins.push({ i, g: holder, rig, home: new THREE.Vector3(x, 0, z), lv, boss: !!boss, hp: max, max, cd: 0, dead: 0, flash: 0, angry: 0, kind: 'goblin', name: boss ? 'Gnarltooth, goblin chieftain' : 'Goblin', grade: boss ? 'Spirit beast' : 'Common beast', st: { phase: rnd() * 6 } });
  });
}
function syncWarren() { if (!L.dun || L.dun.day !== L.day) L.dun = { day: L.day, killed: [], boss: false, chest: false };
  for (const e of goblins) { const dead = L.dun.killed.includes(e.i); e.dead = dead ? 1 : 0; e.hp = e.max; e.angry = 0; e.g.position.copy(e.home); } }
function killGoblin(e) {
  e.dead = 1; e.g.visible = false; L.dun.killed.push(e.i);
  const c = 3 + e.lv * 2; L.coins += c; gainXp(e.boss ? 300 : 30 + e.lv * 10, e.boss ? 'defeating Gnarltooth' : 'defeating a goblin');
  if (e.boss) { L.dun.boss = true; give('tusk', 3, true); banner('Gnarltooth defeated'); toast(`Gnarltooth falls. You take his key and ${c} coins. His chest is by the throne.`); questKill('boss'); }
  else { if (rnd() < .6) give('tusk', 1, true); toast(`The goblin collapses. You find ${c} coins${count('tusk') ? ' and a tusk' : ''}.`); questKill('goblin'); }
}
const enemies = () => foxes.concat(goblins, hunters, FAUNA.huntable(), WILDB.filter(b => b.dead <= 0 && b.g.visible), MONSTERS.filter(m => m.dead <= 0 && m.g.visible), WARDEN && WARDEN.dead <= 0 && WARDEN.g.visible ? [WARDEN] : [], EXAM && EXAM.e.dead <= 0 ? [EXAM.e] : []);
let target = null;
function hitEnemy(e, dmg) { if (e.kind === 'wildbeast') { hitWild(e, dmg); return; } if (e.kind === 'guardian') { hitWarden(e, dmg); return; } if (e.kind === 'animal') { FAUNA.hit(e, dmg); return; } if (e.kind === 'monster') { hitMonster(e, dmg); return; } if (e.kind === 'npc') { hitVillager(e, dmg); return; } if (e.kind === 'hunter') { hitHunter(e, dmg); return; } e.hp -= dmg; e.flash = .2; e.angry = 8; target = { e, t: 5 }; if (e.hp <= 0) (e.kind === 'goblin' ? killGoblin : killFox)(e); }
function killFox(f) { f.dead = 45; f.g.visible = false; ecoTake('spiritfox', f.g.position.x, f.g.position.z); const c = 4 + f.lv; L.coins += c; gainXp(25 + f.lv * 8, 'defeated a spirit fox'); const core = rnd() < .5; if (core) give('foxcore', 1, true); if (rnd() < .6) give('spirit_meat', 1, true);
  toast(`The spirit fox fades into mist. You find ${c} coins${core ? ' and a glowing spirit core' : ''}.`); questKill('fox'); }
function updateGoblins(dt, t) {
  const inW = pos.x > 350;
  for (const e of goblins) {
    e.g.visible = inW && !(e.dead > 0); if (!inW || e.dead > 0) continue;
    const to = pos.clone().sub(e.g.position); to.y = 0; const d = to.length(); e.angry = Math.max(0, e.angry - dt);
    e.fear = Math.max(0, (e.fear || 0) - dt); const chase = e.fear <= 0 && ((d < (e.boss ? 11 : 8.5) && pose === 'stand') || e.angry > 0);
    const goal = chase ? pos : e.home, dir = goal.clone().sub(e.g.position); dir.y = 0; const dl = dir.length(); let mv = false;
    if (dl > (chase ? (e.boss ? 1.6 : 1.15) : .4)) { dir.normalize(); const sp = chase ? (e.boss ? 2.4 : 3.1) : 1.2, nx = e.g.position.x + dir.x * sp * dt, nz = e.g.position.z + dir.z * sp * dt;
      if (inWarren(nx, nz)) { e.g.position.x = nx; e.g.position.z = nz; } e.g.rotation.y = Math.atan2(dir.x, dir.z); mv = true; }
    else if (chase) e.g.rotation.y = Math.atan2(to.x, to.z);
    e.st.walk = mv ? 1 : 0; e.st.run = mv && chase; if (mv) e.st.phase += dt * (chase ? 10 : 6); e.st.swing = Math.max(0, (e.st.swing || 0) - dt); e.st.stoop = .2;
    e.cd -= dt; if (d < (e.boss ? 2.1 : 1.6) && e.cd <= 0 && !anyOverlay() && phase === 'play') { e.cd = e.boss ? 1.7 : 1.3; e.st.swing = .3; damage(Math.round((4 + e.lv * 1.6) * (e.boss ? 1.8 : 1)), e.boss ? 'Gnarltooth the goblin chieftain' : 'a goblin'); }
    animate(e.rig, e.st, t); e.g.position.y = e.flash > 0 ? .08 : 0; if (e.flash > 0) e.flash -= dt;
  }
}

// ---- outfits on the player: recolour the clothes and add capes, robes, pads or sashes ----
function measureBody() { const B = {}; player.updateMatrixWorld(true);
  for (const b of ['hips', 'chest', 'upperChest', 'neck', 'leftUpperArm', 'rightUpperArm', 'leftUpperLeg', 'leftLowerLeg']) { const o = pv.rig.b[b]; if (!o) continue; const v = new THREE.Vector3(); o.getWorldPosition(v); B[b] = pv.holder.worldToLocal(v); }
  B.chest = B.upperChest || B.chest; return B; }
function applyOutfit() {
  if (!pv) return; const o = OUTFITS[L.outfit] || OUTFITS.village, re = (L.look || 0) === 0 ? /^huku|wear_metal/i : /Tops_01|Bottoms_01/i, tint = new THREE.Color(o.tint);
  pv.vrm.scene.traverse(m => { if (!m.isMesh) return; for (const mat of (Array.isArray(m.material) ? m.material : [m.material])) { if (!re.test(mat.name)) continue; const u = mat.userData;
    if (!u.orig) u.orig = { c: mat.color ? mat.color.clone() : null, s: mat.shadeColorFactor ? mat.shadeColorFactor.clone() : null };
    if (u.orig.c) mat.color.copy(u.orig.c).multiply(tint); if (u.orig.s) mat.shadeColorFactor.copy(u.orig.s).multiply(tint); } });
  if (pv.acc) for (const a of pv.acc) a.parent.remove(a); pv.acc = []; pv.cape = null; if (pv.raceParts) for (const c of pv.raceParts.cloth) c.visible = !o.acc; if (!o.acc) return;
  const B = pv.body, sw = Math.abs(B.leftUpperArm.x - B.rightUpperArm.x) / 2, hipW = Math.max(sw * .85, Math.abs(B.leftUpperLeg.x) * 1.9), mat = std({ color: o.accCol, roughness: .85, side: THREE.DoubleSide });
  const add = m => { pv.holder.add(m); pv.acc.push(m); return m; };
  const robe = (len) => { const top = B.hips.y + .09, bot = B.leftLowerLeg.y - len, pts = []; for (let i = 0; i <= 8; i++) { const k = i / 8; pts.push(new THREE.Vector2(hipW * (1.02 + (1 - k) * (1 - k) * .85), bot + (top - bot) * k)); }
    const m = add(new THREE.Mesh(new THREE.LatheGeometry(pts, 28), mat)); m.position.set(B.hips.x, 0, B.hips.z); m.scale.z = .82; m.castShadow = true; };
  const belt = (c, y) => { const b = add(new THREE.Mesh(new THREE.TorusGeometry(hipW * 1.04, .016, 6, 32), std({ color: c, roughness: .5, metalness: .2 }))); b.rotation.x = Math.PI / 2; b.scale.y = .82; b.position.set(B.hips.x, y, B.hips.z); };
  if (o.acc === 'cape') { const top = B.leftUpperArm.y + .03, bot = B.leftLowerLeg.y - .02, g = new THREE.PlaneGeometry(1, 1, 8, 12), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const u = p.getX(i) + .5, v = p.getY(i) + .5, w = sw * (2.3 + (1 - v) * 1.3), x = (u - .5) * w; p.setXYZ(i, x, (v - 1) * (top - bot), Math.pow(x / (sw * 1.6), 2) * .1 + Math.sin(u * 18) * .008 * (1 - v)); }
    g.computeVertexNormals(); const c = new THREE.Mesh(g, mat); c.castShadow = true; const piv = add(new THREE.Group()); piv.position.set(B.chest.x, top, B.chest.z - sw * .78); piv.add(c); pv.cape = piv;
  }
  if (o.acc === 'pads') { for (const s of [B.leftUpperArm, B.rightUpperArm]) { const p = add(new THREE.Mesh(new THREE.SphereGeometry(sw * .42, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), std({ color: o.accCol, roughness: .55, metalness: .1 }))); p.position.set(s.x * 1.15, s.y + .015, s.z); p.scale.set(1, .6, 1.1); }
    belt(0x3a2412, B.hips.y + .07); }
  if (o.acc === 'robe') { robe(.12); belt(o.accCol === 0xe8f0ff ? 0x2c4c9a : 0xc9a14a, B.hips.y + .09); }
  if (o.acc === 'sash') { belt(o.accCol, B.hips.y + .08); const s = add(new THREE.Mesh(new THREE.TorusGeometry(sw * 1.05, .02, 6, 36), std({ color: o.accCol, roughness: .4, metalness: .3 }))); s.position.set(B.chest.x, (B.chest.y + B.hips.y) / 2 + .04, B.chest.z); s.rotation.set(Math.PI / 2, .55, 0); s.scale.set(1, .8, 1); }
}

// ---- birth fate: village and family are rolled (see design doc: kingdoms, villages and your birth family) ----
const LANDS = [
  { realm: 'Kingdom of Varendell', villages: ['Willowmere', 'Saltreach', 'Greywall'], high: 'House Corvane', minor: 'House Tessmark', noble: 'noble' },
  { realm: 'the Silverleaf Concord', villages: ['Silverbough', 'Mossveil Hollow', 'Lanternleaf'], high: 'the Silverbough elders', minor: 'a Lanternleaf elder family', noble: 'elder' },
  { realm: 'the Ashmane clans', villages: ['Ashmane Camp', 'Redfern Steppe', 'Howling Crag'], high: "the Ashmane chieftain's line", minor: 'a Redfern war-family', noble: 'chieftain' },
  { realm: 'Ironhold Deeps', villages: ['Deepforge', 'Copperhall'], high: 'the Deepforge forge-lords', minor: 'a Copperhall guild family', noble: 'forge-lord' },
  { realm: 'the shrine villages', villages: ['Mistveil Shrine', 'Cloudstep Hermitage'], high: 'the Cloudstep shrine-keepers', minor: 'a Mistveil shrine family', noble: 'shrine-keeper' },
];
const SECRET = ['Ravenstep: press Q to dash through enemies', 'Rootspeech: useful herbs glow for you', 'Blood Howl: press Q to make nearby enemies flee', 'Anvil Heart: weapon upgrades cost half', 'Lakesong: +10% XP from everything'];
const TRADES = [['farming', 'You start with a sickle and a basket of berries.'], ['smithing', 'You start with a pickaxe and already know how to mine.'], ['hunting', 'Your weapon starts at +1.'], ['herbalism', 'You start with a sickle and know alchemy.']];
const an = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
function rollFate(life) {
  const land = LANDS[life.race], r = Math.random() * 100;
  const cls = r < 5 ? 'orphan' : r < 65 ? 'commoner' : r < 83 ? 'merchant' : r < 97 ? 'minor' : 'high';
  const BUILT = cls === 'high' && life.race < 2 ? [['Varenhold'], ['Silverbough']][life.race] : [['Willowmere', 'Willowmere', 'Brookhollow', 'Redbarrow', 'Thornfield', 'Ferncross', 'Stonebridge', 'Varenhold', 'Varenhold'], ['Lanternleaf', 'Lanternleaf', 'Silverbough'], ['Ashmane Camp'], ['Deepforge'], ['Cloudstep Hermitage']][life.race];
  const f = { village: BUILT[Math.floor(Math.random() * BUILT.length)], realm: land.realm, cls };
  const lines = [];
  if (cls === 'orphan') { life.coins = 0; f.family = 'no family'; f.blood = Math.random() < .2; lines.push('No coins and no family name. Some orphans carry a bloodline no one knows about.'); }
  if (cls === 'commoner') { const [t, note] = TRADES[Math.floor(Math.random() * 4)]; f.family = `a ${t} family`; f.trade = t; life.coins = 10; lines.push(note);
    life.tools = {}; life.skills = {}; life.inv = {};
    if (t === 'farming') { life.tools.sickle = 1; life.inv.berries = 6; } if (t === 'smithing') { life.tools.pickaxe = 1; life.skills.mining = 1; } if (t === 'hunting') { life.heirloom = 'hunting_bow'; life.heirAge = 12; } if (t === 'herbalism') { life.tools.sickle = 1; life.skills.alchemy = 1; } }
  if (cls === 'merchant') { f.family = 'a merchant family'; life.coins = 80; lines.push('80 coins to start, saved by your parents.'); }
  if (cls === 'minor') { f.family = land.minor; life.coins = 150; life.manual = true; lines.push(`${an(land.noble).replace(/^a/, 'A')} family. 150 coins, a tutor, and the family library: meditation gives 25% more XP.`); }
  if (cls === 'high') { f.family = land.high; life.coins = 300; life.manual = true; f.secret = life.race; life.heirloom = HEIRLOOM[life.cls]; life.heirAge = 16; lines.push(`A family heirloom waits for you: ${WEAPONS[life.heirloom].name}. Your family will give it to you at 16. Until then, find, buy or earn your own.`); lines.push(`A great ${land.noble} house. 300 coins, a large library, and a secret technique only your family knows.`, SECRET[life.race]); }
  f.ward = f.village !== 'Willowmere';
  life.fate = f; return lines;
}
function showFate(lines) {
  const f = L.fate, R = RACES[L.race];
  $('fateText').innerHTML = `<p style="font-size:17px;margin:0 0 10px">You are born ${an(R.name.toLowerCase())} in <b>${esc(f.village)}</b>, in ${esc(f.realm)}, into <b>${esc(f.family)}</b>.</p>`
    + lines.map(l => `<p class="small" style="margin:4px 0">${esc(l)}</p>`).join('')
    + `<p class="small" style="margin-top:10px">You begin inside your family's home in ${esc(f.village)}. Walk to the front door and tap <b>Go outside</b>. From age 5 you may leave the village and explore the world.</p>`
    + (L.weapon ? '' : '<p class="small" style="margin-top:10px">You own no weapon yet. Buy one from Brakka or Sable, or find one in the wild.</p>') + '<p class="small" style="opacity:.7;margin-top:10px">Your family never limits your power: only your level does. A new life rolls a new fate.</p>';
  show('fate');
}
$('fateGo').onclick = () => { hideScreens(); };
let dashCd = 0;
function familySkill() {
  if (!L.fate || L.fate.secret === undefined) return;
  if (dashCd > 0) { toast('Your technique needs a moment to recover.'); return; }
  if (L.fate.secret === 0) { dashCd = 3; const fx = Math.sin(yaw), fz = Math.cos(yaw); for (let i = 0; i < 25; i++) { const nx = pos.x + fx * .2, nz = pos.z + fz * .2; if (blocked(nx, nz, .22, pos.y)) break; pos.x = nx; pos.z = nz; } swing = .3; toast('Ravenstep!'); }
  if (L.fate.secret === 2) { dashCd = 12; let n = 0; for (const e of enemies()) { if (e.dead > 0 || e.g.position.distanceTo(pos) > 12) continue; e.angry = 0; e.fear = 5; n++; } pulse = 1; toast(n ? `Your Blood Howl sends ${n} ${n > 1 ? 'enemies' : 'enemy'} running.` : 'Your Blood Howl echoes. Nothing is near.'); }
}


// ================= LIVING WORLD: skills, people, guild reception, houses, law, horses, meditation =================
// ---- skills that grow with practice (0 to 100) ----
const skill = k => Math.floor((L && L.sk[k]) || 0);

// ================= LEARNING SPEED: species first, class second (Samba, 2026-12-18) =================
// Your species sets how fast you learn each kind of skill; your class multiplies on top of that and sets how far you can go.
// So an elf swordsman still learns magic faster than a human swordsman, but a human mage beats both at spells.
const SKILL_KIND = { sword: 'weapon', spear: 'weapon', bow: 'weapon', dagger: 'weapon', fist: 'body', magic: 'magic', mining: 'craft', smithing: 'craft', alchemy: 'craft', herbalism: 'craft', riding: 'body', evasion: 'body', stealth: 'body', hunting: 'body', persuasion: 'social' };
const SPECIES_LEARN = [ // human, elf, beastkin, dwarf, spiritborn
  { weapon: 1.25, magic: 1.25, body: 1.25, craft: 1.25, social: 1.3 },   // humans: quick at everything, short lives
  { weapon: .9, magic: 1.5, body: 1, craft: .95, social: 1, bow: 1.35 }, // elves: born to magic and the bow
  { weapon: 1.15, magic: .7, body: 1.45, craft: .85, social: .9 },       // beastkin: bodies first
  { weapon: 1.05, magic: .85, body: .9, craft: 1.6, social: .85 },       // dwarves: the forge and the mine
  { weapon: .9, magic: 1.35, body: 1, craft: 1, social: 1.1 } ];         // spiritborn: close to the world's energy
const CLASS_LEARN = [ // mage, weapon master, martial artist, elementalist
  { weapon: .7, magic: 1.35, body: .9, craft: 1, social: 1 }, { weapon: 1.4, magic: .65, body: 1.05, craft: 1, social: 1 },
  { weapon: .9, magic: .7, body: 1.4, craft: 1, social: 1 }, { weapon: .75, magic: 1.3, body: .9, craft: 1, social: 1 } ];
const CLASS_CAP = [ { weapon: 60, magic: 100, body: 80 }, { weapon: 100, magic: 55, body: 90 }, { weapon: 75, magic: 55, body: 100 }, { weapon: 60, magic: 100, body: 80 } ];
function learnRate(k) { const c = SKILL_KIND[k] || 'body', S = SPECIES_LEARN[L.race] || SPECIES_LEARN[0]; return (S[k] || S[c] || 1) * ((CLASS_LEARN[L.cls] || {})[c] || 1) * (typeof buffM === 'function' ? buffM('learn') : 1); }
function skillCap(k) { const c = SKILL_KIND[k] || 'body', base = (CLASS_CAP[L.cls] || {})[c] ?? 100, S = SPECIES_LEARN[L.race] || SPECIES_LEARN[0]; return Math.min(100, base + ((S[k] || S[c] || 1) >= 1.3 ? 15 : 0)); }
function practice(k, amt) { amt *= learnRate(k); const before = skill(k); L.sk[k] = Math.min(skillCap(k), (L.sk[k] || 0) + amt * .3 / (1 + (L.sk[k] || 0) / 15)); const now = skill(k); if (now > before && (now <= 3 || now % 5 === 0)) toast(`${SKILLS[k]} skill rose to ${now}.`); }
// ---- relationships ----
const REL_START = { 'Granny Lio': 80, 'Tomo': 40 };
const rel = name => L.rel[name] ?? (REL_START[name] ?? 5);
function addRel(name, d) { L.rel[name] = Math.max(-100, Math.min(100, rel(name) + d)); }
function relName(name) { const r = rel(name); return r < -30 ? 'Enemy' : r < 0 ? 'Disliked' : r < 15 ? 'Stranger' : r < 40 ? 'Acquaintance' : r < 70 ? 'Friend' : 'Close friend'; }
function meetNPC(n) { const k = 'talk_' + n.name; if (L.liked[k] !== L.day) { L.liked[k] = L.day; addRel(n.name, 2); practice('persuasion', 1); } }
function withSocial(n, nodes) {
  const o = nodes[0].opts, extra = [];
  { const tk = !n.guard || !L.wanted ? teachSkill(n) : null; if (tk) { { const ta = teacherArt(n); if (ta && !artKnown(ta)) extra.push([`Show me a technique (${ARTS[ta].name})`, -1, () => demoArt(n, ta)]); } if (L.masters && L.masters[n.name]) extra.push([`Teach me ${SKILLS[tk].toLowerCase()} today, master.`, -1, () => lesson(n)]); else extra.push([`Ask to be your student (${SKILLS[tk]})`, -1, () => askStudent(n)]); } }
  if (count('wine')) extra.push([`Give a jar of spirit wine`, -1, () => { take('wine'); addRel(n.name, 25); practice('persuasion', 3); toast(`${n.name}'s eyes widen at the red-sealed jar. "Spirit wine? You honour me." You are now: ${relName(n.name)}.`); }]);
  const gift = ['foxcore', 'moonpetal', 'emberroot', 'silverfern', 'berries', 'browncap'].find(k => count(k));
  if (gift) extra.push([`Give a gift: ${ITEMS[gift].name}`, -1, () => { take(gift); const fr = folkRec(n), T = TRAITS[fr.trait], like = fr.likes === gift, hate = fr.hates === gift;
    addRel(n.name, hate ? 1 : like ? 14 : ['berries', 'browncap'].includes(gift) ? 4 : 8); fr.mood = Math.min(1, fr.mood + (hate ? -.1 : .15)); practice('persuasion', 2); folkSpeak(n, hate ? T.bad : like ? T.like : T.ok, 1.1 * T.slow); setTimeout(() => toast(`You are now: ${relName(n.name)}${like ? ` (${n.name} loves ${ITEMS[gift].name.toLowerCase()})` : ''}.`), 2600); }]);
  if (n.crowd && !n.child && !n.guard) { const fr = folkRec(n), T = TRAITS[fr.trait], J = jobOf(n);
    if (J) { extra.push(['How is work going?', -1, () => folkSpeak(n, `I'm a ${J[1]}. ${fr.sk >= 60 ? 'Been at it long enough to be ' : 'I\'d say I\'m '}${skillWord(fr.sk)}. ${fr.sold > 0 ? `I've sold ${fr.sold} ${J[4]} so far${fr.tools ? `, and I've bought better tools ${fr.tools > 1 ? fr.tools + ' times' : 'once'}` : ''}.` : 'Haven\'t sold much yet.'} ${fr.mood > .7 ? 'Life is good.' : fr.mood < .35 ? 'Times are hard.' : 'Can\'t complain.'}`, .9 * T.slow)]);
      if (fr.stock > 0) { const pr = folkPrice(fr, J); extra.push([`Buy ${ITEMS[J[2]].name} (${pr} coins, ${fr.stock} left)`, -1, () => { if (L.coins < pr) { folkSpeak(n, fr.trait === 'greedy' ? 'No coin, no deal.' : 'You\'re a little short, friend.', .8); return; } L.coins -= pr; fr.coins += pr; fr.stock--; fr.sold++; give(J[2]); folkSave(); folkSpeak(n, oneOf(['Pleasure doing business.', 'Fresh today, that is.', 'Come back any time.']), .7); }]); } }
    if (!n._op) { n._op = 1; nodes[0] = { ...nodes[0], line: folkOpener(n) + ' ' + nodes[0].line }; } }
  const H = n.house && HOUSES.find(h => h.id === n.house);
  if (H && !L.keys.includes(H.id)) { extra.push([`Could I borrow the key to ${H.label}?`, -1, () => askKey(n, H)]); extra.push([`Sell me a key to ${H.label} (${H.price} coins)`, -1, () => buyKey(n, H)]); }
  if (n.guard && L.bounty > 0) extra.push([`Pay my bounty (${L.bounty} coins)`, -1, payBounty]);
  if (repAt(n.vid) >= 35 && !n.guard && !n.child && L.quests.length && n.lv >= 4 && !HELPER) extra.push([`Will you help me with my job? (${L.quests.length} active)`, -1, () => askHelp(n)]);
  o.splice(Math.max(0, o.length - 1), 0, ...extra); return nodes;
}
// Anyone with a skill can teach it. Their job decides the skill; their level decides how far they can take you.
function teachSkill(n) { if (n.teach) return n.teach.skill; if (n.child || /child/.test(n.role || '')) return null; const r = (n.role || '').toLowerCase();
  const map = [[/guard|watch|warden|captain|soldier|knight|warrior/, 'sword'], [/spear|lancer/, 'spear'], [/hunt|archer|ranger|trapper/, 'bow'], [/monk|brawler|wrestler/, 'fist'], [/mage|witch|wizard|sorcer|shaman|priest|monk/, 'magic'], [/mine|miner|quarr/, 'mining'],
    [/herb|healer|gardener|farmer|forager/, 'herbalism'], [/alchem|apothec/, 'alchemy'], [/smith|forge|armour|armor/, 'smithing'], [/stable|groom|rider|herder|courier/, 'riding'], [/merchant|trader|innkeep|baker|councillor|elder|chief|clerk|scribe/, 'persuasion'], [/thief|scout|spy/, 'stealth'], [/butcher|tanner|fisher/, 'hunting'], [/dancer|acrobat/, 'evasion']];
  for (const [re, k] of map) if (re.test(r)) return k; return ['persuasion', 'fist', 'herbalism', 'hunting'][(n.name || '').length % 4]; }
const npcSkillLv = n => Math.min(100, 8 + (n.lv || 1) * 3);
function askStudent(n) { const k = teachSkill(n); L.masters ||= {};
  if (rel(n.name) < 0 || repAt(n.vid) <= -20) { toast(`${n.name}: "Teach you? I don't even trust you."`); return; }
  if (skill(k) >= npcSkillLv(n)) { toast(`${n.name}: "You already know more ${SKILLS[k].toLowerCase()} than I do."`); return; }
  const ok = rel(n.name) >= 10 || n.lv <= L.level + 5 || Math.random() < .5 + rel(n.name) / 40;
  if (!ok) { addRel(n.name, 1); toast(`${n.name} studies you for a long moment. "Not yet. Come back when we know each other better."`); return; }
  L.masters[n.name] = k; addRel(n.name, 3); toast(`${n.name} accepts you as a student of ${SKILLS[k].toLowerCase()}. Come for a lesson once a day.`); }
function lesson(n) { const k = teachSkill(n), cap = npcSkillLv(n);
  if (skill(k) >= cap) { toast(`${n.name}: "I have nothing left to teach you. Find a stronger master."`); delete L.masters[n.name]; return; }
  const key = 'teach_' + n.name; if (L.liked[key] === L.day) { toast(`${n.name}: "Enough for today. Practice what I showed you."`); return; }
  L.liked[key] = L.day; practice(k, 6 + Math.min(10, n.lv / 3)); addRel(n.name, 2); L.energy = Math.max(0, L.energy - 10);
  gainXp(Math.round(6 + n.lv * 1.5), `a lesson from ${n.name}`); toast(`${n.name}: ${n.teach ? n.teach.line : oneOf(['"Again. Slower this time."', '"Good. Now do it without thinking."', '"Watch my hands, not my face."', '"That was better. Tomorrow, faster."'])} (${SKILLS[k]} ${Math.round(skill(k))}/${cap})`); }
function teachMe(n) {
  const k = 'teach_' + n.name; if (L.liked[k] === L.day) { toast(`${n.name}: "Enough for today. Practice what I showed you."`); return; }
  L.liked[k] = L.day; practice(n.teach.skill, 8); addRel(n.name, 2); L.energy = Math.max(0, L.energy - 10);
  gainXp(Math.round(8 + n.lv * 2 * (n.lv > L.level ? 1.5 : .5)), `a lesson from ${n.name}`); toast(`${n.name}: ${n.teach.line}`);
}
function askKey(n, H) { const need = 40 - skill('persuasion') / 4;
  if (rel(n.name) >= need) { L.keys.push(H.id); toast(`${n.name} hands you a spare key to ${H.label}. "Don't make me regret it."`); }
  else { addRel(n.name, -1); toast(`${n.name}: "I don't know you well enough for that." (You are: ${relName(n.name)}. Friends lend keys.)`); } }
function buyKey(n, H) { if (rel(n.name) < 15) { toast(`${n.name}: "Sell my house key to a stranger? No."`); return; } if (L.coins < H.price) { toast('Not enough coins.'); return; } L.coins -= H.price; L.keys.push(H.id); toast(`${n.name} sells you a key to ${H.label}.`); }

// ---- more people, each with a role, a route and a home ----
const NPC_EXTRA_INFO = {
  'Granny Lio': { lv: 3 }, 'Tomo': { lv: 2 },
  'Elder Varn': { lv: 14, house: 'elder', teach: { skill: 'persuasion', line: '"Ask with your eyes first, your mouth second."' } },
  'Brakka': { lv: 12, house: 'smith', teach: { skill: 'smithing', line: '"Listen to the ring of the steel. Dull ring, bad fold."' } },
  'Mira': { lv: 8, house: 'herb', teach: { skill: 'alchemy', line: '"Low fire, patience, and never stir clockwise twice."' } },
  'Wen': { lv: 5, house: 'tailor' }, 'Hessa': { lv: 10, house: 'lodge' },
  'Kaelen': { lv: 28, teach: { skill: 'magic', line: '"Breathe in for four, hold the spark for four, release."' } },
};
const M0 = (hair, cloth) => [[/^hair/i, hair], [/^huku|wear/i, cloth]], M1 = (hair, top, bot) => [[/HAIR/i, hair], [/Tops/i, top], [/Bottoms/i, bot]];
const EXTRA_NPCS = [
  { name: 'Captain Dorran', role: 'captain of the guard', look: 0, rules: M0(0x3a2a1a, 0x8a96a8), h: 1.88, lv: 22, guard: true, prop: 'spear', route: [[0, -6], [14, 0], [8, 14], [-8, 14], [-16, 3], [-6, -6]], home: [0, -6], teach: { skill: 'sword', line: '"Feet apart. Strike from the hips, not the shoulder."' } },
  { name: 'Ilse', role: 'gate guard', look: 1, rules: M1(0xd8c070, 0x8a96a8, 0x40404a), h: 1.72, lv: 15, guard: true, prop: 'spear', route: [[-3, 22], [3, 22], [3, 29], [-3, 29]], home: [0, 22] },
  { name: 'Benno', role: 'village guard', look: 0, rules: M0(0x1a1a1a, 0x7a8698), h: 1.8, lv: 12, guard: true, prop: 'spear', route: [[-6, -19], [6, -19], [11, -27], [-11, -27]], home: [0, -19] },
  { name: 'Rook', role: 'hunter', look: 0, rules: M0(0x6a4a2a, 0x4a5a30), h: 1.82, lv: 16, prop: 'bow', route: [[-8, 37], [-20, 52], [-6, 62], [10, 48]], home: [-16, -24], teach: { skill: 'stealth', line: '"Walk on the outer edge of your feet. Beasts hear heels."' } },
  { name: 'Saya', role: 'hunter', look: 1, rules: M1(0x3a2a1a, 0x5a6a3a, 0x3a3020), h: 1.66, lv: 14, prop: 'bow', route: [[44, 50], [50, 72], [40, 78], [38, 56]], home: [16.5, -21.5], teach: { skill: 'herbalism', line: '"Cut above the second leaf and the plant grows back."' } },
  { name: 'Sable', role: 'wandering mage', look: 1, rules: M1(0xe8e8f0, 0x5a3a8a, 0x2a1a3a), h: 1.7, lv: 24, prop: 'staff', route: [[-6.6, 0.5], [-6.6, 4.5]], home: [-13, 10], teach: { skill: 'magic', line: '"Magic is breath with a shape. Again. Slower."' } },
  { name: 'Garrick', role: 'Silver-rank adventurer', look: 0, rules: M0(0xb04020, 0x6a4030), h: 1.86, lv: 19, prop: 'sword', route: [[-17, -3], [-16, -5.5]], home: [16.5, -21.5], teach: { skill: 'sword', line: '"Never swing twice where once will do."' } },
  { name: 'Nell', role: 'Iron-rank adventurer', look: 1, rules: M1(0x2a6a9a, 0x3a5a8a, 0x2a2a3a), h: 1.62, lv: 9, prop: 'staff', route: [[-15.5, 7], [-14, 9]], home: [16.5, -21.5], teach: { skill: 'magic', line: '"Aim at the chest. Bolts drift up, not down."' } },
  { name: 'Odo', role: 'farmer', look: 0, rules: M0(0x8a6a40, 0xa89060), h: 1.76, lv: 4, old: true, route: [[-25, -16], [-31, -19], [-27, -25]], home: [-16, -24], teach: { skill: 'herbalism', line: '"Weeds first, then water. Always in that order."' } },
  { name: 'Pim', role: 'travelling merchant', look: 0, rules: M0(0x4a3020, 0x8a3a2a), h: 1.7, lv: 6, prop: 'pack', route: [[1.6, 18], [1.6, 52], [-1.6, 80], [1.6, 36]], home: [1.6, 18] },
  { name: 'Lady Mirel', role: 'noble of House Tessmark', look: 1, rules: M1(0xf0d890, 0xe8e0f0, 0x5a3a8a), h: 1.7, lv: 20, route: [[2, -8], [6, -8.5]], home: [10, -11], teach: { skill: 'persuasion', line: '"Speak second. Listen first. Smile last."' } },
];
function addProp(n, kind) { const b = n.rig.b;
  if (kind === 'spear' && b.rightHand) { const s = new THREE.Group(); s.add(new THREE.Mesh(new THREE.CylinderGeometry(.015, .018, 2.1, 8), MAT.darkwood)); const tip = new THREE.Mesh(new THREE.ConeGeometry(.035, .22, 6), MAT.iron); tip.position.y = 1.15; s.add(tip); b.rightHand.add(s); s.rotation.set(0, 0, Math.PI / 2); s.position.set(-.05, 0, .02); }
  if (kind === 'staff' && b.rightHand) { const w = makeWeapon('oak_staff'); b.rightHand.add(w); w.rotation.set(0, 0, Math.PI / 2); w.position.set(-.05, 0, .02); }
  if (kind === 'sword' && b.hips) { const w = makeWeapon('iron_sword'); b.hips.add(w); w.position.set(-.16, 0, .02); w.rotation.set(Math.PI * .92, 0, .25); }
  if (kind === 'bow') { const bow = new THREE.Mesh(new THREE.TorusGeometry(.5, .015, 6, 24, Math.PI * .9), MAT.darkwood); n.g.add(bow); bow.position.set(0, 1.0 * BASE[0].height / 1.0 * .0 + .95, -.18); bow.rotation.set(0, Math.PI / 2, Math.PI / 2 + .3); bow.scale.setScalar(BASE[0].height / 1.6); }
  if (kind === 'pack') { const p = new THREE.Mesh(rbox(.4, .5, .25, .06), MAT.cloth(0x7a5a3a)); n.g.add(p); p.position.set(0, 1.0, -.2); p.scale.setScalar(BASE[0].height / 1.6); }
}
function roleTalk(n) {
  const r = n.role;
  if (n.guard) return L.bounty > 0 ? [{ line: `You! Your face is on the wanted poster. ${L.bounty} coins, or you come with me.`, opts: [['I will pay.', -1, payBounty], ['(Back away)']] }]
    : [{ line: n.name === 'Captain Dorran' ? 'Captain Dorran. I keep the peace in Willowmere. Behave, and we will get along fine.' : 'Move along, citizen. Keep the peace.', opts: [["What's the law here?", 1], ['Goodbye.']] },
      { line: 'Hurt or kill someone and it is a crime, if anyone sees it. Theft too. We chase criminals to the edge of the village. Past that, it is wanted posters and bounty hunters, and they are not gentle.', opts: [['Understood.']] }];
  if (r === 'hunter') return [{ line: n.name === 'Rook' ? 'Fox tracks by the stream again. They are Common beasts, easy prey. The wolves in the hills are Spirit beasts. Those bite back.' : 'The moonpetals open after dark by the lake. I hunt there at dusk.', opts: [['What are beast grades?', 1], ['Good hunting.']] },
    { line: 'Common beasts for children with sticks. Spirit beasts for real hunters. Fiends, Warlords, and the Calamities, which no one hunts and lives.', opts: [['I will remember.', -1, () => gainXp(5, 'beast lore')]] }];
  if (r === 'wandering mage') return [{ line: 'Spells are cheap. Understanding is not. I sell staffs and crystals to those who will use them well.', opts: [['Show me your staffs and crystals', -1, mageShop], ['Goodbye.']] }];
  if (r.includes('adventurer')) return [{ line: n.name === 'Garrick' ? 'Hollowroot Warren? Bring light, fight in the corridors so they come one at a time, and leave Gnarltooth until you are level 8.' : 'I just got my Iron card! Register at the reception inside the hall. The board outside has every notice, but Hessa only takes jobs your card allows.', opts: [['Thanks for the advice.', -1, () => gainXp(4, 'advice')]] }];
  if (r === 'farmer') return [{ line: 'Wheat this year, turnips next. The goblins took three sacks last week. If you see their camp, burn it for me.', opts: [['I will see what I can do.']] }];
  if (r === 'travelling merchant') return [{ line: 'Pim the peddler, from Saltreach to Greywall and back! I buy anything and sell what I have.', opts: [['Show me your goods', -1, pimShop], ['Goodbye.']] }];
  if (r.includes('noble')) return [{ line: 'Lady Mirel of House Tessmark, a minor house of the Kingdom of Varendell. My family keeps the roads between here and Greywall. Are you a friend of the house?', opts: [['Tell me about Varendell.', 1], ['Goodbye, my lady.']] },
    { line: 'King Aldous rules from Varenhold. Five great houses sit below him, and a dozen small ones like mine. Earn a noble\'s trust and you may carry a letter of passage into lands that would turn you away.', opts: [['Thank you.', -1, () => gainXp(6, 'news of the kingdom')]] }];
  return [{ line: 'Good day.', opts: [['Goodbye.']] }];
}
function mageShop() {
  openPanel("Sable's satchel", () => ({ head: `<div>You have <b>${L.coins}</b> coins.</div>`, rows: ['apprentice_staff', 'oak_staff', 'willow_wand', 'focus', 'spirit_focus', 'moon_mirror'].map(id => { const W = WEAPONS[id], own = L.weapons.includes(id);
    return { label: W.name, sub: `${W.price} coins · ${W.kind} · power ×${W.pow}${suits(L.cls, W.kind) ? ' · suits your path' : ''}`, btn: own ? 'Owned' : 'Buy', off: own || L.coins < W.price, act: () => { L.coins -= W.price; L.weapons.push(id); if (!L.weapon) equipWeapon(id); else toast(`You buy the ${W.name}. Equip it from your bag.`); } }; }).concat([{ label: 'Scroll: Azure Ward', sub: `90 coins · Earth-grade art scroll · needs Spellcasting 5 · study it from your bag (Arts)`, btn: (L.scrolls || []).includes('azure_ward') ? 'Owned' : 'Buy', off: (L.scrolls || []).includes('azure_ward') || L.coins < 90, act: () => { L.coins -= 90; (L.scrolls ||= []).push('azure_ward'); toast('You buy the Azure Ward scroll. Open your bag, then Arts, to study it.'); } }]) }));
}
function pimShop() {
  openPanel("Pim's pack", () => ({ head: `<div>You have <b>${L.coins}</b> coins. Pim buys anything.</div>`, rows: [
    { label: 'Healing pill', sub: '30 coins', btn: 'Buy', off: L.coins < 30, act: () => { L.coins -= 30; give('healpill'); } },
    { label: 'Sweetberries ×5', sub: '6 coins', btn: 'Buy', off: L.coins < 6, act: () => { L.coins -= 6; give('berries', 5); } }, ...sellRows(() => true)] }));
}
// villagers obey the same walls as you: they steer around houses, fences and trees instead of walking through them
const GOALFIX = new Map();
function goalFix(goal) { const k = goal.x.toFixed(1) + ',' + goal.z.toFixed(1); if (GOALFIX.has(k)) return GOALFIX.get(k); let r = null;
  if (blocked(goal.x, goal.z, .3, 0)) { const D = doorNear(goal.x, goal.z, 9); if (D) r = { p: new THREE.Vector3(D.x, 0, D.z), door: D };
    else for (let rad = .6; rad < 8 && !r; rad += .4) for (let a = 0; a < 12; a++) { const x = goal.x + Math.cos(a / 12 * 6.283) * rad, z = goal.z + Math.sin(a / 12 * 6.283) * rad; if (!blocked(x, z, .3, 0)) { r = { p: new THREE.Vector3(x, 0, z) }; break; } } }
  GOALFIX.set(k, r); return r; }
const _sd = new THREE.Vector3();
function npcFree(n, x, z) { if (blocked(x, z, .28, 0)) return false; if (Math.hypot(x - pos.x, z - pos.z) < .42) return false;
  for (const m of npcs) { if (m === n || m.dead > 0 || m.inside || !m.g.visible) continue; const p = m.g.position; if (Math.abs(p.x - x) < .5 && Math.abs(p.z - z) < .5 && Math.hypot(p.x - x, p.z - z) < Math.hypot(p.x - n.g.position.x, p.z - n.g.position.z) - .01 && Math.hypot(p.x - x, p.z - z) < .45) return false; }
  return true; }
function npcSteer(n, to, step) { const p = n.g.position, look = Math.max(step, .35); if (blocked(p.x, p.z, .2, 0)) return to;
  const tryDir = a => { const c = Math.cos(a), s2 = Math.sin(a); _sd.set(to.x * c + to.z * s2, 0, -to.x * s2 + to.z * c); return npcFree(n, p.x + _sd.x * look, p.z + _sd.z * look) ? _sd : null; };
  if (n.detourT > 0) { n.detourT -= step / 1.4; const d = tryDir(n.side * n.detourA); if (d) { if (!tryDir(0)) return d; n.detourT = Math.min(n.detourT, .3); return d; } }
  if (tryDir(0)) return _sd;
  n.side = n.side || (rnd() < .5 ? 1 : -1);
  for (const a of [.5, .9, 1.3, 1.7, 2.2]) for (const sd of [n.side, -n.side]) if (tryDir(sd * a)) { n.side = sd; n.detourA = a; n.detourT = 1.2; return _sd; }
  return null; }
function updateNPCs(dt, t) {
  const working = L.hour >= 7 && L.hour < 19;
  for (const n of npcs) {
    const g = n.g; if (n.dead > 0) { g.visible = false; continue; }
    const talking = n.drill || (dialog && dialog.n === n) || (!n.guard || !L.wanted) && !n.fear && phase === 'play' && (n.lv || 1) <= L.level && g.position.distanceTo(pos) < 3.2; /* weaker people stop and look at you; stronger ones keep going until you tap them */ let goal, sp = 1.4;
    if (n.route) { if (n.guard || working) { goal = n.route[n.ri]; if (Math.hypot(g.position.x - goal.x, g.position.z - goal.z) < .4) { n.wait -= dt; if (n.wait <= 0) { n.ri = (n.ri + 1) % n.route.length; n.wait = 2 + rnd() * 5; } } } else goal = n.home; }
    else goal = working ? n.work : n.home;
    n.fear = Math.max(0, (n.fear || 0) - dt);
    let hg = null; if (HELPER && HELPER.n === n) { hg = helperGoal(n, dt); if (hg) { goal = hg; sp = 3.6; } else if (HELPER) goal = g.position; }
    n.chat = false; if (!hg && n.pal && n.meet && !n.guard && n.pal.dead <= 0 && leisure(n) && !(HELPER && HELPER.n === n)) { goal = n.meet; if (Math.hypot(g.position.x - n.meet.x, g.position.z - n.meet.z) < .6 && n.pal.g.position.distanceTo(g.position) < 1.8) n.chat = true; }
    { const ag = !hg && annGoal(n); if (ag) { goal = ag; sp = 2.6; n.chat = false; } }
    if (n.guard && L.wanted && escapeT <= 0 && inVillage(pos) && (villageAt(pos) || WILLOW).id === (n.vid || 'willowmere')) { goal = pos; sp = 4.8; if (g.position.distanceTo(pos) < 1.5 && phase === 'play') arrest(n.name, n.lv); }
    else if (n.watch > 0 && TRIB) { n.watch -= dt; goal = pos.clone().add(g.position.clone().sub(pos).setY(0).normalize().multiplyScalar(24)); sp = 2.6; }
    else if (n.tremble > 0 && TRIB) { n.tremble -= dt; goal = g.position; }
    else if (n.fear > 0) { goal = g.position.clone().add(g.position.clone().sub(pos).setY(0).normalize().multiplyScalar(5)); sp = 3.6; }
    if (n.guard && L.bounty > 0 && !L.wanted && escapeT <= 0 && inVillage(pos) && (villageAt(pos) || WILLOW).id === (n.vid || 'willowmere') && g.position.distanceTo(pos) < 9) { L.wanted = true; banner('WANTED'); toast(`${n.name} recognises you from the wanted poster!`); }
    // a goal inside a building means: walk to its front door, open it and go in (like you do)
    const chasing = goal === pos || n.fear > 0; let fix = chasing ? null : goalFix(goal); const wantIn = fix && fix.door;
    if (fix) goal = fix.p;
    if (n.af) sp *= n.af.spd * (1 - .35 * n.af.tod); // elders and toddlers walk slower
    const to = goal.clone().sub(g.position); to.y = 0; const dist = to.length();
    if (n.inside) { if (wantIn && dist < 1) { g.visible = false; n.st.walk = 0; continue; } n.inside = null; swingDoor(doorNear(g.position.x, g.position.z, 2)); }
    if (dist > 60 && !talking) g.position.set(goal.x, g.position.y, goal.z);
    const mv = dist > .3 && dist <= 60 && !talking;
    if (!mv && wantIn && !talking && dist <= .6) { swingDoor(fix.door); n.inside = fix.door; n.st.walk = 0; g.visible = false; continue; }
    if (mv) { to.normalize(); const step = sp * dt, near = g.position.distanceTo(pos) < 90; let dir = to;
      if (near) dir = npcSteer(n, to, step); if (dir) { g.position.addScaledVector(dir, step); g.rotation.y = Math.atan2(dir.x, dir.z); }
      const D = near && doorNear(g.position.x, g.position.z, 1.2); if (D && wantIn) swingDoor(D); }
    else if (n.chat && !talking) { const want = Math.atan2(n.pal.g.position.x - g.position.x, n.pal.g.position.z - g.position.z); let d = want - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * Math.min(1, 3 * dt); n.st.headYaw = Math.sin(t * 1.3 + n.st.phase) * .18; }
    else if (talking || g.position.distanceTo(pos) < 4) { const want = Math.atan2(pos.x - g.position.x, pos.z - g.position.z); let d = want - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * Math.min(1, 3 * dt); }
    g.position.y = groundY(g.position.x, g.position.z) + (n.flash > 0 ? .06 : 0); if (n.flash > 0) n.flash -= dt;
    n.st.walk = (n.st.walk || 0) + ((mv ? 1 : 0) - (n.st.walk || 0)) * Math.min(1, dt * 6); n.st.run = mv && sp > 3; n.st.runK = Math.max(0, Math.min(1, (sp - 2.2) / 1.5)); if (mv) n.st.phase += sp * dt / ((.62 + .4 * n.st.runK) * (n.st.stride || 1)) * Math.PI;
    { const F = n.af; n.st.stoop = F ? F.stoop : n.old ? .25 : 0; if (F) { n.st.knee = F.knee; n.st.stride = F.stride; n.st.armsOut = F.armsOut; n.st.waddle = F.waddle; n.st.tremor = F.tremor; n.st.cane = F.cane && !n.st.run && !n.guard; } }
    const dpl = g.position.distanceTo(pos), far = dpl > SIGHT.full && !(n.vidx !== undefined && (npcFrame + n.vidx) % 3 === 0 && dpl < SIGHT.people); // past full detail, people move only every third frame
    { const off = dpl > SIGHT.people; if (off !== !!n.lodOff) { n.lodOff = off; if (!n.form) n.rig.root.visible = !off; } }
    if (!n.chat) { const dP = g.position.distanceTo(pos); let want = 0; if (dP < 6 && phase === 'play') { let rel = Math.atan2(pos.x - g.position.x, pos.z - g.position.z) - g.rotation.y; rel = Math.atan2(Math.sin(rel), Math.cos(rel)); if (Math.abs(rel) < 1.8) want = Math.max(-1, Math.min(1, rel)); } n.st.headYaw = (n.st.headYaw || 0) + (want - (n.st.headYaw || 0)) * Math.min(1, dt * 3); } // people glance at you as you pass
    if (n.tremble > 0 && TRIB) { n.st.headYaw = (Math.random() - .5) * .15; n.st.stoop = .35; }
    if (!far) animate(n.rig, n.st, t + n.st.phase * .1); if (n.st.art) g.position.y += n.st.artLift || 0;
    g.visible = !asleep(n) && !far && !n.tiny;
    if (n.st.cane || n.cane) caneTick(n, g, n.rig, g.rotation.y, n.st, n.st.cane && g.visible && !far && !n.lodOff && !n.inside && !n.form && !n.st.pose);
    if (n.child) { const F = n.af = ageForm(L.age + 1, n.female), k = Math.min(1.6, .95 + (L.age - START_AGE) * .04); g.scale.setScalar(k / BASE[0].height * ageComp(F)); if (n.rig.b.head) n.rig.b.head.scale.setScalar(7.5 / headsTall(L.age + 1)); ageShape(n.rig, F); ageFace(n.rig.root, F); }
  }
}

// ---- the guild: a board with every notice, and a reception desk that registers jobs on your guild card ----
function guildBoard() {
  openPanel('Lantern Road Guild · Quest board', () => { const rows = [];
    for (const q of QUESTS.filter(q => q.board === 'guild')) { const active = L.quests.some(a => a.id === q.id), held = L.held.includes(q.id), today = L.doneDay && L.doneDay[q.id] === L.day;
      rows.push({ label: qTitle(q), sub: `<b>${RANKS[q.rank].name}</b> · ${esc(q.text)} Reward: ${reward(q)}.${today ? ' <i>Done today.</i>' : ''}`, btn: active ? 'In progress' : held ? 'In your hand' : 'Take notice', off: active || held || today || L.held.length >= 3,
        act: () => { L.held.push(q.id); toast(`You take the notice "${q.title}". Hand it to the reception desk inside the hall to register it.`); } }); }
    return { head: '<div>Every notice is here, for every rank. Take one, then hand it to the reception desk inside: the job only counts once it is registered on your guild card.</div>' + (L.held.length ? `<div style="color:var(--gold)">In your hand: ${L.held.map(id => esc(questDef(id).title)).join(', ')}</div>` : ''), rows }; });
}
function reception() {
  openPanel('Lantern Road Guild · Reception', () => { const rows = [];
    if (!L.guild) { rows.push({ label: 'Register as an adventurer', sub: 'Hessa writes down your name, race and path, and issues a Copper guild card. Fee: 5 coins.', btn: 'Register', off: L.coins < 5, act: () => { L.coins -= 5; L.guild = { rank: 0, jobs: 0 }; banner('Guild card: Copper'); toast('Hessa stamps a copper card with your name. You can now take jobs.'); } });
      return { head: '<div>"Welcome to the Lantern Road Guild! You need a guild card before you can take any job."</div>', rows }; }
    const rank = L.guild.rank;
    for (const a of L.quests.filter(a => questDef(a.id).board === 'guild')) { const q = questDef(a.id), done = qDone(a); rows.push({ label: '▶ ' + qTitle(q, a), col: done ? '#7ee08a' : '#f1c86a', sub: `Progress ${qProgress(a)}/${q.need}. Reward: ${reward(q)}.`, btn: done ? 'Report' : 'Cancel job', act: () => done ? completeQuest(a) : abandon(a) }); }
    for (const id of L.held) { const q = questDef(id), ok = q.rank <= rank; rows.push({ label: `Notice: ${qTitle(q)}`, col: ok ? undefined : '#ff9a7a', sub: ok ? `${RANKS[q.rank].name} job. Hessa can register it on your card.` : `<i>Needs a ${RANKS[q.rank].name} card. Yours is ${RANKS[rank].name}.</i>`, btn: ok ? 'Register job' : 'Return notice', off: ok && L.quests.length >= 4,
      act: () => { L.held = L.held.filter(x => x !== id); if (ok) accept(q); else toast(`Hessa: "I'm sorry, this needs a ${RANKS[q.rank].name} card. These are the jobs your card allows."`); } }); }
    for (const q of QUESTS.filter(q => q.board === 'guild' && q.rank <= rank && !L.quests.some(a => a.id === q.id) && !L.held.includes(q.id) && !(L.doneDay && L.doneDay[q.id] === L.day)))
      rows.push({ label: qTitle(q), sub: `${RANKS[q.rank].name} · ${esc(q.text)} Reward: ${reward(q)}.`, btn: 'Accept', off: L.quests.length >= 4, act: () => accept(q) });
    if (L.bounty > 0) rows.push({ label: `Your bounty: ${L.bounty} coins`, col: '#ff9a7a', sub: 'Pay it here to clear your name.', btn: 'Pay', off: L.coins < L.bounty, act: payBounty });
    rows.push(...sellRows(() => true));
    const nx = RANKS[rank + 1];
    return { head: `<div>Guild card: <b>${RANKS[rank].name}</b> · ${L.guild.jobs} jobs done${nx ? ` · ${nx.name} needs ${nx.jobs} jobs and level ${nx.lv}` : ''}</div><div>Hessa only offers the jobs your card allows. Finished jobs are reported here.</div>`, rows }; });
}

// ---- meditation spots: the button only appears where you can meditate ----
let medSpot = null;
function buildMed(m) {
  const y = groundY(m.x, m.z), g = new THREE.Group(); g.position.set(m.x, y, m.z); scene.add(g);
  if (m.mult < 2) { mesh(new THREE.CylinderGeometry(1.0, 1.15, .3, 28), std({ map: repTex(TEX.stone, 2, .3), color: 0xc8d0d8 }), 0, .15, 0, g); const r = mesh(new THREE.TorusGeometry(.8, .025, 6, 40), std({ color: 0xbfe4ff, emissive: 0x6fb0ff, emissiveIntensity: 1.5 }), 0, .31, 0, g, false); r.rotation.x = Math.PI / 2;
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2; mesh(new THREE.CylinderGeometry(.08, .1, 1.1, 6), rockMat, Math.cos(a) * 1.5, .5, Math.sin(a) * 1.5, g); } }
  else { for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; mesh(rockGeo(.45, i + 40), std({ color: 0x4a2a20, roughness: .9 }), Math.cos(a) * 1.4, .1, Math.sin(a) * 1.4, g); }
    const c = mesh(new THREE.CircleGeometry(.9, 24), std({ color: 0xff6a20, emissive: 0xff4a10, emissiveIntensity: 1.8 }), 0, .05, 0, g, false); c.rotation.x = -Math.PI / 2; mesh(new THREE.CylinderGeometry(.9, .9, .3, 24), std({ color: 0x2a1a14 }), 0, .15, 0, g); c.position.y = .31; }
}
MED_SPOTS.slice(1).forEach(buildMed);
for (const m of MED_SPOTS) { const c = addPlat(m.x, m.z, m.mult < 2 ? 1.9 : 1.6, m.mult < 2 ? 1.9 : 1.6, -1, groundY(m.x, m.z) + Math.min(.45, m.y)); }
const nearMed = () => MED_SPOTS.find(m => Math.hypot(pos.x - m.x, pos.z - m.z) < 2.4);
function updateMedBtn() { const m = nearMed(), b = $('medBtn'); if (!m || (anyOverlay() && !meditating) || phase !== 'play') { b.style.display = 'none'; return; } b.style.display = 'block'; b.disabled = L.level < m.lv;
  if (TRIB) { b.textContent = 'Enduring the tribulation…'; b.disabled = true; return; }
  b.textContent = L.level < m.lv ? `Meditation spot · needs level ${m.lv}` : atGate() ? 'Attempt breakthrough' : meditating ? 'Stop meditating' : `Meditate${m.mult > 1 ? ` · +${Math.round((m.mult - 1) * 100)}% XP` : ''}`; }
function meditateBtn() { const m = nearMed(); if (!m) { toast('You can only meditate at a meditation spot.'); return; } if (L.level < m.lv) { toast(`The energy here is too strong for you. Reach level ${m.lv}.`); return; }
  if (TRIB) return; if (atGate()) { tribPrompt(m); return; } if (meditating) { setPose('stand'); return; } if (riding) dismount(); medSpot = m; setPose('sit', new THREE.Vector3(m.x, groundY(m.x, m.z) + m.y, m.z)); meditating = true; }
$('medBtn').onclick = () => { if (phase === 'play') meditateBtn(); };

// ---- houses: every building has an inside; private ones are locked ----
const HOUSES = [
  { id: 'guild', label: 'the guild hall', kind: 'guild', door: [-19.3, 1], out: [-18, 1], pub: true },
  { id: 'elder', label: "the Elder's hall", owner: 'Elder Varn', kind: 'elder', door: [10, -7.3], out: [10, -6.2], price: 150 },
  { id: 'smith', label: "Brakka's house", owner: 'Brakka', kind: 'smith', door: [10.4, 9.5], out: [9.4, 9.3], price: 90 },
  { id: 'herb', label: "Mira's house", owner: 'Mira', kind: 'herb', door: [-10.4, 10], out: [-9.4, 10], price: 80 },
  { id: 'tailor', label: "Wen's house", owner: 'Wen', kind: 'tailor', door: [-15.2, -21.4], out: [-14.9, -20.4], price: 80 },
  { id: 'lodge', label: 'the guild lodge', owner: 'Hessa', kind: 'lodge', door: [15.2, -22.4], out: [14.9, -21.4], price: 60 },
  { id: 'cottage', label: 'your cottage', kind: 'cottage', door: [21.2, 2], out: [20, 2] },
];
const ROOMS = []; const roomLight = new THREE.PointLight(0xffd6a0, 0, 16, 1.4); roomLight.visible = false; scene.add(roomLight);
const roomAt = (x, z) => ROOMS.find(R => Math.abs(x - R.x) < R.w / 2 + 1 && Math.abs(z - R.z) < R.d / 2 + 1);
function furnBed(parent, x, z, ry = 0) { const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = ry; parent.add(b);
  mesh(rbox(1.1, .35, 2.1, .04), MAT.darkwood, 0, .18, 0, b); mesh(rbox(1.0, .16, 1.95, .06), MAT.linen, 0, .42, 0, b); mesh(rbox(1.02, .05, 1.3, .03), MAT.quilt, 0, .52, .3, b); mesh(rbox(.6, .1, .32, .05), MAT.linen, 0, .55, -.7, b); mesh(rbox(1.1, .8, .08, .03), MAT.darkwood, 0, .55, -1.02, b); return b; }
function furnShelf(parent, x, z, ry = 0, jars) { const s = new THREE.Group(); s.position.set(x, 0, z); s.rotation.y = ry; parent.add(s); mesh(rbox(1.4, 2, .35, .02), MAT.darkwood, 0, 1, -.05, s);
  for (let i = 0; i < 4; i++) { mesh(boxG(1.32, .04, .32), MAT.wood, 0, .15 + i * .5, 0, s); if (jars) for (let k = 0; k < 5; k++) mesh(new THREE.CylinderGeometry(.06, .06, .18, 10), std({ color: [0x7ac08a, 0xc04a3a, 0xe0c050, 0x6a8ad0, 0xb07ad0][(i + k) % 5], transparent: true, opacity: .8, roughness: .1 }), -.5 + k * .25, .27 + i * .5, 0, s); else mesh(boxG(1.2, .32, .22), std({ map: TEX.books }), 0, .33 + i * .5, .02, s); } return s; }
function furnTable(parent, x, z, w = 1.4, d = .9) { const t = new THREE.Group(); t.position.set(x, 0, z); parent.add(t); mesh(rbox(w, .07, d, .02), MAT.wood, 0, .78, 0, t); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) mesh(turned(.75, .04, 8), MAT.darkwood, a * (w / 2 - .1), 0, b * (d / 2 - .1), t); return t; }
function buildRoom(H, i) {
  const R = { x: -400, z: i * 30, w: 9, d: 7, h: 3.0, house: H }; ROOMS.push(R); H.room = R;
  const g = new THREE.Group(); g.position.set(R.x, 0, R.z); scene.add(g);
  mesh(boxG(R.w, .1, R.d), MAT.floor, 0, -.05, 0, g, false);
  const wallM = H.kind === 'guild' ? std({ map: repTex(TEX.stone, 3, 1), color: 0xd8cfc0 }) : MAT.plaster;
  for (const [w, x, z, ry] of [[R.w, 0, -R.d / 2, 0], [R.w, 0, R.d / 2, 0], [R.d, -R.w / 2, 0, Math.PI / 2], [R.d, R.w / 2, 0, Math.PI / 2]]) { const m = mesh(worldUV(boxG(w, R.h, .2), .5), wallM, x, R.h / 2, z, g); m.rotation.y = ry; }
  mesh(boxG(R.w, .1, R.d), MAT.wood, 0, R.h + .05, 0, g, false); for (let k = -3; k <= 3; k++) mesh(boxG(R.w - .2, .14, .14), MAT.darkwood, 0, R.h - .08, k * 1.0, g, false);
  for (const s of [-1, 1]) { const p = mesh(boxG(.06, 1.0, 1.1), std({ color: 0xbfd8ff, emissive: 0xfff0c8, emissiveIntensity: .9 }), s * (R.w / 2 - .11), 1.7, 0, g, false); mesh(boxG(.1, 1.15, .1), MAT.darkwood, s * (R.w / 2 - .13), 1.7, 0, g, false); }
  for (let k = 0; k < 6; k++) mesh(worldUV(boxG(.26, 2.2, .06), 1), MAT.wood, -.66 + k * .265, 1.1, R.d / 2 - .12, g);
  const rug = mesh(new THREE.PlaneGeometry(2.4, 1.6), MAT.rug, 0, .01, .6, g, false); rug.rotation.x = -Math.PI / 2;
  const K = H.kind, WX = R.x, WZ = R.z;
  if (K === 'guild') {
    mesh(rbox(4.4, 1.1, .7, .04), MAT.darkwood, 0, .55, -1.6, g); mesh(rbox(4.5, .06, .8, .02), MAT.wood, 0, 1.12, -1.6, g); mesh(rbox(.4, .05, .3, .01), MAT.cloth(0x5a2020), -.8, 1.17, -1.55, g); mesh(new THREE.SphereGeometry(.06, 12, 8, 0, 6.3, 0, Math.PI / 2), MAT.brass, .9, 1.15, -1.5, g);
    addCol(WX, WZ - 1.6, 4.4, .7, 1.12);
    const nb = signTex(512, 384, (c, w, h) => { c.fillStyle = '#7a5634'; c.fillRect(0, 0, w, h); for (let k = 0; k < 9; k++) { c.fillStyle = ['#efe3c4', '#f4ead2', '#e8d8b0'][k % 3]; c.fillRect(20 + (k % 3) * 165, 20 + Math.floor(k / 3) * 120, 140, 100); c.fillStyle = 'rgba(60,40,20,.5)'; for (let l = 0; l < 5; l++) c.fillRect(32 + (k % 3) * 165, 40 + Math.floor(k / 3) * 120 + l * 14, 100, 3); } });
    const bd = signBoard(2.2, 1.6, nb, -R.w / 2 + .14, 1.7, -.5, Math.PI / 2, g);
    for (const z of [1.3]) for (const x of [-2.6, 2.6]) { furnTable(g, x, z, 1.4, .9); for (const s of [-1, 1]) mesh(rbox(1.4, .08, .3, .02), MAT.wood, x, .45, z + s * .75, g); addCol(WX + x, WZ + z, 1.4, 2, .8); }
    const ban = mesh(new THREE.PlaneGeometry(1.2, 1.8), std({ color: 0x7a2a20, side: THREE.DoubleSide }), 0, 2.0, -R.d / 2 + .12, g, false);
    hint(new THREE.Vector3(WX - R.w / 2 + .8, 0, WZ - .5), 1.6, () => 'E: Read the quest board', () => guildBoard());
  }
  if (K !== 'guild') { furnBed(g, R.w / 2 - .9, -R.d / 2 + 1.3); addCol(WX + R.w / 2 - .9, WZ - R.d / 2 + 1.3, 1.1, 2.1, .55); }
  if (K === 'lodge') { furnBed(g, R.w / 2 - 2.3, -R.d / 2 + 1.3); addCol(WX + R.w / 2 - 2.3, WZ - R.d / 2 + 1.3, 1.1, 2.1, .55); furnBed(g, -R.w / 2 + .9, -R.d / 2 + 1.3); addCol(WX - R.w / 2 + .9, WZ - R.d / 2 + 1.3, 1.1, 2.1, .55); }
  if (K === 'elder') { furnShelf(g, -R.w / 2 + .3, -1.8, Math.PI / 2); furnShelf(g, -R.w / 2 + .3, .2, Math.PI / 2); furnShelf(g, -1.5, -R.d / 2 + .3, 0); addCol(WX - R.w / 2 + .3, WZ - .8, .4, 3.6, 2); addCol(WX - 1.5, WZ - R.d / 2 + .3, 1.4, .4, 2); furnTable(g, 0, -.4, 1.8, 1); mesh(rbox(.5, .03, .35, .01), MAT.linen, 0, .83, -.4, g); addCol(WX, WZ - .4, 1.8, 1, .82); }
  if (K === 'smith') { const rack = new THREE.Group(); rack.position.set(-R.w / 2 + .3, 0, -.5); rack.rotation.y = Math.PI / 2; g.add(rack); mesh(rbox(1.6, .1, .3, .02), MAT.darkwood, 0, 1.6, 0, rack); mesh(rbox(1.6, .1, .3, .02), MAT.darkwood, 0, .3, 0, rack);
    ['iron_sword', 'practice_sword', 'iron_sword'].forEach((id, k) => { const w = makeWeapon(id); w.position.set(-.5 + k * .5, .4, .05); rack.add(w); }); mesh(new THREE.CylinderGeometry(.25, .3, .55, 10), MAT.bark, -1.5, .27, 1, g); mesh(rbox(.7, .2, .28, .04), MAT.iron, -1.5, .65, 1, g); addCol(WX - 1.5, WZ + 1, .7, .5, .75);
    for (let k = 0; k < 3; k++) mesh(rbox(.6, .5, .6, .03), MAT.wood, 1 + k * .2, .25 + k * .5, -R.d / 2 + .5, g); }
  if (K === 'herb') { furnShelf(g, -R.w / 2 + .3, -1, Math.PI / 2, true); addCol(WX - R.w / 2 + .3, WZ - 1, .4, 1.4, 2); furnTable(g, -1, .8); addCol(WX - 1, WZ + .8, 1.4, .9, .82);
    for (let k = 0; k < 8; k++) { const h = mesh(new THREE.ConeGeometry(.08, .35, 7), std({ color: [0x6a9a4a, 0x8aa040, 0x5a7a3a][k % 3] }), -2.5 + k * .55, R.h - .35, -.6, g, false); h.rotation.x = Math.PI; }
    mesh(new THREE.CylinderGeometry(.12, .09, .12, 14), std({ color: 0x9a9088 }), -1, .88, .8, g); }
  if (K === 'tailor') { for (let k = 0; k < 7; k++) { const r = mesh(new THREE.CylinderGeometry(.11, .11, 1.1, 14), MAT.cloth([0xe0607a, 0x3a4c86, 0xe8d8b0, 0x2f5a44, 0x8a5e3a, 0xf0c040, 0x6a96e8][k]), -R.w / 2 + .5, .55 + (k % 2) * .05, -2.6 + k * .32, g); r.rotation.z = Math.PI / 2; } addCol(WX - R.w / 2 + .8, WZ - 1.6, 1.2, 2.4, 1.2);
    const mq = new THREE.Group(); mq.position.set(-1.2, 0, -1.6); g.add(mq); mesh(new THREE.CylinderGeometry(.02, .02, 1.1, 6), MAT.darkwood, 0, .55, 0, mq); const tor = mesh(new THREE.CylinderGeometry(.16, .22, .7, 14), MAT.cloth(0xd8506e), 0, 1.4, 0, mq); tor.scale.z = .7; addCol(WX - 1.2, WZ - 1.6, .5, .5, 2);
    furnTable(g, 1, .8); addCol(WX + 1, WZ + .8, 1.4, .9, .82); }
  if (K === 'cottage') { const wd = new THREE.Group(); wd.position.set(-R.w / 2 + .45, 0, -1); wd.rotation.y = Math.PI / 2; g.add(wd); mesh(rbox(1.2, 2.1, .6, .03), MAT.darkwood, 0, 1.05, 0, wd); for (const s of [-1, 1]) mesh(rbox(.54, 1.8, .04, .02), MAT.wood, s * .29, 1.1, .31, wd); addCol(WX - R.w / 2 + .45, WZ - 1, .6, 1.2, 2.2);
    mesh(rbox(1, .55, .6, .03), MAT.wood, 0, .28, -R.d / 2 + .5, g); addCol(WX, WZ - R.d / 2 + .5, 1, .6, .6); furnTable(g, -1.6, 1.2); addCol(WX - 1.6, WZ + 1.2, 1.4, .9, .82);
    hint(new THREE.Vector3(WX + R.w / 2 - .9, 0, WZ - R.d / 2 + 2.6), 1.6, () => 'E: Sleep until morning', () => sleep());
    hint(new THREE.Vector3(WX - R.w / 2 + 1.2, 0, WZ - 1), 1.5, () => 'E: Open your closet', () => openCloset());
    hint(new THREE.Vector3(WX, 0, WZ - R.d / 2 + 1.2), 1.4, () => 'E: Open your storage chest', () => openCottage()); }
  if (H.owner) { mesh(rbox(.9, .5, .55, .03), MAT.wood, -R.w / 2 + .7, .25, R.d / 2 - 1.2, g); for (const x of [-.3, .3]) mesh(boxG(.05, .52, .57), MAT.iron, -R.w / 2 + .7 + x, .25, R.d / 2 - 1.2, g); addCol(WX - R.w / 2 + .7, WZ + R.d / 2 - 1.2, .9, .55, .55);
    hint(new THREE.Vector3(WX - R.w / 2 + .7, 0, WZ + R.d / 2 - 2), 1.3, () => `E: Search ${H.owner}'s chest (stealing)`, () => stealChest(H)); }
  hint(new THREE.Vector3(WX, 0, WZ + R.d / 2 - .6), 1.4, () => 'E: Go outside', () => leaveRoom(H));
}
HOUSES.forEach((H, i) => { buildRoom(H, i);
  hint(new THREE.Vector3(H.door[0], 0, H.door[1]), 1.7, () => { const o = H.owner && npcs.find(n => n.name === H.owner);
    if (canEnter(H)) return `E: Enter ${H.label}`; if (H.kind === 'cottage') return 'Locked. For sale: 800 coins (ask Elder Varn).';
    return o && o.dead <= 0 && asleep(o) ? `E: Sneak in and steal ${H.owner}'s key while they sleep (stealth ${skill('stealth')})` : `Locked. The key belongs to ${H.owner}.`; },
    () => { const o = H.owner && npcs.find(n => n.name === H.owner); if (canEnter(H)) enterRoom(H); else if (o && o.dead <= 0 && asleep(o)) stealKey(H, o); else toast(H.kind === 'cottage' ? 'The door is locked. Elder Varn handles land in the village.' : `Locked. Ask ${H.owner} to lend you the key, buy one, or find another way.`); }); });
const canEnter = H => H.pub || L.keys.includes(H.id) || (H.kind === 'cottage' && L.house);
function enterRoom(H) { if (riding) dismount(); const R = H.room; swingDoor(doorNear(H.door[0], H.door[1], 3)); fadeTo(() => { setPose('stand'); pos.set(R.x, 0, R.z + R.d / 2 - 1.3); vel.set(0, 0, 0); yaw = Math.PI; banner(H.label[0].toUpperCase() + H.label.slice(1)); }); }
function leaveRoom(H) { swingDoor(doorNear(H.door[0], H.door[1], 3)); fadeTo(() => { setPose('stand'); pos.set(H.out[0], groundY(H.out[0], H.out[1]), H.out[1]); vel.set(0, 0, 0); yaw = Math.atan2(H.out[0] - H.door[0], H.out[1] - H.door[1]); }); }
function stealKey(H, o) { const ok = rnd() < .45 + skill('stealth') / 200; practice('stealth', 4);
  if (ok) { L.keys.push(H.id); toast(`You slip ${o.name}'s key from beside their bed without a sound.`); }
  else { addRel(o.name, -30); o.g.visible = true; toast(`${o.name} wakes up and screams "Thief!"`); crime('theft', o); } }
function stealChest(H) { const k = 'chest_' + H.id; if (L.liked[k] === L.day) { toast('Empty. You already took everything today.'); return; }
  const o = npcs.find(n => n.name === H.owner), home = o && o.dead <= 0 && o.g.position.distanceTo(new THREE.Vector3(H.room.x, 0, H.room.z)) < 80 && (L.hour < 6 || L.hour > 21.5);
  L.liked[k] = L.day; const c = 8 + Math.floor(rnd() * 18); practice('stealth', 3);
  if (rnd() < (home ? .45 : .12) - skill('stealth') / 300) { toast(`Someone saw you!`); addRel(H.owner, -30); crime('theft', o); } else { L.coins += c; toast(`You quietly take ${c} coins.`); } }

// ---- law: crimes, guards, posters and bounty hunters ----
let escapeT = 0;
const inVillage = p => Math.abs(p.x) < 350 && (Math.hypot(p.x, p.z) < 46 || !!villageAt(p));
function crime(type, victim) {
  const B = { assault: 40, murder: 250, theft: 60 }[type];
  const wit = npcs.filter(n => n.dead <= 0 && n !== victim && !asleep(n) && n.g.position.distanceTo(pos) < 22 && Math.abs(n.g.position.x - pos.x) < 200);
  if (victim && victim.dead <= 0) wit.push(victim);
  if (!wit.length) { toast('No one saw it. Without a witness, the guards have no grounds to arrest you.'); return; }
  wit.forEach(w => addRel(w.name, -20)); deed(-({ assault: 8, murder: 25, theft: 10 }[type] || 8), type === 'murder' ? `killed ${victim ? victim.name : 'a villager'}` : type === 'theft' ? 'stole from a villager' : `attacked ${victim ? victim.name : 'a villager'}`);
  // age of criminal responsibility: young children are scolded by their family, not charged
  if (L.age < 12) { toast(`${wit[0].name} saw it. You are too young to be charged with a crime (under 12), but your family will hear about this.`); addRel('Granny Lio', -10); return; }
  const what = { assault: 'assault on', murder: 'the killing of', theft: 'theft from' }[type];
  L.charges.push({ type, what: `${what} ${victim ? victim.name : 'a villager'}`, witness: wit[0].name, fine: B });
  L.bounty += B; L.wanted = true; drawPoster(); banner('WANTED');
  toast(`${wit[0].name} saw it and reports you to the guards: ${what} ${victim ? victim.name : 'a villager'}. Bounty: ${L.bounty} coins.`);
}
function hitVillager(n, dmg) {
  n.hp -= dmg; n.flash = .2; target = { e: n, t: 5 }; addRel(n.name, -20); n.fear = 6;
  if (n.hp <= 0) { n.dead = 1; n.g.visible = false; L.dead.push(n.name); if (n.house && !L.keys.includes(n.house)) { L.keys.push(n.house); toast(`You take ${n.name}'s house key.`); } crime('murder', n); }
  else if (!n.hitAt || performance.now() - n.hitAt > 8000) { n.hitAt = performance.now(); crime('assault', n); }
}
function clearBounty(msg) { L.bounty = 0; L.wanted = false; L.charges = []; drawPoster(); toast(msg); }
function payBounty() { if (L.coins < L.bounty) { toast(`You need ${L.bounty} coins.`); return; } L.coins -= L.bounty; clearBounty('You pay your bounty. Your name is cleared.'); }
function arrest(by, byLv) {
  if (panel && panel.title.startsWith('Arrested')) return; if (document.pointerLockElement) document.exitPointerLock();
  if (!L.charges.length) { L.wanted = false; return; } // no charge, no arrest
  const murder = L.charges.some(c => c.type === 'murder'), days = Math.min(30, L.charges.reduce((a, c) => a + ({ assault: 2, theft: 3, murder: 15 }[c.type]), 0));
  toast(`${by}: "Halt! You are under arrest for ${L.charges[0].what}, seen by ${L.charges[0].witness}."`);
  openPanel(`Arrested by ${by}`, () => ({ head: `<div>Charges: ${L.charges.map(c => `<b>${esc(c.what)}</b> (witness: ${esc(c.witness)})`).join(', ')}.</div><div>Fine ${L.bounty} coins. You have ${L.coins}.${murder ? ' A killing cannot be settled with a fine: it goes to trial.' : ''}</div>`, rows: [
    { label: 'Pay the fine', sub: murder ? 'Not possible for a killing' : `${L.bounty} coins, and you walk free`, btn: 'Pay', off: murder || L.coins < L.bounty, act: () => { L.coins -= L.bounty; closePanel(); clearBounty('You pay the fine. The guards let you go.'); } },
    { label: 'Stand trial before Elder Varn', sub: `The witness testifies. If found guilty: ${days} days in a cell and the fine is taken from your savings`, btn: 'Go to trial', act: () => { closePanel(); fadeTo(() => { L.coins = Math.max(0, L.coins - L.bounty); L.day += days; L.age += days * SEC_PER_DAY / SEC_PER_YEAR; toast(`Elder Varn hears ${L.charges[0].witness}'s testimony. Verdict: guilty. Sentence: ${days} days.`); pos.set(HOME.x + 1.5, .31, HOME.z + 1.5); clearBounty(`After ${days} days the cell door opens. You have served your sentence.`); }); } },
    ...(L.level >= (byLv || 0) + 10 ? [{ label: 'Break free', sub: `You are far stronger than ${by} (level ${byLv}). You can throw them off and run.`, btn: 'Break free', act: () => { closePanel(); escapeT = 5; toast('You throw them off and run! Get out of the village.'); } }] : [{ label: 'Break free', sub: `${by} (level ${byLv}) is too strong for you.`, btn: 'Break free', off: true, act: () => { } }])] }));
}
let posterTex, posters = [];
{ posterTex = signTex(256, 340, () => { });
  for (const [x, y, z, ry] of [[-16.75, 1.1, 5.0, Math.PI / 2 - .35], [-19.45, 1.8, 3.2, Math.PI / 2], [1.2, 1.6, -3.0, Math.PI]]) { const p = mesh(new THREE.PlaneGeometry(.45, .6), std({ map: posterTex, roughness: .9, side: THREE.DoubleSide }), x, y, z, scene, false); p.rotation.y = ry; p.visible = false; posters.push(p); } }
function drawPoster() { const { g } = posterTex.userData; g.fillStyle = '#efe3c4'; g.fillRect(0, 0, 256, 340); g.fillStyle = '#5a1a10'; g.font = '700 44px Georgia'; g.textAlign = 'center'; g.fillText('WANTED', 128, 56);
  g.fillStyle = '#3a2a1a'; g.fillRect(58, 76, 140, 150); g.fillStyle = '#efe3c4'; g.beginPath(); g.arc(128, 140, 38, 0, 7); g.fill(); g.fillRect(84, 180, 88, 46);
  g.fillStyle = '#3a2010'; g.font = '700 26px Georgia'; g.fillText(L ? (L.name || '').toUpperCase().slice(0, 14) : '', 128, 268); g.font = '700 22px Georgia'; g.fillText(`${L ? L.bounty : 0} COINS`, 128, 306);
  posterTex.needsUpdate = true; posters.forEach(p => p.visible = !!(L && L.bounty > 0)); }
const hunters = [];
function spawnHunters() { const { holder, rig } = makeNPC(BASE[0], M0(0x1a1a1a, 0x3a3028), 1.85); holder.visible = false; const w = makeWeapon('iron_sword'); if (rig.b.rightHand) { rig.b.rightHand.add(w); w.position.set(-.06, -.01, .02); w.rotation.set(Math.PI / 2, 0, Math.PI / 2); }
  hunters.push({ kind: 'hunter', name: 'Bounty hunter', grade: 'Hunter', g: holder, rig, lv: 5, hp: 0, max: 1, dead: 1, cd: 0, flash: 0, st: { phase: 0 } }); }
let hunterT = 60;
function hitHunter(e, dmg) { e.hp -= dmg; e.flash = .2; target = { e, t: 5 }; if (e.hp <= 0) { e.dead = 1; e.g.visible = false; const c = 10 + e.lv * 2; L.coins += c; gainXp(30 + e.lv * 10, 'defeating a bounty hunter'); hunterT = 180; toast(`The bounty hunter falls. You find ${c} coins. More will come while your bounty stands.`); } }
function updateLaw(dt, t) {
  escapeT = Math.max(0, escapeT - dt);
  if (L.wanted && !inVillage(pos)) { L.wanted = false; toast('You escaped the village. The guards give up, but wanted posters with your face will go up, and bounty hunters will look for you.'); hunterT = 40; }
  const h = hunters[0]; if (!h) return;
  const wild = L.bounty > 0 && !inVillage(pos) && Math.abs(pos.x) < 300;
  if (h.dead > 0) { if (wild && phase === 'play') { hunterT -= dt; if (hunterT <= 0) { const a = rnd() * 6.28, x = pos.x + Math.cos(a) * 28, z = pos.z + Math.sin(a) * 28;
      h.lv = Math.min(45, 3 + Math.floor(L.bounty / 20)); h.max = h.hp = 60 + h.lv * 18; h.dead = 0; h.g.position.set(x, groundY(x, z), z); h.g.visible = true; h.name = `Bounty hunter (${L.bounty}-coin bounty)`;
      toast(`A level ${h.lv} bounty hunter has tracked you down!`); target = { e: h, t: 6 }; } } return; }
  if (!wild || h.g.position.distanceTo(pos) > 90) { h.dead = 1; h.g.visible = false; hunterT = 90; return; }
  const to = pos.clone().sub(h.g.position); to.y = 0; const d = to.length();
  if (d > 1.4) { to.normalize(); h.g.position.addScaledVector(to, 4.3 * dt); h.st.walk = 1; h.st.run = true; h.st.phase += dt * 10; } else h.st.walk = 0;
  h.g.rotation.y = Math.atan2(to.x, to.z); h.g.position.y = groundY(h.g.position.x, h.g.position.z) + (h.flash > 0 ? .06 : 0); if (h.flash > 0) h.flash -= dt;
  h.cd -= dt; h.st.swing = Math.max(0, (h.st.swing || 0) - dt);
  if (d < 1.8 && h.cd <= 0 && !anyOverlay()) { h.cd = 1.4; h.st.swing = .3; if (L.hp < maxHp(L) * .3) { h.dead = 1; h.g.visible = false; hunterT = 120; fadeTo(() => { pos.set(-18, 0, 1); arrest('the bounty hunter, at the guild', h.lv); }); toast('The bounty hunter knocks you down and drags you to the guild.'); } else damage(Math.round(3 + h.lv * 1.3), 'a bounty hunter'); }
  animate(h.rig, h.st, t);
}

// ================= THE OTHER VILLAGES =================
// Each people builds differently and lives by its own chief's rules. Elves raise round lantern-lit lodges among giant trees,
// beastkin clans pitch hide tents inside a sharpened palisade, dwarves cut stone houses into the hillside around a forge.
// Some villages keep their children inside the boundary until a certain age; some only let outsiders in on their terms.
function villageAt(p) { if (Math.abs(p.x) > 350) return null; for (const v of VILLAGES) if (Math.hypot(p.x - v.x, p.z - v.z) < v.r) return v; return null; }
const VMAT = { thatch: std({ color: 0xb89a5a, roughness: 1 }), hide: std({ color: 0xa88a66, roughness: 1, side: THREE.DoubleSide }), hideDark: std({ color: 0x6a5240, roughness: 1, side: THREE.DoubleSide }),
  moss: std({ color: 0x5e7a44, roughness: 1 }), stoneDark: std({ map: repTex(TEX.stone, 1, 1), color: 0x8a8278 }), glow: new THREE.MeshBasicMaterial({ color: 0xffd98a }), glowBlue: new THREE.MeshBasicMaterial({ color: 0xa8e0ff }) };
function vsign(v, x, z, ry, sub) { const t = signTex(512, 160, (c, w, h) => { woodBg(c, w, h); carved(c, v.name.toUpperCase(), w / 2, 70, 46); carved(c, sub, w / 2, 125, 24, '#ffe7b0'); });
  const g = new THREE.Group(); g.position.set(x, groundY(x, z), z); g.rotation.y = ry; scene.add(g); for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.07, .08, 2.4, 8), MAT.darkwood, s * .75, 1.2, 0, g); signBoard(1.7, .53, t, 0, 1.9, .06, 0, g); }
function road(points, w = 3.4) { // a dirt road following a polyline, draped on the ground
  ROAD_PTS.push(points);
  const pts = points.map(([x, z]) => new THREE.Vector3(x, 0, z)), curve = new THREE.CatmullRomCurve3(pts), L = curve.getLength(), N = Math.ceil(L / 1.5), pos3 = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) { const t = i / N, c = curve.getPointAt(t), tg = curve.getTangentAt(t), nx = -tg.z, nz = tg.x;
    for (const s of [-1, 1]) { const x = c.x + nx * w / 2 * s, z = c.z + nz * w / 2 * s; pos3.push(x, groundY(x, z) + .06, z); uv.push(s < 0 ? 0 : 1, t * L / 4); }
    if (i < N) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos3, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const t = TEX.dirt.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; mesh(g, std({ map: t, roughness: 1, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }), 0, 0, 0, scene, false); }
road([[0, -19], [-4, -60], [-18, -120], [-32, -180], [-40, -205]]);           // south road to Lanternleaf
road([[16, -14], [60, -60], [120, -120], [170, -170], [190, -190]]);
road([[60, -60], [54, -78], [50, -88]]);           // south-east road to Ashmane Camp
road([[-20, -6], [-70, -30], [-130, -50], [-185, -58], [-200, -60]]);          // west road through the hills to Deepforge
for (const [x, z, ry, txt] of [[-3, -24, 0, 'Lanternleaf · south'], [19, -18, -.8, 'Ashmane Camp · Brookhollow · south-east'], [-24, -8, 1.2, 'Deepforge · west']]) {
  const t = signTex(512, 128, (c, w, h) => { woodBg(c, w, h); carved(c, txt, w / 2, 76, 36); }); const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); mesh(new THREE.CylinderGeometry(.06, .07, 2, 8), MAT.darkwood, 0, 1, 0, g); signBoard(1.5, .37, t, 0, 1.7, .06, 0, g); }

// ---- Lanternleaf: elves among giant trees ----
function elfLodge(x, z, r, h, parent, local) { const g = new THREE.Group(); g.position.set(x, local ? 0 : groundY(x, z), z); parent.add(g);
  mesh(new THREE.CylinderGeometry(r + .3, r + .45, .35, 20), VMAT.stoneDark, 0, .17, 0, g);
  const wall = new THREE.CylinderGeometry(r, r, h, 24, 1, true, .45, Math.PI * 2 - .9); mesh(wall, std({ map: repTex(TEX.wood, 3, 1), side: THREE.DoubleSide }), 0, .35 + h / 2, 0, g); // a doorway gap faces +z
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + .2; mesh(new THREE.CylinderGeometry(.09, .11, h + .2, 8), MAT.darkwood, Math.sin(a) * r, .35 + h / 2, Math.cos(a) * r, g); }
  const roof = new THREE.ConeGeometry(r + 1.1, h * .95, 24, 3, true); const rp = roof.attributes.position; for (let i = 0; i < rp.count; i++) { const y = rp.getY(i); if (y < 0) { rp.setX(i, rp.getX(i) * 1.02); rp.setZ(i, rp.getZ(i) * 1.02); } } roof.computeVertexNormals();
  mesh(roof, std({ color: 0x6a8a4a, roughness: 1, side: THREE.DoubleSide }), 0, .35 + h + h * .47, 0, g); mesh(new THREE.TorusGeometry(r + .9, .12, 6, 28), VMAT.moss, 0, .35 + h + .05, 0, g).rotation.x = Math.PI / 2;
  const lan = mesh(new THREE.SphereGeometry(.13, 10, 8), VMAT.glow, 0, h - .1, r + .45, g, false); mesh(new THREE.CylinderGeometry(.01, .01, .5, 4), MAT.iron, 0, h + .2, r + .45, g, false);
  // the door fills the gap: a hinged leaf of planks you open with a button
  const gw = 2 * r * Math.sin(.45), hg = new THREE.Group(); hg.position.set(-gw / 2, .35, r * Math.cos(.45) + .04); g.add(hg); const leaf = new THREE.Group(); leaf.position.x = gw / 2; hg.add(leaf);
  for (let i = 0; i < 4; i++) mesh(boxG(gw / 4 - .01, Math.min(2.1, h - .1), .06), MAT.wood, -gw * 3 / 8 + i * gw / 4, Math.min(2.1, h - .1) / 2, 0, leaf);
  mesh(new THREE.TorusGeometry(.05, .01, 6, 14), MAT.brass, gw / 2 - .15, 1.0, .05, leaf);
  // inside: a bed of woven branches, a little table and stool, potted herbs, a hanging lantern and a moss rug
  { const birthLodge = !local && Math.hypot(g.position.x + 57, g.position.z + 231) < 1.5; if (!birthLodge) { const bed = furnBed(g, 0, -r * .5, Math.PI / 2); bed.scale.setScalar(Math.min(1, r / 1.9)); } mesh(new THREE.CylinderGeometry(r * .55, r * .55, .02, 20), VMAT.moss, 0, .37, r * .1, g, false);
    furnTable(g, r * .5, r * .2, .7, .6).scale.setScalar(.85); mesh(new THREE.CylinderGeometry(.16, .18, .4, 10), MAT.wood, r * .5 - .55, .55, r * .2, g);
    for (let i = 0; i < 4; i++) { const a = -1.2 + i * .8, px = Math.sin(a) * (r - .3), pz = Math.cos(a) * (r - .3) * -1; mesh(new THREE.CylinderGeometry(.13, .1, .22, 10), std({ color: 0x9a5a3a }), px, .46, pz, g); mesh(new THREE.IcosahedronGeometry(.2, 0), std({ color: [0x4a8a3a, 0x6aa04a, 0x3a7a5a, 0x8ab04a][i], flatShading: true }), px, .72, pz, g); }
    mesh(new THREE.SphereGeometry(.12, 10, 8), VMAT.glow, 0, h - .15, 0, g, false);
    if (!local) { const wx = g.position.x, wz = g.position.z; if (!birthLodge) addCol(wx, wz - r * .5, 2.1 * Math.min(1, r / 1.9), 1.1, .6); addCol(wx + r * .5, wz + r * .2, .7, .6, .8);
      if (!birthLodge) hint(new THREE.Vector3(wx + .9, 0, wz - r * .5 + .9), 1.3, () => L && L.fate && L.race === 1 && VILLAGES.some(V => V.race === 1 && V.name === L.fate.village && Math.hypot(V.x - wx, V.z - wz) < V.r + 5) ? 'Sleep in the clan bed' : 'Rest on the bed a moment', () => { if (L.fate && L.race === 1 && VILLAGES.some(V => V.race === 1 && V.name === L.fate.village && Math.hypot(V.x - wx, V.z - wz) < V.r + 5)) sleep(); else { L.energy = Math.min(100, L.energy + 10); toast('You rest a moment on the soft bed of woven branches.'); } }); } }
  if (local) return g; // treehouse huts get their walls from giantTree, which knows their height
  const wx = g.position.x, wz = g.position.z; addRing(wx, wz, r, undefined, 9, 0, .95); const dc = addCol(wx, wz + r * Math.cos(.45), gw, .3, 9);
  const D = addDoor(hg, wx, wz, r * Math.cos(.45), 0); D.col = dc; D.manual = false;
  hint(new THREE.Vector3(wx, 0, wz + r + .7), 1.6, () => D.t > 0 ? 'E: Close the door' : 'E: Open the door', () => { if (D.t > 0) D.t = 0; else D.t = 1e9; });
  return g; }
function giantTree(x, z, k) { const g = new THREE.Group(); g.position.set(x, groundY(x, z) - .1, z); (HP || scene).add(g);
  const trunk = new THREE.CylinderGeometry(.9 * k, 1.6 * k, 16 * k, 14, 6); const tp = trunk.attributes.position; for (let i = 0; i < tp.count; i++) { const y = tp.getY(i), a = Math.atan2(tp.getZ(i), tp.getX(i)), f = 1 + Math.sin(a * 5 + y * .3) * .08 + (y < -6 * k ? (-6 * k - y) * .06 : 0); tp.setX(i, tp.getX(i) * f); tp.setZ(i, tp.getZ(i) * f); } trunk.computeVertexNormals(); trunk.translate(0, 8 * k, 0);
  mesh(trunk, MAT.bark, 0, 0, 0, g); for (let i = 0; i < 6; i++) { const a = i * 1.05; const rt = mesh(new THREE.CylinderGeometry(.15 * k, .45 * k, 3.2 * k, 7), MAT.bark, Math.cos(a) * 1.7 * k, .5, Math.sin(a) * 1.7 * k, g); rt.rotation.set(Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2); }
  for (let i = 0; i < 9; i++) { const a = i * 2.39996, r = (2.5 + (i % 3) * 1.6) * k, y = (12 + (i % 4) * 1.4) * k; const c = new THREE.IcosahedronGeometry((3.3 - (i % 3) * .5) * k, 1); const cp = c.attributes.position; for (let j = 0; j < cp.count; j++) cp.setY(j, cp.getY(j) * .6); c.computeVertexNormals();
    mesh(c, std({ color: [0x4a7a34, 0x5a8a3a, 0x3e6a2e][i % 3], roughness: .95, flatShading: true }), Math.cos(a) * r, y, Math.sin(a) * r, g); }
  // a treehouse platform with a lantern, reached by a spiral of steps
  const py = 6 * k; mesh(new THREE.CylinderGeometry(3.2 * k, 3.2 * k, .25, 20), MAT.wood, 0, py, 0, g); mesh(new THREE.TorusGeometry(3.2 * k, .06, 6, 30), MAT.darkwood, 0, py + .9, 0, g).rotation.x = Math.PI / 2;
  for (let i = 0; i < 12; i++) mesh(new THREE.CylinderGeometry(.04, .04, .9, 5), MAT.darkwood, Math.cos(i * .52) * 3.2 * k, py + .45, Math.sin(i * .52) * 3.2 * k, g);
  const NS = Math.ceil(py / .3), gy = g.position.y;
  const SR = 3.2 * k + .6, A0 = 2.55 - NS * .28; // the stair winds around outside the platform's edge, each tread held by an iron bracket
  for (let i = 0; i < NS; i++) { const a = A0 + i * .28, y = .3 + i * (py - .3) / NS; mesh(boxG(1.1, .1, .5), MAT.wood, Math.cos(a) * SR, y, Math.sin(a) * SR, g).rotation.y = -a;
    mesh(new THREE.CylinderGeometry(.03, .03, y, 5), MAT.darkwood, Math.cos(a) * (SR + .45), y / 2, Math.sin(a) * (SR + .45), g, false);
    const c = addPlat(x + Math.cos(a) * SR, z + Math.sin(a) * SR, .8, .8, gy + y - .3, gy + y + .05); c.step = true; }
  { const a = A0 + NS * .28, y = py; mesh(boxG(1.2, .1, .9), MAT.wood, Math.cos(a) * (SR - .5), y, Math.sin(a) * (SR - .5), g).rotation.y = -a; const c = addPlat(x + Math.cos(a) * (SR - .6), z + Math.sin(a) * (SR - .6), 1.2, 1.2, gy + y - .3, gy + y + .12); c.step = true;
    const c2 = addPlat(x + Math.cos(a) * 2.6 * k, z + Math.sin(a) * 2.6 * k, 1.4, 1.4, gy + y - .3, gy + y + .12); c2.step = true; }
  addPlat(x, z, 6.6 * k, 6.6 * k, gy + py - .4, gy + py + .12);
  { const la = A0 + NS * .28; addRing(x, z, 3.25 * k, gy + py + .05, gy + py + 1.0, Math.atan2(Math.cos(la), Math.sin(la)), 1.5, 24); }
  // a guide button at the foot of the stair and at the top: it walks you up or down the steps for you
  { const path = []; for (let i = 0; i < NS; i++) { const a = A0 + i * .28; path.push(new THREE.Vector3(x + Math.cos(a) * SR, gy + .3 + i * (py - .3) / NS + .05, z + Math.sin(a) * SR)); }
    const la = A0 + NS * .28; path.push(new THREE.Vector3(x + Math.cos(la) * (SR - .6), gy + py + .12, z + Math.sin(la) * (SR - .6)), new THREE.Vector3(x + Math.cos(la) * 2.2 * k, gy + py + .12, z + Math.sin(la) * 2.2 * k));
    const b = path[0], top = path[path.length - 1];
    // easier (Samba): the climb button shows anywhere around the trunk, and you are walked round to the stair for you
    hint(new THREE.Vector3(x, 0, z), SR + 3, () => pos.y < gy + 1.5 && !CLIMB.path ? 'Climb up the tree' : '', () => CLIMB.start([new THREE.Vector3(b.x, gy + .05, b.z).add(new THREE.Vector3(b.x - x, 0, b.z - z).normalize().multiplyScalar(.9)), ...path]));
    interactables.push({ pos: new THREE.Vector3(x, 0, z), range: 3.6 * k, prompt: () => pos.y > gy + py - .5 && !CLIMB.path ? 'Climb down the tree' : '', use: () => CLIMB.start([...path].reverse().concat([new THREE.Vector3(b.x, gy + .05, b.z).add(new THREE.Vector3(b.x - x, 0, b.z - z).normalize().multiplyScalar(1.2))])) }); }
  const hut = new THREE.Group(); hut.position.set(0, py, 0); g.add(hut); elfLodge(1.2 * k, -.8 * k, 1.5 * k, 2.1, hut, true);
  for (let i = 0; i < 3; i++) { const a = i * 2.1; mesh(new THREE.SphereGeometry(.16, 10, 8), VMAT.glow, Math.cos(a) * 3.0 * k, py - .9, Math.sin(a) * 3.0 * k, g, false); }
  addCol(x, z, 2.1 * k, 2.1 * k, 99); addRing(x + 1.2 * k, z - .8 * k, 1.5 * k, gy + py + .3, gy + py + 2.6, 0, .95, 14); }
const VLIGHTS = [];
{
  const V = VILLAGES[0], g = new THREE.Group(); scene.add(g);
  const ground = new THREE.CircleGeometry(V.r - 4, 48); ground.rotateX(-Math.PI / 2); mesh(ground, std({ map: repTex(TEX.grass, 8, 8), color: 0x9ac08a }), V.x, groundY(V.x, V.z) + .03, V.z, scene, false);
  for (const [dx, dz, k] of [[-14, -10, 1], [16, -6, .9], [-4, 18, 1.1], [12, 17, .85], [-20, 10, .8]]) giantTree(V.x + dx, V.z + dz, k);
  // the moon-stone circle at the heart of the village, and the chief's long lodge
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const st = mesh(rockGeo(.5, i + 200), VMAT.stoneDark, V.x + Math.cos(a) * 5, groundY(V.x, V.z) + .9, V.z + Math.sin(a) * 5); st.scale.set(.6, 2.2, .6); addCol(V.x + Math.cos(a) * 5, V.z + Math.sin(a) * 5, .65, .65, 3); }
  const mr = mesh(new THREE.TorusGeometry(2.2, .05, 6, 40), VMAT.glowBlue, V.x, groundY(V.x, V.z) + .12, V.z, scene, false); mr.rotation.x = Math.PI / 2;
  elfLodge(V.x, V.z - 13, 4, 3.2, g); // the chief's lodge
  for (const [dx, dz] of [[-12, 4], [12, 6], [-6, -22], [8, -22], [22, 8], [-23, -4]]) elfLodge(V.x + dx, V.z + dz, 2.2, 2.4, g);
  // the lantern boundary: elf children may not pass it before their twelfth year
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, x = V.x + Math.cos(a) * (V.r - 3), z = V.z + Math.sin(a) * (V.r - 3); const y = groundY(x, z);
    mesh(new THREE.CylinderGeometry(.05, .07, 2.6, 6), MAT.darkwood, x, y + 1.3, z); mesh(new THREE.SphereGeometry(.15, 10, 8), VMAT.glow, x, y + 2.5, z, scene, false); }
  const pl = new THREE.PointLight(0xffd090, 0, 40, 1.6); pl.position.set(V.x, 6, V.z); scene.add(pl); VLIGHTS.push(pl);
  vsign(V, V.x - 3, V.z + V.r - 2, 0, 'Village of the Silverleaf elves');
}
// ---- Ashmane Camp: a beastkin war-clan behind a palisade ----
// A hide tent. Its doorway faces (cx, cz) (the camp's fire), and its wall is a ring of short pieces with a real gap at the door,
// so you can walk in and out. Inside: fur bedding on the floor at the back to lie down on.
function tent(x, z, r, h, mat, parent, cx, cz) { const g = new THREE.Group(); g.position.set(x, groundY(x, z), z); parent.add(g);
  const ry = cx === undefined ? 0 : Math.atan2(cx - x, cz - z) - .15; g.rotation.y = ry;
  const c = new THREE.ConeGeometry(r, h, 9, 2, true, .5, Math.PI * 2 - .7); const cp = c.attributes.position; for (let i = 0; i < cp.count; i++) { const y = cp.getY(i); if (y > -h / 2 + .01 && y < h / 2 - .01) { cp.setX(i, cp.getX(i) * .93); cp.setZ(i, cp.getZ(i) * .93); } } c.computeVertexNormals();
  mesh(c, mat, 0, h / 2, 0, g); for (let i = 0; i < 4; i++) { const a = i * 1.57 + .3; const p = mesh(new THREE.CylinderGeometry(.04, .05, h * .5, 5), MAT.darkwood, Math.cos(a) * .2, h + .1, Math.sin(a) * .2, g); p.rotation.set(Math.sin(a) * .4, 0, -Math.cos(a) * .4); }
  const fl = mesh(new THREE.PlaneGeometry(.9, .5), std({ color: 0x9a2a1a, side: THREE.DoubleSide }), .45, h + .35, 0, g);
  addRing(x, z, r * .86, -1, 9, ry + .15, 1.15, 16);
  // floor: trampled earth, a woven mat, and a bed of furs with a rolled hide pillow at the back (away from the door)
  const bx = -Math.sin(.15) * r * .45, bz = -Math.cos(.15) * r * .45;
  const mat0 = mesh(new THREE.CircleGeometry(r * .8, 20), std({ color: 0x6a5238, roughness: 1 }), 0, .04, 0, g, false); mat0.rotation.x = -Math.PI / 2;
  const fur = mesh(new THREE.CylinderGeometry(.62, .66, .12, 14), std({ color: 0x8a6a48, roughness: 1 }), bx, .08, bz, g); fur.scale.set(1, 1, 1.55); fur.rotation.y = .15;
  const fur2 = mesh(new THREE.CylinderGeometry(.5, .55, .06, 12), std({ color: 0xcfc0a0, roughness: 1 }), bx + .08, .17, bz + .1, g); fur2.scale.set(1, 1, 1.35); fur2.rotation.y = .4;
  const pil = mesh(new THREE.CapsuleGeometry(.13, .5, 4, 8), std({ color: 0x5a3e28, roughness: 1 }), bx - Math.sin(.15) * .7, .24, bz - Math.cos(.15) * .7, g); pil.rotation.set(0, .15 + Math.PI / 2, Math.PI / 2);
  for (let i = 0; i < 3; i++) mesh(rockGeo(.12, 900 + i), VMAT.stoneDark || MAT.bark, Math.sin(.15) * r * .2 + (i - 1) * .18, .06, Math.cos(.15) * r * .2 - .1, g);
  const wb = new THREE.Vector3(), wd = new THREE.Vector3(); g.updateMatrixWorld(true); wb.set(bx, 0, bz).applyMatrix4(g.matrixWorld); wd.set(Math.sin(.15) * r * .55, 0, Math.cos(.15) * r * .55).applyMatrix4(g.matrixWorld);
  const out = new THREE.Vector3(Math.sin(.15) * (r + 1.4), 0, Math.cos(.15) * (r + 1.4)).applyMatrix4(g.matrixWorld);
  TENTS.push({ x, z, r, bed: wb.clone(), door: wd.clone(), out });
  hint(wb, 1.4, () => (L && L.fate && L.fate.village === 'Ashmane Camp' && BIRTH_TENT && Math.hypot(BIRTH_TENT.x - x, BIRTH_TENT.z - z) < .5) ? 'Sleep on your family\'s furs' : 'Lie down on the furs', () => { if (L.race === 2 && L.fate && L.fate.village === 'Ashmane Camp') sleep(); else { toast('You rest a while on the furs. This is not your tent, so you do not stay the night.'); if (typeof rest === 'function') rest(); } });
  hint(wd, 1.3, () => Math.hypot(pos.x - x, pos.z - z) < r * .8 ? 'Step out of the tent' : '', () => { pos.x = out.x; pos.z = out.z; toast('You push the hide flap aside and step out into the camp.'); });
  return g; }
const TENTS = []; let BIRTH_TENT = null;
{
  const V = VILLAGES[1], g = new THREE.Group(); scene.add(g);
  const ground = new THREE.CircleGeometry(V.r - 3, 48); ground.rotateX(-Math.PI / 2); mesh(ground, std({ map: repTex(TEX.dirt, 10, 10), color: 0xb09a7a }), V.x, groundY(V.x, V.z) + .03, V.z, scene, false);
  // palisade of sharpened logs with a gate facing the road (north-west)
  for (let i = 0; i < 120; i++) { const a = i / 120 * Math.PI * 2; let d = a - Math.atan2(1, -1); d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) < .12) continue;
    const r = V.r - 1.5, x = V.x + Math.cos(a) * r, z = V.z + Math.sin(a) * r, h = 3.2 + (i % 3) * .3; const y = groundY(x, z); mesh(new THREE.CylinderGeometry(.16, .2, h, 7), MAT.bark, x, y + h / 2, z); mesh(new THREE.ConeGeometry(.16, .5, 7), MAT.darkwood, x, y + h + .25, z); addCol(x, z, .5, .5, 9); }
  for (const s of [-1, 1]) { const a = Math.atan2(1, -1) + s * .14, x = V.x + Math.cos(a) * (V.r - 1.5), z = V.z + Math.sin(a) * (V.r - 1.5); const tw = mesh(new THREE.CylinderGeometry(.3, .35, 5.5, 8), MAT.bark, x, groundY(x, z) + 2.75, z);
    const sk = mesh(new THREE.SphereGeometry(.28, 10, 8), std({ color: 0xe8e0c8 }), x, groundY(x, z) + 5.8, z); }
  tent(V.x, V.z, 4.2, 6, VMAT.hideDark, g, V.x + 7, V.z + 3); // the chieftain's great tent, its door toward the fire
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + .3, r = 12 + (i % 2) * 5; tent(V.x + Math.cos(a) * r, V.z + Math.sin(a) * r, 2 + (i % 3) * .3, 3.4, i % 2 ? VMAT.hide : VMAT.hideDark, g, V.x, V.z); }
  BIRTH_TENT = TENTS[1];
  // fire pit, training posts and hide racks
  const fx = V.x + 7, fz = V.z + 3; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28; mesh(rockGeo(.3, 300 + i), VMAT.stoneDark, fx + Math.cos(a) * 1.1, groundY(fx, fz) + .1, fz + Math.sin(a) * 1.1); }
  for (let i = 0; i < 3; i++) { const f = mesh(new THREE.ConeGeometry(.5 - i * .12, 1.2 - i * .2, 8), new THREE.MeshBasicMaterial({ color: [0xff6a20, 0xffa030, 0xffe080][i], transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false }), fx, groundY(fx, fz) + .6, fz, scene, false); }
  const pl = new THREE.PointLight(0xff8a40, 0, 26, 1.6); pl.position.set(fx, 2, fz); scene.add(pl); VLIGHTS.push(pl);
  for (let i = 0; i < 4; i++) { const x = V.x - 8 + i * 2, z = V.z + 10; mesh(new THREE.CylinderGeometry(.14, .16, 1.8, 8), MAT.bark, x, groundY(x, z) + .9, z); addCol(x, z, .35, .35, 9); }
  vsign(V, V.x - 26, V.z + 26, -Math.PI * .25, 'Camp of the Ashmane clan');
}
let DF_GATE = null;
// ---- Deepforge: dwarf stone houses around a mountain forge ----
{
  const V = VILLAGES[2], g = new THREE.Group(); scene.add(g);
  const ground = new THREE.CircleGeometry(V.r - 3, 48); ground.rotateX(-Math.PI / 2); mesh(ground, std({ map: repTex(TEX.cobble, 12, 12), color: 0x9a9088 }), V.x, groundY(V.x, V.z) + .03, V.z, scene, false);
  // the mountain the dwarves live under. Its base is walled off all round (you can't walk into the rock), and a carved stone
  // facade holds the great gate of the Forge-lord's Hall, the chief's seat
  const MX = V.x - 50, MZ = V.z, MR = 30, MH = 40, mk = (y, a) => 1 + Math.sin(y * .3 + a * 4) * .1;
  // rocky peaks: ridges and gullies carved into each cone (several octaves of noise), bare rock below, scree, then snow
  // on the high faces; the foot stays exactly where the collider ring is
  const rocky = (r, h, seg, off, snowAt) => { const c = new THREE.ConeGeometry(r, h, seg, 18); const cp = c.attributes.position, cl = [], cc = new THREE.Color();
    for (let i = 0; i < cp.count; i++) { const y = cp.getY(i), a = Math.atan2(cp.getZ(i), cp.getX(i)), u = (y + h / 2) / h, base = mk(y + off, a);
      const n = Math.sin(a * 9 + y * .7) * .5 + Math.sin(a * 23 - y * 1.3) * .25 + Math.sin(a * 51 + y * 2.9) * .12, k = base * (1 + n * .16 * Math.min(1, u * 6) * (1 - u * .5));
      cp.setX(i, cp.getX(i) * k); cp.setZ(i, cp.getZ(i) * k); cp.setY(i, y + n * .9 * Math.min(1, u * 4) * (u < .98 ? 1 : 0));
      const snow = u > snowAt + n * .08, crev = n < -.25; cc.setRGB(...(snow ? [.93, .95, .98] : crev ? [.32, .29, .27] : u < .12 ? [.48, .44, .36] : [.52 + n * .08, .48 + n * .07, .44 + n * .06])); cl.push(cc.r, cc.g, cc.b); }
    c.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); c.computeVertexNormals(); return c; };
  const mtnM = std({ map: repTex(TEX.stone, 10, 6), color: 0xffffff, vertexColors: true, roughness: 1, flatShading: true });
  mesh(rocky(MR, MH, 56, 0, .72), mtnM, MX, MH / 2 - .5, MZ, scene);
  for (const [dx, dz, r, h] of [[-22, -30, 22, 30], [-18, 32, 20, 26], [-40, 4, 24, 44]]) mesh(rocky(r, h, 40, dx, .66), mtnM, MX + dx, h / 2 - .5, MZ + dz, scene);
  // a wall of short colliders that follows the real foot of each peak
  for (const [cx, cz, r, h, off] of [[MX, MZ, MR, MH, 0], [MX - 22, MZ - 30, 22, 30, -22], [MX - 18, MZ + 32, 20, 26, -18]]) { const seg = 64;
    for (let i = 0; i < seg; i++) { const a = (i + .5) / seg * Math.PI * 2, rr = r * mk(-h / 2 + off, a) - .4, x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr; if (x > MX + 22 && Math.abs(z - MZ) < 7.5) continue; const L2 = 2 * Math.PI * rr / seg + .5; addCol(x, z, Math.max(.6, L2 * Math.abs(Math.sin(a))), Math.max(.6, L2 * Math.abs(Math.cos(a))), 99); } }
  // the carved facade: two great pillars, a stepped lintel with runes, and statues of the first forge-lords either side
  const GX = MX + MR * mk(-MH / 2, 0) - 1.2, fac = new THREE.Group(); fac.position.set(GX, groundY(GX, MZ), MZ); fac.rotation.y = Math.PI / 2; scene.add(fac);
  const faceM = std({ map: repTex(TEX.stone, 3, 3), color: 0x6a625a, roughness: .95 });
  mesh(worldUV(boxG(15, 13, 5), .5), faceM, 0, 6.5, -2.6, fac); addCol(GX - 2.6, MZ, 5, 15, 99);
  for (const s of [-1, 1]) { mesh(worldUV(boxG(1.8, 9, 1.8), .5), VMAT.stoneDark, s * 3.6, 4.5, .4, fac); mesh(boxG(2.2, .5, 2.2), MAT.brass, s * 3.6, 9.2, .4, fac); mesh(boxG(2.2, .5, 2.2), VMAT.stoneDark, s * 3.6, .25, .4, fac); addCol(GX + .4, MZ + s * 3.6, 1.8, 1.8, 99);
    // a stone forge-lord statue holding a hammer
    const st = new THREE.Group(); st.position.set(s * 6.2, 0, .8); fac.add(st); mesh(boxG(1.8, 1.2, 1.8), faceM, 0, .6, 0, st); mesh(new THREE.CylinderGeometry(.75, .95, 2.4, 10), faceM, 0, 2.4, 0, st); mesh(new THREE.SphereGeometry(.42, 12, 10), faceM, 0, 3.9, 0, st);
    const beard = mesh(new THREE.ConeGeometry(.42, 1.2, 10), faceM, 0, 3.3, .22, st); beard.rotation.x = Math.PI; mesh(new THREE.CylinderGeometry(.9, .9, .2, 12), faceM, 0, 3.6, 0, st);
    mesh(new THREE.CylinderGeometry(.09, .09, 2.6, 8), faceM, s * -.7, 2.2, .5, st); mesh(boxG(.8, .5, .5), faceM, s * -.7, 3.5, .5, st); addCol(GX + .8, MZ + s * 6.2, 1.8, 1.8, 99); }
  for (let k = 0; k < 3; k++) mesh(worldUV(boxG(10 - k * 2, .7, 2.4 - k * .3), .5), VMAT.stoneDark, 0, 9.6 + k * .7, .2, fac);
  const runeT = signTex(512, 96, (c, w, h) => { c.fillStyle = '#3a3430'; c.fillRect(0, 0, w, h); c.font = 'bold 36px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#e8b860'; c.shadowColor = '#ff9a30'; c.shadowBlur = 14; c.fillText('HALL OF THE FORGE-LORD', w / 2, h / 2); });
  mesh(new THREE.PlaneGeometry(6.8, 1.25), std({ map: runeT, emissive: 0x6a3a10, emissiveIntensity: .5 }), 0, 8.15, 1.31, fac, false);
  // the opening glows with the firelight of the hall; two iron-banded leaves swing outward when you go in
  mesh(boxG(5.4, 7.6, .2), DOORWAY_MAT, 0, 3.8, -.1, fac, false);
  const leafM = std({ map: repTex(TEX.wood, 1, 2), color: 0x5a3a22 });
  const GD = []; for (const s of [-1, 1]) { const hg = new THREE.Group(); hg.position.set(s * 2.7, 0, .15); fac.add(hg); const lf = new THREE.Group(); lf.position.x = -s * 1.35; hg.add(lf);
    mesh(boxG(2.7, 7.6, .25), leafM, 0, 3.8, 0, lf); for (let i = 0; i < 4; i++) mesh(boxG(2.75, .18, .3), MAT.iron, 0, 1 + i * 1.9, 0, lf); mesh(new THREE.TorusGeometry(.22, .05, 8, 16), MAT.brass, -s * 1.05, 3.4, .2, lf);
    const D = { hinge: hg, x: GX + 1.6, z: MZ, t: 0, dir: s, big: true }; DOORS.push(D); GD.push(D); }
  // stone steps and two braziers in front of the gate
  for (const s of [-1, 1]) { const bx = GX + 3, bz = MZ + s * 4.6; mesh(new THREE.CylinderGeometry(.55, .3, 1.1, 12), MAT.iron, bx, groundY(bx, bz) + .55, bz); mesh(new THREE.ConeGeometry(.45, .9, 8), new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false }), bx, groundY(bx, bz) + 1.5, bz, scene, false); addCol(bx, bz, .8, .8, 1.2); }
  DF_GATE = { x: GX + 1.6, z: MZ, out: [GX + 4.5, MZ], doors: GD, V };
  // stone houses with turf roofs
  const dh = (x, z, ry) => { const h = new THREE.Group(); h.position.set(x, groundY(x, z), z); h.rotation.y = ry; scene.add(h); mesh(worldUV(boxG(5, 2.6, 4.2), .6), VMAT.stoneDark, 0, 1.3, 0, h);
    const roof = mesh(boxG(5.6, .5, 4.8), VMAT.moss, 0, 2.85, 0, h); mesh(boxG(1.1, 1.9, .02), DOORWAY_MAT, 0, .95, 2.11, h, false); { const hg = new THREE.Group(); hg.position.set(-.55, 0, 2.16); h.add(hg); mesh(boxG(1.1, 1.9, .1), MAT.darkwood, .55, .95, 0, hg); addDoor(hg, x, z, 2.1, ry); } mesh(new THREE.CircleGeometry(.35, 16), VMAT.glow, 1.6, 1.7, 2.12, h, false);
    mesh(worldUV(boxG(.7, 1.6, .7), .6), VMAT.stoneDark, 1.8, 3.6, -1.2, h); addCol(x, z, 5.4, 5.4, 9, ry); };
  for (const [dx, dz, ry] of [[-6, -14, 0], [4, -15, 0], [12, -6, -Math.PI / 2], [12, 6, -Math.PI / 2], [3, 15, Math.PI], [-7, 14, Math.PI]]) dh(V.x + dx, V.z + dz, ry);
  // Deepforge is a capital: a second ring of stone houses, a curtain wall with towers, a statue of the first forge-lord,
  // iron lamp posts, market stalls for ore and gems, and the timbered mouth of the deep mines beside the hall
  for (const deg of [60, 90, 120, 240, 270, 300]) { const a = deg * Math.PI / 180, x = V.x + Math.cos(a) * 24, z = V.z + Math.sin(a) * 24; dh(x, z, Math.atan2(V.x - x, V.z - z)); }
  { const WR = 31, wallM = std({ map: repTex(TEX.stone, 2, 1), color: 0x8a8278 }); const nseg = 44;
    for (let i = 0; i < nseg; i++) { const a = (i + .5) / nseg * Math.PI * 2, x = V.x + Math.cos(a) * WR, z = V.z + Math.sin(a) * WR; if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < .2) continue; if (Math.hypot(x - MX, z - MZ) < MR * 1.12) continue;
      const len = 2 * Math.PI * WR / nseg + .3, w = mesh(worldUV(boxG(len, 4, 1.2), .5), wallM, x, groundY(x, z) + 1.6, z); w.rotation.y = -a + Math.PI / 2; mesh(boxG(len * .45, .7, 1.3), wallM, x, groundY(x, z) + 3.9, z).rotation.y = -a + Math.PI / 2;
      addCol(x, z, 1.4 + Math.abs(Math.sin(a)) * len, 1.4 + Math.abs(Math.cos(a)) * len, 99);
      if (i % 6 === 3) { mesh(worldUV(new THREE.CylinderGeometry(1.8, 2, 8, 10), .5), wallM, x, groundY(x, z) + 4, z); mesh(new THREE.ConeGeometry(2.3, 2.6, 10), std({ color: 0x5a3a2a }), x, groundY(x, z) + 9.3, z); addCol(x, z, 3.8, 3.8, 99); } }
    for (const s2 of [-1, 1]) { const a = s2 * .24, x = V.x + Math.cos(a) * WR, z = V.z + Math.sin(a) * WR; mesh(worldUV(new THREE.CylinderGeometry(2, 2.2, 10, 10), .5), wallM, x, groundY(x, z) + 5, z); mesh(new THREE.ConeGeometry(2.6, 3, 10), std({ color: 0x5a3a2a }), x, groundY(x, z) + 11.5, z); addCol(x, z, 4.2, 4.2, 99);
      const br = mesh(new THREE.PlaneGeometry(1.4, 3), std({ color: 0x8a1e1a, side: THREE.DoubleSide }), x + 2.3, groundY(x, z) + 6.5, z); br.rotation.y = Math.PI / 2; } }
  { const sx = V.x + 6, sz = V.z, sm = std({ map: repTex(TEX.stone, 1, 1), color: 0x9a948a }); const st = new THREE.Group(); st.position.set(sx, groundY(sx, sz), sz); st.rotation.y = Math.PI / 2; scene.add(st);
    mesh(worldUV(boxG(2.6, 1.4, 2.6), .5), sm, 0, .7, 0, st); mesh(new THREE.CylinderGeometry(.85, 1.05, 2.6, 12), sm, 0, 2.7, 0, st); mesh(new THREE.SphereGeometry(.5, 14, 10), sm, 0, 4.4, 0, st); const bd = mesh(new THREE.ConeGeometry(.5, 1.5, 10), sm, 0, 3.6, .3, st); bd.rotation.x = Math.PI;
    mesh(new THREE.CylinderGeometry(1, 1, .25, 14), sm, 0, 4.15, 0, st); mesh(new THREE.CylinderGeometry(.1, .1, 3, 8), sm, .9, 3, .5, st); mesh(boxG(1, .55, .55), sm, .9, 4.5, .5, st); addCol(sx, sz, 2.8, 2.8, 99);
    hint(new THREE.Vector3(sx + 2, 0, sz), 1.6, () => 'Read the statue\'s plaque', () => toast('"Durgrim the First, who lit the forge that has never gone out. Every dwarf of the hold is his grandchild."')); }
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + .3, x = V.x + Math.cos(a) * 18.5, z = V.z + Math.sin(a) * 18.5; if (Math.hypot(x - (GX + 3), z - MZ) < 6) continue; mesh(new THREE.CylinderGeometry(.08, .12, 3.2, 8), MAT.iron, x, groundY(x, z) + 1.6, z); mesh(boxG(.4, .5, .4), std({ color: 0x2a2a2a, emissive: 0xffa040, emissiveIntensity: .9 }), x, groundY(x, z) + 3.35, z, scene, false); addCol(x, z, .3, .3, 4); }
  for (const [dx, dz, col, ware] of [[14, -12, 0x6a3a8a, 'gems'], [15, 12, 0x3a5a8a, 'ore'], [-2, 20, 0x8a5a2a, 'ale']]) { const x = V.x + dx, z = V.z + dz, g2 = new THREE.Group(); g2.position.set(x, groundY(x, z), z); g2.rotation.y = Math.atan2(V.x - x, V.z - z); scene.add(g2);
    mesh(rbox(2.6, .9, 1.1, .03), MAT.darkwood, 0, .45, 0, g2); for (const s2 of [-1, 1]) mesh(new THREE.CylinderGeometry(.05, .05, 2.2, 6), MAT.darkwood, s2 * 1.2, 1.1, -.45, g2); const aw = mesh(new THREE.PlaneGeometry(2.8, 1.4), std({ color: col, side: THREE.DoubleSide }), 0, 2.1, 0, g2); aw.rotation.x = -1.1;
    for (let k = 0; k < 6; k++) mesh(ware === 'ale' ? new THREE.CylinderGeometry(.14, .14, .3, 10) : new THREE.IcosahedronGeometry(.12, 0), ware === 'gems' ? std({ color: [0xe04060, 0x40a0e0, 0x60e080][k % 3], metalness: .3, roughness: .1 }) : ware === 'ore' ? ORE_MAT[['copper', 'iron', 'copper'][k % 3]] : MAT.wood, -1 + k * .4, 1.02, 0, g2);
    addCol(x, z, 2.8, 2.8, 1.2); }
  { const ma = .62, mx = MX + Math.cos(ma) * (MR * mk(-MH / 2, ma) - .6), mz = MZ + Math.sin(ma) * (MR * mk(-MH / 2, ma) - .6), mg = new THREE.Group(); mg.position.set(mx, groundY(mx, mz), mz); mg.rotation.y = Math.PI / 2 - ma; scene.add(mg);
    mesh(boxG(4.4, 4.6, .4), new THREE.MeshBasicMaterial({ color: 0x0a0806 }), 0, 2.3, -.4, mg, false); for (const s2 of [-1, 1]) mesh(boxG(.4, 4.6, .4), MAT.darkwood, s2 * 2.2, 2.3, 0, mg); mesh(boxG(5, .45, .5), MAT.darkwood, 0, 4.7, 0, mg);
    for (let k = 0; k < 10; k++) { mesh(boxG(1.6, .1, .25), MAT.darkwood, 0, .05, 1 + k * .9, mg); } for (const s2 of [-1, 1]) mesh(boxG(.06, .08, 9.5), MAT.iron, s2 * .55, .14, 5.2, mg);
    const cart = new THREE.Group(); cart.position.set(0, 0, 6); mg.add(cart); mesh(rbox(1.3, .7, 1.6, .05), MAT.iron, 0, .65, 0, cart); for (const [a2, b2] of [[-.6, -.5], [.6, -.5], [-.6, .5], [.6, .5]]) { const wh = mesh(new THREE.CylinderGeometry(.2, .2, .1, 10), MAT.darkwood, a2, .2, b2, cart); wh.rotation.z = Math.PI / 2; } for (let k = 0; k < 5; k++) mesh(new THREE.IcosahedronGeometry(.2, 0), ORE_MAT.copper, (k - 2) * .22, 1.05, (k % 2) * .3 - .15, cart);
    const cw = new THREE.Vector3(0, 0, 6).applyAxisAngle(new THREE.Vector3(0, 1, 0), mg.rotation.y).add(mg.position); addCol(cw.x, cw.z, 1.8, 1.8, 1.2);
    const mi = new THREE.Vector3(0, 0, 2).applyAxisAngle(new THREE.Vector3(0, 1, 0), mg.rotation.y).add(mg.position); hint(mi, 2, () => 'The mouth of the deep mines', () => toast(L.race === 3 && L.age >= 15 ? 'The mine foreman waves you back: "Not today, the lower shafts are flooded."' : 'A miner blocks the way: "Only miners of the hold go below. The deeps eat strangers."')); }
  // the great forge in the square: anvil, glowing hearth, bellows
  const fx = V.x - 4, fz = V.z; mesh(worldUV(boxG(3, 1.2, 2.2), .6), VMAT.stoneDark, fx, groundY(fx, fz) + .6, fz); mesh(boxG(2.2, .2, 1.4), new THREE.MeshBasicMaterial({ color: 0xff7a20 }), fx, groundY(fx, fz) + 1.22, fz, scene, false);
  mesh(rbox(.8, .35, .35, .05), MAT.iron, fx + 2.6, groundY(fx, fz) + .9, fz); mesh(new THREE.CylinderGeometry(.25, .3, .55, 10), MAT.bark, fx + 2.6, groundY(fx, fz) + .3, fz); addCol(fx, fz, 3, 2.2, 1.3); addCol(fx + 2.6, fz, .8, .5, 1);
  const pl = new THREE.PointLight(0xff8040, 0, 22, 1.6); pl.position.set(fx, 2.5, fz); scene.add(pl); VLIGHTS.push(pl);
  vsign(V, V.x + 22, V.z - 3, Math.PI / 2, 'Hold of the Ironhold dwarves');
}
for (const V of VILLAGES) zones.unshift({ name: V.name, test: p => Math.abs(p.x) < 350 && Math.hypot(p.x - V.x, p.z - V.z) < V.r });

// ---- the people of each village ----
const VNPCS = [
  { v: 'lanternleaf', name: 'Elder Ysolde', role: 'chief of Lanternleaf', look: 1, rules: M1(0xf2f0e0, 0x2f5a44, 0xd8d0b0), h: 1.86, lv: 32, chief: true, route: [[0, -10], [2, -9]], home: [0, -13], teach: { skill: 'magic', line: '"Listen to the trees before you speak to the wind."' } },
  { v: 'lanternleaf', name: 'Sentinel Faelan', role: 'lantern-warden', look: 0, rules: M0(0xe0d8a0, 0x3a5a3a), h: 1.9, lv: 18, guard: true, prop: 'bow', route: [[-3, 29], [3, 29], [10, 26], [-10, 26]], home: [-3, 27] },
  { v: 'lanternleaf', name: 'Nimriel', role: 'weaver', look: 1, rules: M1(0xc8a060, 0x7a5aa0, 0x3a2a4a), h: 1.78, lv: 7, route: [[-10, 3], [-8, 6]], home: [-12, 4], teach: { skill: 'herbalism', line: '"Silverfern thread is stronger than wool. Cut it at dawn."' } },
  { v: 'lanternleaf', name: 'Aerin', role: 'elf child', look: 1, rules: M1(0xf0e0a0, 0x6aa0d0, 0x3a4a6a), h: 1.2, lv: 1, route: [[3, 3], [-3, 4], [0, -3]], home: [12, 6] },
  { v: 'ashmane', name: 'Chieftain Garruk', role: 'chieftain of the Ashmane clan', look: 0, rules: M0(0x5a3a20, 0x6a3a2a), h: 2.05, lv: 36, chief: true, guard: true, prop: 'spear', route: [[0, 5.5], [3, 5]], home: [0, 0], teach: { skill: 'fist', line: '"Strike with your whole body. A fist alone is only a hand."' } },
  { v: 'ashmane', name: 'Kesh', role: 'gate warrior', look: 1, rules: M1(0x3a2a1a, 0x7a4a2a, 0x4a3020), h: 1.95, lv: 20, guard: true, prop: 'spear', route: [[-19, -17], [-15, -21]], home: [-16, -16] },
  { v: 'ashmane', name: 'Old Tarra', role: 'clan healer', look: 1, rules: M1(0xd8d8d0, 0x8a6a4a, 0x5a4030), h: 1.7, lv: 12, old: true, route: [[7, 1], [5, 4]], home: [14, 8], teach: { skill: 'alchemy', line: '"Emberroot for fever, moonpetal for the mind. Never both."' } },
  { v: 'ashmane', name: 'Aurelion, the Dragon King', role: 'Dragon King of all beastfolk', look: 0, rules: M0(0xe8eef4, 0x2a3a6a), h: 2.15, lv: 80, guard: true, beast: 'dragon', dragonKind: 'storm', king: true, route: [[5, 7], [9, 8]], home: [6, 6] },
  { v: 'ashmane', name: 'Brask', role: 'hunter', look: 0, rules: M0(0x2a1a10, 0x5a4a30), h: 1.98, lv: 15, prop: 'bow', route: [[-6, 10], [-2, 10]], home: [-12, 8], teach: { skill: 'stealth', line: '"Downwind. Always downwind."' } },
  { v: 'deepforge', name: 'Forge-lord Thrain', role: 'chief of Deepforge', look: 0, rules: M0(0xa04020, 0x5a4a3a), h: 1.4, lv: 34, chief: true, abs: true, route: [[-401.5, 552], [-398.5, 552.5]], home: [-396, 553], teach: { skill: 'smithing', line: '"Heat, fold, quench. Then do it a hundred times more."' } },
  { v: 'deepforge', name: 'Gunna', role: 'gate keeper', look: 1, rules: M1(0x8a4a20, 0x6a6a72, 0x3a3a40), h: 1.35, lv: 17, guard: true, prop: 'spear', route: [[20, -2], [20, 2]], home: [12, 6] },
  { v: 'deepforge', name: 'Borin', role: 'miner', look: 0, rules: M0(0x3a2a1a, 0x5a5048), h: 1.38, lv: 9, route: [[-15, 3], [-15, -3]], home: [4, -15], teach: { skill: 'mining', line: '"Tap first, listen, then swing. The stone tells you where it breaks."' } },
];
VNPCS.push(
  { v: 'redbarrow', name: 'Reeve Hollis', role: 'reeve of Redbarrow', look: 0, rules: M0(0x6a4a2a, 0x7a3a2a), h: 1.8, lv: 14, chief: true, route: [[-2, -2], [2, -1]], home: [-2, -6] },
  { v: 'redbarrow', name: 'Sergeant Wulf', role: 'village guard', look: 0, rules: M0(0x2a2a2a, 0x7a8698), h: 1.84, lv: 13, guard: true, prop: 'spear', route: [[12, 18], [16, 14]], home: [12, 16] },
  { v: 'thornfield', name: 'Reeve Osric', role: 'reeve of Thornfield', look: 0, rules: M0(0x8a6a40, 0x5a6a3a), h: 1.76, lv: 8, chief: true, route: [[-15, -2], [-12, 2]], home: [0, 3] },
  { v: 'ferncross', name: 'Reeve Dalla', role: 'reeve and miller of Ferncross', look: 1, rules: M1(0xd8c070, 0xd8d0b0, 0x5a4a3a), h: 1.68, lv: 9, chief: true, route: [[0, 4], [3, 6]], home: [0, 0] },
  { v: 'accord', name: 'Speaker Maelis', role: 'Speaker of the Council (elf)', race: 1, look: 1, rules: M1(0xe8e0c8, 0x4a8a5a, 0x2a4a3a), h: 1.88, lv: 40, chief: true, route: [[2, -7], [-2, -7]], home: [0, -17] },
  { v: 'accord', name: 'Councillor Garrick', role: 'councillor for the humans', race: 0, look: 0, rules: M0(0x5a3a1a, 0x3a5a9a), h: 1.78, lv: 22, route: [[6, -3], [7, 1]], home: [14, -12] },
  { v: 'accord', name: 'Councillor Brakhild', role: 'councillor for the dwarves', race: 3, look: 1, rules: M1(0xb04a20, 0x8a2a2a, 0x3a2a1a), h: 1.36, lv: 26, route: [[-6, -3], [-7, 1]], home: [-14, -12] },
  { v: 'accord', name: 'Councillor Rhakar', role: 'councillor for the beastkin', race: 2, beast: 'tiger', look: 0, rules: M0(0x3a2a1a, 0x9a5a2a), h: 1.98, lv: 34, route: [[4, 6], [0, 8]], home: [16, 10] },
  { v: 'accord', name: 'Councillor Sen', role: 'councillor for the spiritborn', race: 4, look: 1, rules: M1(0x1a1a2a, 0xc8c8e8, 0x6a6a9a), h: 1.72, lv: 30, route: [[-4, 6], [-1, 8]], home: [-16, 10] },
  { v: 'accord', name: 'Watch-sergeant Brannoc', role: 'sergeant of the Accord watch', race: 2, beast: 'bear', look: 0, rules: M0(0x2a1a10, 0x4a4a4a), h: 2.02, lv: 30, guard: true, prop: 'spear', route: [[-10, 46], [10, 46], [24, 20], [-24, 20]], home: [0, 40] },
  { v: 'stonebridge', name: 'Warden Joss', role: 'road warden', look: 0, rules: M0(0x4a3020, 0x5a6a8a), h: 1.82, lv: 15, chief: true, guard: true, prop: 'spear', route: [[-2, 22], [2, 22]], home: [0, 20] },
  { v: 'varenhold', name: 'Lord Chancellor Edrin', role: 'Chancellor of the king', look: 0, rules: M0(0xc8c8c8, 0x2a3a8a), h: 1.8, lv: 30, chief: true, route: [[0, -16], [4, -15]], home: [0, -20] },
  { v: 'varenhold', name: 'Captain of the City Watch', role: 'captain of the City Watch', look: 1, rules: M1(0x3a2a1a, 0x8a96a8, 0x2a3a6a), h: 1.78, lv: 28, guard: true, prop: 'spear', route: [[-8, 66], [8, 66], [8, 60], [-8, 60]], home: [0, 62] },
  { v: 'varenhold', name: 'Watchman Corbin', role: 'city watchman', look: 0, rules: M0(0x1a1a1a, 0x8a96a8), h: 1.84, lv: 18, guard: true, prop: 'spear', route: [[-20, 20], [20, 20], [20, -8], [-20, -8]], home: [-20, 20] },
  { v: 'silverbough', name: 'High Elder Saelith', role: 'speaker of the Elder Council', look: 1, rules: M1(0xf4f4f0, 0xe8e0f0, 0x3a5a8a), h: 1.9, lv: 45, chief: true, route: [[0, -14], [3, -12]], home: [0, -24], teach: { skill: 'magic', line: '"Power is patience that has been stored for a long time."' } },
  { v: 'silverbough', name: 'Warden Aelindra', role: 'moon-warden', look: 1, rules: M1(0xe0d8a0, 0x3a5a3a, 0x2a3a2a), h: 1.88, lv: 26, guard: true, prop: 'bow', route: [[40, 40], [46, 34], [34, 46]], home: [40, 40] },
  { v: 'cloudstep', name: 'Abbot Ren', role: 'abbot of Cloudstep', look: 0, rules: M0(0xe8e8e0, 0xd8a040), h: 1.72, lv: 40, chief: true, old: true, route: [[0, -1], [3, 1]], home: [0, -8], teach: { skill: 'magic', line: '"Do not push your element. Listen until it moves on its own."' } },
  { v: 'cloudstep', name: 'Brother Ishan', role: 'gate monk', look: 0, rules: M0(0x1a1a1a, 0xc87a30), h: 1.74, lv: 20, guard: true, route: [[2, -20], [-2, -20]], home: [0, -18] },
);
function villageTalk(n, d) { const V = VILLAGES.find(v => v.id === d.v), native = V.race === L.race, home = L.fate && L.fate.village === V.name;
  if (d.chief) return [{ line: home ? `${L.name}, child of ${V.name}. ${V.chiefLine}` : `${V.greet} I am ${d.name}, and ${V.name} lives by my word.`, opts: [['What are the rules here?', 1], ['Tell me about your people.', 2], ['Goodbye.']] },
    { line: `${KINGDOMS[V.kingdom].law[0]} And here in ${V.name}: ${V.rules.join(' ')}`, opts: [['I understand.', -1, () => gainXp(5, `learning the ways of ${V.name}`)]] }, { line: V.lore, opts: [['Thank you.', -1, () => gainXp(6, `${V.name} lore`)]] }];
  if (d.guard) return [{ line: native || home ? 'Walk safe, kin.' : V.guardLine, opts: [['Understood.']] }];
  if (d.name === 'Aerin') return [{ line: L.age < 12 ? "Race you to the moon-stones! Elder Ysolde says we can't go past the lanterns until we're five!" : "Are you from outside the lanterns? What's it like out there?", opts: [['Maybe one day.']] }];
  return [{ line: `Welcome to ${V.name}.${native ? '' : ' We do not see many of your kind here.'}`, opts: [['Goodbye.']] }]; }
function spawnVillageNPCs() {
  for (const d of VNPCS) { const V = VILLAGES.find(v => v.id === d.v); const { holder, rig } = makeNPC(BASE[d.look], d.rules, d.h); const P = ([x, z]) => d.abs ? new THREE.Vector3(x, 0, z) : new THREE.Vector3(V.x + x, 0, V.z + z);
    holder.position.copy(P(d.route[0])); const n = { name: d.name, role: d.role, g: holder, rig, route: d.route.map(P), ri: 0, wait: 0, work: P(d.route[0]), home: P(d.home), st: { phase: rnd() * 6 }, old: d.old, vid: V.id, mixRace: d.race };
    n.talk = () => villageTalk(n, d); if (d.prop) addProp(n, d.prop); registerNPC(n, d); if (d.chief) n.grade = 'Village chief'; }
  spawnCrowds(); for (const n of npcs) n.vid ||= 'willowmere'; npcs.forEach(folkInit);
}

// ---- Brookhollow: a small human farming hamlet close to Willowmere ----
{
  const V = VILLAGES[3];
  for (const [dx, dz, ry, w] of [[-11, -6, Math.PI / 2, 6], [11, -5, -Math.PI / 2, 6.5], [-8, 11, Math.PI, 5.5], [9, 12, Math.PI, 6], [0, -14, 0, 7]]) house(V.x + dx, V.z + dz, w, 5, 3.0, ry);
  // wheat fields and a sheep fold outside the houses
  const wheat = new THREE.InstancedMesh(new THREE.CylinderGeometry(.01, .015, 1.0, 4).translate(0, .5, 0), std({ color: 0xd8b860, roughness: 1 }), 2400); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  for (let i = 0; i < 2400; i++) { const fx = V.x + 16 + (i % 40) * .35, fz = V.z - 8 + Math.floor(i / 40) * .3; m4.compose(v.set(fx + (rnd() - .5) * .2, groundY(fx, fz), fz), q.setFromEuler(e.set((rnd() - .5) * .2, 0, (rnd() - .5) * .2)), sc.setScalar(.8 + rnd() * .4)); wheat.setMatrixAt(i, m4); } scene.add(wheat);
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28, x = V.x - 20 + Math.cos(a) * 5, z = V.z + Math.sin(a) * 5; mesh(new THREE.CylinderGeometry(.05, .06, 1.1, 6), MAT.darkwood, x, groundY(x, z) + .55, z); }
  for (let i = 0; i < 6; i++) { const x = V.x - 20 + (rnd() - .5) * 6, z = V.z + (rnd() - .5) * 6, sh = new THREE.Group(); sh.position.set(x, groundY(x, z), z); sh.rotation.y = rnd() * 6; scene.add(sh);
    const body = mesh(new THREE.SphereGeometry(.42, 12, 8), std({ color: 0xf0ece0, roughness: 1 }), 0, .62, 0, sh); body.scale.set(1, .8, 1.35); mesh(new THREE.SphereGeometry(.17, 10, 8), std({ color: 0x2a2420 }), 0, .72, .55, sh);
    for (const [lx, lz] of [[-.2, -.3], [.2, -.3], [-.2, .3], [.2, .3]]) mesh(new THREE.CylinderGeometry(.04, .035, .4, 6), std({ color: 0x2a2420 }), lx, .2, lz, sh); }
  const well = mesh(new THREE.CylinderGeometry(1, 1.05, .9, 18), VMAT.stoneDark, V.x, groundY(V.x, V.z) + .45, V.z); addCol(V.x, V.z, 2.1, 2.1, 9);
  vsign(V, V.x + 3, V.z + V.r - 3, 0, 'A farming hamlet of Varendell');
}

// ---- the wider world: new villages, the royal capital, the elven capital and the Spiritborn hermitage ----
for (const R of WORLD_ROADS) road(R);
const VGROUPS = [], NEW_BIRTH = {}, SAILS = [];
const vById = id => VILLAGES.find(v => v.id === id);
function townGroup(V) { const g = new THREE.Group(); scene.add(g); VGROUPS.push({ g, x: V.x, z: V.z, r: V.r }); return g; }
function homeAt(V, x, z, w, d, ry) { const o = d / 2 + 1.1, px = x + Math.sin(ry) * o, pz = z + Math.cos(ry) * o; NEW_BIRTH[V.id] = [px - V.x + Math.sin(ry) * .8, pz - V.z + Math.cos(ry) * .8 - 1, 'your family\'s house']; }
// a ring of houses facing the square: angle a measured from +z, skipping the gate side
function houseRing(V, R, n, skip, w, d, h, mat) { const out = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + .2; if (Math.abs(Math.atan2(Math.sin(a - skip), Math.cos(a - skip))) < .42) continue;
    const x = V.x + Math.sin(a) * R, z = V.z + Math.cos(a) * R; house(x, z, w + (i % 3) * .6, d, h + (i % 2) * .4, a + Math.PI, mat); out.push([x, z, w, d, a + Math.PI]); } return out; }
function well(x, z, P) { mesh(new THREE.CylinderGeometry(1, 1.05, .9, 18), VMAT.stoneDark, x, groundY(x, z) + .45, z, P); mesh(new THREE.CylinderGeometry(.06, .06, 1.6, 6), MAT.darkwood, x - .9, groundY(x, z) + 1.2, z, P); mesh(new THREE.CylinderGeometry(.06, .06, 1.6, 6), MAT.darkwood, x + .9, groundY(x, z) + 1.2, z, P); mesh(boxG(2.2, .1, .1), MAT.darkwood, x, groundY(x, z) + 2, z, P); addCol(x, z, 2.1, 2.1, 9); }
var FIELD_RECTS = [];
function field(x, z, cols, rows, color, P) { FIELD_RECTS.push({ x: x + cols * .175, z: z + rows * .15, r: Math.hypot(cols * .175, rows * .15) + 1 }); const n = cols * rows, m = new THREE.InstancedMesh(new THREE.CylinderGeometry(.01, .015, 1.0, 4).translate(0, .5, 0), std({ color, roughness: 1 }), n), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  for (let i = 0; i < n; i++) { const fx = x + (i % cols) * .35, fz = z + Math.floor(i / cols) * .3; m4.compose(v.set(fx + (rnd() - .5) * .2, groundY(fx, fz), fz), q.setFromEuler(e.set((rnd() - .5) * .2, 0, (rnd() - .5) * .2)), sc.setScalar(.8 + rnd() * .4)); m.setMatrixAt(i, m4); } P.add(m); }
function windmill(x, z, P) { const g = new THREE.Group(); g.position.set(x, groundY(x, z), z); P.add(g);
  mesh(new THREE.CylinderGeometry(2.2, 3.2, 10, 12), MAT.plaster, 0, 5, 0, g); mesh(new THREE.ConeGeometry(2.8, 3, 12), MAT.roof, 0, 11.5, 0, g); mesh(boxG(1.1, 2, .2), MAT.darkwood, 0, 1, 3.05, g);
  const hub = new THREE.Group(); hub.position.set(0, 9, 2.6); g.add(hub); mesh(new THREE.CylinderGeometry(.3, .3, .5, 10), MAT.darkwood, 0, 0, 0, hub).rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i++) { const s = new THREE.Group(); s.rotation.z = i * Math.PI / 2; hub.add(s); mesh(boxG(.18, 7, .1), MAT.darkwood, 0, 3.6, 0, s); mesh(boxG(1.3, 5.6, .04), MAT.cloth(0xeae2d0), .75, 4, .06, s); }
  SAILS.push(hub); addCol(x, z, 5.2, 5.2, 99); }
function pagoda(x, z, P, tiers = 3) { const g = new THREE.Group(); g.position.set(x, groundY(x, z), z); P.add(g); const red = std({ color: 0x9a2a20, roughness: .7 }), roofM = std({ color: 0x2a4a5a, roughness: .6 });
  mesh(boxG(9.5, .7, 9.5), VMAT.stoneDark, 0, .35, 0, g); let y = .7;
  for (let t = 0; t < tiers; t++) { const w = 7 - t * 1.7, h = 3 - t * .3; mesh(boxG(w, h, w), MAT.plaster, 0, y + h / 2, 0, g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.CylinderGeometry(.18, .2, h, 8), red, sx * w / 2, y + h / 2, sz * w / 2, g);
    const roof = mesh(new THREE.ConeGeometry(w * .95, 1.6, 4, 1, true), roofM, 0, y + h + .6, 0, g); roof.rotation.y = Math.PI / 4; roof.material.side = THREE.DoubleSide; y += h + .9; }
  mesh(new THREE.CylinderGeometry(.05, .12, 2.2, 6), MAT.brass, 0, y + 1, 0, g); mesh(boxG(1.6, 2.4, .1), red, 0, 1.9, 3.52, g); addCol(x, z, 9.5, 9.5, 99); }

// Redbarrow: a timber village with an inn, a sawmill yard and a well
{ const V = vById('redbarrow'), P = HP = townGroup(V); const hs = houseRing(V, 15, 9, Math.atan2(1, 1), 6, 5, 3.2); homeAt(V, ...hs[1].slice(0, 2), hs[1][2], hs[1][3], hs[1][4]);
  house(V.x - 2, V.z - 6, 9, 6, 4.2, Math.PI); well(V.x + 3, V.z + 3, P);
  for (let i = 0; i < 6; i++) { const lg = mesh(new THREE.CylinderGeometry(.3, .32, 5, 10), MAT.bark, V.x + 8 + (i % 3) * .65, groundY(V.x + 8, V.z - 18) + .32 + Math.floor(i / 3) * .55, V.z - 18, P); lg.rotation.z = Math.PI / 2; } addCol(V.x + 8.6, V.z - 18, 5.2, 2, 1.2);
  field(V.x - 26, V.z + 2, 30, 34, 0xc8a850, P); HP = null; vsign(V, V.x + 16, V.z + 18, Math.PI * .75, 'A timber village of Varendell'); }
// Thornfield: hedge farms
{ const V = vById('thornfield'), P = HP = townGroup(V); const hs = houseRing(V, 10, 6, -Math.PI / 2, 5.5, 4.6, 3); homeAt(V, ...hs[0].slice(0, 2), hs[0][2], hs[0][3], hs[0][4]); well(V.x, V.z, P);
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; if (Math.abs(Math.atan2(Math.sin(a + Math.PI / 2), Math.cos(a + Math.PI / 2))) < .2) continue; const hx = V.x + Math.sin(a) * 18, hz = V.z + Math.cos(a) * 18; const b = mesh(new THREE.SphereGeometry(1.1, 8, 6), MAT.leaf || std({ color: 0x3e6a2e }), hx, groundY(hx, hz) + .7, hz, P); b.scale.set(1, .75, 1); addCol(hx, hz, 1.6, 1.6, 1.6); }
  field(V.x + 4, V.z + 4, 24, 20, 0xb8c060, P); HP = null; vsign(V, V.x - 20, V.z + 3, -Math.PI / 2, 'A hedge-farming hamlet of Varendell'); }
// Ferncross: a windmill hamlet
{ const V = vById('ferncross'), P = HP = townGroup(V); const hs = houseRing(V, 11, 6, 0, 5.5, 4.6, 3); homeAt(V, ...hs[2].slice(0, 2), hs[2][2], hs[2][3], hs[2][4]); windmill(V.x - 2, V.z - 2, P);
  field(V.x + 6, V.z - 14, 26, 18, 0xd8b860, P); HP = null; vsign(V, V.x + 3, V.z + V.r - 3, 0, 'A mill hamlet of Varendell'); }
// Stonebridge: the road village, with a stone bridge over its brook
{ const V = vById('stonebridge'), P = HP = townGroup(V); const hs = houseRing(V, 14, 10, 0, 6, 5, 3.4, MAT.stone); homeAt(V, ...hs[3].slice(0, 2), hs[3][2], hs[3][3], hs[3][4]); well(V.x + 3, V.z, P);
  const br = new THREE.Group(); br.position.set(V.x, groundY(V.x, V.z + 21), V.z + 21); P.add(br); const arch = new THREE.TorusGeometry(3, .9, 8, 16, Math.PI); mesh(arch, VMAT.stoneDark, 0, 0, 0, br).rotation.y = Math.PI / 2; for (const s of [-1, 1]) mesh(boxG(.3, .6, 7), VMAT.stoneDark, s * 1.6, 3.3, 0, br);
  HP = null; vsign(V, V.x + 4, V.z + V.r - 2, 0, 'Halfway to the capital'); }
// Accord: the free city where every people lives together. Five quarters round a council plaza, each with its people's banner.
{ const V = vById('accord'), P = HP = townGroup(V); const hs = houseRing(V, 17, 10, 0, 6, 5, 3.4, MAT.stone); homeAt(V, ...hs[3].slice(0, 2), hs[3][2], hs[3][3], hs[3][4]); houseRing(V, 33, 16, 0, 6.5, 5, 3.6);
  well(V.x + 4, V.z + 3, P);
  // the Council Ring: five standing stones and banners, one per people, round a pale stone dais
  const gy = groundY(V.x, V.z); mesh(new THREE.CylinderGeometry(6, 6.4, .35, 40), VMAT.stoneDark || MAT.stone, V.x, gy + .17, V.z, P); addPlat(V.x, V.z, 12, 12, gy - .2, gy + .35);
  const PEOPLE = [[0x3a5a9a, 'Humans'], [0x4a8a5a, 'Elves'], [0x9a5a2a, 'Beastkin'], [0x8a2a2a, 'Dwarves'], [0xc8c8e8, 'Spiritborn']];
  PEOPLE.forEach(([col], i) => { const a = i / 5 * Math.PI * 2, x = V.x + Math.sin(a) * 5, z = V.z + Math.cos(a) * 5; mesh(new THREE.CylinderGeometry(.08, .08, 5.5, 6), MAT.darkwood, x, gy + 3, z, P);
    const fl = mesh(new THREE.PlaneGeometry(1.2, 2.2), std({ color: col, side: THREE.DoubleSide, roughness: .8 }), x + Math.sin(a) * .62, gy + 4.4, z + Math.cos(a) * .62, P); fl.rotation.y = a + Math.PI / 2; addCol(x, z, .3, .3, 6); });
  // five figures holding up one lantern: the city's founding statue
  const st = std({ color: 0xd8d4c8, roughness: .6 }); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + .6, x = V.x + Math.sin(a) * 1.1, z = V.z + Math.cos(a) * 1.1, hgt = [1.8, 1.95, 2.0, 1.35, 1.75][i];
    mesh(new THREE.CapsuleGeometry(.22, hgt - .6, 4, 10), st, x, gy + .35 + hgt / 2, z, P); mesh(new THREE.SphereGeometry(.17, 12, 10), st, x, gy + .35 + hgt + .05, z, P);
    const arm = mesh(new THREE.CylinderGeometry(.06, .06, 1.2, 6), st, V.x + Math.sin(a) * .6, gy + .35 + hgt + .2, V.z + Math.cos(a) * .6, P); arm.rotation.set(Math.cos(a) * .9, 0, -Math.sin(a) * .9); }
  mesh(new THREE.SphereGeometry(.35, 16, 12), VMAT.glow || std({ color: 0xffe0a0, emissive: 0xffc060 }), V.x, gy + 2.95, V.z, P, false); addCol(V.x, V.z, 1.6, 1.6, 4);
  HP = null; vsign(V, V.x + 4, V.z + V.r - 3, 0, 'Free city of every people'); }
// Varenhold: the royal capital, walled, with the king's keep, a great market and rings of streets
{ const V = vById('varenhold'), P = HP = townGroup(V), WR = V.r - 4, stoneW = std({ map: repTex(TEX.stone, 6, 1), color: 0xb8b0a4 });
  const segs = 56; for (let i = 0; i < segs; i++) { const a = (i + .5) / segs * Math.PI * 2; if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < .07) continue; const x = V.x + Math.sin(a) * WR, z = V.z + Math.cos(a) * WR;
    const w = mesh(boxG(2 * Math.PI * WR / segs + .3, 7, 1.6), stoneW, x, groundY(x, z) + 3.5, z, P); w.rotation.y = a; mesh(boxG(.8, .8, 1.7), stoneW, x, groundY(x, z) + 7.4, z, P).rotation.y = a; }
  addRing(V.x, V.z, WR, undefined, 99, 0, .14, 72);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + Math.PI / 8, x = V.x + Math.sin(a) * WR, z = V.z + Math.cos(a) * WR; mesh(new THREE.CylinderGeometry(2.6, 3, 11, 14), stoneW, x, groundY(x, z) + 5.5, z, P); mesh(new THREE.ConeGeometry(3.3, 4, 14), MAT.roof, x, groundY(x, z) + 13, z, P); addCol(x, z, 5.6, 5.6, 99); }
  for (const s of [-1, 1]) { const x = V.x + s * 6, z = V.z + WR; mesh(new THREE.CylinderGeometry(2.4, 2.8, 13, 14), stoneW, x, groundY(x, z) + 6.5, z, P); mesh(new THREE.ConeGeometry(3, 4, 14), std({ color: 0x3a4a8a }), x, groundY(x, z) + 15, z, P); addCol(x, z, 5, 5, 99); }
  { const t = signTex(512, 160, (c, w, h) => { woodBg(c, w, h); carved(c, 'VARENHOLD', w / 2, 70, 56); carved(c, 'Seat of King Aldous', w / 2, 128, 26, '#ffe7b0'); }); signBoard(4, 1.25, t, V.x, groundY(V.x, V.z + WR) + 8, V.z + WR + .9, 0, P); }
  // the keep
  { const kx = V.x, kz = V.z - 30, g = new THREE.Group(); g.position.set(kx, groundY(kx, kz), kz); P.add(g); mesh(boxG(22, 14, 18), stoneW, 0, 7, 0, g); mesh(boxG(10, 8, 10), stoneW, 0, 18, 0, g); mesh(new THREE.ConeGeometry(7.5, 6, 4), std({ color: 0x3a4a8a }), 0, 25, 0, g).rotation.y = Math.PI / 4;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { mesh(new THREE.CylinderGeometry(2.2, 2.4, 18, 12), stoneW, sx * 11, 9, sz * 9, g); mesh(new THREE.ConeGeometry(2.8, 5, 12), std({ color: 0x3a4a8a }), sx * 11, 20.5, sz * 9, g); }
    mesh(boxG(4, 6, .4), std({ color: 0x3a2a1a }), 0, 3, 9.1, g); const ban = signTex(128, 256, (c, w, h) => { c.fillStyle = '#2a3a8a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f1c86a'; c.beginPath(); c.moveTo(64, 40); c.lineTo(100, 120); c.lineTo(64, 200); c.lineTo(28, 120); c.fill(); });
    for (const sx of [-1, 1]) signBoard(1.6, 3.6, ban, sx * 5, 9, 9.15, 0, g); addCol(kx, kz, 26, 22, 99);
    // battlements: a walkway rim and merlons all round the keep and its tower, like a real castle
    for (let i = -10; i <= 10; i += 2) for (const sz of [-1, 1]) mesh(boxG(1, 1.2, .8), stoneW, i, 14.6, sz * 8.6, g);
    for (let i = -8; i <= 8; i += 2) for (const sx of [-1, 1]) mesh(boxG(.8, 1.2, 1), stoneW, sx * 10.6, 14.6, i, g);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; mesh(boxG(.8, 1, .8), stoneW, Math.sin(a) * 4.6, 22.5, Math.cos(a) * 4.6, g); }
    const flag = signTex(128, 80, (c, w, h) => { c.fillStyle = '#2a3a8a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f1c86a'; c.beginPath(); c.arc(64, 40, 18, 0, 7); c.fill(); });
    mesh(new THREE.CylinderGeometry(.08, .08, 8, 6), MAT.darkwood, 0, 29, 0, g); signBoard(2.6, 1.6, flag, 1.4, 31.5, 0, 0, g);
    for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) mesh(boxG(1.2, 2, .1), std({ color: 0x1a1a2a }), sx * (3 + k * 2.5), 10, 9.05, g); }
  // streets of houses and the market square
  const inner = houseRing(V, 26, 14, 0, 6.5, 5.5, 6.2, MAT.plaster), outer = houseRing(V, 50, 22, 0, 7, 5.5, 5.8, MAT.stone); homeAt(V, ...outer[4].slice(0, 2), outer[4][2], outer[4][3], outer[4][4]);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, x = V.x + Math.sin(a) * 10, z = V.z + 6 + Math.cos(a) * 10, g = new THREE.Group(); g.position.set(x, groundY(x, z), z); g.rotation.y = a; P.add(g);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(new THREE.CylinderGeometry(.06, .06, 2.4, 6), MAT.darkwood, sx * 1.2, 1.2, sz * .8, g); mesh(boxG(2.6, .1, 1.8), MAT.cloth([0xc04a3a, 0x3a6aa0, 0xd8b040][i % 3]), 0, 2.45, 0, g).rotation.x = .12; mesh(boxG(2.2, .8, 1), MAT.wood, 0, .4, 0, g); addCol(x, z, 2.4, 1.8, 1); }
  const fountain = mesh(new THREE.CylinderGeometry(3, 3.2, .8, 24), stoneW, V.x, groundY(V.x, V.z + 6) + .4, V.z + 6, P); mesh(new THREE.CylinderGeometry(2.7, 2.7, .1, 24), std({ color: 0x3a7a9a, roughness: .2 }), V.x, groundY(V.x, V.z + 6) + .75, V.z + 6, P); mesh(new THREE.CylinderGeometry(.35, .5, 2.4, 10), stoneW, V.x, groundY(V.x, V.z + 6) + 1.2, V.z + 6, P); addCol(V.x, V.z + 6, 6, 6, 1);
  const ground = new THREE.CircleGeometry(WR - 1, 56); ground.rotateX(-Math.PI / 2); mesh(ground, std({ map: repTex(TEX.cobble, 30, 30), color: 0xb0a898 }), V.x, groundY(V.x, V.z) + .03, V.z, P, false);
  HP = null; const pl = new THREE.PointLight(0xffc080, 0, 90, 1.4); pl.position.set(V.x, 12, V.z); scene.add(pl); VLIGHTS.push(pl); }
// Silverbough: the elven capital around the Moon Tree
{ const V = vById('silverbough'), P = HP = townGroup(V);
  giantTree(V.x, V.z, 1.9); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + .3; giantTree(V.x + Math.sin(a) * 40, V.z + Math.cos(a) * 40, 1 + (i % 3) * .15); }
  const mr = mesh(new THREE.TorusGeometry(9, .08, 6, 60), VMAT.glowBlue, V.x, groundY(V.x, V.z) + .12, V.z, P, false); mr.rotation.x = Math.PI / 2;
  elfLodge(V.x, V.z - 24, 7, 4.5, P); // the Council hall
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + .26, R = i % 2 ? 22 : 54; if (Math.abs(Math.atan2(Math.sin(a - Math.PI * .25), Math.cos(a - Math.PI * .25))) < .3) continue; elfLodge(V.x + Math.sin(a) * R, V.z + Math.cos(a) * R, 2.6, 2.6, P); }
  NEW_BIRTH.silverbough = [Math.sin(.26 + Math.PI / 6) * 22, Math.cos(.26 + Math.PI / 6) * 22 + 2.6 + .9 - 1, 'your bed in your family\'s lodge'];
  for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, x = V.x + Math.sin(a) * (V.r - 3), z = V.z + Math.cos(a) * (V.r - 3), y = groundY(x, z); mesh(new THREE.CylinderGeometry(.05, .07, 2.8, 6), MAT.darkwood, x, y + 1.4, z, P); mesh(new THREE.SphereGeometry(.17, 10, 8), VMAT.glowBlue, x, y + 2.7, z, P, false); }
  HP = null; const pl = new THREE.PointLight(0xa8d8ff, 0, 70, 1.4); pl.position.set(V.x, 14, V.z); scene.add(pl); VLIGHTS.push(pl); vsign(V, V.x + 46, V.z + 46, Math.PI * .25, 'Capital of the Silverleaf Concord'); }
// Cloudstep Hermitage: a pagoda on a stone terrace, hermit cells, floating spirit lights and a meditation terrace
{ const V = vById('cloudstep'), P = HP = townGroup(V); pagoda(V.x, V.z - 8, P);
  const terr = mesh(new THREE.CylinderGeometry(4.5, 4.8, .5, 28), VMAT.stoneDark, V.x + 10, groundY(V.x + 10, V.z + 6) + .25, V.z + 6, P); addPlat(V.x + 10, V.z + 6, 6, 6, -1, groundY(V.x + 10, V.z + 6) + .5);
  MED_SPOTS.push({ name: 'the cloud terrace', x: V.x + 10, z: V.z + 6, lv: 1, mult: 1.75, y: .5 });
  for (const [dx, dz, ry] of [[-12, 4, Math.PI / 2], [-11, 13, Math.PI / 2], [0, 14, Math.PI], [12, -8, -Math.PI / 2]]) house(V.x + dx, V.z + dz, 4.2, 4, 2.8, ry);
  homeAt(V, V.x - 12, V.z + 4, 4.2, 4, Math.PI / 2);
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, x = V.x + Math.sin(a) * 18, z = V.z + Math.cos(a) * 18; const o = mesh(new THREE.SphereGeometry(.22, 12, 10), new THREE.MeshBasicMaterial({ color: [0xbfe4ff, 0xffd98a, 0xc8ffc8][i % 3] }), x, groundY(x, z) + 3 + (i % 3) * .6, z, P, false); o.userData.float = i; SAILS.push(o); }
  HP = null; const pl = new THREE.PointLight(0xbfe4ff, 0, 40, 1.6); pl.position.set(V.x, 8, V.z); scene.add(pl); VLIGHTS.push(pl); vsign(V, V.x - 4, V.z - V.r + 3, Math.PI, 'Home of the Spiritborn'); }

// ---- rules boards at every village entrance: the kingdom's law first, then the village's own rules ----
function rulesBoard(V, x, z, ry) { const K = KINGDOMS[V.kingdom];
  const t = signTex(384, 512, (c, w, h) => { c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#6a4a2a'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10); c.fillStyle = '#5a1a10'; c.font = '700 34px Georgia'; c.textAlign = 'center'; c.fillText('LAWS', w / 2, 60); c.font = '700 22px Georgia'; c.fillStyle = '#3a2a1a'; c.fillText(V.name.toUpperCase(), w / 2, 96);
    c.fillStyle = 'rgba(60,40,20,.55)'; for (let l = 0; l < 14; l++) c.fillRect(40, 130 + l * 24, w - 80 - (l % 3) * 30, 4); });
  const g = new THREE.Group(); g.position.set(x, groundY(x, z), z); g.rotation.y = ry; scene.add(g); for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.07, .08, 2.6, 8), MAT.darkwood, s * .55, 1.3, 0, g);
  mesh(new THREE.ConeGeometry(.95, .5, 4), MAT.roof, 0, 2.75, 0, g).rotation.y = Math.PI / 4; signBoard(1.05, 1.4, t, 0, 1.75, .06, 0, g);
  hint(new THREE.Vector3(x, 0, z), 2.4, () => `E: Read the laws of ${V.name}`, () => showRules(V)); }
function showRules(V) { const K = KINGDOMS[V.kingdom];
  openPanel(`Laws of ${V.name}`, () => ({ head: `<div><b>${esc(V.name)}</b>, a ${esc(V.size || 'village')} of ${esc(K.name)}, ruled by ${esc(K.ruler)}. The kingdom's law comes first; the village's own rules add to it.</div>`,
    rows: [...K.law.map(l => ({ label: 'Law of ' + K.name, sub: esc(l), col: '#f1c86a' })), ...V.rules.map(r => ({ label: `Rule of ${V.name}`, sub: esc(r) }))] })); }
// ================= BIGGER VILLAGES (Samba's village spec) =================
// A village is at least 20 houses, not a compound of ten. Each human village grows outward from its square and well in
// rough, uneven rings (older houses near the middle, newer ones on the edge, every one at a slightly different angle):
// small thatched cottages for poorer families, tiled medium houses, and big walled compounds for the well-off with a
// street gate, a courtyard, a side kitchen and vegetable beds. A packed-earth lane runs from every door and every gate
// to the square, so villagers walk on paths, not grass. Outside each village: flooded rice paddies with earth bunds and
// an irrigation channel, and a fenced spirit herb garden with raised beds, a drying shed and a ring of carved stones.
// The new buildings are merged into a few meshes per village, so twenty more houses cost the phone almost nothing.
const VSEED = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9 | 0; h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
const TM = (x, y, z, ry = 0, rx = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(1, 1, 1));
function accPut(A, m, geo, local, W) { let g = geo.index ? geo.toNonIndexed() : geo; for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); g.applyMatrix4(local); if (W) g.applyMatrix4(W); if (!A.has(m)) A.set(m, []); A.get(m).push(g); }
function accFlush(A, P, shadow = true) { for (const [m, gs] of A) { const g = mergeGeometries(gs); if (g) mesh(g, m, 0, 0, 0, P, shadow); } A.clear(); }
const vSegD2 = (x, z, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - ax - dx * t, z - az - dz * t); };
const vRoadD = (x, z) => { let b = 1e9; for (const R of ROAD_PTS) for (let i = 0; i < R.length - 1; i++) b = Math.min(b, vSegD2(x, z, R[i][0], R[i][1], R[i + 1][0], R[i + 1][1])); return b; };
const VTIMBER = std({ map: repTex(TEX.wood, 2, 2), color: 0xb89a7a, roughness: .95 }), VMUD = std({ map: repTex(TEX.dirt, 2, 2), color: 0xc8a882, roughness: 1 }), VSOIL = std({ color: 0x3a2a1e, roughness: 1 }),
  VWATER = std({ color: 0x5a7a72, roughness: .08, metalness: .35, transparent: true, opacity: .88 }), VBUND = std({ map: repTex(TEX.dirt, 3, 3), color: 0x9a7a58, roughness: 1 });
// one house, added to the village's merge buckets. front = +z (the door), so ry turns it to face the lane.
function vHouse(A, x, z, w, d, h, ry, wall, roof, thatch, glass, big) {
  let Y = -1e9, Ym = 1e9; for (const [a, b] of [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]]) { const p = new THREE.Vector3(a * (w / 2 + .3), 0, b * (d / 2 + .3)).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry), g = groundY(x + p.x, z + p.z); Y = Math.max(Y, g); Ym = Math.min(Ym, g); }
  const W = TM(x, Y, z, ry), ph = Y - Ym + .9, B = .35;
  accPut(A, MAT.stone, worldUV(boxG(w + .5, ph, d + .5), .8), TM(0, B - ph / 2, 0), W);
  accPut(A, wall, worldUV(boxG(w, h, d), .5), TM(0, B + h / 2, 0), W);
  if (wall === MAT.plaster) { for (const sx of [-1, 1]) for (const sz of [-1, 1]) accPut(A, MAT.beam, boxG(.24, h, .24), TM(sx * w / 2, B + h / 2, sz * d / 2), W);
    for (const sz of [-1, 1]) { accPut(A, MAT.beam, boxG(w + .3, .2, .26), TM(0, B + h - .05, sz * (d / 2 + .02)), W); accPut(A, MAT.beam, boxG(w + .3, .2, .26), TM(0, B + .15, sz * (d / 2 + .02)), W); } }
  const rh = Math.min(2.3, w * .38), ov = .55, rl = Math.hypot(w / 2 + ov, rh) + .1, rt = thatch ? .34 : .13;
  for (const s of [-1, 1]) accPut(A, roof, boxG(rl, rt, d + (thatch ? .9 : 1.1)), TM(s * (w / 4 + .14), B + h + rh / 2 + rt / 2, 0, 0, 0, -s * Math.atan2(rh, w / 2 + ov)), W);
  const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(0, rh); sh.lineTo(-w / 2, 0);
  for (const s of [-1, 1]) accPut(A, wall === MAT.stone ? MAT.stone : VTIMBER, new THREE.ExtrudeGeometry(sh, { depth: .14, bevelEnabled: false }), TM(0, B + h, s * d / 2 - (s > 0 ? .14 : 0)), W);
  if (!thatch) accPut(A, MAT.beam, boxG(.22, .22, d + 1.1), TM(0, B + h + rh + .05, 0), W);
  if (w > 5.2) accPut(A, MAT.stone, worldUV(boxG(.7, 1.8, .7), .8), TM(w / 4, B + h + rh * .55, -d / 4), W);
  accPut(A, MAT.darkwood, boxG(1.05, 1.95, .08), TM(0, B + .98, d / 2 + .04), W); accPut(A, big ? MAT.brass : MAT.iron, new THREE.TorusGeometry(.06, .015, 6, 12), TM(.36, B + 1.0, d / 2 + .1), W);
  accPut(A, MAT.beam, boxG(big ? 1.6 : 1.3, big ? .22 : .12, .18), TM(0, B + 2.05, d / 2 + .06), W); if (big) for (const s of [-1, 1]) accPut(A, MAT.beam, boxG(.18, 2.0, .18), TM(s * .66, B + 1.0, d / 2 + .08), W); // carved door frame
  accPut(A, MAT.stone, boxG(1.4, .18, .7), TM(0, B - .09, d / 2 + .45), W); // stone doorstep
  const wins = w < 5.2 ? [w * .3] : [-w * .3, w * .3]; for (const wx of wins) { accPut(A, glass, boxG(.78, .72, .05), TM(wx, B + 1.45, d / 2 + .03), W); accPut(A, MAT.darkwood, boxG(.92, .08, .12), TM(wx, B + 1.05, d / 2 + .06), W); accPut(A, MAT.darkwood, boxG(.06, .72, .08), TM(wx, B + 1.45, d / 2 + .06), W); }
  accPut(A, glass, boxG(.05, .66, .7), TM(w / 2 + .03, B + 1.5, 0), W);
  addCol(x, z, w + .5, d + .5, 9, ry);
  const door = new THREE.Vector3(0, 0, d / 2 + 1.1).applyMatrix4(W);
  return { x, z, Y, door, W }; }
// a walled compound around a house: stone walls with a tiled coping, a roofed gate on the street side, a courtyard
// with a side kitchen, a water jar, a woodpile and vegetable beds.
function vCompound(A, H, w, d) { const W = H.W, X = w / 2 + 2.4, Z0 = -(d / 2 + 1.6), Z1 = d / 2 + 5.5, wh = 1.5, t = .36, gap = 2.6;
  const seg = (cx, cz, lx, lz) => { accPut(A, VMAT.stoneDark, worldUV(boxG(lx, wh + 1, lz), .6), TM(cx, wh / 2 - .5, cz), W); accPut(A, MAT.roof, boxG(lx + .2, .12, lz + .2), TM(cx, wh + .06, cz), W);
    const c = new THREE.Vector3(cx, 0, cz).applyMatrix4(W), ry = Math.atan2(W.elements[8], W.elements[10]); addCol(c.x, c.z, lx, lz, H.Y + wh, ry); };
  seg(0, Z0, 2 * X + t, t); seg(-X, (Z0 + Z1) / 2, t, Z1 - Z0); seg(X, (Z0 + Z1) / 2, t, Z1 - Z0);
  const fl = X - gap / 2; seg(-(gap / 2 + fl / 2), Z1, fl, t); seg(gap / 2 + fl / 2, Z1, fl, t);
  for (const s of [-1, 1]) accPut(A, MAT.beam, boxG(.32, 2.6, .32), TM(s * (gap / 2 + .1), 1.3, Z1), W);
  for (const s of [-1, 1]) accPut(A, MAT.roof, boxG(1.9, .12, 1.1), TM(s * .55, 2.85, Z1, 0, 0, -s * .5), W); accPut(A, MAT.beam, boxG(gap + .6, .2, .22), TM(0, 2.55, Z1), W);
  for (const s of [-1, 1]) accPut(A, MAT.darkwood, boxG(1.15, 2.0, .07), TM(s * (gap / 2 - .15) + s * .02, 1.0, Z1 + s * .4 + .45, s * 1.25), W); // gate leaves standing open
  // side kitchen in the front-right corner of the courtyard, with its own little chimney
  accPut(A, VMUD, worldUV(boxG(2.2, 2.1, 2.4), .5), TM(X - 1.35, 1.05, Z1 - 1.6), W); accPut(A, MAT.roof, boxG(2.7, .12, 2.9), TM(X - 1.35, 2.35, Z1 - 1.6, 0, 0, .28), W);
  accPut(A, MAT.stone, boxG(.4, 1, .4), TM(X - .6, 2.7, Z1 - 2.2), W); { const c = new THREE.Vector3(X - 1.35, 0, Z1 - 1.6).applyMatrix4(W); addCol(c.x, c.z, 2.3, 2.5, H.Y + 3); }
  // vegetable beds, a water jar, a stack of firewood
  for (let r = 0; r < 3; r++) { accPut(A, VSOIL, boxG(2.4, .2, .6), TM(-X + 1.6, .1, d / 2 + 1.2 + r * 1.0), W); for (let k = 0; k < 5; k++) accPut(A, MAT.leaf || VMAT.moss, new THREE.IcosahedronGeometry(.17, 0), TM(-X + .7 + k * .45, .32, d / 2 + 1.2 + r * 1.0), W); }
  accPut(A, std({ color: 0x6a4a32 }), new THREE.CylinderGeometry(.3, .22, .7, 10), TM(1.6, .35, d / 2 + .9), W);
  for (let k = 0; k < 6; k++) accPut(A, MAT.bark, new THREE.CylinderGeometry(.1, .1, 1, 6), TM(-X + .5, .12 + Math.floor(k / 3) * .2, Z0 + 1.2 + (k % 3) * .22, 0, Math.PI / 2), W);
  return new THREE.Vector3(0, 0, Z1 + 1.2).applyMatrix4(W); }
function vLane(V, from, sqR, w = 2.2) { const dx = from.x - V.x, dz = from.z - V.z, L = Math.hypot(dx, dz); if (L < sqR + 1) return; const ux = dx / L, uz = dz / L, ex = V.x + ux * sqR, ez = V.z + uz * sqR, mx = (from.x + ex) / 2 - uz * (L - sqR) * .06, mz = (from.z + ez) / 2 + ux * (L - sqR) * .06;
  road([[from.x, from.z], [mx, mz], [ex, ez]], w); (V.lanes ||= []).push([ex, ez, from.x, from.z]); }
function vFarms(V, P, rnd) {
  const okRect = (x, z, R) => !blocked(x, z, R, 0) && vRoadD(x, z) > R + 2 && riverDist(x, z) > R + 2 && Math.hypot(x - 70, z - 60) > 26 + R && ![WILLOW, ...VILLAGES].some(U => Math.hypot(x - U.x, z - U.z) < U.r + R + 2) && !FIELD_RECTS.some(F => Math.hypot(x - F.x, z - F.z) < F.r + R) && Math.abs(x) < 290;
  const spot = (R, a0) => { for (let k = 0; k < 40; k++) { const a = a0 + k * .39, d = V.r + R + 4 + (k % 3) * 6, x = V.x + Math.sin(a) * d, z = V.z + Math.cos(a) * d; if (okRect(x, z, R)) return [x, z, a]; } return null; };
  const A = new Map(), a0 = rnd() * 6.28;
  // ---- rice paddies: four flooded plots, earth bunds you can walk on, an irrigation channel, a field hut and a scarecrow ----
  const s1 = spot(13, a0); if (s1) { const [x, z, a] = s1, ry = a + Math.PI, W = TM(x, 0, z, ry), gy = groundY(x, z); FIELD_RECTS.push({ x, z, r: 13 }); (V.farms ||= []).push([x, z, 'rice']);
    const rice = new THREE.InstancedMesh((() => { const gs = []; for (let k = 0; k < 6; k++) { const c = new THREE.ConeGeometry(.025, .62, 3); c.translate(0, .31, 0); c.rotateZ((k - 2.5) * .13); c.rotateY(k * 1.05); gs.push(c.toNonIndexed()); } return mergeGeometries(gs); })(), std({ color: 0x86b84e, roughness: .9 }), 4 * 13 * 9);
    let ri = 0; const m4 = new THREE.Matrix4();
    for (let i = 0; i < 4; i++) { const px = (i % 2 ? 1 : -1) * 4.9, pz = (i < 2 ? -1 : 1) * 3.6, lh = (i < 2 ? 0 : -.18);
      accPut(A, VWATER, new THREE.PlaneGeometry(9, 6.5).rotateX(-Math.PI / 2), TM(px, gy + .12 + lh, pz), W);
      accPut(A, VBUND, boxG(9.6, .7, .5), TM(px, gy - .05 + lh, pz - 3.5), W); accPut(A, VBUND, boxG(9.6, .7, .5), TM(px, gy - .05 + lh, pz + 3.5), W);
      accPut(A, VBUND, boxG(.5, .7, 7.4), TM(px - 4.8, gy - .05 + lh, pz), W); accPut(A, VBUND, boxG(.5, .7, 7.4), TM(px + 4.8, gy - .05 + lh, pz), W);
      for (let cx = 0; cx < 13; cx++) for (let cz = 0; cz < 9; cz++) { const lp = new THREE.Vector3(px - 4 + cx * .67 + (rnd() - .5) * .1, gy + .1 + lh, pz - 2.9 + cz * .72 + (rnd() - .5) * .1).applyMatrix4(W); m4.compose(lp, new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rnd() * 6, 0)), new THREE.Vector3(1, .8 + rnd() * .4, 1)); rice.setMatrixAt(ri++, m4); } }
    rice.castShadow = true; P.add(rice);
    accPut(A, VWATER, new THREE.PlaneGeometry(.8, 15).rotateX(-Math.PI / 2), TM(-10.4, gy + .02, 0), W); accPut(A, VBUND, boxG(.3, .4, 15), TM(-10.95, gy, 0), W); // irrigation channel
    accPut(A, VTIMBER, boxG(2.6, 2, 2.2), TM(11.8, gy + 1, -5), W); for (const s of [-1, 1]) accPut(A, VMAT.thatch, boxG(1.9, .3, 2.8), TM(11.8 + s * .7, gy + 2.3, -5, 0, 0, -s * .55), W); // field hut
    accPut(A, MAT.darkwood, new THREE.CylinderGeometry(.05, .05, 2.4, 5), TM(0, gy + 1.2, 0), W); accPut(A, MAT.darkwood, new THREE.CylinderGeometry(.04, .04, 1.6, 5), TM(0, gy + 1.8, 0, 0, 0, Math.PI / 2), W);
    accPut(A, MAT.cloth(0x8a6a3a), new THREE.CylinderGeometry(.22, .3, .8, 8), TM(0, gy + 1.6, 0), W); accPut(A, VMAT.thatch, new THREE.ConeGeometry(.45, .35, 10), TM(0, gy + 2.45, 0), W); // scarecrow
    const hp = new THREE.Vector3(9.6, 0, -5).applyMatrix4(W), hc = new THREE.Vector3(11.8, 0, -5).applyMatrix4(W); addCol(hc.x, hc.z, 2.6, 2.2, gy + 2.4, ry);
    hint(hp, 3, () => L.vRice === L.day ? 'You already helped in the paddies today' : 'E: Help in the rice paddies (2 h)', () => { if (L.vRice === L.day) return; L.vRice = L.day; L.hour += 2; L.energy = Math.max(0, L.energy - 12); give('spirit_rice', 2); L.coins += 4; practice('herbalism', 1); toast(`You weed and bank up the paddies of ${V.name} for two hours. The farmers pay you 4 coins and a share of spirit rice.`); });
    road([[x, z], [V.x + (x - V.x) * .5, V.z + (z - V.z) * .5]], 2); }
  // ---- spirit herb garden: fenced, raised beds of dark soil, the best herbs in the middle inside a ring of carved stones ----
  const s2 = spot(8, a0 + 2.2); if (s2) { const [x, z, a] = s2, ry = a + Math.PI, W = TM(x, 0, z, ry), gy = groundY(x, z); FIELD_RECTS.push({ x, z, r: 8 }); (V.farms ||= []).push([x, z, 'herb']);
    const FX = 6.5, FZ = 4.8; for (let i = 0; i <= 26; i++) { const t = i / 26; let px, pz; if (t < .25) { px = -FX + t * 4 * 2 * FX; pz = -FZ; } else if (t < .5) { px = FX; pz = -FZ + (t - .25) * 4 * 2 * FZ; } else if (t < .75) { px = FX - (t - .5) * 4 * 2 * FX; pz = FZ; } else { px = -FX; pz = FZ - (t - .75) * 4 * 2 * FZ; }
      if (pz === FZ && Math.abs(px) < 1) continue; accPut(A, MAT.darkwood, new THREE.CylinderGeometry(.05, .06, 1.1, 5), TM(px, gy + .55, pz), W); }
    for (const [cx, cz, lx, lz] of [[0, -FZ, 2 * FX, .05], [FX, 0, .05, 2 * FZ], [-FX, 0, .05, 2 * FZ], [-(FX + 1) / 2, FZ, FX - 1, .05], [(FX + 1) / 2, FZ, FX - 1, .05]]) {
      for (const hh of [.45, .85]) accPut(A, VTIMBER, boxG(lx + .04, .07, lz + .04), TM(cx, gy + hh, cz), W); const c = new THREE.Vector3(cx, 0, cz).applyMatrix4(W); addCol(c.x, c.z, lx + .2, lz + .2, gy + 1, ry); }
    const herbs = [[0x6fbf5a, 0xffffff], [0x7aa898, 0xd8ffe8], [0x4f8f6a, 0xd8e8ff]], beds = [[-3.8, -1.5], [3.8, -1.5], [0, -2.6]];
    beds.forEach(([bx, bz], bi) => { accPut(A, VTIMBER, boxG(3.2, .4, 2), TM(bx, gy + .2, bz), W); accPut(A, VSOIL, boxG(3, .06, 1.8), TM(bx, gy + .42, bz), W);
      for (let k = 0; k < 10; k++) { const lx = bx - 1.2 + (k % 5) * .6, lz = bz - .45 + Math.floor(k / 5) * .9; accPut(A, std({ color: herbs[bi][0], roughness: .8 }), new THREE.IcosahedronGeometry(.2, 0), TM(lx, gy + .56, lz), W);
        accPut(A, std({ color: herbs[bi][1], emissive: herbs[bi][1], emissiveIntensity: bi === 2 ? .35 : .08 }), new THREE.SphereGeometry(.05, 6, 4), TM(lx, gy + .78, lz), W); } });
    for (let k = 0; k < 4; k++) { const sa = k / 4 * Math.PI * 2 + .78; accPut(A, VMAT.stoneDark, boxG(.28, .9, .22), TM(Math.cos(sa) * 2.3, gy + .45, -2.6 + Math.sin(sa) * 1.7, -sa), W); } // the small gathering formation
    accPut(A, VTIMBER, boxG(2.4, .1, 1.6), TM(4.6, gy + 2.1, 2.6, 0, .18), W); for (const [qx, qz] of [[-1, -.7], [1, -.7], [-1, .7], [1, .7]]) accPut(A, MAT.darkwood, new THREE.CylinderGeometry(.05, .05, 2.1, 5), TM(4.6 + qx, gy + 1.05, 2.6 + qz), W); // drying shed
    for (let k = 0; k < 5; k++) accPut(A, std({ color: 0x6a7a3a }), new THREE.ConeGeometry(.1, .4, 5), TM(3.8 + k * .4, gy + 1.75, 2.6, 0, Math.PI), W);
    const hp = new THREE.Vector3(0, 0, FZ + 1.2).applyMatrix4(W);
    hint(hp, 2.6, () => L.vHerb === L.day ? 'The herb garden is tended for today' : 'E: Tend the spirit herb garden (1 h)', () => { if (L.vHerb === L.day) return; L.vHerb = L.day; L.hour += 1; const k = ['dewleaf', 'dewleaf', 'silverfern', 'moonpetal'][Math.floor(Math.random() * 4)]; give(k); L.coins += 2; practice('herbalism', 2); toast(`The herb-keeper of ${V.name} lets you keep one ${ITEMS[k].name} for your work.`); });
    road([[hp.x, hp.z], [V.x + (x - V.x) * .55, V.z + (z - V.z) * .55]], 1.4); }
  accFlush(A, P); }
function growVillage(V, o) { const rnd = VSEED(V.id), P = o.P || scene, A = new Map(), glass = MAT.glass.clone(); lights.windows.push(glass);
  const near = D => D.x > -350 && Math.hypot(D.x - V.x, D.z - V.z) < V.r - 1;
  const old = DOORS.filter(near).map(D => new THREE.Vector3(D.x, 0, D.z)); let have = old.length + (o.extra || 0); const placed = [], fresh = [];
  for (let R = o.r0; R <= (o.rMax || V.r - 4.5) && have < (o.want || 22); R += 8) { const n = Math.max(6, Math.floor(2 * Math.PI * R / 11)), a0 = rnd() * 6.28;
    for (let i = 0; i < n && have < (o.want || 22); i++) { const a = a0 + (i + (rnd() - .5) * .35) / n * Math.PI * 2, rr = R + (rnd() - .5) * 2.5, x = V.x + Math.sin(a) * rr, z = V.z + Math.cos(a) * rr;
      const yard = placed.length % 3 === 1, fp = yard ? 8 : 4.6;
      if (o.avoid && o.avoid(x, z, fp)) continue; if (blocked(x, z, fp * .85, 0)) continue; if (placed.some(p => Math.hypot(p.x - x, p.z - z) < p.fp + fp + .8)) continue;
      if (vRoadD(x, z) < fp + 1 || riverDist(x, z) < fp + 3 || Math.hypot(x - 70, z - 60) < 26 + fp || FIELD_RECTS.some(F => Math.hypot(x - F.x, z - F.z) < F.r + fp) || old.some(D => Math.hypot(D.x - x, D.z - z) < fp + 1.8)) continue;
      placed.push({ x, z, fp, yard }); have++; } }
  for (const p of placed) { const ry = Math.atan2(V.x - p.x, V.z - p.z) + (rnd() - .5) * .5, small = !p.yard && rnd() < .45;
    const w = p.yard ? 7 + rnd() * .8 : small ? 4.4 + rnd() * .6 : 5.6 + rnd() * .9, d = p.yard ? 5.6 : small ? 4 : 4.8, h = p.yard ? 3.5 : small ? 2.8 : 3.1;
    const wall = p.yard ? MAT.plaster : small ? (rnd() < .5 ? VMUD : VTIMBER) : [MAT.plaster, MAT.plaster, MAT.stone, VTIMBER][Math.floor(rnd() * 4)];
    const H = vHouse(A, p.x, p.z, w, d, h, ry, wall, small ? VMAT.thatch : MAT.roof, small, glass, p.yard);
    const gate = p.yard ? vCompound(A, H, w, d) : H.door; fresh.push(gate);
    const yd = groundY(gate.x, gate.z); hint(new THREE.Vector3(H.door.x, yd, H.door.z), 1.5, () => 'Knock on the door', () => { const h0 = L.hour; toast(h0 < 6 || h0 > 21 ? 'A sleepy voice: "Go away, it\'s the middle of the night!"' : ['Nobody answers. The family must be out in the fields.', 'A voice through the door: "Not today, thank you!"', 'Footsteps, then silence. They don\'t open to strangers.'][Math.floor(Math.random() * 3)]); }); }
  accFlush(A, P);
  // the square: packed earth (unless the village already has cobbles), and a lane from every door and gate to it
  const sqR = o.sq || Math.max(7, Math.min(12, V.r * .26)); if (!o.keepSquare) { const sq = new THREE.CircleGeometry(sqR + 1, 40); sq.rotateX(-Math.PI / 2); mesh(sq, std({ map: repTex(TEX.dirt, 6, 6), color: 0xb8a080, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1 }), V.x, groundY(V.x, V.z) + .045, V.z, P, false); }
  for (const f of [...old, ...fresh]) vLane(V, f, sqR);
  vFarms(V, P, rnd);
  V.houses = have; }
for (const [id, o] of [['brookhollow', { r0: 20 }], ['redbarrow', { r0: 24 }], ['thornfield', { r0: 22 }], ['ferncross', { r0: 20 }], ['stonebridge', { r0: 23 }], ['accord', { r0: 40, want: 26 }]]) { const V = vById(id); if (!V) continue; const P = HP = townGroup(V); growVillage(V, { ...o, P }); HP = null; }
growVillage(WILLOW, { r0: 29, rMax: 58, sq: 19, keepSquare: true, avoid: (x, z, fp) => (Math.abs(x) < 6 + fp && z > 0) || Math.hypot(x + 19, z - 1) < 12 + fp });
rulesBoard(WILLOW, 3.2, -22, 0); rulesBoard(WILLOW, -4.2, 22, Math.PI);
rulesBoard(VILLAGES[0], VILLAGES[0].x + 3.5, VILLAGES[0].z + VILLAGES[0].r - 1, 0);
rulesBoard(VILLAGES[1], VILLAGES[1].x - 22, VILLAGES[1].z + 28, -Math.PI * .25);
rulesBoard(VILLAGES[2], VILLAGES[2].x + 24, VILLAGES[2].z + 3.5, Math.PI / 2);
rulesBoard(VILLAGES[3], VILLAGES[3].x - 3, VILLAGES[3].z + VILLAGES[3].r - 2, 0);
for (const [id, dx, dz, ry] of [['redbarrow', 14, 22, Math.PI * .75], ['thornfield', -19.5, -3, -Math.PI / 2], ['ferncross', -3, 19, 0], ['stonebridge', -4, 25, 0], ['varenhold', -11, 76, 0], ['silverbough', 44, 49, Math.PI * .25], ['cloudstep', 4, -23, Math.PI], ['accord', -4, 47, 0]]) { const V = vById(id); rulesBoard(V, V.x + dx, V.z + dz, ry); }
// family homes for those born outside Willowmere: sleep there, and that is where a new life begins
const BIRTH = { lanternleaf: [-12, 3.4, 'your bed in your family\'s lodge'], ashmane: [12, 2, 'your family\'s tent'], deepforge: [4, -12, 'your family\'s stone house'], brookhollow: [-8, 7.5, 'your family\'s farmhouse'], ...NEW_BIRTH };
{ const V = VILLAGES.find(v => v.id === 'ashmane'); if (V && BIRTH_TENT) BIRTH.ashmane = [BIRTH_TENT.x - V.x, BIRTH_TENT.z - V.z - 1, 'your family\'s tent']; } // born in the middle of the family tent
for (const V of VILLAGES) { const b = BIRTH[V.id]; if (/house$/.test(b[2]) && NEW_BIRTH[V.id]) continue; if (V.id === 'ashmane') continue; hint(new THREE.Vector3(V.x + b[0], 0, V.z + b[1]), 1.8, () => L && L.fate && L.fate.village === V.name ? `E: Sleep in ${b[2]}` : '', () => { if (L.fate && L.fate.village === V.name) sleep(); }); }
// your family home: a bed inside the elf lodge, and a glowing "Home" mark over the door of the house you were born in
{ const V = VILLAGES[0], bx = V.x - 12.9, bz = V.z + 3.3, by = groundY(V.x - 12, V.z + 4) + .35;
  mesh(rbox(.95, .3, 1.9, .05), MAT.darkwood, bx, by + .2, bz); mesh(rbox(.85, .16, 1.75, .06), MAT.cloth(0xe8e0d0), bx, by + .42, bz); mesh(rbox(.6, .12, .32, .05), MAT.cloth(0xf4f0e8), bx, by + .55, bz - .65); mesh(rbox(.87, .06, 1.1, .03), MAT.cloth(0x4a7a5a), bx, by + .52, bz + .3);
  addCol(bx, bz, .95, 1.9, by + .5); }
const HOME_MARKS = VILLAGES.map(V => { const b = BIRTH[V.id], t = signTex(256, 96, (c, w, h) => { c.fillStyle = 'rgba(20,16,8,.7)'; c.beginPath(); c.roundRect(4, 4, w - 8, h - 8, 30); c.fill(); c.strokeStyle = '#f1c86a'; c.lineWidth = 4; c.stroke(); c.fillStyle = '#ffe7b0'; c.font = '600 48px Georgia'; c.textAlign = 'center'; c.fillText('⌂ Home', w / 2, 64); });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })); sp.scale.set(1.6, .6, 1); const x = V.x + b[0], z = V.z + b[1] + (V.id === 'lanternleaf' ? 2.9 : 0); sp.position.set(x, groundY(x, z) + 3.3, z); sp.visible = false; scene.add(sp); return { V, sp }; });
function showHomeMark() { for (const m of HOME_MARKS) m.sp.visible = !!(L && L.fate && L.fate.village === m.V.name); }
function birthSpot(life) { const V = VILLAGES.find(v => life.fate && v.name === life.fate.village); if (!V) return null; const b = BIRTH[V.id]; return new THREE.Vector3(V.x + b[0], groundY(V.x + b[0], V.z + b[1] + 1), V.z + b[1] + 1); }

// ---- a meditation stone in every village, and markers in the sky you can see from the wild ----
const SKY_MARKS = [];
function skyLabel(text, col, w = 512) { const t = signTex(w, 128, (c, W, H) => { c.font = 'bold 64px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 10; c.strokeStyle = 'rgba(10,12,24,.85)'; c.strokeText(text, W / 2, H / 2); c.fillStyle = col; c.fillText(text, W / 2, H / 2); });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false, sizeAttenuation: false })); sp.scale.set(.2 * w / 512, .05, 1); sp.renderOrder = 5; scene.add(sp); return sp; }
function skyBeam(x, z, r, h, col, op) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.3, h, 12, 1, true), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); m.position.set(x, groundY(x, z) + h / 2, z); scene.add(m); return m; }
for (const V of VILLAGES) { if (V.id === 'willowmere' || MED_SPOTS.some(m => Math.hypot(m.x - V.x, m.z - V.z) < V.r)) continue;
  let spot = null; for (let k = 0; k < 60 && !spot; k++) { const a = k * 2.399, r = V.r * (.3 + (k % 5) * .1), x = V.x + Math.sin(a) * r, z = V.z + Math.cos(a) * r;
    if (!blocked(x, z, 2.4, 0) && !DOORS.some(D => Math.hypot(D.x - x, D.z - z) < 4) && Math.abs(groundY(x, z) - groundY(V.x, V.z)) < 2) spot = { x, z }; }
  if (!spot) continue; const m = { name: `the ${V.name} meditation stone`, x: spot.x, z: spot.z, lv: 1, mult: 1.25, y: .45 }; MED_SPOTS.push(m); buildMed(m); addPlat(m.x, m.z, 1.9, 1.9, -1, groundY(m.x, m.z) + .3); }
for (const m of MED_SPOTS) SKY_MARKS.push({ x: m.x, z: m.z, beam: skyBeam(m.x, m.z, .3, 60, 0x7fd8ff, .22), sp: skyLabel('✦ Meditation', '#bfe8ff', 420), y: 34, near: 6, far: 260 });
for (const V of VILLAGES) SKY_MARKS.push({ x: V.x, z: V.z, beam: skyBeam(V.x, V.z, .7, 110, 0xffd27a, .16), sp: skyLabel(V.name, '#ffe7a8'), y: 62, near: V.r * .8, far: 1e9 });
// ---- the Forge-lord's Hall: the chief's seat inside the Deepforge mountain ----
const DF_HALL = (() => {
  const R = { x: -400, z: 560, w: 22, d: 30, h: 9, house: null, big: true }; ROOMS.push(R); const WX = R.x, WZ = R.z;
  const g = new THREE.Group(); g.position.set(R.x, 0, R.z); scene.add(g);
  const wallM = std({ map: repTex(TEX.stone, 6, 3), color: 0x7a7068, roughness: .95 }), tileM = std({ map: repTex(TEX.cobble, 8, 11), color: 0x8a8076, roughness: .85 });
  mesh(boxG(R.w, .1, R.d), tileM, 0, -.05, 0, g, false); mesh(boxG(R.w, .3, R.d), std({ color: 0x3a3430, roughness: 1 }), 0, R.h + .15, 0, g, false);
  for (const [w, x, z, ry] of [[R.w, 0, -R.d / 2, 0], [R.w, 0, R.d / 2, 0], [R.d, -R.w / 2, 0, Math.PI / 2], [R.d, R.w / 2, 0, Math.PI / 2]]) mesh(worldUV(boxG(w, R.h, .6), .4), wallM, x, R.h / 2, z, g).rotation.y = ry;
  addCol(WX, WZ - R.d / 2, R.w, .6, 99); addCol(WX, WZ + R.d / 2, R.w, .6, 99); addCol(WX - R.w / 2, WZ, .6, R.d, 99); addCol(WX + R.w / 2, WZ, .6, R.d, 99);
  // stone ribs across the vault
  for (let z = -12; z <= 12; z += 4) mesh(boxG(R.w, .7, .8), VMAT.stoneDark, 0, R.h - .35, z, g, false);
  // two rows of massive square pillars with brass bands
  for (const x of [-5.5, 5.5]) for (const z of [-9, -3, 3, 9]) { mesh(worldUV(boxG(1.5, R.h, 1.5), .4), VMAT.stoneDark, x, R.h / 2, z, g); for (const y of [.3, 3.2, R.h - 1]) mesh(boxG(1.65, .22, 1.65), MAT.brass, x, y, z, g, false); addCol(WX + x, WZ + z, 1.5, 1.5, 99); }
  // a red runner from the door to the throne
  const run = mesh(new THREE.PlaneGeometry(3, R.d - 6), std({ color: 0x7a1e1a, roughness: 1 }), 0, .015, 1.5, g, false); run.rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) { const b = mesh(new THREE.PlaneGeometry(.18, R.d - 6), std({ color: 0xc9a14a, roughness: .6 }), s * 1.45, .02, 1.5, g, false); b.rotation.x = -Math.PI / 2; }
  // the dais: two steps, the stone throne with a gold back, banners and braziers
  const dz = -R.d / 2 + 3.2; mesh(worldUV(boxG(10, .3, 5.4), .5), VMAT.stoneDark, 0, .15, dz, g); mesh(worldUV(boxG(7, .3, 3.6), .5), VMAT.stoneDark, 0, .45, dz - .7, g);
  addPlat(WX, WZ + dz, 10, 5.4, -1, .3); addPlat(WX, WZ + dz - .7, 7, 3.6, -1, .6);
  const th = new THREE.Group(); th.position.set(0, .6, dz - 1.4); g.add(th); const thM = std({ map: repTex(TEX.stone, 1, 1), color: 0x5a5450 });
  mesh(boxG(2.2, .6, 1.6), thM, 0, .3, 0, th); mesh(boxG(2.2, 3.4, .5), thM, 0, 1.7, -.6, th); mesh(boxG(1.6, 2.4, .1), MAT.brass, 0, 2, -.33, th); for (const s of [-1, 1]) { mesh(boxG(.35, 1, 1.6), thM, s * 1.1, .8, 0, th); mesh(new THREE.SphereGeometry(.2, 12, 10), MAT.brass, s * 1.1, 1.4, .6, th); }
  mesh(new THREE.ConeGeometry(.5, .9, 4), MAT.brass, 0, 3.8, -.6, th).rotation.y = Math.PI / 4; mesh(boxG(1.4, .12, 1), std({ color: 0x7a1e1a }), 0, .66, .1, th); addCol(WX, WZ + dz - 1.6, 2.6, 2, 99);
  const banT = signTex(256, 512, (c, w, h) => { c.fillStyle = '#6a1a18'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e0b050'; c.lineWidth = 10; c.strokeRect(14, 14, w - 28, h - 60); c.fillStyle = '#e0b050'; c.beginPath(); c.moveTo(w / 2, 120); c.lineTo(w / 2 + 60, 260); c.lineTo(w / 2, 330); c.lineTo(w / 2 - 60, 260); c.closePath(); c.fill(); c.fillRect(w / 2 - 70, 180, 140, 24); c.fillStyle = '#6a1a18'; c.fillRect(w / 2 - 8, 200, 16, 110); c.beginPath(); c.moveTo(0, h - 46); c.lineTo(w / 2, h); c.lineTo(w, h - 46); c.fill(); });
  for (const x of [-4.2, 4.2, -9, 9]) mesh(new THREE.PlaneGeometry(1.8, 3.6), std({ map: banT, transparent: true, side: THREE.DoubleSide }), x, 5.6, -R.d / 2 + .32, g, false);
  const fireM = new THREE.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }), emberM = std({ color: 0x2a1a10, emissive: 0xff5a10, emissiveIntensity: 1.4 });
  const brazier = (x, z, y = 0) => { mesh(new THREE.CylinderGeometry(.08, .12, 1.2, 8), MAT.iron, x, y + .6, z, g); mesh(new THREE.CylinderGeometry(.6, .35, .45, 14), MAT.iron, x, y + 1.35, z, g); mesh(new THREE.CylinderGeometry(.5, .5, .1, 14), emberM, x, y + 1.55, z, g, false); mesh(new THREE.ConeGeometry(.42, 1, 8), fireM, x, y + 2, z, g, false); addCol(WX + x, WZ + z, .9, .9, 99); };
  for (const s of [-1, 1]) { brazier(s * 3.2, dz + .8, .3); brazier(s * 8.5, 6); brazier(s * 8.5, -6); }
  // the great hearth-forge on the left wall: the heart of every dwarf hall
  mesh(worldUV(boxG(1.6, 4, 5), .5), VMAT.stoneDark, -R.w / 2 + 1, 2, -1, g); mesh(boxG(.2, 1.6, 3.6), emberM, -R.w / 2 + 1.85, 1, -1, g, false); mesh(new THREE.ConeGeometry(1, 1.5, 8), fireM, -R.w / 2 + 1.5, 1.2, -1, g, false); mesh(worldUV(boxG(1.2, 5, 3), .5), VMAT.stoneDark, -R.w / 2 + .9, 6.5, -1, g); addCol(WX - R.w / 2 + 1, WZ - 1, 1.8, 5, 99);
  mesh(rbox(.9, .4, .4, .05), MAT.iron, -R.w / 2 + 3.4, .9, -1, g); mesh(new THREE.CylinderGeometry(.3, .35, .6, 10), MAT.bark, -R.w / 2 + 3.4, .3, -1, g); addCol(WX - R.w / 2 + 3.4, WZ - 1, .9, .6, 1);
  // the long feasting table on the right, with benches, tankards and bread
  furnTable(g, 8, 2, 2, 9).scale.set(1, 1, 1); for (const s of [-1, 1]) mesh(rbox(.4, .45, 9, .03), MAT.wood, 8 + s * 1.5, .23, 2, g); addCol(WX + 8, WZ + 2, 2, 9, .8);
  for (let k = 0; k < 6; k++) { const z = -1.5 + k * 1.4; mesh(new THREE.CylinderGeometry(.08, .07, .18, 10), MAT.brass, 8 + (k % 2 ? .5 : -.5), .9, z, g); if (k % 2) mesh(new THREE.SphereGeometry(.16, 10, 8), std({ color: 0xc08a40 }), 8, .86, z + .5, g).scale.y = .6; }
  // a shelf of ledgers and contracts, and a stone war-table with a map of the deeps
  furnShelf(g, -R.w / 2 + .5, 7, Math.PI / 2); furnShelf(g, -R.w / 2 + .5, 8.6, Math.PI / 2); addCol(WX - R.w / 2 + .5, WZ + 7.8, .5, 3.2, 99);
  const mapT = signTex(512, 384, (c, w, h) => { c.fillStyle = '#d8c49a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#6a4a2a'; c.lineWidth = 6; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(40 + i * 60, 40); c.bezierCurveTo(120 + i * 30, 160, 60 + i * 50, 260, 80 + i * 55, 350); c.stroke(); } c.fillStyle = '#a03020'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(60 + (i * 97) % 400, 60 + (i * 61) % 280, 9, 0, 7); c.fill(); } });
  mesh(worldUV(boxG(3, .9, 2), .5), VMAT.stoneDark, -5.5 + 3, .45, 6, g); const mp2 = mesh(new THREE.PlaneGeometry(2.8, 1.8), std({ map: mapT }), -2.5, .91, 6, g, false); mp2.rotation.x = -Math.PI / 2; addCol(WX - 2.5, WZ + 6, 3, 2, .9);
  hint(new THREE.Vector3(WX - 2.5, 0, WZ + 7.4), 1.5, () => 'Study the map of the Deeps', () => { if (!L.liked.df_map) { L.liked.df_map = 1; gainXp(8, 'studying the map of the Deeps'); } toast('Red marks show the mines below Deepforge: Copperhall, the Starsilver Vein, and a sealed tunnel marked "never".'); });
  hint(new THREE.Vector3(WX - R.w / 2 + 1.5, 0, WZ + 7.8), 1.4, () => 'Read the ledger of contracts', () => { if (!L.liked.df_ledger) { L.liked.df_ledger = 1; gainXp(6, 'dwarven contract law'); } toast('Every trade in the hold is written here. A broken contract is punished like theft.'); });
  hint(new THREE.Vector3(WX - R.w / 2 + 2.8, 0, WZ - 1), 1.5, () => 'Warm yourself at the hall forge', () => { L.energy = Math.min(100, L.energy + 12); toast('The great forge has not gone out in four hundred years.'); });
  hint(new THREE.Vector3(WX + 6.4, 0, WZ + 2), 1.5, () => 'Sit at the long table', () => { const native = L.race === 3; if (!native && !L.liked.toll_deepforge) { toast('"Pay the gate toll first, stranger."'); return; } L.hp = Math.min(maxHp(L), L.hp + 15); L.energy = Math.min(100, L.energy + 20); toast('A dwarf slides you black bread and a mug of mushroom ale. (+health, +energy)'); });
  hint(new THREE.Vector3(WX, 0, WZ + R.d / 2 - 1), 1.8, () => 'Go out through the great gate', () => { const G = DF_GATE; for (const D of G.doors) swingDoor(D, 3); fadeTo(() => { setPose('stand'); pos.set(G.out[0], groundY(G.out[0], G.out[1]), G.out[1]); vel.set(0, 0, 0); yaw = Math.PI / 2; }); });
  return R; })();
{ const G = DF_GATE; hint(new THREE.Vector3(G.x, 0, G.z), 2.6, () => { const night = L.hour >= 22 || L.hour < 6; return night && L.race !== 3 ? 'The great gate is barred for the night' : 'Open the great gate: the Forge-lord\'s Hall'; }, () => {
    const night = L.hour >= 22 || L.hour < 6; if (night && L.race !== 3) { SFX.knock(); toast('The gate is barred until dawn. Only dwarves of the hold are let in at night.'); return; }
    if (riding) dismount(); for (const D of G.doors) swingDoor(D, 3); SFX.door && SFX.door(); const R = DF_HALL; fadeTo(() => { setPose('stand'); curHome = null; L.inside = null; pos.set(R.x, 0, R.z + R.d / 2 - 2); vel.set(0, 0, 0); yaw = Math.PI; banner('Hall of the Forge-lord'); }); });
  SKY_MARKS.push({ x: G.x + 2, z: G.z, beam: skyBeam(G.x + 2, G.z, .35, 40, 0xffb040, .25), sp: skyLabel('♛ Forge-lord\'s Hall · chief', '#ffcf70', 560), y: 15, near: 5, far: 160 }); }
function updateSkyMarks() { const inside = Math.abs(pos.x) > 350; for (const k of SKY_MARKS) { const d = Math.hypot(pos.x - k.x, pos.z - k.z), on = !inside && d > k.near && d < k.far; k.sp.visible = on; k.beam.visible = !inside && d > k.near; if (on) k.sp.position.set(k.x, groundY(k.x, k.z) + k.y, k.z); } }

// ---- ordinary people, so every village is busy: farmers, children, traders, crafters, elders ----
const CROWD = {
  willowmere: { n: 10, race: 0, names: ['Hal', 'Mara', 'Jory', 'Ellen', 'Piet', 'Rosa', 'Cobb', 'Lina', 'Dov', 'Agnes', 'Teo', 'Bess'], h: [1.62, 1.85], jobs: ['baker', 'farmer', 'carpenter', 'washerwoman', 'cooper', 'shepherd', 'potter', 'fisher'],
    pts: [[0, -6], [14, 0], [8, 14], [-8, 14], [-16, 3], [-6, -6], [6, -12], [-10, -12]] },
  lanternleaf: { n: 9, race: 1, names: ['Elowen', 'Thalion', 'Miravel', 'Caelis', 'Ithril', 'Lirien', 'Sorawen', 'Aldaren', 'Fenwyn'], h: [1.78, 1.95], jobs: ['lantern-maker', 'archer', 'singer', 'herbalist', 'bark-carver', 'scribe'] },
  ashmane: { n: 9, race: 2, names: ['Rokka', 'Vesh', 'Grell', 'Myra', 'Thane', 'Ulla', 'Krav', 'Sasha', 'Dorn'], h: [1.85, 2.05], jobs: ['warrior', 'tanner', 'hunter', 'herder', 'drummer', 'scout'] },
  deepforge: { n: 15, race: 3, names: ['Dagna', 'Brom', 'Hilda', 'Torvin', 'Kara', 'Ulfgar', 'Sigrun', 'Durin'], h: [1.3, 1.42], jobs: ['smith', 'miner', 'brewer', 'stonecutter', 'jeweller', 'engineer'] },
  redbarrow: { n: 12, race: 0, lazy: true, names: ['Ada', 'Bertram', 'Cilla', 'Dunstan', 'Edda', 'Fulk', 'Gilda', 'Hob', 'Isolde'], h: [1.6, 1.86], jobs: ['woodcutter', 'innkeeper', 'farmer', 'tanner', 'carter', 'sawyer'] },
  thornfield: { n: 10, race: 0, lazy: true, names: ['Wat', 'Maud', 'Perkin', 'Avice', 'Simkin', 'Joan'], h: [1.6, 1.84], jobs: ['hedger', 'horse-catcher', 'farmer', 'beekeeper'] },
  ferncross: { n: 10, race: 0, lazy: true, names: ['Hugh', 'Elsa', 'Roger', 'Mabel', 'Geoff', 'Alys'], h: [1.6, 1.84], jobs: ['miller', 'farmer', 'baker', 'weaver'] },
  stonebridge: { n: 11, race: 0, lazy: true, names: ['Tobin', 'Wenna', 'Ralf', 'Ottilie', 'Brice', 'Sabine', 'Hamon', 'Lene'], h: [1.6, 1.86], jobs: ['mason', 'ostler', 'carter', 'fisher', 'baker', 'messenger'] },
  varenhold: { n: 16, race: 0, lazy: true, names: ['Aurelia', 'Benedict', 'Cassia', 'Dorian', 'Evangeline', 'Felix', 'Giselle', 'Horace', 'Ines', 'Julian', 'Katrin', 'Leopold', 'Mirabel', 'Nicolas', 'Ottoline', 'Percival'], h: [1.6, 1.88], jobs: ['merchant', 'scribe', 'noble', 'baker', 'goldsmith', 'priest', 'servant', 'academy student'],
    pts: [[0, 14], [14, 8], [18, -6], [8, -16], [-8, -16], [-18, -6], [-14, 8], [0, 40], [28, 30], [-28, 30]] },
  silverbough: { n: 10, race: 1, lazy: true, names: ['Ilyren', 'Caeleth', 'Sariel', 'Tauriel', 'Elandor', 'Miriel', 'Galdren', 'Nyssa', 'Orophin', 'Vaeris'], h: [1.8, 1.96], jobs: ['court mage', 'archer', 'singer', 'scholar', 'moon-gardener'] },
  cloudstep: { n: 6, race: 4, lazy: true, names: ['Kiran', 'Lumi', 'Soren', 'Asha', 'Tenzin', 'Mei'], h: [1.62, 1.84], jobs: ['hermit', 'novice', 'incense-maker', 'gardener'] },
  accord: { n: 15, race: 0, mixed: true, names: ['Joren', 'Saelith', 'Grakka', 'Borin', 'Yuki', 'Marta', 'Thalwen', 'Rusk', 'Helga', 'Ren', 'Corin', 'Ilsa', 'Vex', 'Durra', 'Anwen'], h: [1.4, 2.0], jobs: ['merchant', 'translator', 'council clerk', 'brewer', 'smith', 'healer', 'baker', 'guard'],
    pts: [[0, 14], [14, 8], [18, -6], [8, -16], [-8, -16], [-18, -6], [-14, 8], [0, 30]] },
  brookhollow: { n: 10, race: 0, names: ['Hanne', 'Willem', 'Greta', 'Otto', 'Lise', 'Bram', 'Nell'], h: [1.6, 1.85], jobs: ['farmer', 'shepherd', 'miller', 'beekeeper'] },
};
for (const [vid, C] of Object.entries(CROWD)) { C.n = Math.round(C.n * 1.9); if (vid !== 'willowmere') C.lazy = true; }
const SURN = ['the Younger', 'Ashford', 'Brightwater', 'Fenn', 'Holt', 'Marsh', 'Reed', 'Stone'];
const CROWD_COL = [0x8a5a3a, 0x3a5a8a, 0x6a7a3a, 0xa07040, 0x7a3a3a, 0x5a4a6a, 0xb09a70, 0x3a6a6a], HAIR = [0x1a1a1a, 0x4a3020, 0x8a5a2a, 0xd8c070, 0xb04020, 0xe8e8e0];
const crowdLines = (V, job) => [`Busy day. The ${job}'s work never ends.`, V.rules ? `Have you read the laws at the gate? ${V.rules[0]}` : 'Keep the peace and you will be fine here.', `They say ${KINGDOMS[V.kingdom].ruler} is raising taxes again.`, 'Good weather for once.'];
function spawnCrowds() { for (const [vid, C] of Object.entries(CROWD)) if (!C.lazy) spawnCrowd(vid, C); }
function updateLazyCrowds() { for (const [vid, C] of Object.entries(CROWD)) { if (!C.lazy || C.spawned) continue; const V = VILLAGES.find(v => v.id === vid); if (Math.hypot(pos.x - V.x, pos.z - V.z) < V.r + 110) { C.spawned = true; const before = npcs.length; spawnCrowd(vid, C); for (const n of npcs.slice(before)) { folkInit(n); folkBody(n); } } } }
function spawnCrowd(vid, C) {
  { const V = vid === 'willowmere' ? WILLOW : VILLAGES.find(v => v.id === vid);
    const ring = C.pts || Array.from({ length: 8 }, (_, i) => [Math.cos(i / 8 * Math.PI * 2) * V.r * .22, Math.sin(i / 8 * Math.PI * 2) * V.r * .22]);
    for (let i = 0; i < C.n; i++) { const mr = C.mixed ? [0, 1, 2, 3, 4, 0, 2][i % 7] : C.race, PAL = RACE_CLOTH[mr] || CROWD_COL, look = i % 2, child = i % 5 === 4, hh = child ? 1.1 + rnd() * .25 : C.mixed ? RACES[mr].h * (.93 + rnd() * .1) : C.h[0] + rnd() * (C.h[1] - C.h[0]), cloth = PAL[Math.floor(rnd() * PAL.length)], hair = HAIR[Math.floor(rnd() * HAIR.length)];
      const rules = look ? M1(hair, cloth, PAL[(i + 3) % PAL.length]) : M0(hair, cloth); const { holder, rig } = makeNPC(BASE[look], rules, hh);
      const start = Math.floor(rnd() * ring.length), dir = rnd() < .5 ? 1 : -1, route = Array.from({ length: 4 }, (_, k) => { const [x, z] = ring[(start + k * dir + ring.length * 4) % ring.length]; return new THREE.Vector3(V.x + x, 0, V.z + z); });
      if (V.lanes && V.lanes.length && i % 3 !== 2) { const l = V.lanes[(i * 7 + 3) % V.lanes.length]; route.splice(1, 0, new THREE.Vector3(l[0], 0, l[1]), new THREE.Vector3(l[2], 0, l[3]), new THREE.Vector3(l[0], 0, l[1])); } // walk the lane home and back
      const job = child ? 'child' : C.jobs[i % C.jobs.length], name = i < C.names.length ? C.names[i] : C.names[i % C.names.length] + ' ' + SURN[Math.floor(i / C.names.length) % SURN.length];
      holder.position.copy(route[0]); const n = { name, role: job, g: holder, rig, route, ri: 0, wait: rnd() * 5, work: route[0].clone(), home: route[0].clone(), st: { phase: rnd() * 6 }, vid: V.id, old: !child && rnd() < .15, crowd: true, vidx: i, mixRace: C.mixed ? mr : undefined };
      n.talk = () => [{ line: (n.curAge ?? (child ? 8 : 30)) < 14 ? 'Do you want to play tag? No? Fine.' : crowdLines(V, n.role)[Math.floor(rnd() * 4)], opts: [['Goodbye.']] }]; registerNPC(n, { lv: child ? 1 : 2 + Math.floor(rnd() * 6) }); } }
}

// ---- villagers live real lives: they age, children grow up, couples have babies, and the old die ----
// lifespans by race (years): humans 68-90, elves 260-420, beastkin 55-78, dwarves 160-240
const LIFESPAN = [[68, 90], [260, 420], [55, 78], [160, 240], [120, 160]], FERTILE = [.6, .55, .6, .55, .5], BIRTH_P = [.35, .08, .45, .14, .1];
const BABY_NAMES = [['Ellie', 'Tom', 'Wren', 'Finn', 'Ada', 'Hugo', 'Ivy', 'Sam', 'Lotte', 'Jasper'], ['Aelin', 'Faren', 'Sylwen', 'Iriel', 'Caladh', 'Nimue'], ['Rakka', 'Tor', 'Vessa', 'Grum', 'Kira', 'Brak'], ['Dvala', 'Thorin', 'Brunna', 'Gimrik', 'Helga', 'Orrin'], ['Kai', 'Suri', 'Aren', 'Yuna', 'Tomas', 'Lio']];
const fhash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
const vRace = vid => (CROWD[vid] || CROWD.willowmere).race;
const kidGrowth = a => a >= 18 ? 1 : .42 + .58 * Math.pow(Math.max(0, a) / 18, .8);
const worldYears = () => L ? Math.max(0, L.age - START_AGE) : 0;
let folkIdx = 0;
function folkInit(n) { if (n.key) return; n.key = n.vidx !== undefined ? `${n.vid}:${n.name}:c${n.vidx}` : `${n.vid}:${n.name}:${folkIdx++}`; const r = fhash(n.key), r2 = fhash(n.key + '#'), race = n.mixRace !== undefined ? n.mixRace : vRace(n.vid), [a, b] = LIFESPAN[race];
  const kid = /child/.test(n.role), scaleAge = race === 1 ? 4.5 : race === 3 ? 2.6 : race === 4 ? 1.6 : 1;
  n.age0 = kid ? 6 + r * 6 : n.old ? a * (.8 + r * .12) : (18 + r * 30) * scaleAge; n.dieAt = Math.max(a + r2 * (b - a), n.age0 + (n.crowd ? 10 : 40)); n.s0 = n.g.scale.x; n.race = race;
  if (blocked(n.g.position.x, n.g.position.z, .3, 0)) { const f = goalFix(n.g.position.clone()); if (f) n.g.position.set(f.p.x, n.g.position.y, f.p.z); } dressFolk(n); }
// each villager gets the look of their people: ears, tails, beards, body width and the clothes their folk wear
const ELF_ROBES = [[0x6f9a78, 0x2e4a3a], [0xc8ccd0, 0x4a5a6a], [0x8aa070, 0x5a3a2a], [0xd8d0b0, 0x3a5a4a], [0x5c7c8c, 0x2a3a4a]], DW_CAPS = [0x7a2a1e, 0x3a4a2a, 0x2a3a5a, 0x6a5a3a];
function dressFolk(n) { if (n.dressed || !n.rig || !n.rig.root) return; n.dressed = true; const race = n.race !== undefined ? n.race : vRace(n.vid), sd = fhash((n.key || n.name) + '#look');
  let hair = null, female = false; n.rig.root.traverse(m => { if (!m.isMesh) return; for (const mt of [].concat(m.material)) { if (/hair/i.test(mt.name) && mt.color && hair === null) hair = mt.color.getHex(); if (/Tops/i.test(mt.name)) female = true; } }); n.female = female;
  const er = ELF_ROBES[Math.floor(sd * 97) % ELF_ROBES.length];
  try { n.look = raceLook({ root: n.rig.root, rig: n.rig, race, seed: sd, beast: n.info && n.info.beast, guard: n.guard, female, hair: hair !== null ? hair : 0x6a3a1a, robe: er[0], cape: er[1], cap: DW_CAPS[Math.floor(sd * 31) % DW_CAPS.length], beard: !female }); } catch (e) { console.warn('raceLook', e); }
  if (race === 2 && n.look) { n.blood = n.look.beast; n.dragonKind = (n.info && n.info.dragonKind) || ['storm', 'fire', 'frost'][Math.floor(sd * 300) % 3];
    if (n.crowd && !n.child && !/child/.test(n.role)) n.lv = 1 + Math.floor(fhash(n.key + '#lv') * 34);
    const B = BLOODLINES[n.blood]; if (B && !/child/.test(n.role) && n.lv < B.formLv && fhash(n.key + '#born') < .25 && !n.info?.chief) n.beastPerm = true; } }
// ---- beastfolk villagers in beast form: the beast-born young (until they learn human shape) and strong ones who change now and then ----
const NFORMS = []; let nformT = 6, kingFlight = null, kingT = 25;
function npcBeast(n, flyKing) { const B = BLOODLINES[n.blood]; if (!B) return null; const kind = B.form, dk = n.dragonKind || 'storm';
  const beast = kind === 'dragon' ? (dk === 'storm' || flyKing ? makeSerpent('dragon', flyKing ? 1.4 : 1) : makeWyvernForm(dk, 1)) : kind === 'snake' ? makeSerpent('snake', 1) : kind === 'eagle' ? makeEagleForm(1) : realQuad(kind);
  scene.add(beast.g); if (beast.serpent) beast.reset(n.g.position.clone(), new THREE.Vector3(Math.sin(n.g.rotation.y), 0, Math.cos(n.g.rotation.y))); return beast; }
function npcShift(n, on, fx) { if (fx) { const B = BLOODLINES[n.blood]; const F = transformFX(scene, n.g.position.clone(), B && B.form === 'dragon' ? 0xdcefff : 0xffd8a0, B && B.form === 'dragon' ? 1.6 : .8); BURSTS.push(F); SFX.roar(1, n.g.position); }
  if (on && !n.form) { const b = npcBeast(n); if (!b) return; n.form = { beast: b, last: n.g.position.clone() }; n.rig.root.visible = false; NFORMS.push(n); }
  if (!on && n.form) { scene.remove(n.form.beast.g); n.form = null; n.rig.root.visible = true; const i = NFORMS.indexOf(n); if (i >= 0) NFORMS.splice(i, 1); } }
const BURSTS = [];
function updateNPCForms(dt, t) {
  for (let i = BURSTS.length - 1; i >= 0; i--) if (BURSTS[i].update(dt)) BURSTS.splice(i, 1);
  const inside = pos.x < -350;
  for (const n of npcs) { if (n.race !== 2 || n.dead > 0) { if (n.form) npcShift(n, false); continue; } const d = Math.hypot(n.g.position.x - pos.x, n.g.position.z - pos.z);
    if (n.beastPerm) { const B = BLOODLINES[n.blood]; if (B && n.lv >= B.formLv) n.beastPerm = false; if (n.beastPerm && !inside && d < 70 && !n.form) npcShift(n, true); if (n.form && (d > 90 || inside)) npcShift(n, false); continue; }
    if (n.form && n.formUntil && (t > n.formUntil || d > 110 || inside)) { npcShift(n, false, d < 60 && !inside); n.formUntil = 0; } }
  nformT -= dt; if (nformT <= 0 && !inside) { nformT = 18 + Math.random() * 20; const c = npcs.filter(n => n.race === 2 && !n.form && !n.beastPerm && !n.info?.king && n.dead <= 0 && n.g.visible && n.lv >= (BLOODLINES[n.blood] || { formLv: 99 }).formLv && n.g.position.distanceTo(pos) < 45 && !(dialog && dialog.n === n));
    if (c.length && NFORMS.filter(n => n.formUntil).length < 2) { const n = c[Math.floor(Math.random() * c.length)]; npcShift(n, true, true); n.formUntil = t + 30 + Math.random() * 30; } }
  for (const n of NFORMS) { const b = n.form.beast; b.g.visible = n.g.visible; if (!n.g.visible) continue; const sp = n.g.position.distanceTo(n.form.last) / Math.max(dt, 1e-3); n.form.last.copy(n.g.position);
    const fwd = new THREE.Vector3(Math.sin(n.g.rotation.y), 0, Math.cos(n.g.rotation.y));
    if (b.serpent) b.update(dt, n.g.position.clone().add(new THREE.Vector3(0, b.height * .5 + (b.fly ? 1.5 : 0), 0)).addScaledVector(fwd, b.height), fwd, t, Math.min(sp, 6));
    else { b.g.position.copy(n.g.position); if (b.wyvern) b.g.position.y += b.bird ? 1.2 : 3; b.g.rotation.y = n.g.rotation.y; b.update(dt, Math.min(sp, 6), t, n.g.rotation.y); } }
  // the Dragon King now and then takes his true shape and flies over his camp
  const K = npcs.find(n => n.info && n.info.king); if (!K) return; const V = VILLAGES.find(v => v.id === 'ashmane'), dk = Math.hypot(V.x - pos.x, V.z - pos.z);
  if (!kingFlight) { kingT -= dt; if (kingT <= 0 && dk < 160 && !inside && K.dead <= 0) { kingT = 150 + Math.random() * 90; BURSTS.push(transformFX(scene, K.g.position.clone(), 0xdcefff, 2)); SFX.roar(1.6, K.g.position);
      const b = npcBeast(K, true); kingFlight = { b, t: 0, a: Math.atan2(K.g.position.x - V.x, K.g.position.z - V.z) }; K.rig.root.visible = false; toast('A great silver dragon rises from the camp: Aurelion, the Dragon King, has taken his true shape.'); } }
  else { const F = kingFlight; F.t += dt; const up = Math.min(1, F.t / 6), down = F.t > 40 ? Math.min(1, (F.t - 40) / 6) : 0, alt = 2 + 26 * up * (1 - down), r = 8 + 32 * up * (1 - down); F.a += dt * (.12 + .2 * up);
    const hp = new THREE.Vector3(V.x + Math.sin(F.a) * r, groundY(V.x, V.z) + alt, V.z + Math.cos(F.a) * r), dir = new THREE.Vector3(Math.cos(F.a), 0, -Math.sin(F.a));
    F.b.update(dt, hp, dir, t, 9); if (F.t > 46) { BURSTS.push(transformFX(scene, K.g.position.clone(), 0xdcefff, 1.5)); scene.remove(F.b.g); kingFlight = null; K.rig.root.visible = true; } }
}
function folkAge(n) { return n.bornYr !== undefined ? worldYears() - n.bornYr : n.age0 + worldYears(); }
function folkBody(n) { if (n.child || !n.key) return; const age = n.curAge = folkAge(n);
  // the age the body shows: their people's curve, slowed by cultivation after the age they reached their first realm
  n.vis = visAge(humanEq(n.race, age, n.dieAt), realmIdx(n.lv || 1), 20 + fhash(n.key + '#anchor') * 24); const F = n.af = ageForm(n.vis, n.female, n.vis >= 20 ? frailAge(age, n.dieAt || LIFESPAN[n.race][1]) : n.vis); F.cane = caneDue(n.race, (n.dieAt || 1e9) - age);
  n.g.scale.setScalar(n.s0 * kidGrowth(age) / kidGrowth(n.bornYr !== undefined ? 18 : n.age0) * ageComp(F)); if (n.rig.b.head) n.rig.b.head.scale.setScalar(7.5 / headsTall(Math.max(1, n.vis)));
  n.old = n.vis >= 58; n.tiny = age < 2; if (n.rig && n.rig.root) ageApply(n, n.rig.root, n.rig, F, n.female, fhash(n.key + '#shawl')); }
let livesT = 0, lastYr = null; const babyNPCs = [];
function spawnBaby(b) { const C = CROWD[b.vid], V = b.vid === 'willowmere' ? WILLOW : VILLAGES.find(v => v.id === b.vid); if (!C || !V) return;
  const look = b.girl ? 1 : 0, adultH = C.h[0] + fhash(b.name + b.yr) * (C.h[1] - C.h[0]), hair = HAIR[Math.floor(fhash(b.name) * HAIR.length)], PAL = RACE_CLOTH[C.race] || CROWD_COL, cloth = PAL[Math.floor(fhash(b.name + 'c') * PAL.length)];
  const { holder, rig } = makeNPC(BASE[look], look ? M1(hair, cloth, PAL[(b.n + 3) % PAL.length]) : M0(hair, cloth), adultH);
  const ring = C.pts || Array.from({ length: 8 }, (_, i) => [Math.cos(i / 8 * Math.PI * 2) * V.r * .22, Math.sin(i / 8 * Math.PI * 2) * V.r * .22]); const st = b.n % ring.length;
  const route = Array.from({ length: 3 }, (_, k) => { const [x, z] = ring[(st + k) % ring.length]; return new THREE.Vector3(V.x + x * .8, 0, V.z + z * .8); });
  holder.position.copy(route[0]); const n = { name: b.name, role: 'child', g: holder, rig, route, ri: 0, wait: 2, work: route[0].clone(), home: route[0].clone(), st: { phase: 1 }, vid: b.vid, crowd: true, bornYr: b.yr, baby: true };
  n.talk = () => [{ line: n.curAge < 14 ? `I'm ${Math.floor(n.curAge)}! My parents are ${b.parents}.` : crowdLines(V, n.role)[Math.floor(rnd() * 4)], opts: [['Goodbye.']] }];
  registerNPC(n, { lv: 1 }); n.key = `${b.vid}:${b.name}:b${b.n}`; n.age0 = 0; n.dieAt = LIFESPAN[vRace(b.vid)][0] + fhash(n.key) * (LIFESPAN[vRace(b.vid)][1] - LIFESPAN[vRace(b.vid)][0]); n.s0 = holder.scale.x; n.race = vRace(b.vid); n.adultJob = C.jobs[b.n % C.jobs.length]; dressFolk(n); babyNPCs.push(n); }
function syncFolk() { // a new or loaded life: rebuild the babies born so far in this world
  L.passed ||= []; L.babies ||= [];
  for (const n of babyNPCs) { scene.remove(n.g); const i = npcs.indexOf(n); if (i >= 0) npcs.splice(i, 1); const j = interactables.findIndex(it => it.pos === n.g.position); if (j >= 0) interactables.splice(j, 1); }
  babyNPCs.length = 0; for (const b of L.babies) spawnBaby(b); lastYr = Math.floor(worldYears()); for (const n of npcs) folkBody(n); }
function updateLives(dt) { livesT -= dt; if (livesT > 0 || phase !== 'play') return; livesT = 1; L.passed ||= []; L.babies ||= [];
  const here = villageAt(pos) || (inVillage(pos) ? WILLOW : null), yr = Math.floor(worldYears());
  for (const n of npcs) { if (n.dead > 0 || !n.key || n.child) continue; folkBody(n);
    if (n.role === 'child' && n.curAge >= 16) { n.role = n.adultJob || (CROWD[n.vid] || CROWD.willowmere).jobs[Math.floor(fhash(n.key) * 4)]; if (here && here.id === n.vid) toast(`${n.name} has grown up and now works as a ${n.role}.`); }
    if (n.curAge >= n.dieAt) { n.dead = 1; n.g.visible = false; L.passed.push(n.key); if (here && here.id === n.vid || n.g.position.distanceTo(pos) < 60) toast(`${n.name}, the ${n.role}, died peacefully of old age at ${Math.floor(n.curAge)}. ${(n.vid === 'willowmere' ? WILLOW : VILLAGES.find(v => v.id === n.vid) || WILLOW).name} mourns.`); } }
  if (lastYr === null) lastYr = yr;
  while (lastYr < yr) { lastYr++; // one year passes: each village may welcome a new child
    for (const [vid, C] of Object.entries(CROWD)) { const race = C.race, live = npcs.filter(n => n.vid === vid && !(n.dead > 0));
      const fertile = live.filter(n => !n.child && n.curAge >= 18 && n.curAge < LIFESPAN[race][0] * FERTILE[race]);
      if (fertile.length < 2 || live.filter(n => n.crowd).length >= C.n + 8 || fhash(vid + lastYr) > BIRTH_P[race]) continue;
      const p1 = fertile[Math.floor(fhash(vid + lastYr + 'a') * fertile.length)], p2 = fertile.find(n => n !== p1) , girl = fhash(vid + lastYr + 'g') < .5, names = BABY_NAMES[race];
      const b = { vid, yr: lastYr, n: L.babies.length, girl, name: names[(L.babies.length + Math.floor(fhash(vid + lastYr) * 97)) % names.length], parents: `${p1.name} and ${p2.name}` };
      L.babies.push(b); spawnBaby(b); folkBody(babyNPCs[babyNPCs.length - 1]);
      if (lastYr === yr && (here && here.id === vid || L.fate && (L.fate.village || '').toLowerCase().startsWith(vid.slice(0, 5)))) toast(`${b.parents} of ${(vid === 'willowmere' ? WILLOW : VILLAGES.find(v => v.id === vid)).name} had a baby ${girl ? 'girl' : 'boy'}, ${b.name}.`); } } }
// ---- the rules at each boundary: age limits for children, entry rules for outsiders ----
let ruleT = 0, ruleMsgT = 0, lastInside = null;
function updateVillageRules(dt) {
  if (!L || phase !== 'play' || Math.abs(pos.x) > 350) return;
  ruleMsgT -= dt; const say = m => { if (ruleMsgT <= 0) { toast(m); ruleMsgT = 4; } };
  for (const V of VILLAGES) { const d = Math.hypot(pos.x - V.x, pos.z - V.z), R = V.r - 2.5, native = V.race === L.race, home = L.fate && L.fate.village === V.name;
    // children of the village stay inside until the chief's age
    if (home && L.age < V.minAge && d > R && d < R + 6) { const k = (R - .2) / d; pos.x = V.x + (pos.x - V.x) * k; pos.z = V.z + (pos.z - V.z) * k; say(`${V.guardName}: "Back inside! Children of ${V.name} stay within the boundary until they are ${V.minAge}."`); }
    // outsiders: entry depends on the village
    if (!native && !home && d < R + .6 && d > R - 3 && lastInside !== V.id) { const why = V.entry(); if (why) { const k = (R + 1) / d; pos.x = V.x + (pos.x - V.x) * k; pos.z = V.z + (pos.z - V.z) * k; say(`${V.guardName}: "${why}"`); } else if (!L.liked['enter_' + V.id]) { L.liked['enter_' + V.id] = 1; say(`${V.guardName}: "${V.welcome}"`); } }
  }
  const vi = villageAt(pos); lastInside = vi ? vi.id : null;
  const night = L.hour < 6 || L.hour > 19.5; for (const l of VLIGHTS) l.intensity = night ? 2.2 : .3;
}

// ---- horses and the stable ----
let riding = false, horse = null, rideDist = 0, wobT = 0;
const STABLE = { x: 21, z: -10 };
{ const g = new THREE.Group(); g.position.set(STABLE.x, 0, STABLE.z); scene.add(g);
  for (let i = 0; i <= 6; i++) for (const z of [-3, 3]) mesh(new THREE.CylinderGeometry(.06, .07, 1.2, 6), MAT.darkwood, -3 + i, .6, z, g);
  for (let i = 0; i <= 6; i++) mesh(new THREE.CylinderGeometry(.06, .07, 1.2, 6), MAT.darkwood, 3, .6, -3 + i, g);
  for (const y of [.5, 1.0]) { for (const z of [-3, 3]) mesh(boxG(6.1, .07, .05), MAT.wood, 0, y, z, g); mesh(boxG(.05, .07, 6.1), MAT.wood, 3, y, 0, g); }
  mesh(rbox(1.6, .4, .5, .05), MAT.wood, 2.2, .3, 0, g); mesh(boxG(1.5, .05, .4), std({ color: 0x2a4a5a, roughness: .1 }), 2.2, .48, 0, g, false);
  for (const [x, z] of [[-2, -2.2], [-1.2, -2.3]]) { const hb = mesh(new THREE.CylinderGeometry(.45, .45, .9, 14), std({ color: 0xd8b860, roughness: 1 }), x, .45, z, g); hb.rotation.x = Math.PI / 2; }
  const st = signTex(384, 128, (c, w, h) => { woodBg(c, w, h); carved(c, 'STABLE', w / 2, 52, 44); carved(c, 'horses 150 coins · level 5+', w / 2, 100, 22, '#ffe7b0'); });
  const sp = new THREE.Group(); sp.position.set(-3.4, 0, 3.4); sp.rotation.y = -Math.PI / 2; g.add(sp); mesh(new THREE.CylinderGeometry(.05, .06, 1.7, 8), MAT.darkwood, 0, .85, 0, sp); signBoard(1.1, .37, st, 0, 1.5, .06, 0, sp);
  for (const [x, z, w, d] of [[STABLE.x, STABLE.z - 3, 6.2, .2], [STABLE.x, STABLE.z + 3, 6.2, .2], [STABLE.x + 3, STABLE.z, .2, 6.2]]) addCol(x, z, w, d, 1.2);
  hint(new THREE.Vector3(STABLE.x - 3.6, 0, STABLE.z), 2.2, () => L.horse ? `Stable: ${L.horse} is yours. ${L.herd.length} horses here; foals are born about once a year.` : L.level < 5 ? 'Stable: horses for sale (you need level 5 to ride)' : `E: Buy a grown horse (150 coins, you have ${L.coins})`,
    () => { if (L.horse) return; if (L.level < 5) { toast('The stablemaster shakes his head. "Come back at level 5. You would fall off."'); return; } if (L.coins < 150) { toast('Not enough coins.'); return; } const h = L.herd.find(h => horseAge(h) >= 3 && h.sex !== 'stallion') || L.herd.find(h => horseAge(h) >= 3); if (!h) { toast('No grown horse is for sale right now.'); return; }
      L.coins -= 150; L.horse = h.name; L.horsePos = [STABLE.x - 4.5, STABLE.z + 1]; placeHorse(); syncHerd(); toast(`You buy ${h.name}, a ${Math.floor(horseAge(h))}-year-old ${h.sex}. Walk up to them and tap Ride. Your first rides will be shaky.`); }); }
// horses age like real ones: a foal stands about 60% of adult height and is fully grown at about 4 years; a mare carries a foal for about 11 months
const horseAge = h => L.age - h.born, horseSize = h => .6 + .4 * Math.min(1, Math.max(0, horseAge(h)) / 4);
const HORSE_H = 2.0; // nose-to-hoof height of a grown riding horse; withers about 1.55 m
let herdVis = [], horseGLTF = null, breedT = 0;
function syncHerd() { if (!horseGLTF || !L) return;
  for (const v of herdVis) scene.remove(v.g); herdVis = [];
  L.herd.forEach((h, i) => { if (h.name === L.horse) return; const m = horseGLTF.scene.clone(); const g = new THREE.Group(); g.add(m); scene.add(g);
    const mixer = new THREE.AnimationMixer(m); const act = mixer.clipAction(horseGLTF.animations[0]); act.play(); mixer.update(i * .17);
    const a = i * 2.1; g.position.set(STABLE.x + Math.cos(a) * 1.6 - .3, 0, STABLE.z + Math.sin(a) * 1.8); g.rotation.y = a * 1.7; g.scale.setScalar(horseSize(h));
    herdVis.push({ g, mixer, h, goal: g.position.clone(), wait: rnd() * 6 }); }); }
function updateHerd(dt) {
  for (const v of herdVis) { v.g.scale.setScalar(horseSize(v.h)); v.wait -= dt;
    if (v.wait <= 0) { v.goal.set(STABLE.x - 2.4 + rnd() * 4.8, 0, STABLE.z - 2.3 + rnd() * 4.6); v.wait = 6 + rnd() * 10; }
    const to = v.goal.clone().sub(v.g.position); to.y = 0; const d = to.length();
    if (d > .2) { to.normalize(); v.g.position.addScaledVector(to, .7 * dt); v.g.rotation.y = Math.atan2(to.x, to.z); v.mixer.update(dt * .45); } }
  // breeding: with a grown mare and stallion in the herd, a foal is born about once a game year
  breedT += dt; if (breedT > 5) { breedT = 0; const mare = L.herd.find(h => h.sex === 'mare' && horseAge(h) >= 4), stal = L.herd.find(h => h.sex === 'stallion' && horseAge(h) >= 4);
    const last = Math.max(...L.herd.map(h => h.born)); if (mare && stal && L.herd.length < 7 && L.age - last > 1) { const names = ['Sorrel', 'Dapple', 'Wren', 'Thistle', 'Ember', 'Moss', 'Rook', 'Fennel'];
      L.herd.push({ name: names[L.herd.length % names.length], sex: 'foal', born: L.age }); syncHerd(); toast(`A foal was born at the stable to ${mare.name} and ${stal.name}.`); } }
  for (const h of L.herd) if (h.sex === 'foal' && horseAge(h) >= 3) h.sex = rnd() < .5 ? 'mare' : 'stallion';
}
// ---- wild animals: each kind lives where it would in nature ----
// storks and flamingos follow the river and the lake shore, parrots flit through the forest canopy,
// a wild horse herd grazes the open plain east of the river and bolts when you come close.
const birds = [], wildHorses = [];
async function loadWildlife() {
  const A = window.NINEFOLD_ASSETS || {};
  const kinds = [{ key: 'stork', span: 2.0, n: 4, alt: [7, 14], speed: 6, path: 'river' }, { key: 'flamingo', span: 1.5, n: 5, alt: [3, 6], speed: 5, path: 'lake' }, { key: 'parrot', span: .9, n: 6, alt: [5, 9], speed: 7, path: 'forest' }];
  for (const K of kinds) { try { const gltf = await loader.loadAsync(A[K.key] || `assets/${K.key}.glb`); const box = new THREE.Box3().setFromObject(gltf.scene), k = K.span / Math.max(box.max.x - box.min.x, box.max.z - box.min.z);
    for (let i = 0; i < K.n; i++) { const m = gltf.scene.clone(); m.scale.setScalar(k); m.traverse(o => { if (o.isMesh) o.castShadow = true; }); const g = new THREE.Group(); g.add(m); scene.add(g);
      const mixer = new THREE.AnimationMixer(m); const act = mixer.clipAction(gltf.animations[0]); act.play(); act.time = rnd() * 1.2; act.timeScale = .8 + rnd() * .4;
      birds.push({ g, mixer, K, ph: rnd() * 6.3, off: (rnd() - .5) * 8, alt: K.alt[0] + rnd() * (K.alt[1] - K.alt[0]), spd: K.speed * (.85 + rnd() * .3) }); } } catch (e) { console.warn(K.key, e); } }
  if (horseGLTF) for (let i = 0; i < 6; i++) { const m = horseGLTF.scene.clone(); const g = new THREE.Group(); g.add(m); scene.add(g); const mixer = new THREE.AnimationMixer(m); mixer.clipAction(horseGLTF.animations[0]).play(); mixer.update(i * .2);
    const foal = i >= 4, x = 112 + rnd() * 20, z = 4 + rnd() * 18; g.position.set(x, groundY(x, z), z); g.scale.setScalar(foal ? .65 : 1); wildHorses.push({ g, mixer, goal: g.position.clone(), wait: rnd() * 8, flee: 0 }); }
}
const birdCurve = { river: new THREE.CatmullRomCurve3(RIVER.map(p => new THREE.Vector3(p.x, 0, p.y))) };
function updateWildlife(dt, t) {
  if (pos.x > 350 || pos.x < -350) return;
  for (const b of birds) { if ((b.K.key === 'stork' || b.K.key === 'flamingo') && CLIM && CLIM.migrantsAway) { b.g.visible = false; continue; } else if (b.dead <= 0) b.g.visible = true;
    if (b.dead > 0) { b.dead -= dt; const gy = groundY(b.g.position.x, b.g.position.z) + .15; if (b.g.position.y > gy) { b.g.position.y = Math.max(gy, b.g.position.y - dt * 10); b.g.rotation.z += dt * 5; } else if (b.dead < 50) b.g.visible = false; if (b.dead <= 0) { b.g.visible = true; b.g.rotation.z = 0; } continue; }
    b.ph += dt * b.spd / 120; let x, z;
    if (b.K.path === 'river') { const u = (Math.sin(b.ph) + 1) / 2, c = birdCurve.river.getPointAt(u); x = c.x + b.off; z = c.z + b.off * .5; }
    else if (b.K.path === 'lake') { const a = b.ph * 2.5; x = 70 + Math.cos(a) * (14 + b.off); z = 60 + Math.sin(a) * (12 + b.off); }
    else { const a = b.ph * 3; x = -30 + Math.cos(a) * 45 + b.off * 3; z = 80 + Math.sin(a * 1.3) * 30; }
    const y = groundY(x, z) + b.alt + Math.sin(t * .7 + b.off) * 1.2, np = new THREE.Vector3(x, y, z), dir = np.clone().sub(b.g.position);
    if (dir.lengthSq() > 1e-6) b.g.rotation.y = Math.atan2(dir.x, dir.z); b.g.position.copy(np); if (b.g.position.distanceTo(pos) < 120) b.mixer.update(dt); }
  for (const h of wildHorses) { const dp = h.g.position.distanceTo(pos); if (dp < 12 && !riding) h.flee = 4; h.flee -= dt; h.wait -= dt;
    let goal = h.goal, sp = .9; if (h.flee > 0) { goal = h.g.position.clone().add(h.g.position.clone().sub(pos).setY(0).normalize().multiplyScalar(10)); sp = 9; }
    else if (h.wait <= 0) { h.goal.set(108 + rnd() * 30, 0, rnd() * 26); h.wait = 8 + rnd() * 12; }
    goal.x = Math.min(145, Math.max(95, goal.x)); goal.z = Math.min(30, Math.max(-12, goal.z)); if (riverDist(goal.x, goal.z) < 7) goal.z -= 8;
    const to = goal.clone().sub(h.g.position); to.y = 0; const d = to.length();
    if (d > .4) { to.normalize(); h.g.position.addScaledVector(to, sp * dt); h.g.rotation.y = Math.atan2(to.x, to.z); if (dp < 90) h.mixer.update(dt * (sp > 3 ? 1.3 : .4)); }
    h.g.position.y = groundY(h.g.position.x, h.g.position.z); }
}
async function loadHorse() {
  try { const gltf = await loader.loadAsync((window.NINEFOLD_ASSETS || {}).horse || 'assets/horse.glb'); const m = gltf.scene; const box = new THREE.Box3().setFromObject(m); const k = HORSE_H / (box.max.y - box.min.y); m.scale.setScalar(k); m.position.y = -box.min.y * k;
    m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); const g = new THREE.Group(); g.add(m); scene.add(g); g.visible = false;
    const mixer = new THREE.AnimationMixer(m); const act = mixer.clipAction(gltf.animations[0]); act.play(); mixer.update(.3);
    horseGLTF = gltf; horse = { g, m, mixer, act }; syncHerd(); loadWildlife(); horse.it = { pos: g.position, range: 2.2, prompt: () => riding ? '' : 'E: Ride your horse', use: mount }; interactables.push(horse.it); placeHorse(); } catch (e) { console.warn('horse', e); }
}
const horseSeat = () => 1.62 * (L && L.horse ? horseSize(L.herd.find(h => h.name === L.horse) || { born: -99 }) : 1);
const rideSpeed = () => 1.9 + Math.min(1, skill('riding') / 40) * 1.2;
const RUSTY = new THREE.Vector3(-3.6, 0, 38.6); let rustyMesh;
{ rustyMesh = makeWeapon('rusty_sword'); rustyMesh.position.set(RUSTY.x, groundY(RUSTY.x, RUSTY.z) + .62, RUSTY.z); rustyMesh.rotation.set(Math.PI + .15, .4, .1); scene.add(rustyMesh);
  const it = { pos: RUSTY, range: 1.6, prompt: () => L.found.rusty ? '' : 'E: Pull the rusty sword out of the ground', use: () => { if (L.found.rusty) return; L.found.rusty = 1; L.weapons.push('rusty_sword'); rustyMesh.visible = false; if (!L.weapon) equipWeapon('rusty_sword'); toast('You pull an old, rusty sword out of the earth. Someone lost it long ago.'); } }; interactables.push(it); }
function placeHorse() {
  if (L) { rustyMesh.visible = !L.found.rusty; syncFolk(); showHomeMark(); for (const n of npcs) { n.dead = L.dead.includes(n.name) || L.passed.includes(n.key) ? 1 : 0; n.hp = n.max; n.g.visible = !n.dead; } drawPoster(); }
  if (!horse || !L) return; horse.g.visible = !!L.horse; horse.it.range = L.horse ? 2.2 : 0;
  const [x, z] = L.horsePos || [STABLE.x, STABLE.z]; horse.g.position.set(x, groundY(x, z), z); const mh = L.herd.find(h => h.name === L.horse); horse.g.scale.setScalar(mh ? horseSize(mh) : 1); syncHerd();
}
function mount() { if (!L.horse || riding) return; if (L.level < 5) { toast('You need level 5 to ride.'); return; } const mh = L.herd.find(h => h.name === L.horse); if (mh && horseAge(mh) < 3) { toast(`${mh.name} is too young to carry a rider.`); return; } setPose('stand'); riding = true; pos.copy(horse.g.position); yaw = horse.g.rotation.y;
  toast(skill('riding') < 5 ? 'You climb on clumsily. Hold on tight: practice makes it steadier.' : 'You swing into the saddle.'); }
function dismount() { if (!riding) return; riding = false; L.horsePos = [pos.x, pos.z]; const sx = Math.cos(player.rotation.y), sz = -Math.sin(player.rotation.y); if (!blocked(pos.x + sx, pos.z + sz, .22, pos.y)) { pos.x += sx; pos.z += sz; } if (pv) pv.holder.rotation.z = 0; }
function updateRiding(dt, t) {
  if (!horse) return;
  if (!riding) { horse.mixer.update(0); return; }
  if (pos.x > 350 || pos.x < -350) { dismount(); return; }
  const moving = pv && pv.st.walk > .5, run = pv && pv.st.run;
  horse.g.position.copy(pos); horse.g.rotation.y = player.rotation.y; horse.mixer.update(moving ? dt * (run ? 1.6 : 1) : 0);
  if (moving) { rideDist += dt; if (rideDist > 2) { rideDist = 0; practice('riding', 1.5); } }
  const shaky = Math.max(0, 1 - skill('riding') / 15); if (pv) pv.holder.rotation.z = Math.sin(t * 7) * .09 * shaky * (moving ? 1 : .3);
  if (moving && run && rnd() < dt * .12 * shaky) { dismount(); damage(4, 'falling off a horse'); toast('You lose your balance and fall off the horse! (Riding gets steadier with practice.)'); }
}

// ================= PLAYER PHYSICS & POSE =================
const pos = new THREE.Vector3(), vel = new THREE.Vector3();
let yaw = Math.PI, pitch = .2, dist = 4.2, jumps = 0, pose = 'stand'; const mvel = new THREE.Vector3(), macc = new THREE.Vector3(); let mspeed = 0;
function setPose(p, at) { pose = p; if (at) pos.copy(at); if (p !== 'sit') meditating = false; }
// people are solid too: you can't walk through a villager, you have to go around them
function bumpsPerson(x, z) { if (riding) return false; for (const n of npcs) { if (n.dead > 0 || !n.g.visible) continue; const p = n.g.position, d = Math.hypot(x - p.x, z - p.z); if (d < .4 && d < Math.hypot(pos.x - p.x, pos.z - p.z)) return true; } return false; }
function blocked(x, z, r, y) {
  if (x > 600) return inRealm(x, z) ? null : WALL;
  if (x > 350) return inWarren(x, z) ? null : WALL;
  if (x < -350) { const R = roomAt(x, z); if (!R || Math.abs(x - R.x) > R.w / 2 - .3 || Math.abs(z - R.z) > R.d / 2 - .3) return WALL; }
  for (const c of colliders) { if (c.off || c.step) continue; if (y >= c.y1 - (c.plat ? .4 : .05)) continue; if (c.y0 !== undefined && y + 1.1 < c.y0) continue; if (x + r > c.x0 && x - r < c.x1 && z + r > c.z0 && z - r < c.z1) return c; }
  return null;
}
function floorAt(x, z, r, y) {
  let g = groundY(x, z);
  if (x > HOME.x - 4.6 && x < HOME.x + 4.6 && z > HOME.z - 4.1 && z < HOME.z + 4.1) g = Math.max(g, .31);
  for (const c of colliders) { if (c.off || (c.y1 > 1.2 && !c.plat)) continue; if (x + r > c.x0 && x - r < c.x1 && z + r > c.z0 && z - r < c.z1 && y >= c.y1 - (c.plat ? .45 : .35)) g = Math.max(g, c.y1); }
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
  if (anyOverlay()) { if (k === 'l' && lightOpen) toggleLight(); if (k === 'i' && panel) closePanel(); return; }
  if (k === 'v') toggleCam(); if (k === 'i') openBag(); if (k === 'e') useNearest(); if (k === 't') toggleTorch(); if (k === 'l') toggleLight();
  if (phase === 'play' && !anyOverlay()) { if (k === 'c') setStance('crouch'); if (k === 'z') setStance('prone'); if (k === 'x') setStance('kneel'); if (k === 'f') dodgeRoll(); if (k === 'g') climbBtn(); if (k === 'k') castSpell(); if (/^[1-4]$/.test(k)) slotPress(+k - 1); }
  if (k === 'r' && riding) dismount(); else if (k === 'r' && pose !== 'stand') setPose('stand', pose === 'lie' ? new THREE.Vector3(HOME.x + 1.6, .31, HOME.z - 2.2) : null);
  if (k === ' ') { e.preventDefault(); jump(); }
  if (k === 'q') familySkill();
  if (k === 'b') toggleForm();
  if (k === 'm') meditateBtn();
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
// ---- game controller (Bluetooth or USB): standard layout, works with Xbox, PlayStation and most others ----
// left stick move · right stick camera · A/Cross jump · X/Square attack · B/Circle use, talk, close · Y/Triangle bag
// left stick press or LT run · RT attack · LB family technique · RB meditate · View/Share switch camera · Menu/Options pause · D-pad up torch
const pad = { move: { x: 0, y: 0 }, run: false, prev: [], seen: false };
addEventListener('gamepadconnected', e => { pad.seen = true; toast(`Controller connected: ${e.gamepad.id.split('(')[0].trim() || 'gamepad'}. Left stick moves, A jumps, X attacks, B uses.`); });
addEventListener('gamepaddisconnected', () => { pad.move.x = pad.move.y = 0; pad.run = false; toast('Controller disconnected.'); });
function pollPad(dt) {
  const gp = navigator.getGamepads ? [...navigator.getGamepads()].find(g => g && g.connected) : null; if (!gp) return;
  const dz = v => Math.abs(v) < .18 ? 0 : (v - Math.sign(v) * .18) / .82, ax = gp.axes;
  pad.move.x = dz(ax[0] || 0); pad.move.y = -dz(ax[1] || 0);
  const lx = dz(ax[2] || 0), ly = dz(ax[3] || 0);
  if (phase === 'play' && !anyOverlay()) { yaw -= lx * 2.6 * SENS * dt; pitch = Math.max(fp ? -1.3 : -.85, Math.min(1.3, pitch + ly * 1.8 * SENS * dt)); }
  const b = gp.buttons.map(x => x.pressed || x.value > .5), down = i => b[i] && !pad.prev[i]; pad.run = !!(b[10] || b[6]);
  if (phase === 'play') {
    if (down(9)) escapeKey();
    else if (anyOverlay()) { if (down(1)) { if (panel) closePanel(); else if (dialog) closeDialog(); else if (lightOpen) toggleLight(); }
      if (dialog && (down(12) || down(13) || down(0))) { const bs = [...document.querySelectorAll('#dialog .opts button')]; if (bs.length) { pad.sel = ((pad.sel ?? -1) + (down(13) ? 1 : down(12) ? -1 : 0) + bs.length) % bs.length; bs.forEach((x, i) => x.style.outline = i === pad.sel ? '2px solid #f1c86a' : ''); if (down(0) && bs[pad.sel]) { bs[pad.sel].click(); pad.sel = -1; } } } }
    else { if (down(0)) jump(); if (down(2) || down(7)) attack(); if (down(1)) useNearest(); if (down(3)) openBag(); if (down(4)) familySkill(); if (down(5)) meditateBtn(); if (down(8)) toggleCam(); if (down(12)) toggleTorch(); if (down(11) && riding) dismount(); }
  }
  pad.prev = b;
}
const cv = renderer.domElement;
let lastTouch = 0; addEventListener('touchstart', () => { lastTouch = performance.now(); }, { capture: true, passive: true }); addEventListener('pointerdown', e => { if (e.pointerType === 'touch') lastTouch = performance.now(); }, true);
cv.addEventListener('mousedown', e => {
  if (performance.now() - lastTouch < 1500 || (e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents)) return; // a finger on the screen moves the camera; only the Attack button attacks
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
  yaw -= dx * .004 * SENS; pitch = Math.max(fp ? -1.3 : -.85, Math.min(1.3, pitch + dy * .004 * SENS));
});
cv.addEventListener('wheel', e => { dist = Math.max(1.4, Math.min(12, dist + Math.sign(e.deltaY) * .5)); localStorage.setItem('ninefold.camdist', dist); const sl = $('camd'); if (sl) { sl.value = dist; $('camdV').textContent = dist.toFixed(1) + ' m'; } }, { passive: true });
{ const st = $('stick'), knob = st.querySelector('i'); let id = null, cx = 0, cy = 0;
  st.addEventListener('pointerdown', e => { id = e.pointerId; const r = st.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; st.setPointerCapture(id); });
  st.addEventListener('pointermove', e => { if (e.pointerId !== id) return; let dx = e.clientX - cx, dy = e.clientY - cy; const m = Math.hypot(dx, dy); if (m > 50) { dx *= 50 / m; dy *= 50 / m; }
    knob.style.transform = `translate(${dx}px,${dy}px)`; touchMove.x = dx / 50; touchMove.y = -dy / 50; });
  const end = () => { id = null; knob.style.transform = ''; touchMove.x = touchMove.y = 0; };
  st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  let lid = null, lx = 0, ly = 0;
  cv.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') return; lid = e.pointerId; lx = e.clientX; ly = e.clientY; });
  cv.addEventListener('pointermove', e => { if (e.pointerId !== lid) return; yaw -= (e.clientX - lx) * .007 * SENS; pitch = Math.max(fp ? -1.3 : -.85, Math.min(1.3, pitch + (e.clientY - ly) * .007 * SENS)); lx = e.clientX; ly = e.clientY; });
  cv.addEventListener('pointerup', e => { if (e.pointerId === lid) lid = null; });
  $('artbar').addEventListener('pointerdown', e => { e.preventDefault(); const k = e.target.dataset.k; if (!k || phase !== 'play' || anyOverlay()) return; slotPress(+k[1] - 1); });
  $('touch').addEventListener('pointerdown', e => { e.preventDefault(); const k = e.target.dataset.k; if (!k || phase !== 'play' || anyOverlay()) return;
    if (k === 'e') useNearest(); if (k === 'bag') openBag(); if (k === 'med') meditateBtn(); if (k === 'jump') jump(); if (k === 'atk') attack(); if (k === 'v') toggleCam(); if (k === 'l') toggleLight(); if (k === 'form') toggleForm();
    if (k === 'crouch') setStance('crouch'); if (k === 'prone') setStance('prone'); if (k === 'kneel') setStance('kneel'); if (k === 'climb') climbBtn(); if (k === 'roll') dodgeRoll(); if (k === 'spell') castSpell();
    if (k === 'run') { touchRun = !touchRun; e.target.classList.toggle('on', touchRun); }
    if (k === 'listen') { LISTEN.on = true; e.target.classList.add('on'); } });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $('touch').addEventListener(ev, e => { if (e.target.dataset && e.target.dataset.k === 'listen') { LISTEN.on = false; e.target.classList.remove('on'); } });
  addEventListener('keydown', e => { if (e.target.tagName !== 'INPUT' && (e.key === 'h' || e.key === 'H') && phase === 'play' && !anyOverlay()) LISTEN.on = true; }); addEventListener('keyup', e => { if (e.key === 'h' || e.key === 'H') LISTEN.on = false; });
}

// ================= MOVEMENT ACTIONS: crouch, lie prone, kneel, dodge roll, climb =================
// Studied from how action games handle them (our own versions): crouching halves your speed and your noise, so beasts notice you
// at half the range; lying prone lets you crawl and hide in grass; a dodge roll while running gives a short moment where blows miss
// (invulnerability frames) for a chunk of stamina; climbing uses stamina like a real grip: you can scale tree trunks and pull
// yourself up onto walls, rocks and crates, and you slip if your energy runs out.
let stance = 'stand', rollT = 0, CLIMBING = null, PERCH = null, MANTLE = null;
const STANCE_SPEED = { stand: 1, crouch: .45, prone: .2, kneel: .45 }; // kneeling: any step stands you up
function setStance(s2) { if (riding || (FORM && FORM.beast.fly) || CLIMBING) return; if (pose !== 'stand') setPose('stand'); stance = stance === s2 ? 'stand' : s2;
  toast({ stand: 'You stand up.', crouch: 'You crouch low. Slower, but much harder to notice.', prone: 'You lie flat. Crawl slowly; beasts barely see you in the grass.', kneel: 'You kneel on one knee.' }[stance]); updateMoveBtns(); }
function dodgeRoll() { if (L && artCombo('roll')) return; if (riding || CLIMBING || rollT > 0 || (FORM && FORM.beast.fly)) return; if (L.energy < 12) { toast('Too tired to roll.'); return; }
  if (stance !== 'stand') { stance = 'stand'; updateMoveBtns(); } if (pose !== 'stand') setPose('stand');
  L.energy -= 12; rollT = .6; const f = Math.hypot(mvel.x, mvel.z) > .5 ? Math.atan2(mvel.x, mvel.z) : player.rotation.y; const sp = Math.max(5.5, Math.hypot(mvel.x, mvel.z) * 1.15); mvel.set(Math.sin(f) * sp, 0, Math.cos(f) * sp); player.rotation.y = f; practice('evasion', 1.5); }
const rolling = () => rollT > .1; // the middle of the roll: blows pass over you
function climbTarget() { // a tree trunk within reach, or a ledge/object in front of you no taller than 2.6 m above your feet
  let best = null, bd = 1.5; for (const c of TREE_COLS) { if (c.off || !c.tree || c.tree.dead) continue; const cx = (c.x0 + c.x1) / 2, cz = (c.z0 + c.z1) / 2, d = Math.hypot(pos.x - cx, pos.z - cz) - (c.x1 - c.x0) / 2; if (d < bd) { bd = d; best = c; } }
  if (best) return { tree: best };
  const f = player.rotation.y, ax = pos.x + Math.sin(f) * .7, az = pos.z + Math.cos(f) * .7;
  for (const c of colliders) { if (c.off || c.tree || c.step) continue; if (ax > c.x0 - .2 && ax < c.x1 + .2 && az > c.z0 - .2 && az < c.z1 + .2 && c.y1 > pos.y + .35 && c.y1 <= pos.y + 2.6 && (c.x1 - c.x0) > .25 && (c.z1 - c.z0) > .25) return { ledge: c, ax, az }; }
  return null; }
function climbBtn() { if (CLIMBING) { CLIMBING = null; vel.y = 0; toast('You let go and drop down.'); return; } if (riding || (FORM && FORM.beast.fly)) return;
  const T = climbTarget(); if (!T) { toast('Nothing to climb here. Face a tree trunk, a wall, a rock or a crate.'); return; }
  if (L.energy < 5) { toast('Too tired to climb.'); return; } stance = 'stand'; if (pose !== 'stand') setPose('stand');
  if (T.tree) { const c = T.tree, cx = (c.x0 + c.x1) / 2, cz = (c.z0 + c.z1) / 2, w = c.x1 - c.x0, ang = Math.atan2(pos.x - cx, pos.z - cz), base = groundY(cx, cz);
    CLIMBING = { c, cx, cz, r: w / 2 + .28, ang, base, top: base + Math.max(3, Math.min(9, 2.5 + w * 7)) }; toast('You grab the trunk. Push forward to climb, back to go down, Jump to let go.'); }
  else { const c = T.ledge, y = c.y1, tx = Math.max(c.x0 + .15, Math.min(c.x1 - .15, T.ax)), tz = Math.max(c.z0 + .15, Math.min(c.z1 - .15, T.az));
    MANTLE = { t: 0, from: pos.clone(), to: new THREE.Vector3(tx, y, tz), c }; L.energy -= 4; practice('evasion', .5); }
  updateMoveBtns(); }
// called every frame from update(): returns true when climbing or mantling took over movement this frame
function moveActions(dt, mx, mz) {
  rollT = Math.max(0, rollT - dt);
  if (PERCH && (pos.x < PERCH.x0 - .1 || pos.x > PERCH.x1 + .1 || pos.z < PERCH.z0 - .1 || pos.z > PERCH.z1 + .1 || pos.y < PERCH.y1 - .6)) PERCH = null;
  if (MANTLE) { const M = MANTLE; M.t += dt / .7; const k = Math.min(1, M.t); pos.x = M.from.x + (M.to.x - M.from.x) * Math.max(0, (k - .45) / .55); pos.z = M.from.z + (M.to.z - M.from.z) * Math.max(0, (k - .45) / .55); pos.y = M.from.y + (M.to.y - M.from.y) * Math.min(1, k / .55); mvel.set(0, 0, 0); vel.y = 0;
    if (k >= 1) { PERCH = M.c; MANTLE = null; updateMoveBtns(); } return true; }
  if (CLIMBING && Math.hypot(pos.x - CLIMBING.cx, pos.z - CLIMBING.cz) > CLIMBING.r + 1.5) { CLIMBING = null; updateMoveBtns(); } // moved away (a door, a fall): let go
  if (CLIMBING) { const C = CLIMBING; mvel.set(0, 0, 0); vel.y = 0;
    if (C.c.off || (C.c.tree && C.c.tree.dead)) { CLIMBING = null; updateMoveBtns(); return false; }
    const up = mz > .2 ? 1 : mz < -.2 ? -1 : 0, at = pos.y >= C.top - .02;
    if (up > 0 && !at) { pos.y = Math.min(C.top, pos.y + 1.1 * dt * (1 + skill('evasion') / 100)); L.energy = Math.max(0, L.energy - dt * 3); C.moving = true; }
    else if (up < 0) { pos.y = Math.max(C.base, pos.y - 1.6 * dt); C.moving = true; if (pos.y <= C.base + .01) { CLIMBING = null; updateMoveBtns(); return false; } }
    else { C.moving = false; if (!at) L.energy = Math.max(0, L.energy - dt * .8); }
    if (mx) C.ang += -mx * dt * 1.2 / C.r; // shuffle round the trunk
    if (L.energy <= 0) { CLIMBING = null; toast('Your grip gives out and you fall!'); updateMoveBtns(); return false; }
    if (at && !C.told) { C.told = true; toast('You reach the first branches. You can see far from up here. Jump or press Climb to drop.'); practice('evasion', 1); }
    pos.x = C.cx + Math.sin(C.ang) * C.r; pos.z = C.cz + Math.cos(C.ang) * C.r; player.rotation.y = C.ang + Math.PI; return true; }
  return false; }
function updateMoveBtns() { const set = (k, on) => { const b = document.querySelector(`#touch [data-k="${k}"]`); if (b) b.classList.toggle('on', on); };
  set('crouch', stance === 'crouch'); set('prone', stance === 'prone'); set('kneel', stance === 'kneel'); set('climb', !!CLIMBING); }
function jump() { pressed('jump'); if (CLIMBING) { CLIMBING = null; vel.y = 1.5; updateMoveBtns(); return; } if (stance !== 'stand') { stance = 'stand'; updateMoveBtns(); return; } if (FORM && FORM.beast.fly) { FORM.altT = Math.min(70, FORM.altT + 8); return; } if (pose !== 'stand') { setPose('stand', pose === 'lie' ? new THREE.Vector3(HOME.x + 1.6, .31, HOME.z - 2.2) : null); return; } const maxJ = realmIdx(L.level) >= 2 ? 2 : 1; if (jumps < maxJ) { vel.y = Math.sqrt(2 * 9.81 * (1.0 + L.level * .02)); jumps++; } }
function toggleCam() { fp = !fp; if (!fp && document.pointerLockElement) document.exitPointerLock(); $('cross').style.display = fp ? 'block' : 'none'; toast(fp ? 'First-person view' : 'Third-person view'); }
function toggleTorch() { torchOn = !torchOn; $('lpTorch').classList.toggle('on', torchOn); }
let lightOpen = false;
let SENS = +(localStorage.getItem('ninefold.sens') || 1);
function toggleLight() { lightOpen = !lightOpen; $('lightp').style.display = lightOpen ? 'block' : 'none'; if (lightOpen) syncLightPanel(); }
function nearest() { let best = null, bd = 1e9; for (const it of interactables) { if (it.range <= 0) continue; const d = Math.hypot(it.pos.x - pos.x, it.pos.z - pos.z); if (d < it.range && d < bd) { best = it; bd = d; } } return best; }
// action buttons: whatever you can do here appears as a button you tap (you can keep walking while you tap)
function nearby(max = 3) { const out = []; for (const it of interactables) { if (it.range <= 0) continue; const d = Math.hypot(it.pos.x - pos.x, it.pos.z - pos.z); if (d < it.range) { const p = it.prompt(); if (p) out.push({ it, d, p }); } } return out.sort((a, b) => a.d - b.d).slice(0, max); }
const actLabel = p => p.replace(/^(E or R|E|R|M)\s*:\s*/, '');
let actsKey = '', actsList = [];
function updateActs() { const box = $('acts'); let list = [];
  if (phase === 'play' && !anyOverlay()) { if (riding) list = [{ label: 'Get off the horse', use: dismount }]; else if (FORM && FORM.beast.fly && FORM.altT > 2.5) list = [{ label: FORM.altT > 12 ? 'Fly lower' : 'Land', use: () => { FORM.altT = FORM.altT > 12 ? FORM.altT - 10 : 0; } }]; else { list = nearby().map(o => ({ label: actLabel(o.p), use: o.it.use })); if (pose !== 'stand' && !meditating) list.push({ label: 'Get up', use: jump }); if (drawn && L.weapon) list.push({ label: `Put the ${WEAPONS[L.weapon].kind} away`, use: () => sheathe() }); } }
  const key = list.map(o => o.label).join('|'); actsList = list; if (key === actsKey) return; actsKey = key; box.innerHTML = '';
  const kb = !matchMedia('(pointer:coarse)').matches;
  list.forEach((o, i) => { const b = document.createElement('button'); if (kb && i === 0) { const k = document.createElement('kbd'); k.textContent = 'E'; b.appendChild(k); } b.appendChild(document.createTextNode(o.label));
    b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); const a = actsList[i]; if (a && phase === 'play' && !anyOverlay()) { if (drawn && !/Put|Draw/.test(a.label)) sheathe(true); a.use(); } actsKey = ''; }); box.appendChild(b); }); }
function useNearest() { if (riding) { dismount(); return; } const it = nearest(); if (it) { if (drawn) sheathe(true); reachFor(it); it.use(); } }
// reach for what you use: turn toward it, then the hand goes out to it (low for things on the ground, at handle height for doors)
function reachFor(it) { if (!pv || !it.pos || pose !== 'stand' || FORM) return; const pr = (it.prompt && it.prompt()) || ''; if (/Talk|asleep|Sit|Lie|Sleep|Meditat/i.test(pr)) return;
  const dx = it.pos.x - pos.x, dz = it.pos.z - pos.z; if (Math.hypot(dx, dz) > .2) player.rotation.y = Math.atan2(dx, dz);
  const H = heightOf(L), rel = (it.pos.y || 0) - pos.y; pv.st.reachUp = /door|Knock|Open|Unlock|Enter|Go outside|Go in/i.test(pr) ? .1 : rel < .5 ? -.75 : Math.max(-.6, Math.min(.9, (rel - H * .7) / H * 2)); pv.st.reachT = .7; pv.st.reachLow = pv.st.reachUp < -.5; }
let atkCd = 0, swing = 0; const bolts = [];
let aimVillager = null;
function attack() {
  if (!L) return; if (!FORM && !anyOverlay() && artCombo('atk')) return;
  const near = nearest(); if (near && near.prompt().includes('dummy')) { near.use(); return; }
  if (L.energy < 2) { toast('Too tired to fight.'); return; }
  if (FORM) { beastAttack(); return; }
  if (atkCd > 0) return; const W = WEAPONS[L.weapon]; if (W && !drawn && W.kind !== 'fist') { drawWeapon(); atkCd = .25; } drawT = 8;
  atkCd = Math.max(atkCd, W && W.kind === 'bow' ? .8 : W && W.kind === 'spear' ? .6 : .5); swing = .3; L.energy -= 1.5;
  const R = RACES[L.race], C = CLASSES[L.cls];
  let power = C.magic ? R.mag : R.phy; if (C.name === 'Elementalist' && R.name === 'Spiritborn') power *= 1.5;
  if (L.race === 2 && BLOODLINES[L.beast]) power *= .7 + .3 * BLOODLINES[L.beast].mult; // the blood shows even in human shape
  // any class may use any weapon (Samba): a mage holding a sword swings it; magic needs a focus in hand (staff, wand, crystal, mirror) to be strong
  const caster = C.magic && (!W || FOCUS_KINDS.includes(W.kind)); if (C.magic && !caster) power = R.phy;
  const WP = W ? weaponPower(L.weapon) : null, match = W && suits(L.cls, W.kind), wmul = caster ? focusMul() : W ? WP.pow * (match ? 1 : .85) : (C.name === 'Martial Artist' ? .8 : .45);
  const skn = caster ? 'magic' : (W && SKILLS[W.kind] ? W.kind : 'fist'); practice(skn, 1); const bow = !caster && W && W.kind === 'bow';
  if (W && WP.gated && art(L.weapon).force && !caster) { L.hp = Math.max(1, L.hp - Math.ceil(maxHp(L) * .04)); hurt = .2; if (!L.forceTold) { L.forceTold = 1; toast('The sealed power tears at your meridians as you strike.'); } }
  const dmg = (8 + L.level * 3) * power * wmul * (1 + skill(skn) / 100) * (1 + (W ? (L.gear || 0) * (L.race === 3 ? .32 : .25) : 0)) * techMul(skn), reach = caster ? Math.min(70, 9 + L.level * .9) : bow ? Math.min(70, 18 + L.level * 1.2) : (W && W.kind === 'spear' ? 3.8 : 3) + Math.min(1.5, L.level * .03);
  const fwd = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)), aim = aimDir();
  let best = null, bd = reach;
  for (const f of enemies()) { if (f.dead > 0 || !f.g.visible) continue; const to = f.g.position.clone().sub(pos); to.y = 0; const d = to.length(); if (d < bd && to.normalize().dot(fwd) > (caster || bow ? .8 : .3)) { best = f; bd = d; } }
  punchSide = -punchSide;
  if (!best) { let vn = null, vd = caster ? 8 : 2.4; for (const n of npcs) { if (n.dead > 0 || !n.g.visible) continue; const to = n.g.position.clone().sub(pos); to.y = 0; const d = to.length(); if (d < vd && to.normalize().dot(fwd) > .5) { vn = n; vd = d; } }
    // a crime needs intent: the first press only warns you; attacking a person takes a second, deliberate press
    if (vn && bow) vn = null; if (vn) { const now = performance.now(); if (!(aimVillager && aimVillager.n === vn && now - aimVillager.t < 6000)) { aimVillager = { n: vn, t: now }; swing = 0; atkCd = .2; L.energy += 1.5; toast(`${vn.name} is a person, not an enemy. Attacking them is assault, a crime. Press Attack again to really do it.`); return; } best = vn; aimVillager = null; } }
  if (caster || bow) castBolt(best, dmg, aim, bow); else if (best) { hitEnemy(best, dmg); if (L.off && WEAPONS[L.off] && WEAPONS[L.off].kind === 'dagger') { practice('dagger', .6); setTimeout(() => { if (best.dead <= 0) hitEnemy(best, dmg * .45 * weaponPower(L.off).pow * (1 + skill('dagger') / 100)); }, 180); } if (best.dead > 0) artKill(L.weapon); } else { const T = treeAhead(fwd, W && W.kind === 'spear' ? 2.8 : W && W.kind === 'sword' ? 2.2 : 1.6); if (T) damageTree(T, dmg * (W && W.kind === 'sword' ? .8 : W && W.kind === 'spear' ? .5 : .45), fwd, null); }
}
let punchSide = 1;

// cast a spell whatever you hold: a focus in either hand makes it strong; with only weapons in hand it comes out weaker; non-mages have little mana for it
function castSpell() { if (!L || FORM) return; if (artCombo('spell')) return; if (atkCd > 0) return; if (L.energy < 4) { toast('Too tired to cast.'); return; }
  const R = RACES[L.race], C = CLASSES[L.cls]; atkCd = .6; swing = .3; L.energy -= C.magic ? 2 : 4; drawT = 8; practice('magic', C.magic ? 1 : .5);
  const fm = focusMul(); if (fm <= .55 && !L.spellTold) { L.spellTold = 1; toast('With no wand, staff or crystal in hand, your spell comes out weaker.'); }
  const dmg = (8 + L.level * 3) * R.mag * (C.magic ? 1 : .55) * fm * (1 + skill('magic') / 100) * techMul('magic'), fwd = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
  let best = null, bd = Math.min(70, 9 + L.level * .9); for (const f of enemies()) { if (f.dead > 0 || !f.g.visible) continue; const to = f.g.position.clone().sub(pos); to.y = 0; const d = to.length(); if (d < bd && to.normalize().dot(fwd) > .8) { best = f; bd = d; } }
  castBolt(best, dmg, aimDir(), false); }
// ---- sight: how far you can see grows with your realm (the cultivator's divine sense). Like big games, detail is
// tiered by distance: people in full detail close by, moving less often further out, hidden beyond; the haze
// thins as you grow stronger. Web distances are about a quarter of the PC ones so phones stay smooth.
const SIGHT = { full: 40, people: 140, far: 330, cur: 0 }; let npcFrame = 0;
const SIGHT_TIERS = [[25, 90, 260], [40, 140, 330], [60, 190, 450], [85, 250, 600], [120, 330, 850], [160, 420, 1200]]; // [full detail, people shown, see up to] for child/elder, then realms 0..4
function updateSight(dt) { if (!L) return; npcFrame++;
  let k = realmIdx(L.level) + 1; if (L.age < 12 || L.age > lifespan(L) * .85) k = Math.min(k, 0) || 0; if (FORM && FORM.beast.fly) k = Math.min(5, k + 1);
  // species eyes (Samba): humans and dwarves see a normal distance, elves a little farther, spiritborn a touch, beastkin much farther (eagles most)
  const eye = L.race === 2 ? (L.beast === 'eagle' ? 1.8 : 1.5) : L.race === 1 ? 1.15 : L.race === 4 ? 1.1 : 1; SIGHT.eye = eye;
  const T = SIGHT_TIERS[k]; SIGHT.full += (T[0] - SIGHT.full) * Math.min(1, dt); SIGHT.people += (T[1] * eye - SIGHT.people) * Math.min(1, dt); SIGHT.far += (T[2] * eye - SIGHT.far) * Math.min(1, dt * .5);
  if (camera.far !== Math.round(SIGHT.far * 1.6)) { camera.far = Math.round(SIGHT.far * 1.6); camera.updateProjectionMatrix(); sky.scale.setScalar(camera.far * .9); } sky.position.set(camera.position.x, 0, camera.position.z); }
// ---- monsters: camps of the monster peoples in the wild, each led by a chief, the strongest by a king ----
const MON_CAMPS = [
  { kind: 'goblin', x: 95, z: 70, n: 7, boss: 2 }, { kind: 'slime', x: 90, z: -175, n: 6, boss: 1 }, { kind: 'kobold', x: -160, z: 40, n: 6, boss: 2 },
  { kind: 'skeleton', x: -255, z: -170, n: 6, boss: 2 }, { kind: 'lizard', x: -110, z: -390, n: 5, boss: 2 }, { kind: 'orc', x: 245, z: -60, n: 6, boss: 3 },
  { kind: 'troll', x: -270, z: -320, n: 3, boss: 2 }, { kind: 'ogre', x: 255, z: -340, n: 3, boss: 2 }, { kind: 'minotaur', x: -60, z: -540, n: 2, boss: 3 }, { kind: 'imp', x: 250, z: -500, n: 5, boss: 3 }, { kind: 'demon', x: 180, z: -590, n: 5, boss: 3 },
];
const MONSTERS = [];
// the Ember Wastes: dead black trees, obsidian spires, glowing cracks and a gate of horns where the demon lands begin
function buildDemonLands() { const T = TERRITORY.demon, bark = std({ color: 0x1a1412, roughness: 1 }), obs = std({ color: 0x15121a, roughness: .25, metalness: .3 }), lava = new THREE.MeshBasicMaterial({ color: 0xff5a10 });
  const ok = (x, z) => Math.abs(x) < 295 && z > -795 && !VILLAGES.some(V => Math.hypot(x - V.x, z - V.z) < V.r + 8) && !MON_CAMPS.some(C => Math.hypot(x - C.x, z - C.z) < 14);
  for (let i = 0; i < 70; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * T.r * .95, x = T.x + Math.cos(a) * r, z = T.z + Math.sin(a) * r; if (!ok(x, z)) continue; const y = groundY(x, z), k = .7 + rnd() * .8;
    const tr = mesh(new THREE.CylinderGeometry(.08 * k, .28 * k, 5 * k, 6), bark, x, y + 2.5 * k, z, scene); tr.rotation.z = (rnd() - .5) * .3;
    for (let j = 0; j < 3; j++) { const br = mesh(new THREE.CylinderGeometry(.03 * k, .08 * k, 2 * k, 5), bark, x + (rnd() - .5) * .6, y + (2.6 + j * .8) * k, z + (rnd() - .5) * .6, scene); br.rotation.set((rnd() - .5) * 2, rnd() * 6, (rnd() - .5) * 2); }
    addCol(x, z, .5 * k, .5 * k, 5 * k); }
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * T.r * .9, x = T.x + Math.cos(a) * r, z = T.z + Math.sin(a) * r; if (!ok(x, z)) continue; const h = 3 + rnd() * 9;
    const sp = mesh(new THREE.ConeGeometry(.8 + rnd() * 1.2, h, 5), obs, x, groundY(x, z) + h / 2 - .3, z, scene); sp.rotation.set((rnd() - .5) * .25, rnd() * 6, (rnd() - .5) * .25); addCol(x, z, 1.6, 1.6, h); }
  for (let i = 0; i < 40; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * T.r * .9, x = T.x + Math.cos(a) * r, z = T.z + Math.sin(a) * r; if (!ok(x, z)) continue;
    const c = mesh(new THREE.PlaneGeometry(.25 + rnd() * .3, 3 + rnd() * 5), lava, x, groundY(x, z) + .06, z, scene, false); c.rotation.set(-Math.PI / 2, 0, rnd() * 6); }
  // the border: horned gate posts with a warning sign on the road side
  for (const a of [Math.PI * .62, Math.PI * .9, Math.PI * 1.1]) { const x = T.x + Math.cos(a) * T.r, z = T.z + Math.sin(a) * T.r; if (!ok(x, z)) continue; const y = groundY(x, z);
    for (const s of [-1, 1]) { const px = x + s * 2.2; mesh(new THREE.CylinderGeometry(.25, .35, 4.5, 6), obs, px, y + 2.2, z, scene); const hn = mesh(new THREE.ConeGeometry(.22, 1.6, 6), std({ color: 0xd8ccb0 }), px + s * .4, y + 4.6, z, scene); hn.rotation.z = -s * .7; addCol(px, z, .6, .6, 5); } }
  SKY_MARKS.push({ x: T.x, z: T.z, beam: skyBeam(T.x, T.z, 1.2, 140, 0xff3a10, .22), sp: skyLabel('Ember Wastes', '#ff9a7a'), y: 70, near: 40, far: 1e9 }); }
function spawnMonsters() { buildDemonLands(); for (const C of MON_CAMPS) { const S = MONSTER_KINDS[C.kind];
    if (VILLAGES.some(V => Math.hypot(V.x - C.x, V.z - C.z) < V.r + 55) || Math.hypot(C.x, C.z) < 90) continue; C.ok = true;
    // a camp: a ring of stones round a fire pit, a crude totem, and a banner of the kind
    const cg = new THREE.Group(); cg.position.set(C.x, groundY(C.x, C.z), C.z); scene.add(cg); C.g = cg;
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; const st = new THREE.Mesh(new THREE.DodecahedronGeometry(.25), std({ color: 0x5a554e })); st.position.set(Math.cos(a) * 1.1, .1, Math.sin(a) * 1.1); cg.add(st); }
    const fire = new THREE.Mesh(new THREE.ConeGeometry(.4, 1, 7), new THREE.MeshBasicMaterial({ color: C.kind === 'slime' ? 0x60e0ff : C.kind === 'skeleton' ? 0x60a0ff : 0xff7a20, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false })); fire.position.y = .5; cg.add(fire);
    const tot = new THREE.Mesh(new THREE.CylinderGeometry(.15, .2, 3, 7), MAT.bark); tot.position.set(2.5, 1.5, 0); cg.add(tot); const sk = new THREE.Mesh(new THREE.SphereGeometry(.25, 10, 8), std({ color: 0xe8e0c8 })); sk.position.set(2.5, 3.1, 0); cg.add(sk);
    for (let i = 0; i < C.n; i++) { const tier = i === 0 ? C.boss : Math.random() < .25 ? 1 : 0, M = makeMonster(C.kind, tier), a = Math.random() * 6.28, r = 3 + Math.random() * 9;
      const x = C.x + Math.cos(a) * r, z = C.z + Math.sin(a) * r; M.g.position.set(x, groundY(x, z), z); scene.add(M.g);
      const lv = S.lv[0] + Math.floor(Math.random() * (S.lv[1] - S.lv[0] + 1)) + tier * 4, max = Math.round((30 + lv * 14) * (1 + tier * .8) * (C.kind === 'slime' ? .6 : 1));
      MONSTERS.push({ kind: 'monster', mk: C.kind, tier, M, g: M.g, name: M.name, lv, hp: max, max, dead: 0, cd: 0, camp: C, home: new THREE.Vector3(x, 0, z), goal: null, wait: Math.random() * 4, angry: 0, last: M.g.position.clone() }); } } }
function hitMonster(e, dmg) { e.hp -= dmg; e.angry = 12; e.M.hurt = .25; target = { e, t: 5 }; if (e.hp > 0) return;
  const S = MONSTER_KINDS[e.mk]; e.dead = 120 + Math.random() * 60; e.g.visible = false; const c = Math.round(S.coins * (1 + e.tier * 1.5) * (1 + Math.random())); L.coins += c;
  gainXp(Math.round(S.xp * (1 + e.tier) * (1 + e.lv * .05)), `defeated a ${e.name.toLowerCase()}`); toast(`The ${e.name.toLowerCase()} falls. You find ${c} coins.`); { const V = nearestVillage(e.camp); if (V && Math.hypot(V.x - e.camp.x, V.z - e.camp.z) < 260) deed(e.tier >= 2 ? 3 : 1, `cut down a ${e.name.toLowerCase()} raiding near ${V.name}`, V); } if (e.mk === 'goblin') questKill('goblin'); bountyKill(e); trialDone(e); }
// ---- reputation: every village remembers what you did, and word of it travels ----
// Our own take on what the best RPGs do: witnessed deeds change how one village sees you at once (as in Kingdom Come),
// the news then travels to other villages day by day, farther and faster the worse your record is (gossip, like Fable's renown),
// and standing changes prices, who will talk or teach, who offers help, and at the top an invitation from the crown.
function nearestVillage(p) { let best = null, bd = 1e9; for (const V of VILLAGES) { const d = Math.hypot(V.x - p.x, V.z - p.z); if (d < bd) { bd = d; best = V; } } return best; }
const oneOf = a => a[Math.floor(Math.random() * a.length)];
function repAt(vid) { return Math.max(-100, Math.min(100, (L && L.rep && L.rep[vid]) || 0)); }
function repHere() { const V = villageAt(pos) || nearestVillage(pos); return V ? repAt(V.id) : 0; }
function deed(amt, what, V) { if (!L) return; V = V || villageAt(pos) || nearestVillage(pos); if (!V) return; L.rep ||= {}; L.news ||= [];
  L.rep[V.id] = Math.max(-100, Math.min(100, (L.rep[V.id] || 0) + amt)); if (amt > 0) L.fame = (L.fame || 0) + amt; else L.infamy = (L.infamy || 0) - amt;
  L.news.push({ amt, from: V.id, what, day: L.day }); if (L.news.length > 30) L.news.shift();
  const r = L.rep[V.id], was = r - amt, band = x => x <= -45 ? 0 : x <= -10 ? 1 : x < 30 ? 2 : x < 60 ? 3 : 4;
  if (band(r) !== band(was)) toast(`${V.name} now sees you as ${repName(r).toLowerCase()}.`); }
function repName(r) { return r <= -45 ? 'A villain' : r <= -10 ? 'Distrusted' : r < 10 ? 'A stranger' : r < 30 ? 'Known' : r < 60 ? 'Well liked' : 'A hero'; }
function priceMul() { const r = repHere(); return r >= 60 ? .8 : r >= 30 ? .9 : r <= -30 ? 1.25 : r <= -10 ? 1.1 : 1; }
function repTag() { const m = priceMul(); return m < 1 ? ` · friends' price (−${Math.round((1 - m) * 100)}%)` : m > 1 ? ` · they overcharge you (+${Math.round((m - 1) * 100)}%)` : ''; }
function repLine(n, nodes) { const r = repAt(n.vid); if (!nodes.length || n.guard && L.wanted) return nodes;
  const pre = r >= 60 ? oneOf([`${L.name}! Everyone's talking about you. `, `It's an honour, ${L.name}. `, `Our hero! `]) : r >= 30 ? oneOf([`Good to see you, ${L.name}. `, `Ah, the one who helps out. `]) : r <= -10 ? oneOf(['…What do you want? ', '(keeps a careful distance) ', 'I heard about you. Make it quick. ']) : '';
  if (pre) nodes[0] = { ...nodes[0], line: pre + nodes[0].line }; return nodes; }
function animalWary() { const h = (L && L.hunted) || 0; return h === 0 && L && (L.fame || 0) > 40 ? .75 : 1 + Math.min(1.2, h / 25); }
// a villager who likes you enough will walk with you and fight beside you for a while
let HELPER = null;
function askHelp(n) { if (n.lv < 4) return; if (rel(n.name) < 0 && repAt(n.vid) < 50) { toast(`${n.name}: "Sorry, I don't know you well enough."`); return; }
  HELPER = { n, t: 420, cd: 0 }; addRel(n.name, 3); toast(`${n.name} (level ${n.lv}) grabs ${n.guard ? 'a spear' : 'a cudgel'} and comes with you for a while.`); }
function helperGoal(n, dt) { const H = HELPER; H.t -= dt; H.cd -= dt;
  if (H.t <= 0 || n.dead > 0 || pos.x < -350 || pos.x > 350) { toast(`${n.name} heads back home. "Call on me again."`); HELPER = null; return null; }
  let foe = null, fd = 12; for (const e of MONSTERS) { if (e.dead > 0 || !e.g.visible) continue; const d = e.g.position.distanceTo(n.g.position); if (d < fd && e.g.position.distanceTo(pos) < 16) { fd = d; foe = e; } }
  if (foe) { if (fd < 1.8 && H.cd <= 0) { H.cd = 1.6; const dm = Math.round(4 + n.lv * 2.2); foe.hp -= dm; foe.angry = 12; foe.M.hurt = .25; if (foe.hp <= 0) { foe.hp = 1; hitMonster(foe, 1); } } return foe.g.position; }
  return pos.distanceTo(n.g.position) > 3 ? pos.clone().add(new THREE.Vector3(-1.6, 0, -1.2)) : null; }
// ---- villagers with lives of their own: a best friend, a time to meet, levels that grow, gossip you can overhear ----
const LIFE = { day: null, greetT: 10, gossipT: 0, events: [], ready: false };
function lifeInit() { LIFE.ready = true; const by = {};
  for (const n of npcs) { if (n.guard || n.child || n.info?.king || n.tiny) continue; (by[n.vid] ||= []).push(n); }
  for (const [vid, list] of Object.entries(by)) { const V = VILLAGES.find(v => v.id === vid); if (!V) continue; list.sort((a, b) => fhash(a.name + vid) - fhash(b.name + vid));
    for (let i = 0; i + 1 < list.length; i += 2) { const a = list[i], b = list[i + 1]; let P = null;
      for (let k = 0; k < 12 && !P; k++) { const ang = fhash(a.name + k) * 6.28, rr = V.r * (.15 + .5 * fhash(b.name + k)), x = V.x + Math.cos(ang) * rr, z = V.z + Math.sin(ang) * rr; if (!blocked(x, z, .9)) P = new THREE.Vector3(x, 0, z); }
      if (!P) continue; const o = new THREE.Vector3(.55, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), fhash(vid + i) * 6.28);
      a.pal = b; b.pal = a; a.meet = P.clone().add(o); b.meet = P.clone().sub(o); a.meetH = b.meetH = fhash(a.name + b.name) < .45 ? 12 : 18; } } }
function leisure(n) { const h = L.hour; return n.meetH === 12 ? h >= 12 && h < 13.2 : h >= 18 && h < 20.5; }
function dailyLife() { // villagers train and work; news of you travels
  for (const n of npcs) { if (n.dead > 0 || n.info?.king || n.child) continue; const r = n.role || '', cap = n.guard ? 45 : /hunt|warrior|guard|captain|chief|smith|mage/i.test(r) ? 40 : 25;
    if (n.lv < cap && Math.random() < (n.guard ? .3 : /hunt|warrior/i.test(r) ? .25 : .12)) { n.lv++; n.max = n.hp = 40 + n.lv * (n.guard ? 25 : 10); if (Math.random() < .3) LIFE.events.push({ vid: n.vid, line: `${n.name} has been training. ${oneOf(['Level', 'Up to level', 'Reached level'])} ${n.lv} now.` }); } }
  if (LIFE.events.length > 40) LIFE.events.splice(0, LIFE.events.length - 40);
  if (!L.news) return; const loud = 1 + Math.min(2, (L.infamy || 0) / 60);
  for (const N of L.news) { if (N.spread) continue; N.spread = 1; const F = VILLAGES.find(v => v.id === N.from); if (!F) continue;
    for (const W of VILLAGES) { if (W === F) continue; const d = Math.hypot(W.x - F.x, W.z - F.z); let k = (W.kingdom === F.kingdom ? .55 : .25) * Math.exp(-d / 520); if (N.amt < 0) k *= loud; const add = N.amt * Math.min(.9, k);
      if (Math.abs(add) >= .3) { L.rep[W.id] = Math.max(-100, Math.min(100, (L.rep[W.id] || 0) + add)); if (Math.abs(add) >= 1.5) (N.heard ||= []).push(W.id); } } }
  for (const k in L.rep) if (L.rep[k] < 0) L.rep[k] *= .97; // grudges fade, slowly
  for (const e of MONSTERS) if (e.dead <= 0 && e.tier < 3 && Math.random() < .04) { e.tier++; e.lv += 3; e.max = e.hp = Math.round(e.max * 1.5); e.g.scale.multiplyScalar(1.12); e.name = MONSTER_KINDS[e.mk].tiers[e.tier]; if (Math.hypot(e.camp.x - pos.x, e.camp.z - pos.z) < 300) toast(`Left alone, a monster near ${nearestVillage(e.camp).name} has grown into a ${e.name.toLowerCase()}.`); }
  if ((L.infamy || 0) > 40 && Math.random() < .5) toast('Word of your deeds is spreading. People in other villages have started to hear your name.'); }
const CAPITAL = { accord: 'accord', varendell: 'varenhold', silverleaf: 'silverbough', ashmane: 'ashmane', ironhold: 'deepforge', cloudstep: 'cloudstep' };
function lifeTick(dt) { if (!L || phase !== 'play') return; if (typeof VOICE !== 'undefined') { VOICE.ambient(dt); folkTick(); } if (!LIFE.ready && npcs.length > 20) lifeInit();
  if (LIFE.day === null) LIFE.day = L.day; if (L.day !== LIFE.day) { const k = Math.min(3, L.day - LIFE.day); LIFE.day = L.day; for (let i = 0; i < k; i++) dailyLife(); }
  // passers-by react to who you are
  LIFE.greetT -= dt; LIFE.gossipT -= dt; const inside = pos.x < -350 || pos.x > 350;
  if (LIFE.greetT <= 0 && !inside && !dialog) { LIFE.greetT = 6; let n = null, nd = 5; for (const m of npcs) { if (m.dead > 0 || !m.g.visible || m.child) continue; const d = m.g.position.distanceTo(pos); if (d < nd) { nd = d; n = m; } }
    if (n) { const r = repAt(n.vid); L.greeted ||= {};
      if (r >= 30 && L.greeted[n.name] !== L.day) { L.greeted[n.name] = L.day; LIFE.greetT = 22;
        if (r >= 50 && Math.random() < .35) { const g = oneOf([['berries', 2], ['meat', 1], ['healpill', 1]]); if (ITEMS[g[0]]) { give(g[0], g[1], true); toast(`${n.name} presses something into your hands: "For you, ${L.name}. Thank you for everything." +${g[1]} ${ITEMS[g[0]].name}.`); } }
        else { const gl = oneOf(['Good day!', 'Safe roads!', 'Come by later!', 'Thank you again!']); toast(`${n.name} ${oneOf(['waves at you', 'smiles and nods', 'calls out your name'])}: "${gl}"`); VOICE.say(n, gl, VOICE.at(n)); } }
      else if (r <= -25 && L.greeted[n.name] !== L.day) { L.greeted[n.name] = L.day; LIFE.greetT = 22; n.fear = 2.5; toast(`${n.name} ${oneOf(['pulls a child out of your way', 'steps back and mutters something', 'glares and crosses to the other side'])}.`); } } }
  // overhear friends chatting
  if (LIFE.gossipT <= 0 && !inside) { LIFE.gossipT = 3; const LR = VOICE.listenR(); for (const n of npcs) { if (!n.chat || !n.pal || n.dead > 0) continue; const cd = n.g.position.distanceTo(pos); if (cd > LR * 2.2) continue; LIFE.gossipT = 25;
      const V = VILLAGES.find(v => v.id === n.vid), heard = (L.news || []).filter(N => N.from === n.vid || (N.heard || []).includes(n.vid)).slice(-3), ev = LIFE.events.filter(e => e.vid === n.vid);
      let line; if (heard.length && Math.random() < .6) { const N = oneOf(heard), where = VILLAGES.find(v => v.id === N.from); line = N.amt < 0 ? `Did you hear? Someone ${N.what}${where && where.id !== n.vid ? ' over in ' + where.name : ''}. ${oneOf(['Lock your door tonight.', 'The guards are asking around.', 'I hope they never come here.'])}` : `They say a ${RACES[L.race].name.toLowerCase()} ${N.what}${where && where.id !== n.vid ? ' near ' + where.name : ''}. ${oneOf(['We need more people like that.', 'Good people still exist.', 'The chief should reward them.'])}`; }
      else if (ev.length && Math.random() < .5) line = oneOf(ev).line;
      let newsy = !!line, askPal = null; const fq = FOLK && folkRec(n);
      if (fq && fq.askQ && fq.askQ.day < L.day + 1 && Math.random() < .7) { askPal = recall(n.pal, fq.askQ.q); line = pickNR(n, 'askpal', ['Say, do you know anything about this? ', 'Someone asked me something I couldn\'t answer. ', 'You\'re clever. ']) + fq.askQ.q.trim().replace(/([^?])$/, '$1?'); }
      else if (!line && fq && fq.facts && fq.facts.length && Math.random() < .5) { const f = oneOf(fq.facts); line = (f.from === 'you' ? 'A traveller told me ' : f.from === 'overheard' ? 'I overheard that ' : `${f.from} says `) + f.t.charAt(0).toLowerCase() + f.t.slice(1).replace(/([^.!?])$/, '$1.'); newsy = true; }
      if (!line) line = oneOf([`The ${/farm/i.test(n.role || '') ? 'wheat' : 'stew'} won't be ready till sundown.`, 'Monsters were seen past the old road again.', `My knees ache. Rain by tomorrow, I tell you.`, `Have you seen how strong ${n.pal.name} has gotten?`, `${V ? V.name : 'This place'} hasn't been this busy in years.`, 'I traded three hides for a good knife today.']);
      if (cd > LR) { // too far: only scraps of words, and the tone of it
        const words = line.replace(/[^A-Za-z' ]/g, ' ').split(/\s+/).filter(w => w.length > 4), frag = words.filter((_, i) => (i * 7 + Math.floor(cd)) % 3 === 0).slice(0, 3), tone = /\?/.test(line) ? 'asking something' : /!/.test(line) ? 'excited' : /lock|guard|monster|died|kill|hard|bad/i.test(line) ? 'worried' : 'chatting';
        if (LISTEN.on) subtitle(`${n.name} and ${n.pal.name} (${tone})`, frag.length ? frag.map(w => '…' + w.toLowerCase()).join(' ') + '…' : '(murmuring)', .3, true); if (LISTEN.on) practice('listening', .4); LIFE.gossipT = 10; break; }
      // listening in can be noticed: the closer and clumsier you are, the likelier
      if (LISTEN.on && cd > 2.2 * VOICE.hearK() && Math.random() < Math.max(.04, .3 - skill('stealth') / 250 - skill('listening') / 250) * (stance === 'crouch' ? .5 : 1)) {
        const cry = pickNR(n, 'caught', ['Are you listening to us?!', 'Hey! Mind your own business!', 'Do you mind? This is private.', 'Spying on folk, are we?', 'Who asked you to listen in?']); VOICE.say(n, cry, .9, true); subtitle(n.name, cry, 1);
        addRel(n.name, -3); addRel(n.pal.name, -3); n.fear = 1; LIFE.gossipT = 60; break; }
      if (LISTEN.on && skill('listening') < 40 && cd > 2.6 * VOICE.hearK()) line = line.split(' ').map((w, i) => Math.random() < (1 - skill('listening') / 40) * .3 ? '…' : w).join(' '); // a poor ear misses words
      const cv = .25 + .75 * Math.pow(1 - cd / (LR * 1.3), 1.3), reply = pickNR(n.pal, 'reply', ['You don\'t say.', 'I heard the same thing.', 'Hmm. We\'ll see.', 'Well, that\'s the truth of it.', 'Keep your voice down!', 'Ha! Not a chance.', 'Really? Since when?', 'Don\'t let the elder hear you say that.']), pal = n.pal;
      let rep2 = reply; if (fq && fq.askQ) { if (askPal) { rep2 = 'Yes, I know that one. ' + askPal.t; learnFact(n, askPal.t, pal.name, { asked: 1, q: fq.askQ.q }); delete fq.askQ; } else rep2 = pickNR(pal, 'palidk', ['No idea, sorry.', 'Hmm, no. Ask the elder.', 'Don\'t know. Ask a trader.', 'Never heard of it.', 'Beats me.']); }
      else if (newsy) { learnFact(pal, line, n.name); for (const o of npcs) if (o !== n && o !== pal && o.vid === n.vid && !o.child && o.dead <= 0 && o.g.position.distanceTo(n.g.position) < 6) learnFact(o, line, 'overheard', { who: `${n.name} and ${pal.name}` }); }
      const reply2 = rep2;
      VOICE.say(n, line, cv, false, .95); if (LISTEN.on) subtitle(`${n.name} (to ${pal.name})`, line, cv); setTimeout(() => { if (pal.g && pal.g.position.distanceTo(pos) < LR * 1.4) { VOICE.say(pal, reply2, cv * .9, false, .95); if (LISTEN.on) subtitle(pal.name, reply2, cv); } }, 4200 + line.length * 45);
      if (LISTEN.on) practice('listening', cd > 2.6 * VOICE.hearK() ? 2 : .6); break; } }
  if (LISTEN.on) { L.energy = Math.max(0, L.energy - dt * 1.5); if (L.energy <= 1) { LISTEN.on = false; toast('You are too tired to keep straining your ears.'); } }
  // the crown takes notice
  if (!L.royal && (L.fame || 0) >= 80) { let best = null, bv = 20; for (const K of Object.keys(CAPITAL)) { const r = repAt(CAPITAL[K]); if (r >= bv) { bv = r; best = K; } }
    if (best) { L.royal = { k: best, state: 'invited' }; banner('A royal invitation'); toast(`A herald rides up with a sealed letter: ${KINGDOMS[best].ruler} has heard of your deeds and invites you to ${VILLAGES.find(v => v.id === CAPITAL[best]).name} to be honoured.`); } }
  if (L.royal && L.royal.state === 'invited') { const V = VILLAGES.find(v => v.id === CAPITAL[L.royal.k]); if (V && Math.hypot(pos.x - V.x, pos.z - V.z) < V.r * .6) { L.royal.state = 'honoured'; const c = 400 + L.level * 10; L.coins += c; gainXp(250, 'a royal audience'); L.title = `Friend of ${KINGDOMS[L.royal.k].name}`; banner(L.title); toast(`${KINGDOMS[L.royal.k].ruler} receives you before the court and rewards you with ${c} coins and the title "${L.title}".`); } } }
// ---- danger sense (Samba): elves feel attacks coming far better than anyone; it grows with level for every race ----
const SENSE_BASE = [1, 3, 1.5, .8, 1.3];
function senseLv() { return L ? SENSE_BASE[L.race] * (1 + L.level / 20) * (L.race === 2 && L.beast === 'snake' ? 1.4 : 1) : 0; }
function senseRange() { return Math.min(45, 6 + senseLv() * 7); }
let dangerEl = null;
function dangerCue(from, strong) { if (!dangerEl) { dangerEl = document.createElement('div'); dangerEl.style.cssText = 'position:fixed;left:50%;top:50%;width:0;height:0;pointer-events:none;z-index:30'; dangerEl.innerHTML = '<div style="position:absolute;left:-40px;top:-46vh;width:80px;height:22px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,40,30,.85),rgba(255,40,30,0));"></div>'; document.body.appendChild(dangerEl); }
  const dx = from.x - camera.position.x, dz = from.z - camera.position.z, f = new THREE.Vector3(); camera.getWorldDirection(f); const a = Math.atan2(dx, dz) - Math.atan2(f.x, f.z);
  dangerEl.style.transform = `rotate(${-a}rad)`; dangerEl.style.transition = 'none'; dangerEl.style.opacity = strong ? 1 : .7; requestAnimationFrame(() => { dangerEl.style.transition = 'opacity 1.2s'; dangerEl.style.opacity = 0; }); }
function sideOf(from) { const f = new THREE.Vector3(); camera.getWorldDirection(f); let a = Math.atan2(from.x - pos.x, from.z - pos.z) - Math.atan2(f.x, f.z); a = Math.atan2(Math.sin(a), Math.cos(a)); return Math.abs(a) < .6 ? 'ahead' : Math.abs(a) > 2.4 ? 'behind you' : a > 0 ? 'your left' : 'your right'; }
let senseT = 0;
function updateMonsters(dt, t) { senseT -= dt; if (!L || phase !== 'play') return; const inside = pos.x < -350 || pos.x > 350;
  for (const e of MONSTERS) { const g = e.g, d = Math.hypot(g.position.x - pos.x, g.position.z - pos.z);
    if (e.dead > 0) { e.dead -= dt; if (e.dead <= 0 && d > 40) { e.hp = e.max; g.position.set(e.home.x, groundY(e.home.x, e.home.z), e.home.z); g.visible = true; } else e.dead = Math.max(e.dead, .01); continue; }
    g.visible = !inside && d < SIGHT.people * 1.2; if (!g.visible) continue;
    const S = MONSTER_KINDS[e.mk];
    // danger sense: you feel a hunter fix on you before it arrives, if your sense reaches that far
    const hunting = (d < ((e.mk === 'slime' ? 6 : 12) + e.tier * 3) || e.angry > 0); if (hunting && !e.sensed && d < senseRange() && L.hp > 0) { e.sensed = 1; e.quiet = 0; dangerCue(g.position, d > 10); if (d > 7 && senseT <= 0) { senseT = 5; } else e.quiet = 1; if (d > 7 && !e.quiet) toast(`Danger sense: ${/^[aeiou]/i.test(e.name) ? 'an' : 'a'} ${e.name.toLowerCase()} is coming at you from ${sideOf(g.position)}.`); } if (!hunting && d > 30) e.sensed = 0;
    const aggro = ((e.mk === 'slime' ? 6 : 12) + e.tier * 3) * (stance === 'crouch' ? .55 : stance === 'prone' ? .35 : 1), fromHome = Math.hypot(g.position.x - e.camp.x, g.position.z - e.camp.z);
    e.cd -= dt; e.angry = Math.max(0, e.angry - dt); let goal = null, sp = 1.1;
    if ((d < aggro || e.angry > 0) && fromHome < 45 && L.hp > 0 && pose !== 'lie') { goal = pos; sp = (e.mk === 'slime' ? 1.6 : e.mk === 'troll' || e.mk === 'ogre' ? 2.6 : 3.2) * (1 + e.tier * .05);
      if (d < e.M.reach + .4 && e.cd <= 0) { e.cd = e.mk === 'slime' ? 1.4 : 1.8 - e.tier * .15; e.M.swing(); if (senseLv() >= 2) dangerCue(g.position, true); setTimeout(() => { if (e.dead > 0 || !L) return; if (Math.hypot(e.g.position.x - pos.x, e.g.position.z - pos.z) < e.M.reach + .9) { if (Math.random() < Math.min(.5, senseLv() * .08)) { toast(`You feel the ${e.name.toLowerCase()}'s blow coming and slip aside.`); SKILLS.evasion && practice('evasion', 1); return; } const dm = Math.round((3 + e.lv * 1.6) * (1 + e.tier * .35) * (FORM ? .7 : 1)); damage(dm, `a ${e.name.toLowerCase()}`, S.fire ? 'fire' : e.mk === 'slime' ? 'poison' : e.mk === 'skeleton' ? 'dark' : 'phys'); SFX.hit && SFX.hit(); toast(`The ${e.name.toLowerCase()} hits you for ${dm}.`); } }, 330); } }
    else if (fromHome > 16) { goal = new THREE.Vector3(e.camp.x, 0, e.camp.z); sp = 1.6; }
    else { e.wait -= dt; if (!e.goal || e.wait <= 0) { const a = Math.random() * 6.28, r = 2 + Math.random() * 10; e.goal = new THREE.Vector3(e.camp.x + Math.cos(a) * r, 0, e.camp.z + Math.sin(a) * r); e.wait = 5 + Math.random() * 8; } goal = Math.hypot(e.goal.x - g.position.x, e.goal.z - g.position.z) > .6 ? e.goal : null; }
    if (goal) { const to = new THREE.Vector3(goal.x - g.position.x, 0, goal.z - g.position.z), L2 = to.length(); if (L2 > (goal === pos ? e.M.reach : .3)) { to.normalize(); const nx = g.position.x + to.x * sp * dt, nz = g.position.z + to.z * sp * dt; if (!blocked(nx, nz, .4, g.position.y)) { g.position.x = nx; g.position.z = nz; } }
      let dr = Math.atan2(to.x, to.z) - g.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); g.rotation.y += dr * Math.min(1, dt * 6); }
    g.position.y = groundY(g.position.x, g.position.z); const v = Math.hypot(g.position.x - e.last.x, g.position.z - e.last.z) / Math.max(dt, 1e-3); e.last.copy(g.position);
    if (d < SIGHT.full * 1.5 || (npcFrame % 3 === 0)) e.M.update(d < SIGHT.full * 1.5 ? dt : dt * 3, v, t); } }
// ---- beastfolk bloodlines: beast form and human form ----
let FORM = null, FX = null;
function bloodOf() { return L && L.race === 2 ? BLOODLINES[L.beast] || null : null; }
function toggleForm() { const B = bloodOf(); if (!B || FX) return;
  const lockedBeast = L.bornBeast && L.level < B.formLv;
  if (FORM && lockedBeast) { toast(`You were born in beast shape. You can take human shape at level ${B.formLv}.`); return; }
  if (!FORM && L.level < B.formLv) { toast(`Your ${B.title} blood stirs, but you can't take beast form until level ${B.formLv}.`); return; }
  if (pos.x < -350) { toast('Too cramped in here to change shape. Go outside first.'); return; }
  if (!FORM && L.energy < 15) { toast('You need more energy (15) to change shape.'); return; }
  if (riding) dismount(); if (drawn) sheathe(true); if (pose !== 'stand') setPose('stand');
  FX = transformFX(scene, new THREE.Vector3(pos.x, FORM && FORM.beast.fly ? groundY(pos.x, pos.z) : pos.y, pos.z), B.form === 'dragon' ? (DRAGON_KINDS[L.dragonKind] || DRAGON_KINDS.storm).col : B.form === 'snake' ? 0xb8ffb0 : 0xffd8a0, B.form === 'dragon' ? 2 : 1); FX.going = !FORM; SFX.spell && SFX.spell(); }
function setForm(on, quiet) { const B = bloodOf();
  if (FORM) { if (FORM.beast.g.parent) FORM.beast.g.parent.remove(FORM.beast.g); FORM = null; } if (pv) pv.holder.visible = true;
  if (on && B) { if (B.form === 'dragon' && !DRAGON_KINDS[L.dragonKind]) L.dragonKind = 'storm'; const sc = (.45 + .55 * growth(L.age)) * (L.level >= 30 ? 1.2 : 1) * (B.form === 'dragon' ? DRAGON_GROW[realmIdx(L.level)] || 1 : 1), kind = B.form, dk = L.dragonKind, beast = kind === 'dragon' ? (dk === 'storm' ? makeSerpent('dragon', sc) : makeWyvernForm(dk, sc)) : kind === 'snake' ? makeSerpent(kind, sc) : kind === 'eagle' ? makeEagleForm(sc) : realQuad(kind);
    if (beast.serpent) { scene.add(beast.g); beast.reset(pos.clone(), new THREE.Vector3(Math.sin(player.rotation.y), 0, Math.cos(player.rotation.y))); } else { player.add(beast.g); if (!beast.wyvern) beast.g.scale.setScalar(sc); }
    FORM = { beast, kind, sc, alt: 0, altT: beast.fly ? 3 : 0 }; if (pv) pv.holder.visible = false; }
  L.form = FORM ? 'beast' : 'human'; if (!quiet) hud(); }
function updateForm(dt, t, st) {
  if (FX) { if (!FX.swapped && FX.t >= FX.swapAt) { FX.swapped = true; setForm(FX.going); const B = bloodOf(); if (FX.going) { if (FORM && FORM.beast.roar) SFX.roar(FORM.kind === 'dragon' ? 1.6 : FORM.kind === 'bear' ? 1.3 : 1); else SFX.growl(); toast(`${B.title} form! Tap Human (or B) to change back. It uses energy while you hold it.`); } } if (FX.update(dt)) FX = null; }
  if (!FORM) return; const B = bloodOf(), bt = FORM.beast;
  if (pos.x < -350) { setForm(false); toast('You take human shape to fit through the door.'); return; }
  if (!(L.bornBeast && L.level < B.formLv) && L.level < 30) { L.energy = Math.max(0, L.energy - dt * (FORM.kind === 'dragon' ? .7 : .35)); if (L.energy < 2 && !FX) { toast('Your strength runs out and you fall back into human shape.'); toggleForm(); } }
  if (bt.serpent) { const fwd = new THREE.Vector3(Math.sin(player.rotation.y), 0, Math.cos(player.rotation.y)), gy = groundY(pos.x, pos.z);
    if (bt.fly) { FORM.alt += (FORM.altT - FORM.alt) * Math.min(1, dt * 1.2); pos.y = Math.max(floorAt(pos.x, pos.z, .15, pos.y + 1) , gy) + FORM.alt; vel.y = 0; }
    bt.update(dt, new THREE.Vector3(pos.x, pos.y + bt.height * .5, pos.z).addScaledVector(fwd, bt.height), fwd, t, mspeed); }
  else if (bt.wyvern) { FORM.alt += (FORM.altT - FORM.alt) * Math.min(1, dt * 1.2); pos.y = Math.max(floorAt(pos.x, pos.z, .15, pos.y + 1), groundY(pos.x, pos.z)) + Math.max((bt.bird ? .9 : 2.2) * FORM.sc, FORM.alt); vel.y = 0; bt.update(dt, mspeed, t, player.rotation.y); }
  else { FORM.sc = (.45 + .55 * growth(L.age)) * (L.level >= 30 ? 1.2 : 1); bt.g.scale.setScalar(FORM.sc); bt.update(dt, mspeed, t); }
}
function beastAttack() { if (atkCd > 0) return; const B = bloodOf(), bt = FORM.beast; atkCd = bt.fly ? .7 : .55; L.energy -= 2; bt.pounce(); practice('fist', 1);
  const dmg = (8 + L.level * 3) * 1.6 * B.mult * FORM.sc, fwd = new THREE.Vector3(Math.sin(player.rotation.y), 0, Math.cos(player.rotation.y));
  if (bt.fly || FORM.kind === 'snake') { let best = null, bd = bt.fly ? 45 : 14; const aim = aimDir(); for (const f of enemies()) { if (f.dead > 0 || !f.g.visible) continue; const to = f.g.position.clone().sub(pos); const d = to.length(); if (d < bd && to.normalize().dot(aim) > .8) { best = f; bd = d; } }
    castBolt(best, dmg * (bt.fly ? 1.3 : .9), aim, false); if (bt.fly) { castBolt(null, dmg * .5, aim.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), .12), false); castBolt(null, dmg * .5, aim.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), -.12), false); } SFX.growl(); return; }
  let best = null, bd = bt.reach * FORM.sc; for (const f of enemies()) { if (f.dead > 0 || !f.g.visible) continue; const to = f.g.position.clone().sub(pos); to.y = 0; const d = to.length(); if (d < bd && to.normalize().dot(fwd) > .3) { best = f; bd = d; } }
  SFX.claw(); if (best) hitEnemy(best, dmg); else { const T = treeAhead(fwd, bt.reach * FORM.sc); if (T) damageTree(T, dmg, fwd); } }
// where you are looking: the camera's line of sight, so you can aim up at something flying or down at the ground
function aimDir() { const d = new THREE.Vector3(); camera.getWorldDirection(d); if (!fp) d.y += .12; return d.normalize(); }
// trees: every tree has strength; attacks chip it, a strong enough blow fells it, and a very strong one carries on through
const FALLING = [], CHIPS = [];
function treeAhead(fwd, reach) { let best = null, bd = reach + .6; for (const c of TREE_COLS) { if (c.off) continue; const t = c.tree, dx = t.x - pos.x, dz = t.z - pos.z, d = Math.hypot(dx, dz); if (d < bd && (dx * fwd.x + dz * fwd.z) / d > .5) { best = c; bd = d; } } return best; }
function damageTree(c, dmg, dir, at) { const t = c.tree; t.hp -= dmg; const p = at || new THREE.Vector3(t.x, groundY(t.x, t.z) + 1.2, t.z);
  for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(CHIP_G, CHIP_M); m.position.copy(p); scene.add(m); CHIPS.push({ m, v: new THREE.Vector3((Math.random() - .5) * 4, 2 + Math.random() * 3, (Math.random() - .5) * 4), t: 0 }); }
  t.shake = .3; t.scar = (t.scar || 0) + 1;
  if (t.hp > 0) { if (dmg > 5) toast(`The tree shudders (${Math.max(1, Math.round(t.hp))} strength left).`); return 0; }
  c.off = true; const left = -t.hp; const axis = new THREE.Vector3(dir.z, 0, -dir.x).normalize(); FALLING.push({ t, axis, a: 0 }); toast('The tree cracks and falls!'); return left; }
function setTreeMatrix(t, rot) { const m4 = new THREE.Matrix4().compose(new THREE.Vector3(t.x, t.y, t.z), new THREE.Quaternion().multiplyQuaternions(rot, t.q), t.s); for (const im of t.meshes) { im.setMatrixAt(t.i, m4); im.instanceMatrix.needsUpdate = true; } }
function updateTrees(dt) {
  for (let i = FALLING.length - 1; i >= 0; i--) { const f = FALLING[i]; f.a = Math.min(Math.PI / 2 - .08, f.a + dt * (.4 + f.a * 2.2)); setTreeMatrix(f.t, new THREE.Quaternion().setFromAxisAngle(f.axis, f.a)); if (f.a >= Math.PI / 2 - .08) FALLING.splice(i, 1); }
  for (const c of TREE_COLS) { const t = c.tree; if (!t.shake || c.off) continue; t.shake = Math.max(0, t.shake - dt); setTreeMatrix(t, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.sin(t.shake * 60) * t.shake * .06)); }
  for (let i = CHIPS.length - 1; i >= 0; i--) { const k = CHIPS[i]; k.t += dt; k.v.y -= 9.8 * dt; k.m.position.addScaledVector(k.v, dt); k.m.rotation.x += dt * 9; if (k.t > 1.2) { scene.remove(k.m); CHIPS.splice(i, 1); } } }
const CHIP_G = new THREE.BoxGeometry(.07, .05, .12), CHIP_M = new THREE.MeshStandardMaterial({ color: 0x9a7a52, roughness: 1 });
function boltBurst(p) { for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(CHIP_G, new THREE.MeshBasicMaterial({ color: 0xffd8a0 })); m.position.copy(p); scene.add(m); CHIPS.push({ m, v: new THREE.Vector3((Math.random() - .5) * 5, Math.random() * 4, (Math.random() - .5) * 5), t: .4 }); } }
const ARROW_G = new THREE.CylinderGeometry(.008, .008, .7, 5).rotateX(Math.PI / 2), ARROW_M = new THREE.MeshStandardMaterial({ color: 0x8a6a40 });
function castBolt(target, dmg, aim, arrow) {
  const el = L.elem >= 0 ? ELEMENTS[L.elem][1] : 0x9f8fff;
  const m = arrow ? new THREE.Mesh(ARROW_G, ARROW_M) : new THREE.Mesh(new THREE.SphereGeometry(.14, 12, 8), new THREE.MeshBasicMaterial({ color: el })); m.position.set(pos.x, pos.y + heightOf(L) * .75, pos.z); scene.add(m);
  if (!arrow) { const l = new THREE.PointLight(el, 2, 6, 2); m.add(l); }
  const dir = target ? target.g.position.clone().add(new THREE.Vector3(0, .5, 0)).sub(m.position).normalize() : (aim || new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw))).clone();
  const range = Math.min(70, (arrow ? 18 : 9) + L.level * (arrow ? 1.2 : .9)), size = arrow ? 1 : Math.min(3.2, .7 + L.level * .06);
  if (!arrow) { m.scale.setScalar(size); m.material.transparent = true; }
  if (arrow) m.lookAt(m.position.clone().add(dir)); bolts.push({ m, dir, t: 0, target, dmg, dmg0: dmg, arrow, start: m.position.clone(), range, size, el });
}

// ================= LIFE, LEVELS, DEATH =================
let pulse = 0, hurt = 0;
function gainXp(n, why) {
  if (L.level >= MAX_LEVEL) return;
  L.xp += Math.round(n * RACES[L.race].xp * [1, .9, 1, .95, 1][L.race] * (L.race === 2 ? ({ dragon: 1.15, tiger: 1.08, snake: 1.08, rabbit: .92 }[L.beast] || 1) : 1) * (L.fate && L.fate.secret === 4 ? 1.1 : 1) * (typeof buffM === 'function' ? buffM('xp') : 1) * (1 + (L.coreXp || 0)));
  const before = L.level;
  while (L.xp >= xpToNext(L.level) && L.level < MAX_LEVEL) {
    const R = REALMS[realmIdx(L.level)];
    if (L.level === R.max) { L.xp = xpToNext(L.level); if (!L.gateToast) { toast('You have reached the peak of your realm. Meditate at a stone to face the tribulation.'); L.gateToast = 1; setTimeout(offerTrial, 1500); } break; }
    L.xp -= xpToNext(L.level); L.level++; L.hp = maxHp(L);
  }
  if (L.level > before) { toast(`Level ${L.level}! (${why})`); pulse = 1; }
}
// Breakthroughs (lore notes: power must be earned with deeds, not grind): at a realm's peak you need a TRIAL, a worthy
// victory (a camp chief or a foe near your level). Then meditate at a stone. Each people's ceiling differs at the last wall.
const CEILING = [.55, .75, .6, .65, .8];
// ---- HEAVENLY TRIBULATION (Samba): the last step into a great realm. You meditate, the sky answers with a storm that judges
// you alone. Its strength grows with the realm you reach and with how far you defy heaven (rare bloodlines, great skills,
// a king's death, fame). No one may help: anyone who steps in is struck and the strikes double. Fail and you die.
const TRIB_GRADES = [ // by the realm you are entering
  { name: 'Sky Baptism', bolts: 6, col: 0xeaf2ff, dmg: .6 },
  { name: 'Trial of Nine Thunders', bolts: 9, col: 0xc8dcff, dmg: .66 },
  { name: 'Violet Thunder Trial', bolts: 12, col: 0xc890ff, dmg: .72 },
  { name: 'Crimson Sky Judgment', bolts: 15, col: 0xff6a5a, dmg: .78 } ];
let TRIB = null;
// Before the storm: ask if you are ready, and show how the place you chose changes your luck.
// Sacred places soften the bolts and make heaven more likely to spare you at the brink; survival stays high everywhere.
function tribLuck(m) { // shared with the PC version: 88% base at full health, place bonuses, -2% per defiance factor, capped at 97%
  const why = []; let surv = .88, place = 0, tag;
  let V = null, bd = 1e9; for (const v of VILLAGES) { const d = Math.hypot(m.x - v.x, m.z - v.z) - v.r; if (d < bd) { bd = d; V = v; } }
  if (/cloud terrace/.test(m.name)) { place = .06; tag = 'sect grounds of the hermitage'; }
  else if (/ember vent/.test(m.name)) { place = .05; tag = 'a lonely high vent, far from people'; }
  else if (/lake shrine/.test(m.name)) { place = .04; tag = 'a spirit spring'; }
  else if (V && V.race === 1 && bd < 30) { place = .04; tag = 'the elves\' spirit forest'; }
  else if (V && bd < 8) { place = -.03; tag = `inside ${V.name}, among many people`; }
  else { place = .02; tag = 'open wilderness'; }
  surv += place; why.push(`${m.name[0].toUpperCase() + m.name.slice(1)}: ${tag} (${place >= 0 ? '+' : ''}${Math.round(place * 100)}%)`);
  if (CLIM && CLIM.storm > .5) { surv -= .02; why.push('a real thunderstorm already charges the sky (-2%)'); }
  if (!L.trial) { surv -= .06; why.push('no trial won before the storm (-6%)'); }
  const D = defiance(); if (D.d) { surv -= .02 * D.d; why.push(`defiance: ${D.why.join(', ')} (-${2 * D.d}%)`); }
  const full = Math.min(.97, surv), hurtK = Math.min(1, L.hp / maxHp(L)), now = full * (.55 + .45 * hurtK);
  return { full, surv: now, why }; }
function tribPrompt(m) { if ($('tribAsk')) return;
  const gi = Math.min(TRIB_GRADES.length - 1, realmIdx(L.level)), G = TRIB_GRADES[gi], D = defiance(), Lk = tribLuck(m), total = G.bolts + D.d * 3;
  const surv = Lk.surv;
  const d = document.createElement('div'); d.id = 'tribAsk'; d.className = 'screen show'; d.style.zIndex = 40;
  d.innerHTML = `<div class="card" style="width:min(560px,100%);max-height:88vh;overflow:auto"><h1 style="font-size:26px;text-align:center;margin:0 0 4px">Face the ${G.name} now?</h1>
  <div class="sub" style="text-align:center">${G.name} · ${total} bolts${D.why.length ? ` (fiercer for ${D.why.join(', ')})` : ''}</div>
  <div class="small" style="margin:12px 0 4px"><b>This place:</b></div><div class="small">${Lk.why.map(w => '· ' + w).join('<br>')}</div>
  <div style="margin:12px 0;font-size:18px;text-align:center">Chance to survive: <b style="color:${surv > .9 ? '#9fe08a' : '#f1c86a'}">about ${Math.round(surv * 100)}%</b></div>
  ${L.hp < maxHp(L) * .9 ? `<div class="small" style="color:#ff9a7a;text-align:center">You are hurt. At full health your chance here would be ${Math.round(Lk.full * 100)}%. Rest first.</div>` : ''}
  <div class="small" style="opacity:.8;text-align:center;margin-bottom:10px">No one may help you, and leaving meditation makes the bolts stronger. Sect grounds, lonely peaks, spirit springs and the elves' forest give better luck; a stone inside a busy village gives the least.</div>
  ${!L.trial && !L.quests.some(a => a.id === 'trial') ? '<button id="tribTrial" style="width:100%;margin-bottom:8px">Find a worthy foe first (+6%)</button>' : ''}<div style="display:flex;gap:8px"><button id="tribNo" style="flex:1">Not yet</button><button id="tribYes" class="on" style="flex:1">Face it now</button></div></div>`;
  document.body.appendChild(d); if (document.pointerLockElement) document.exitPointerLock();
  d.querySelector('#tribNo').onclick = () => { d.remove(); toast('You rise from the stone. The storm can wait until you are ready.'); };
  d.querySelector('#tribYes').onclick = () => { d.remove(); startTribulation(m, Lk); };
  const tt = d.querySelector('#tribTrial'); if (tt) tt.onclick = () => { d.remove(); offerTrial(); }; }
function defiance() { let d = 0; const why = [];
  if (L.race === 2 && L.beast === 'dragon') { d += 2; why.push('dragon blood'); } else if (L.race === 2 && (L.beast === 'tiger' || L.beast === 'snake')) { d += 1; why.push('a high bloodline'); }
  const sk = Object.values(L.sk || {}).filter(v => v >= 20).length; if (sk >= 3) { d += 1; why.push('mastered skills'); }
  if (L.trial === 2) { d += 1; why.push('a slain king'); } if ((L.fame || 0) >= 80) { d += 1; why.push('great renown'); } if (L.age < 16) { d += 1; why.push('such youth'); }
  return { d, why }; }
function startTribulation(m, luck) { luck = luck || tribLuck(m); const gi = Math.min(TRIB_GRADES.length - 1, realmIdx(L.level)), G = TRIB_GRADES[gi], D = defiance();
  if (riding) dismount(); if (FORM) setForm(false, true); medSpot = m; setPose('sit', new THREE.Vector3(m.x, groundY(m.x, m.z) + m.y, m.z)); meditating = true;
  const g = new THREE.Group(); g.position.set(pos.x, 46, pos.z); scene.add(g);
  const cloudM = new THREE.MeshBasicMaterial({ color: 0x22242e, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, fog: false });
  const cloudM2 = cloudM.clone(); cloudM2.color.set(0x3a3c4c);
  const rings = []; for (let i = 0; i < 9; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(10 + i * 20, 7 + i * 3, 6, 40), i % 3 === 1 ? cloudM2 : cloudM); r.rotation.x = Math.PI / 2; r.position.y = i * 3; r.scale.z = .4; g.add(r); rings.push(r); }
  const eye = new THREE.Mesh(new THREE.CircleGeometry(16, 32), new THREE.MeshBasicMaterial({ color: G.col, transparent: true, opacity: 0, fog: false, side: THREE.DoubleSide })); eye.rotation.x = Math.PI / 2; eye.position.y = -2; g.add(eye);
  const light = new THREE.PointLight(G.col, 0, 120, 1.2); scene.add(light);
  TRIB = { G, gi, D, total: G.bolts + D.d * 3, left: G.bolts + D.d * 3, t: 0, next: 7, g, rings, eye, cloudM, light, bolts: [], dark: 0, mult: gi === TRIB_GRADES.length - 1 ? 1.6 - CEILING[L.race] * (L.race === 2 && L.beast === 'dragon' ? 1.3 : 1) : 1, helper: false, at: pos.clone(), hp0: L.hp, luck };
  banner(G.name); toast(`The sky answers your breakthrough: ${G.name}, ${TRIB.total} bolts${D.why.length ? `, made fiercer by ${D.why.join(', ')}` : ''}. Endure them alone. No one may help you.${L.hp < maxHp(L) * .9 ? ' You are not at full health: this could kill you.' : ''}`);
  SFX.thunder(.5); }
function boltMesh(from, to, col) { const pts = [], n = 14; for (let i = 0; i <= n; i++) { const k = i / n, j = i === 0 || i === n ? 0 : (1 - Math.abs(k - .5) * 2 + .4) * 2.4; pts.push(new THREE.Vector3(from.x + (to.x - from.x) * k + (Math.random() - .5) * j, from.y + (to.y - from.y) * k, from.z + (to.z - from.z) * k + (Math.random() - .5) * j)); }
  const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0), 40, .1, 5); const core = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }));
  const glow = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .38, 6), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .4, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); core.add(glow);
  for (let b = 0; b < 3; b++) { const s0 = pts[3 + Math.floor(Math.random() * 8)], e = s0.clone().add(new THREE.Vector3((Math.random() - .5) * 14, -4 - Math.random() * 8, (Math.random() - .5) * 14)); core.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(s0, e), 4, .07, 4), glow.material)); }
  scene.add(core); return core; }
function updateTribulation(dt) { const T = TRIB; if (!T) return; T.t += dt; const fadeIn = Math.min(1, T.t / 6);
  T.g.position.x += (pos.x - T.g.position.x) * dt * .3; T.g.position.z += (pos.z - T.g.position.z) * dt * .3;
  T.rings.forEach((r, i) => { r.rotation.z += dt * (.25 - i * .03); }); T.cloudM.opacity = .82 * fadeIn * (T.end ? Math.max(0, 1 - T.end / 5) : 1); T.rings[1].material.opacity = T.cloudM.opacity * .9; T.eye.material.opacity = (.25 + Math.sin(T.t * 7) * .15) * fadeIn * (T.end ? 0 : 1);
  T.dark = fadeIn * (T.end ? Math.max(0, 1 - T.end / 5) : 1);
  for (let i = T.bolts.length - 1; i >= 0; i--) { const b = T.bolts[i]; b.t -= dt; b.m.visible = b.t > 0 && (b.t > .25 || Math.random() < .5); if (b.t <= -.05) { scene.remove(b.m); b.m.geometry.dispose(); T.bolts.splice(i, 1); } }
  T.light.intensity = Math.max(0, T.light.intensity - dt * 400); T.light.position.set(pos.x, pos.y + 8, pos.z);
  if (T.end) { T.end += dt; if (T.end > 5) { scene.remove(T.g); scene.remove(T.light); TRIB = null; } return; }
  // the world reacts: animals flee, the weak tremble, the strong come to watch. Anyone who steps in is judged too.
  if (Math.floor(T.t * 2) !== Math.floor((T.t - dt) * 2)) {
    for (const A of FAUNA.list || []) { if (A.dead) continue; const d = A.g.position.distanceTo(pos); if (d < 160) { A.state = 'flee'; A.flee = 6; A.threat = pos.clone(); } }
    for (const n of npcs) { if (n.dead > 0 || n.inside) continue; const d = n.g.position.distanceTo(pos); if (d > 120) continue;
      if (n.lv >= L.level + 3 && !n.child) { n.watch = 20; } else { n.tremble = 1.5; } }
    if (HELPER && HELPER.n.g.position.distanceTo(pos) < 30 && !T.helper) { T.helper = true; T.mult = 2; const h = HELPER.n; toast(`${h.name} rushes in to shield you. The heavens roar: interference! The storm locks onto both of you and its bolts double.`); setTimeout(() => { if (!TRIB) return; T.bolts.push({ m: boltMesh(new THREE.Vector3(h.g.position.x, 68, h.g.position.z), h.g.position.clone(), T.G.col), t: .5 }); SFX.thunder(1); h.dead = 1; h.g.visible = false; HELPER = null; toast(`The lightning reduces ${h.name} to ash.`); }, 1500); } }
  if (pose !== 'sit' && !T.fled) { T.fled = true; T.mult *= 1.5; toast('You left your meditation. The heavens take it as defiance: the bolts grow stronger.'); }
  T.next -= dt; if (T.next <= 0 && T.left > 0) { T.left--; const k = T.total - T.left, last = T.left === 0;
    T.next = Math.max(1.2, 3.2 - k * .08) * (1 + Math.random() * .4);
    const at = pos.clone().add(new THREE.Vector3(0, .9, 0)); T.bolts.push({ m: boltMesh(new THREE.Vector3(pos.x + (Math.random() - .5) * 6, 44, pos.z + (Math.random() - .5) * 6), at, T.G.col), t: .45 });
    for (let j = 0; j < 2; j++) { const a = Math.random() * 6.28, r = 8 + Math.random() * 30, q = new THREE.Vector3(pos.x + Math.cos(a) * r, 0, pos.z + Math.sin(a) * r); q.y = groundY(q.x, q.z); T.bolts.push({ m: boltMesh(new THREE.Vector3(q.x, 44, q.z), q, T.G.col), t: .3 }); }
    T.light.intensity = 450; SFX.thunder(1); hurt = .5;
    // damage: a share of your health, softened by your foundation (level within the realm) and endurance, harder for the last bolts
    const base = maxHp(L) * T.G.dmg / (T.G.bolts + .8) * (last ? 1.8 : 1) * (.85 + Math.random() * .3) * T.mult * (1 - Math.min(.25, (skill('evasion') + (L.sk && L.sk.magic || 0)) / 400));
    L.hp -= Math.round(base); if (L.hp <= 0 && !T.helper && (T.spared || (T.spared === undefined && (T.spared = Math.random() < T.luck.surv * (T.fled ? .85 : 1))))) { L.hp = 1; if (!T.mercyMsg) { T.mercyMsg = true; toast('Your body should have burned to ash, but heaven stays its hand. Hold on: you will not fall while you endure.'); } } if (L.hp <= 0) { L.hp = 0; T.end = .01; toast('The final light of the storm burns through you. You fail the tribulation.'); die(`the ${T.G.name}`); return; }
    if (k % 3 === 0 || last) toast(`${last ? 'The last bolt' : `Bolt ${k} of ${T.total}`} strikes you! (${Math.round(L.hp)}/${maxHp(L)} health)`); }
  if (T.left <= 0 && T.next <= -1.5) { T.end = .01; L.quests = L.quests.filter(a => a.id !== 'trial'); L.trial = Math.max(1, L.trial || 1); L.tempered = (L.tempered || 0) + 1; const before = L.level; breakthrough(true); if (L.level > before) { L.hp = maxHp(L); toast(`The clouds part and a pillar of light falls on you. Your body is tempered by the ${T.G.name}.`); } } }
// CEILING: chance-like ceiling per people; for the last realm it makes the storm fiercer

// The breakthrough trial is optional (Samba, 2026-12-18): winning one raises your tribulation odds, but you may face the storm without it.
function trialFoe() { let f = null, bd = 1e9; for (const e of MONSTERS) { if (e.dead > 0 || !(e.tier >= 1 || e.lv >= L.level - 3) || e.lv > L.level + 8) continue; const d = e.g.position.distanceTo(pos); if (d < bd) { bd = d; f = e; } } return f; }
function offerTrial() { if (!L || L.trial || L.quests.some(a => a.id === 'trial') || $('trialAsk')) return;
  const f = trialFoe(), d = document.createElement('div'); d.id = 'trialAsk'; d.className = 'screen show'; d.style.zIndex = 40;
  d.innerHTML = `<div class="card" style="width:min(540px,100%)"><h1 style="font-size:26px;text-align:center;margin:0 0 4px">Mission: Trial of Foundation</h1><div class="sub" style="text-align:center">Optional</div>
  <p class="small" style="margin-top:12px">You stand at the peak of your realm. Defeating a worthy foe before your tribulation steadies your foundation: <b>+6% chance to survive</b> the storm, and a slain camp king may carry you two levels at once.</p>
  <p class="small">${f ? `The nearest worthy foe is <b>${esc(f.name.toLowerCase())}</b>, level ${f.lv}, about ${Math.round(f.g.position.distanceTo(pos))} m away. The arrow will lead you there.` : 'No worthy foe is near right now. The arrow will point the way when one is.'}</p>
  <p class="small" style="opacity:.8">You can also skip it and meditate at a stone to face the tribulation now, with lower odds.</p>
  <div style="display:flex;gap:8px"><button id="trNo" style="flex:1">Decline</button><button id="trYes" class="on" style="flex:1">Accept mission</button></div></div>`;
  document.body.appendChild(d); if (document.pointerLockElement) document.exitPointerLock();
  d.querySelector('#trNo').onclick = () => { d.remove(); toast('You can accept the trial later at any meditation stone.'); };
  d.querySelector('#trYes').onclick = () => { d.remove(); L.quests.push({ id: 'trial', have: 0 }); trackIdx = L.quests.length - 1; trackHidden = false; toast('Mission accepted: Trial of Foundation. Follow the arrow at the top of the screen.'); }; }
function trialDone(e) { if (!L || !L.gateToast || L.trial) return; if (e.tier >= 1 || e.lv >= L.level - 3) { L.trial = e.tier >= 3 ? 2 : 1; banner('Trial passed'); toast(`Defeating the ${e.name.toLowerCase()} steadies your foundation. Meditate at a stone to break through.${L.trial === 2 ? ' A king fell to you: your breakthrough may carry you two levels.' : ''}`); } }
function breakthrough(fromTrib) {
  if (!L.trial && !fromTrib) { toast(`Your foundation is not ready. Win a trial first: defeat a camp chief, or a monster close to your level (${Math.max(1, L.level - 3)}+). Grinding weak foes cannot open the next realm.`); return; }
  if (!fromTrib) { toast('Meditate at a stone to call the tribulation.'); return; }
  const last = realmIdx(L.level + 1) === REALMS.length - 1, ch = 1;
  if (Math.random() < ch) { const dbl = L.trial === 2 && Math.random() < .35 && L.level + 2 <= MAX_LEVEL; L.trial = 0; if (dbl) { L.level++; toast('Your power surges twice: a double breakthrough!'); } L.xp = 0; L.level++; L.hp = maxHp(L); L.gateToast = 0; pulse = 2; const R = REALMS[realmIdx(L.level)]; banner(`${R.name} realm`); toast(`Breakthrough! Lifespan is now ${lifespan(L)} years.${realmIdx(L.level) === 2 ? ' You can double jump.' : ''}`); }
  else { L.xp = Math.round(L.xp * .66); toast(last ? `The last wall holds. ${RACES[L.race].name}s rarely reach the highest realm; keep trying.` : 'The breakthrough failed. Your energy scatters, but you are unharmed.'); }
}
function sleep() {
  let hours = ((7 - L.hour) + 24) % 24; if (hours < 1) hours += 24;
  advanceAge(hours / 24 * SEC_PER_DAY); L.hour = 7; L.day++; L.hp = maxHp(L); L.energy = 100; save();
  const f = $('fade'); f.style.opacity = 1; setTimeout(() => f.style.opacity = 0, 900);
  toast(`You slept ${hours.toFixed(0)} hours. It is ${dateStr()}, age ${L.age.toFixed(1)}.`);
  if (L.age >= lifespan(L)) die('old age');
}
function claws() { const el = $('claws'); el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); }
// ---- each people's body: what it shrugs off and what hurts it more (Samba). Negative = takes more damage ----
const RESIST = [
  { phys: 0, fire: 0, cold: .1, poison: .15, dark: .1, fall: 0 },        // humans: no great weakness, steady against sickness
  { phys: -.1, fire: -.1, cold: .2, poison: .3, dark: .35, fall: .3 },   // elves: light-footed, pure-blooded against curses and venom, frail to blows and flame
  { phys: .1, fire: -.15, cold: .45, poison: .25, dark: 0, fall: .4 },   // beastkin: thick hide and fur, land like cats, fear fire
  { phys: .2, fire: .45, cold: .2, poison: .5, dark: .1, fall: .1 },     // dwarves: forge-born, stone-hard, iron stomachs
  { phys: 0, fire: .2, cold: .2, poison: .1, dark: .5, fall: .2 } ];    // spiritborn: the heavens guard them against dark arts
const DMG_NAME = { fire: 'fire', cold: 'cold', poison: 'poison', dark: 'dark magic', fall: 'falls', phys: 'blows' };
function resist(type) { return L ? (RESIST[L.race] || RESIST[0])[type] || 0 : 0; }
function damage(n, src, type = 'phys') { if (phase !== 'play') return; n = artShield(n, type); if (n <= 0) return; if (type !== 'fall' && src !== 'a fall') n = Math.max(1, Math.round(n * (1 - robeArmor()))); if (rolling() && type === 'phys' && src !== 'a fall') { if (!L.rollTold) { L.rollTold = 1; toast('You roll under the blow!'); } return; } const r = resist(type); n = Math.max(1, Math.round(n * (1 - r)));
  if (Math.abs(r) >= .3 && type !== 'phys' && (!L.resTold || L.resTold[type] !== L.day)) { (L.resTold ||= {})[type] = L.day; toast(r > 0 ? `Your ${RACES[L.race].name.toLowerCase()} body resists ${DMG_NAME[type]} (-${Math.round(r * 100)}% damage).` : `${RACES[L.race].name}s are weak to ${DMG_NAME[type]} (+${Math.round(-r * 100)}% damage).`); }
  L.hp -= n; hurt = .3; if (L.hp <= 0) die(src); }
function die(cause) {
  if (phase !== 'play') return;
  lastLife = { name: L.name, race: RACES[L.race].name, cls: CLASSES[L.cls].name, realm: REALMS[realmIdx(L.level)].name, level: L.level, age: Math.floor(L.age), cause, regions: L.regions };
  store.erase(); L = null; phase = 'rebirth'; closeAll(); player.visible = false;
  if (document.pointerLockElement) document.exitPointerLock();
  $('summary').innerHTML = [`<b style="font-size:19px">${esc(lastLife.name)}, ${lastLife.race} ${lastLife.cls}</b>`, `Died of ${esc(cause)} at age ${lastLife.age}.`, `Reached level ${lastLife.level}, ${lastLife.realm} realm.`, `Regions found: ${lastLife.regions.length ? lastLife.regions.map(esc).join(', ') : 'none'}.`].map(l => `<div style="margin:4px 0">${l}</div>`).join('');
  show('rebirth');
}
function save(force) { if (L && phase !== 'rebirth') { L.px = pos.x; L.py = pos.y; L.pz = pos.z; L.yaw = yaw; L.savedAt = Date.now(); store.set(L); cloud.set(L, force === true); } }
setInterval(save, 15000); addEventListener('pagehide', () => save(true)); addEventListener('beforeunload', () => save(true)); document.addEventListener('visibilitychange', () => { if (document.hidden) save(true); });

let currentZone = null;
async function begin(life, restore) {
  L = fixLife(life);
  show('loading'); $('loadMsg').textContent = 'Preparing your body…';
  await buildPlayerBody();
  phase = 'play'; player.visible = true;
  if (restore && L.px !== undefined) { pos.set(L.px, L.py || 0, L.pz); yaw = L.yaw ?? Math.PI; restoreHome(); offlineCatchUp(); }
  else { const F = familyHome(L); if (F) { L.home = F.id; curHome = F; L.inside = F.id; const R = F.room; pos.set(R.x - R.w / 2 + 1.7, 0, R.z - R.d / 2 + 2.8); yaw = Math.PI / 2; } const b = F ? null : birthSpot(L); if (b) { pos.copy(b); yaw = 0; } else if (!F) { pos.set(HOME.x + 1.5, .31, HOME.z + 1.5); yaw = 0; } }
  riding = false; setPose('stand'); hideScreens(); drawCottageSign(); placeHorse(); refreshNodes(); refreshForage(); if (pos.x > 350) syncWarren();
  ['hud', 'keys'].forEach(i => $(i).style.display = 'block');
  if (isTouch) { $('stick').style.display = 'block'; $('touch').style.display = 'grid'; $('keys').style.display = 'none'; }
  $('topbtn').style.display = 'flex'; currentZone = null;
  toast(restore ? `Welcome back, ${L.name}. Time has waited for you.` : `You are born as ${an(RACES[L.race].name)} ${CLASSES[L.cls].name}.`);
  save();
}

// ================= UI =================
function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('show', s.id === id)); const mb = $('medBtn'); if (mb) mb.style.display = 'none'; meditating = false; }
function hideScreens() { document.querySelectorAll('.screen').forEach(s => s.classList.remove('show')); }
const anyOverlay = () => document.querySelector('.screen.show') || dialog || lightOpen || panel || ARTCARD;
function closeAll() { closePanel(); $('target').style.display = 'none'; dialog = null; $('dialog').style.display = 'none'; lightOpen = false; $('lightp').style.display = 'none'; hideScreens(); ['hud', 'keys', 'prompt', 'acts', 'cross', 'stick', 'touch', 'topbtn'].forEach(i => $(i).style.display = 'none'); }
function toast(msg) { const d = document.createElement('div'); d.textContent = msg; $('toasts').appendChild(d); setTimeout(() => d.remove(), 5000); while ($('toasts').children.length > 4) $('toasts').firstChild.remove(); }
let bannerT; function banner(t) { const b = $('banner'); b.textContent = t; b.style.opacity = 1; clearTimeout(bannerT); bannerT = setTimeout(() => b.style.opacity = 0, 3200); }
let cRace = 0, cCls = 0, cElem = 0, cLook = 0;
function renderCreate() {
  $('looks').innerHTML = LOOKS.map((r, i) => `<button data-i="${i}" class="${i === cLook ? 'on' : ''}">${r}</button>`).join('');
  $('races').innerHTML = RACES.map((r, i) => `<button data-i="${i}" class="rcard ${i === cRace ? 'on' : ''}"><b data-i="${i}">${r.name}</b><span data-i="${i}">${RACE_LORE[i][0]}</span><i data-i="${i}">${r.h} m · lives ${r.life} years</i></button>`).join('');
  $('classes').innerHTML = CLASSES.map((c, i) => `<button data-i="${i}" class="${i === cCls ? 'on' : ''}">${c.name}</button>`).join('');
  $('elems').innerHTML = ELEMENTS.map((e, i) => `<button data-i="${i}" class="${i === cElem ? 'on' : ''}">${e[0]}</button>`).join('');
  const r = RACES[cRace], c = CLASSES[cCls];
  $('raceNote').textContent = `Strong: ${r.strong}. Weak: ${r.weak}. Adult height ${r.h} m, natural lifespan ${r.life} years.`;
  $('classNote').textContent = `Weapon: ${c.weapon}. Starting skills: ${c.skills}.`;
  $('elemWrap').style.display = (r.name === 'Spiritborn' || c.name === 'Elementalist') ? 'block' : 'none';
  $('stageCap').innerHTML = `<div class="sn">${r.name}</div><div class="st">${RACE_LORE[cRace][0]}</div><div class="sp">${c.name} · ${LOOKS[cLook]}${cRace === 2 ? ' · bloodline decided at birth' : ''} · drag to turn</div>`;
  $('raceNote').textContent = `${RACE_LORE[cRace][1]} Strong: ${r.strong}. Weak: ${r.weak}. Adult height ${r.h} m, natural lifespan ${r.life} years.`;
  if (typeof stageModel === 'function' && typeof renderer !== 'undefined') stageModel();
}
const pick = (id, f) => $(id).onclick = e => { if (e.target.dataset.i) { f(+e.target.dataset.i); renderCreate(); } };
pick('looks', i => cLook = i); pick('races', i => cRace = i); pick('classes', i => cCls = i); pick('elems', i => cElem = i);
$('born').onclick = () => {
  const useEl = RACES[cRace].name === 'Spiritborn' || CLASSES[cCls].name === 'Elementalist';
  const life = { name: ($('cname').value.trim() || 'Wanderer').slice(0, 20), look: cLook, race: cRace, cls: cCls, elem: useEl ? cElem : -1, age: START_AGE, hour: 8, day: 1, level: 1, xp: 0, hp: 0, energy: 100, coins: 10, regions: [] };
  life.weapon = null; life.weapons = []; const lines = rollFate(fixLife(life)); life.hp = maxHp(life); begin(life, false).then(() => showFate(lines));
};
$('reborn').onclick = () => { phase = 'create'; renderCreate(); show('create'); };
function escapeKey() {
  if ($('confirm').classList.contains('show')) { hideScreens(); return; }
  if (panel) { closePanel(); return; } if (dialog) { closeDialog(); return; } if (lightOpen) { toggleLight(); return; }
  if ($('menu').classList.contains('show')) hideScreens(); else { if (document.pointerLockElement) document.exitPointerLock(); renderSpeeds(); show('menu'); }
}
$('tBag').onclick = () => { if (phase === 'play') { if (panel) closePanel(); else openBag(); } };
$('tMenu').onclick = () => { if (phase === 'play') { renderSpeeds(); show('menu'); } };
$('mResume').onclick = hideScreens; $('mCam').onclick = () => { hideScreens(); toggleCam(); }; $('mLight').onclick = () => { hideScreens(); toggleLight(); };
{ const sl = $('camd'), sv = () => { $('camdV').textContent = (+sl.value).toFixed(1) + ' m'; }; const saved = +localStorage.getItem('ninefold.camdist'); if (saved) dist = saved; sl.value = dist; sv();
  sl.oninput = () => { dist = +sl.value; localStorage.setItem('ninefold.camdist', dist); sv(); }; }
{ const sl = $('sens'); sl.value = SENS; const sv = () => { $('sensV').textContent = '×' + (+sl.value).toFixed(1); }; sv(); sl.oninput = () => { SENS = +sl.value; localStorage.setItem('ninefold.sens', SENS); sv(); }; }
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
function openDialog(n) { n._op = 0;
  const dq = L.quests.find(a => questDef(a.id).type === 'deliver' && a.to === n.name && !a.have);
  if (dq) { dq.have = 1; take('parcel'); toast(`You hand the parcel to ${n.name}. Report it at the guild reception.`); }
  if (L.outfit === 'festival' && L.liked[n.name] !== L.day) { L.liked[n.name] = L.day; gainXp(4, `${n.name} likes your festival silks`); }
  const rp = repAt(n.vid); if (rp <= -45 && !n.guard && rel(n.name) < 40) { toast(`${n.name} turns away. "${oneOf(['I know what you did. Leave me be.', 'Go away. We heard all about you.', 'I have nothing to say to someone like you.'])}"`); n.fear = 2; return; }
  dialog = { n, nodes: withSocial(n, repLine(n, n.talk())), i: 0 }; meetNPC(n); renderDialog(); $('dialog').style.display = 'block'; if (document.pointerLockElement) document.exitPointerLock(); }
function closeDialog() { if (dialog) clearTimeout(dialog.tm); dialog = null; $('dialog').style.display = 'none'; if (typeof VOICE !== 'undefined') VOICE.stop(); }
function renderDialog() { const D = dialog, node = D.nodes[D.i]; $('dWho').textContent = `${D.n.name}, ${D.n.role} · ${relName(D.n.name)}`;
  // people don't answer instantly: a short pause to think, longer for a long answer, longer still for the shy and nervous
  const fr = D.n.crowd ? folkRec(D.n) : null, slow = fr ? TRAITS[fr.trait].slow : 1, wait = Math.min(3.5, (.6 + node.line.length * .012) * slow * (node.slow || 1));
  $('dLine').textContent = '…'; $('dLine').classList.add('typing'); $('dOpts').innerHTML = ''; clearTimeout(D.tm);
  D.tm = setTimeout(() => { if (dialog !== D || D.nodes[D.i] !== node) return; $('dLine').classList.remove('typing'); $('dLine').textContent = node.line; $('dOpts').innerHTML = node.opts.map((o, i) => `<button data-i="${i}">${esc(o[0])}</button>`).join(''); if (typeof VOICE !== 'undefined' && D.n.g) VOICE.say(D.n, node.line, 1, true); }, wait * 1000); }
$('dSend') && ($('dSend').onclick = () => { const q = $('dQ').value; $('dQ').value = ''; askNPC(q); });
$('dQ') && $('dQ').addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') { const q = $('dQ').value; $('dQ').value = ''; askNPC(q); } });
{ const SR = window.SpeechRecognition || window.webkitSpeechRecognition, mb = $('dMic'); if (!SR && mb) mb.style.display = 'none'; else if (mb) mb.onclick = () => { try { const r = new SR(); r.lang = 'en-GB'; r.interimResults = false; mb.classList.add('on'); r.onresult = e => { const t = e.results[0][0].transcript; $('dQ').value = t; askNPC(t); }; r.onend = () => mb.classList.remove('on'); r.onerror = () => { mb.classList.remove('on'); toast('The microphone did not catch that. You can type instead.'); }; r.start(); } catch (e) { toast('Microphone not available here. Type your question instead.'); } }; }
$('dOpts').onclick = e => { const i = e.target.dataset.i; if (i === undefined) return; const o = dialog.nodes[dialog.i].opts[+i]; if (o[2]) o[2](); if (o[1] === undefined || o[1] < 0) closeDialog(); else { dialog.i = o[1]; renderDialog(); } };
const STYLES = [['Natural', 0xffffff], ['Warm', 0xffdcb3], ['Cool', 0xc4e2ff], ['Mystic', 0xd0a8ff]];
$('styles').innerHTML = STYLES.map((s, i) => `<button data-i="${i}">${s[0]}</button>`).join('');
function syncLightPanel() { $('lpTime').value = L.hour; $('lpHour').textContent = fmtHour(L.hour); $('lpBV').textContent = brightness.toFixed(2); [...$('styles').children].forEach((b, i) => b.classList.toggle('on', i === lightStyle)); }
$('lpTime').oninput = e => { L.hour = +e.target.value; syncLightPanel(); };
$('lpBright').oninput = e => { brightness = +e.target.value; syncLightPanel(); };
$('styles').onclick = e => { if (e.target.dataset.i) { lightStyle = +e.target.dataset.i; syncLightPanel(); } };
$('lpTorch').onclick = toggleTorch; $('lpClose').onclick = toggleLight;
const fmtHour = h => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')}`;
let hudMin = localStorage.getItem('ninefold.hudMin') === '1';
$('hud').addEventListener('pointerdown', e => { e.stopPropagation(); hudMin = !hudMin; localStorage.setItem('ninefold.hudMin', hudMin ? '1' : '0'); $('hud').classList.toggle('min', hudMin); hud(); });
function hud() {
  { const fb = $('formBtn'), B = bloodOf(); if (fb) { fb.style.display = B && (FORM || L.level >= B.formLv) ? '' : 'none'; fb.textContent = FORM ? 'Human' : 'Beast'; } }
  const R = RACES[L.race], C = CLASSES[L.cls], ri = realmIdx(L.level), need = xpToNext(L.level);
  const bar = (v, c) => `<div class="bar"><i style="width:${Math.max(0, Math.min(100, v * 100)).toFixed(1)}%;background:${c}"></i></div>`;
  $('hud').classList.toggle('min', hudMin);
  if (hudMin) { $('hud').innerHTML = bar(L.hp / maxHp(L), '#d8473a') + bar(L.energy / 100, '#4aa8e8') + bar(L.xp / need, '#f1a640'); updateTracker(); return; }
  $('hud').innerHTML = `<div class="hudx">▴ hide</div><b>${esc(L.name)}</b> · ${R.name}${L.race === 2 && BLOODLINES[L.beast] ? ` (${L.beast === 'dragon' && DRAGON_KINDS[L.dragonKind] ? DRAGON_KINDS[L.dragonKind].title : BLOODLINES[L.beast].title} blood)` : ''} ${C.name}${FORM ? ' · beast form' : ''}${L.elem >= 0 ? ` (${ELEMENTS[L.elem][0]})` : ''}${L.fate ? `<div class="bl" style="opacity:.8"><span>From ${esc(L.fate.village)}, ${esc(L.fate.family)}</span></div>` : ''}
   <div class="bl" style="margin-top:4px"><span>Age <b>${L.age.toFixed(1)}</b> / ${lifespan(L)}</span><span>Height ${heightOf(L).toFixed(2)} m</span></div>
   <div class="bl" style="margin-top:4px;color:var(--gold)"><span><b>Level ${L.level}</b> · ${REALMS[ri].name}</span><span>${L.xp}/${need} XP</span></div>${bar(L.xp / need, '#f1c86a')}
   <div class="bl"><span>Health</span><span>${Math.ceil(L.hp)}/${Math.round(maxHp(L))}</span></div>${bar(L.hp / maxHp(L), '#d8473a')}
   <div class="bl"><span>Energy</span><span>${Math.round(L.energy)}</span></div>${bar(L.energy / 100, '#4aa8e8')}
   <div class="bl"><span>${dateStr(true)}, ${fmtHour(L.hour)}</span><span>${L.coins} coins${ss('low') ? ` · ${ss('low')} stones` : ''}${L.sect ? ` · ${L.merit} merit` : ''}</span></div>
   <div class="bl" style="opacity:.85"><span>${CLIM ? SEASON_NAME[CLIM.cal.season] + ' · ' + CLIM.label : ''}</span><span>${CLIM ? Math.round(CLIM.temp) + '°C' : ''}</span></div>
   ${L.guild ? `<div class="bl"><span>${RANKS[L.guild.rank].name}-rank adventurer</span><span>${fp ? '1st' : '3rd'} person</span></div>` : ''}

   ${timeSpeed > 1 ? `<div class="bl" style="color:#ff9a7a"><span>Preview speed ×${timeSpeed}</span></div>` : ''}`;
}

// ================= MAIN LOOP =================
const clock = new THREE.Clock();
let hudT = 0, regionT = 0;
const tmpC = new THREE.Color(), camTarget = new THREE.Vector3(), tv = new THREE.Vector3();
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
  grassTime.value = t; if (lights.riverTex) lights.riverTex.offset.y = -t * .25;
  if (phase === 'play' && L) update(dt, t);
  lighting(L ? (CLIM ? solarHour(L.hour, CLIM.sun) : L.hour) : 17.2, t, dt);
  for (const n of npcs) if (phase !== 'play') animate(n.rig, n.st, t);
  if (phase !== 'play') { const a = t * .04; camera.position.set(Math.sin(a) * 30, 9, Math.cos(a) * 30 - 2); camera.lookAt(0, 2.5, 0); }
  if (phase === 'create' && $('create').classList.contains('show')) { stageModel(); stageFrame(dt, t); return; }
  renderer.render(scene, camera);
}
// ================= ARTS: techniques you learn by watching a teacher, copying, reading scrolls, deciphering tablets and awakening your blood =================
// Samba's design (2026-12-18), built as our own version of the cultivation-genre pattern: every art has an effect, a cost, requirements and a
// source, plus its own input (a skill button and a unique combo). You SEE an art before you learn it (the teacher demonstrates it, or a spirit
// echo of the carver or of your ancestors performs it), then you train in timed sessions: the teacher repeats the form and your character copies
// it a beat late and badly at first, the errors shrinking as the progress bar fills. Learned arts grow with use (mastery) and, once mastered, can
// evolve through insight while meditating.
var ART_GRADE = ['Ordinary', 'Earth', 'Heaven', 'Mysterious'], ART_GRADE_T = [1, 1.5, 2.2, 3], ART_SESSION = 20; // seconds of real drilling per session
var ART_COMBO = { jump_atk: 'Jump, then Attack in the air', roll_atk: 'Roll, then Attack as you rise', run_atk: 'Attack while running', crouch_atk: 'Crouch, then Attack', kneel_atk: 'Kneel, then Attack', spell_atk: 'Spell, then Attack at once',
  crouch_spell: 'Crouch, then Spell', kneel_spell: 'Kneel, then Spell', jump_spell: 'Jump, then Spell in the air', run_spell: 'Spell while running', roll_roll: 'Roll twice quickly' };
var ARTS = {
  swallow_kick: { name: 'Rising Swallow Kick', evo: 'Twin Swallow Kick', grade: 0, el: 'Body', skill: 'fist', combo: 'jump_atk', cost: 8, cd: 4, form: 'kick', dur: .75, hitK: .42, col: 0xcfeaff, tlv: 1,
    src: 'Any fist teacher (monks, brawlers) or a Martial Artist teacher', req: [], desc: 'You spring up, chamber the knee and snap a rising kick into the foe: 1.7× your fist strike, and it throws them back two strides.' },
  crescent_sweep: { name: 'Crescent Moon Sweep', evo: 'Full Moon Sweep', grade: 1, el: 'Metal', skill: 'sword', need: 'sword', combo: 'roll_atk', cost: 12, cd: 6, form: 'sweep', dur: .9, hitK: .55, col: 0xe8f2ff, tlv: 4,
    src: 'Guards and soldiers who know the sword', req: [['skill', 'sword', 8]], desc: 'A full turning cut in a silver crescent: it strikes every foe within 3.6 m around you at 1.3×.' },
  comet_thrust: { name: 'Piercing Comet Thrust', evo: 'Seven-Star Thrust', grade: 1, el: 'Metal', skill: 'spear', need: 'spear', combo: 'run_atk', cost: 12, cd: 6, form: 'thrust', dur: .8, hitK: .45, col: 0xfff0b0, tlv: 4,
    src: 'Spear and lance teachers', req: [['skill', 'spear', 8]], desc: 'A lunging thrust that carries you two metres forward and pierces every foe in a 7 m line at 1.9×.' },
  triple_volley: { name: 'Three Swallows Volley', evo: 'Five Swallows Volley', grade: 1, el: 'Wind', skill: 'bow', need: 'bow', combo: 'crouch_atk', cost: 10, cd: 5, form: 'volley', dur: .9, hitK: .62, col: 0xc8ffd8, tlv: 4,
    src: 'Hunters, archers and rangers', req: [['skill', 'bow', 8], ['level', 5]], desc: 'Three arrows loosed in one breath, fanned so they find up to three targets ahead.' },
  azure_ward: { name: 'Azure Ward', evo: 'Azure Bastion', grade: 1, el: 'Water', skill: 'magic', magic: 1, combo: 'crouch_spell', cost: 18, cd: 20, form: 'ward', dur: 1, hitK: .6, col: 0x7ab8ff,
    src: "A scroll sold by Sable the wandering mage", req: [['skill', 'magic', 5]], desc: 'A shell of blue light that swallows the next 30 + 5 × level damage, for 12 s.' },
  gale_step: { name: 'Gale Step', evo: 'Thousand-Gale Step', grade: 1, el: 'Wind', skill: 'evasion', combo: 'roll_roll', cost: 10, cd: 3, form: 'dash', dur: .45, hitK: .1, col: 0xb8ffe8,
    src: 'A stone tablet deep in Hollowroot Warren, carved by a forgotten scout', req: [], desc: 'You vanish into a gust and reappear 7 m ahead. Nothing can hit you during the step.' },
  ember_lotus: { name: 'Ember Lotus Bloom', evo: 'Thousand-Petal Inferno', grade: 2, el: 'Fire', skill: 'magic', magic: 1, combo: 'kneel_spell', cost: 25, cd: 12, form: 'lotus', dur: 1.3, hitK: .7, col: 0xff7a2a,
    src: 'A tablet in the ruins of the Hollow Bell Sect', req: [['realm', 1], ['skill', 'magic', 10]], desc: 'Flames open around you like lotus petals: every foe within 6 m burns for 2.2× your spell.' },
  beast_roar: { name: 'Beast-King Roar', evo: 'Heaven-Shaking Roar', grade: 2, el: 'Blood', skill: 'fist', combo: 'jump_spell', cost: 20, cd: 15, form: 'roar', dur: 1.2, hitK: .45, col: 0xffd27a,
    src: 'Awakened, not taught: a vision of your ancestors, for dragon and tiger blood from level 10', req: [['blood', ['dragon', 'tiger']], ['level', 10]], desc: 'A roar from the blood of beast kings: foes in a 10 m cone take 1.2× damage, are thrown back and freeze for 2.5 s.' },
  moonveil_step: { name: 'Moonveil Step', evo: 'Moon-Shadow Passage', grade: 1, el: 'Moon', skill: 'magic', magic: 1, combo: 'run_spell', cost: 14, cd: 6, form: 'blink', dur: .6, hitK: .35, col: 0xe0e8ff, tlv: 6,
    src: 'Elf mages of Lanternleaf and Silverbough (they teach only elves)', req: [['race', 1], ['level', 6]], desc: 'You fold into moonlight and step out 10 m ahead, through anyone in the way.' },
  stoneheart: { name: 'Stoneheart Body', evo: 'Mountain Heart Body', grade: 1, el: 'Earth', skill: 'fist', combo: 'kneel_atk', cost: 15, cd: 25, form: 'stance', dur: 1.1, hitK: .7, col: 0xc8a070, tlv: 5,
    src: 'Dwarf masters of Deepforge', req: [['any', [['race', 3], ['cls', 'Martial Artist']]]], desc: 'You root into a deep stance and harden: physical blows do half damage for 15 s.' },
  starfall_palm: { name: 'Starfall Palm', evo: 'Heaven-Falling Palm', grade: 2, el: 'Star', skill: 'fist', combo: 'spell_atk', cost: 22, cd: 14, form: 'palm', dur: 1.1, hitK: .6, col: 0xd8c8ff,
    src: 'The secret realm behind the Starveil Gate, guarded by its Warden', req: [['realm', 1], ['level', 12]], desc: 'Your palm calls down a pillar of starlight on the foe ahead: 3× damage to everything within 3 m of it.' },
};
var artCd = {}, ART_FX = [], ARTCARD = null, TRAIN = null, ARTUSE = null, INBUF = [], ARTGHOST = null;
function artKnown(id) { return !!(L.mv && L.mv[id]); }
function artPow(id) { const a = ARTS[id], R = RACES[L.race], C = CLASSES[L.cls], m = L.mv[id] || { m: 0 };
  let p = (8 + L.level * 3) * (a.magic ? R.mag * (C.magic ? 1 : .7) * focusMul() : R.phy) * (1 + skill(a.skill) / 100) * (1 + (m.m || 0) / 250) * (m.ev ? 1.4 : 1);
  if (a.need && WEAPONS[L.weapon]) p *= weaponPower(L.weapon).pow; return p; }
function reqOK(r) { const [k, a, b] = r;
  if (k === 'skill') return [`${SKILLS[a]} ${b}+ (you: ${Math.round(skill(a))})`, skill(a) >= b];
  if (k === 'level') return [`Level ${a}+ (you: ${L.level})`, L.level >= a];
  if (k === 'realm') return [`${REALMS[a].name} realm (level ${REALMS[a].min}+)`, realmIdx(L.level) >= a];
  if (k === 'race') return [`${RACES[a].name}s only`, L.race === a];
  if (k === 'cls') return [`${a}s`, CLASSES[L.cls].name === a];
  if (k === 'blood') return [`${a.map(x => BLOODLINES[x].title).join(' or ')} bloodline`, L.race === 2 && a.includes(L.beast)];
  if (k === 'any') { const s = a.map(reqOK); return [s.map(x => x[0]).join(' or '), s.some(x => x[1])]; } return ['?', true]; }
function artReqs(id) { return ARTS[id].req.map(reqOK); }
function artReady(id) { return artReqs(id).every(r => r[1]); }
// how many 20-second sessions it takes: grade × (1 / your learning speed for that skill) × the source's quality
function artSessions(id, q) { return Math.max(1, Math.ceil(2 * ART_GRADE_T[ARTS[id].grade] / (learnRate(ARTS[id].skill) * q))); }
function teacherQ(n) { return Math.max(.8, Math.min(1.5, .8 + (n.lv || 1) / 40)); }
function teacherArt(n) { const k = teachSkill(n); if (!k) return null; const race = n.race !== undefined ? n.race : vRace(n.vid);
  if (race === 3 && (n.lv || 1) >= 5) return 'stoneheart';
  if (race === 1 && k === 'magic') return 'moonveil_step';
  for (const [id, a] of Object.entries(ARTS)) if (a.tlv && a.skill === k && !a.magic && id !== 'stoneheart' && (n.lv || 1) >= a.tlv) return id;
  return null; }

// ---- the forms: keyframed whole-body poses, played by teachers, spirit echoes and you ----
// Bones: H hips, S spine, C chest, Hd head, LA/RA upper arms, LF/RF forearms, LT/RT thighs, LS/RS shins. y = lift (m), f = slide forward (m).
var FORMN = { H: [0, 0, 0], S: [0, 0, 0], C: [0, 0, 0], Hd: [0, 0, 0], LA: [0, 0, -1.2], RA: [0, 0, 1.2], LF: [0, -.15, 0], RF: [0, .15, 0], LT: [0, 0, 0], RT: [0, 0, 0], LS: [0, 0, 0], RS: [0, 0, 0], y: 0, f: 0 };
var FORMS = {
  kick: [[0, {}], [.2, { S: [.15, 0, 0], LT: [-.5, 0, 0], RT: [-.5, 0, 0], LS: [.9, 0, 0], RS: [.9, 0, 0], LA: [-.6, 0, -.5], RA: [-.6, 0, .5], LF: [0, -1.2, 0], RF: [0, 1.2, 0] }],
    [.32, { S: [-.1, 0, 0], RT: [-1.6, 0, 0], RS: [1.9, 0, 0], LT: [-.15, 0, 0], LS: [.2, 0, 0], LA: [0, 0, -.35], RA: [0, 0, .35], y: .45 }],
    [.45, { S: [-.28, 0, 0], H: [0, -.2, 0], RT: [-2.0, 0, .1], RS: [.05, 0, 0], LT: [.1, 0, 0], LA: [0, 0, -.1], RA: [0, 0, .1], y: .6 }],
    [.7, { S: [-.05, 0, 0], RT: [-.9, 0, 0], RS: [1.4, 0, 0], LA: [0, 0, -.6], RA: [0, 0, .6], y: .15 }], [1, {}]],
  sweep: [[0, {}], [.3, { H: [0, .9, 0], S: [.15, .3, 0], LT: [-.45, 0, -.2], RT: [-.2, 0, .2], LS: [.7, 0, 0], RS: [.5, 0, 0], RA: [-.4, .8, -.2], RF: [0, 1.4, 0], LA: [-.3, 0, -.6] }],
    [.6, { H: [0, -2.6, 0], S: [.2, -.3, 0], LT: [-.5, 0, -.25], RT: [-.4, 0, .25], LS: [.8, 0, 0], RS: [.8, 0, 0], RA: [-.2, -.6, -.05], RF: [0, .1, 0], LA: [-.2, 0, -.3] }],
    [.8, { H: [0, -6.28, 0], S: [.1, 0, 0], RA: [-.6, 0, .6], LT: [-.2, 0, 0], RT: [-.2, 0, 0], LS: [.3, 0, 0], RS: [.3, 0, 0] }], [1, { H: [0, -6.28, 0] }]],
  thrust: [[0, {}], [.3, { H: [0, .5, 0], S: [-.05, .3, 0], RA: [.5, .3, .9], RF: [0, 1.6, 0], LA: [-1.1, -.3, -.3], LT: [-.3, 0, 0], LS: [.4, 0, 0] }],
    [.5, { H: [0, -.35, 0], S: [.35, -.2, 0], LT: [-1.0, 0, 0], LS: [.9, 0, 0], RT: [.55, 0, 0], RS: [.1, 0, 0], RA: [-1.45, .3, .15], RF: [0, .05, 0], LA: [.4, 0, -.9], f: 1.1 }],
    [.75, { S: [.25, 0, 0], LT: [-.8, 0, 0], LS: [.8, 0, 0], RT: [.4, 0, 0], RA: [-1.3, .3, .3], RF: [0, .3, 0], f: 1.1 }], [1, { f: 0 }]],
  volley: [[0, {}], [.3, { H: [0, .9, 0], S: [0, -.6, 0], Hd: [0, -.8, 0], LA: [-1.5, 0, 0], LF: [0, 0, 0], RA: [-1.3, .4, .2], RF: [0, 1.4, 0], LT: [0, 0, -.15], RT: [0, 0, .15] }],
    [.58, { H: [0, .9, 0], S: [-.05, -.6, 0], Hd: [0, -.8, 0], LA: [-1.5, 0, 0], LF: [0, 0, 0], RA: [-1.3, 1.3, -.1], RF: [0, 2.4, 0], LT: [0, 0, -.15], RT: [0, 0, .15] }],
    [.66, { H: [0, .9, 0], S: [-.05, -.6, 0], Hd: [0, -.8, 0], LA: [-1.5, 0, 0], LF: [0, 0, 0], RA: [-.6, 1.4, .3], RF: [0, .6, 0], LT: [0, 0, -.15], RT: [0, 0, .15] }], [1, {}]],
  ward: [[0, {}], [.35, { S: [.1, 0, 0], LA: [-1.1, -.5, -.3], RA: [-1.1, .5, .3], LF: [0, -1.5, 0], RF: [0, 1.5, 0], LT: [-.2, 0, 0], RT: [-.2, 0, 0], LS: [.35, 0, 0], RS: [.35, 0, 0] }],
    [.7, { S: [-.12, 0, 0], Hd: [-.25, 0, 0], LA: [-.3, 0, .5], RA: [-.3, 0, -.5], LF: [0, -.2, 0], RF: [0, .2, 0], LT: [0, 0, -.12], RT: [0, 0, .12] }], [1, {}]],
  dash: [[0, {}], [.25, { S: [.55, 0, 0], LA: [.9, 0, -1], RA: [.9, 0, 1], LT: [-1.1, 0, 0], LS: [.9, 0, 0], RT: [.5, 0, 0], RS: [.6, 0, 0], y: .1 }],
    [.75, { S: [.5, 0, 0], LA: [1.1, 0, -.9], RA: [1.1, 0, .9], LT: [.4, 0, 0], RT: [-1.0, 0, 0], RS: [1.0, 0, 0], y: .15 }], [1, {}]],
  lotus: [[0, {}], [.3, { S: [.3, 0, 0], Hd: [.2, 0, 0], LT: [-1.3, 0, 0], RT: [-1.3, 0, 0], LS: [2.0, 0, 0], RS: [2.0, 0, 0], LA: [-1.0, -.8, -.4], RA: [-1.0, .8, .4], LF: [0, -1.9, 0], RF: [0, 1.9, 0], y: -.45 }],
    [.55, { S: [.1, 0, 0], LT: [-.6, 0, -.2], RT: [-.6, 0, .2], LS: [1.0, 0, 0], RS: [1.0, 0, 0], LA: [-.6, -.3, -.6], RA: [-.6, .3, .6], LF: [0, -.6, 0], RF: [0, .6, 0], y: -.2 }],
    [.75, { S: [-.15, 0, 0], Hd: [-.2, 0, 0], LA: [0, 0, .4], RA: [0, 0, -.4], LF: [0, 0, 0], RF: [0, 0, 0], LT: [0, 0, -.18], RT: [0, 0, .18] }], [1, {}]],
  roar: [[0, {}], [.3, { S: [.35, 0, 0], C: [.15, 0, 0], Hd: [.3, 0, 0], LA: [.5, 0, -.9], RA: [.5, 0, .9], LF: [0, -1.2, 0], RF: [0, 1.2, 0], LT: [-.5, 0, -.3], RT: [-.5, 0, .3], LS: [.8, 0, 0], RS: [.8, 0, 0], y: -.12 }],
    [.5, { S: [-.3, 0, 0], C: [-.2, 0, 0], Hd: [-.5, 0, 0], LA: [.6, 0, -.3], RA: [.6, 0, .3], LF: [0, -.5, 0], RF: [0, .5, 0], LT: [-.35, 0, -.3], RT: [-.35, 0, .3], LS: [.5, 0, 0], RS: [.5, 0, 0], y: -.05 }],
    [.85, { S: [-.2, 0, 0], Hd: [-.35, 0, 0], LA: [.5, 0, -.4], RA: [.5, 0, .4], LT: [-.3, 0, -.3], RT: [-.3, 0, .3], LS: [.45, 0, 0], RS: [.45, 0, 0] }], [1, {}]],
  blink: [[0, {}], [.3, { S: [.25, 0, 0], LA: [-1.0, .6, .4], RA: [-1.0, -.6, -.4], LF: [0, -1.8, 0], RF: [0, 1.8, 0], LT: [-.5, 0, 0], RT: [-.5, 0, 0], LS: [.9, 0, 0], RS: [.9, 0, 0], y: -.15 }],
    [.55, { H: [0, 3.14, 0], S: [.1, 0, 0], LA: [-.2, 0, -.2], RA: [-.2, 0, .2], LT: [-.1, 0, 0], RT: [-.1, 0, 0], y: .2 }], [.8, { H: [0, 6.28, 0] }], [1, { H: [0, 6.28, 0] }]],
  stance: [[0, {}], [.35, { S: [.05, 0, 0], LT: [-1.0, 0, -.45], RT: [-1.0, 0, .45], LS: [1.3, 0, 0], RS: [1.3, 0, 0], LA: [.5, 0, -1.3], RA: [.5, 0, 1.3], LF: [0, -2.1, 0], RF: [0, 2.1, 0], y: -.3 }],
    [.7, { S: [.0, 0, 0], C: [-.1, 0, 0], LT: [-1.0, 0, -.45], RT: [-1.0, 0, .45], LS: [1.3, 0, 0], RS: [1.3, 0, 0], LA: [-.3, 0, -1.0], RA: [-.3, 0, 1.0], LF: [0, -.3, 0], RF: [0, .3, 0], y: -.3 }], [1, {}]],
  palm: [[0, {}], [.35, { S: [-.15, -.3, 0], Hd: [-.3, 0, 0], RA: [-.2, 0, -1.4], RF: [0, .2, 0], LA: [-.5, 0, -.9], LT: [-.2, 0, 0], RT: [-.1, 0, 0], LS: [.3, 0, 0] }],
    [.6, { S: [.35, .2, 0], RA: [-1.5, .2, .2], RF: [0, 0, 0], LA: [.4, 0, -1.0], LF: [0, -1.4, 0], LT: [-.9, 0, 0], LS: [.9, 0, 0], RT: [.35, 0, 0], RS: [.15, 0, 0], y: -.15 }],
    [.85, { S: [.25, .1, 0], RA: [-1.4, .2, .3], LA: [.3, 0, -1.0], LF: [0, -1.4, 0], LT: [-.7, 0, 0], LS: [.7, 0, 0], RT: [.3, 0, 0], y: -.1 }], [1, {}]],
};
var FORM_BONES = { H: 'hips', S: 'spine', C: 'chest', Hd: 'head', LA: 'leftUpperArm', RA: 'rightUpperArm', LF: 'leftLowerArm', RF: 'rightLowerArm', LT: 'leftUpperLeg', RT: 'rightUpperLeg', LS: 'leftLowerLeg', RS: 'rightLowerLeg' };
function formAt(form, k) { const K = FORMS[form] || FORMS.kick; k = Math.max(0, Math.min(1, k)); let i = 0; while (i < K.length - 2 && K[i + 1][0] < k) i++;
  const [k0, A] = K[i], [k1, B] = K[i + 1], u = k1 > k0 ? (k - k0) / (k1 - k0) : 1, s = u * u * (3 - 2 * u), out = {};
  for (const b in FORMN) { const a = A[b] ?? FORMN[b], c = B[b] ?? FORMN[b]; out[b] = Array.isArray(a) ? [a[0] + (c[0] - a[0]) * s, a[1] + (c[1] - a[1]) * s, a[2] + (c[2] - a[2]) * s] : a + (c - a) * s; } return out; }
// called at the end of animate(): the form overrides the body; err makes a beginner's copy sloppy (wobbling joints, smaller motion)
function artPose(rig, st, t) { const A = st.art; if (!A) return; const P = formAt(ARTS[A.id] ? ARTS[A.id].form : A.id, A.k), e = A.err || 0, amp = 1 - e * .35;
  let i = 0; for (const b in FORM_BONES) { const v = P[b], n = e * .28; i++;
    const w = (j) => Math.sin(t * (5 + i * .7) + (A.seed || 0) + i * 1.9 + j) * n;
    rig.set(FORM_BONES[b], v[0] * amp + w(0), v[1] * (b === 'H' ? 1 : amp) + w(1) * .5, v[2] * (b === 'LA' || b === 'RA' ? 1 : amp) + w(2) * .6); }
  rig.set('leftFoot', -P.LS[0] * .3, 0, 0); rig.set('rightFoot', -P.RS[0] * .3, 0, 0); st.artLift = P.y * amp; st.artFwd = P.f; }

// ---- effects: our own light-and-particle VFX (rings, crescents, petals, pillars), all additive so they glow at night ----
function fxMat(col, op) { return new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op ?? .8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }); }
function fxAdd(obj, life, upd) { scene.add(obj); ART_FX.push({ obj, t: 0, life, upd }); return obj; }
function fxTick(dt) { for (let i = ART_FX.length - 1; i >= 0; i--) { const f = ART_FX[i]; f.t += dt; const k = f.t / f.life; if (k >= 1) { scene.remove(f.obj); f.obj.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); ART_FX.splice(i, 1); continue; } f.upd && f.upd(f.obj, k, dt); } }
function fxRing(p, r, col, life = .7, y = .15) { const m = new THREE.Mesh(new THREE.RingGeometry(.85, 1, 48), fxMat(col)); m.rotation.x = -Math.PI / 2; m.position.set(p.x, p.y + y, p.z);
  return fxAdd(m, life, (o, k) => { o.scale.setScalar(.2 + r * k); o.material.opacity = .9 * (1 - k); }); }
function fxCrescent(p, yaw0, r, col, spin = 1) { const m = new THREE.Mesh(new THREE.RingGeometry(r * .7, r, 40, 1, 0, Math.PI * 1.1), fxMat(col, .85)); m.rotation.x = -Math.PI / 2; m.position.set(p.x, p.y + .9, p.z);
  return fxAdd(m, .45, (o, k) => { o.rotation.z = yaw0 + spin * k * 6.28; o.material.opacity = .85 * (1 - k); o.scale.setScalar(.8 + k * .3); }); }
function fxBurst(p, col, n = 18, sp = 4, life = .8) { const g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), v = []; for (let i = 0; i < n; i++) { a.set([p.x, p.y, p.z], i * 3); v.push(new THREE.Vector3(Math.random() - .5, Math.random() * .8, Math.random() - .5).normalize().multiplyScalar(sp * (.4 + Math.random() * .6))); }
  g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: col, size: .22, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  return fxAdd(pts, life, (o, k, dt) => { const P = o.geometry.attributes.position; for (let i = 0; i < n; i++) { P.setXYZ(i, P.getX(i) + v[i].x * dt, P.getY(i) + v[i].y * dt, P.getZ(i) + v[i].z * dt); v[i].y -= 3 * dt; } P.needsUpdate = true; o.material.opacity = 1 - k; }); }
function fxPillar(p, col, r = 1.4, h = 30, life = .9) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * .6, h, 20, 1, true), fxMat(col, .7)); m.position.set(p.x, p.y + h / 2, p.z);
  return fxAdd(m, life, (o, k) => { o.scale.set(1 - k * .7, 1, 1 - k * .7); o.material.opacity = .8 * (1 - k); }); }
function fxShell(holder, col, life) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), fxMat(col, .25)); return fxAdd(m, life, (o, k) => { o.position.copy(holder.position); o.position.y += .9; o.scale.set(.75, 1.15, .75); o.material.opacity = .22 + Math.sin(k * 60) * .05; }); }
function fxLotus(p, col) { for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28, m = new THREE.Mesh(new THREE.ConeGeometry(.35, 1.6, 6), fxMat(i % 2 ? 0xffb040 : col, .85)); m.position.set(p.x, p.y, p.z);
    fxAdd(m, 1.1, (o, k) => { const r = 1 + k * 5; o.position.set(p.x + Math.cos(a) * r, p.y + .5 + Math.sin(k * 3) * .8, p.z + Math.sin(a) * r); o.rotation.set(Math.sin(a) * 1.2 * k, 0, -Math.cos(a) * 1.2 * k); o.material.opacity = .9 * (1 - k); }); }
  fxRing(p, 6.5, col, 1); fxBurst(p.clone().setY(p.y + .5), 0xffc060, 40, 6, 1.1); }
// what the art looks like when it lands (also used by demonstrations, with no damage)
function artVisual(id, from, yaw0, at) { const a = ARTS[id], fwd = new THREE.Vector3(Math.sin(yaw0), 0, Math.cos(yaw0)), c = a.col;
  if (id === 'swallow_kick') { const p = from.clone().addScaledVector(fwd, 1.2).setY(from.y + 1.3); fxBurst(p, c, 16, 3); fxRing(p.clone().setY(from.y), 2, c, .4); }
  if (id === 'crescent_sweep') { fxCrescent(from, yaw0, 3.6, c, 1); fxRing(from, 3.6, c, .5, .9); }
  if (id === 'comet_thrust') { for (let i = 1; i <= 7; i++) setTimeout(() => fxBurst(from.clone().addScaledVector(fwd, i).setY(from.y + 1.1), c, 6, 1.5, .4), i * 25); }
  if (id === 'triple_volley') fxBurst(from.clone().addScaledVector(fwd, .8).setY(from.y + 1.4), c, 12, 2);
  if (id === 'azure_ward') { fxRing(from, 2, c, .8, .1); fxBurst(from.clone().setY(from.y + 1), c, 24, 2.5); }
  if (id === 'gale_step') { fxBurst(from.clone().setY(from.y + .9), c, 30, 3.5, .6); fxRing(from, 2.5, c, .4); }
  if (id === 'ember_lotus') fxLotus(from, c);
  if (id === 'beast_roar') { for (let i = 0; i < 3; i++) setTimeout(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 40, 1, -.6, 1.2), fxMat(c)); m.rotation.set(-Math.PI / 2, 0, yaw0 - Math.PI / 2 + .6 - 1.2 / 2 + Math.PI / 2 - .6); m.position.set(from.x, from.y + 1.4, from.z); m.rotation.z = Math.PI / 2 - yaw0 - .6 + .6;
      fxAdd(m, .7, (o, k) => { o.scale.setScalar(1 + k * 10); o.material.opacity = .8 * (1 - k); }); }, i * 120); fxBurst(from.clone().setY(from.y + 1.6), c, 20, 3); }
  if (id === 'moonveil_step') { fxBurst(from.clone().setY(from.y + .9), c, 26, 2, .7); fxRing(from, 1.8, c, .5); }
  if (id === 'stoneheart') { fxRing(from, 2.2, c, .7, .05); fxBurst(from.clone().setY(from.y + .2), 0x9a7a50, 22, 2.5); }
  if (id === 'starfall_palm') { const p = at || from.clone().addScaledVector(fwd, 8); p.y = groundY(p.x, p.z); fxPillar(p, c, 1.5, 36, 1); setTimeout(() => { fxRing(p, 3.4, c, .6); fxBurst(p.clone().setY(p.y + .3), 0xffffff, 30, 5); }, 280); }
}

// ---- using an art in a fight ----
function foesIn(r, dot, origin = pos, dir) { const f = dir || new THREE.Vector3(Math.sin(player.rotation.y), 0, Math.cos(player.rotation.y)), out = [];
  for (const e of enemies()) { if (e.dead > 0 || !e.g.visible) continue; const to = e.g.position.clone().sub(origin); to.y = 0; const d = to.length(); if (d < r && (dot <= -1 || d < .6 || to.normalize().dot(f) > dot)) out.push(e); } return out; }
function shove(e, from, dist) { const to = e.g.position.clone().sub(from).setY(0); if (to.lengthSq() < 1e-4) return; to.normalize(); for (let i = 0; i < 6; i++) { const nx = e.g.position.x + to.x * dist / 6, nz = e.g.position.z + to.z * dist / 6; if (blocked(nx, nz, .4, e.g.position.y)) break; e.g.position.x = nx; e.g.position.z = nz; } }
function useArt(id, quiet) { if (!L || !artKnown(id)) return false; const a = ARTS[id];
  if (TRAIN || ARTUSE || riding || FORM || CLIMBING) return false;
  if ((artCd[id] || 0) > 0) { if (!quiet) toast(`${a.name} is not ready yet (${Math.ceil(artCd[id])} s).`); return false; }
  if (a.need && (!WEAPONS[L.weapon] || WEAPONS[L.weapon].kind !== a.need)) { if (!quiet) toast(`${a.name} needs a ${a.need} in your hand.`); return false; }
  if (L.energy < a.cost) { if (!quiet) toast(`Not enough energy for ${a.name} (${a.cost}).`); return false; }
  if (a.need && !drawn) drawWeapon();
  L.energy -= a.cost; artCd[id] = a.cd; atkCd = Math.max(atkCd, a.dur * .8); drawT = 8; if (stance !== 'stand' && id !== 'stoneheart') { stance = 'stand'; updateMoveBtns(); }
  const yaw0 = player.rotation.y; ARTUSE = { id, k: 0, done: false, yaw: yaw0 }; pv.st.art = { id, k: 0, err: 0, seed: 0 };
  const M = L.mv[id]; M.m = Math.min(100, (M.m || 0) + 4 * learnRate(a.skill)); practice(a.skill, 1.2); if (M.m >= 100 && !M.told) { M.told = 1; toast(`You have mastered ${a.name}. Meditate on it, and insight may change it.`); }
  if (a.magic) SFX.spell && SFX.spell(); else SFX.swing && SFX.swing();
  return true; }
function artImpact(id, yaw0) { const a = ARTS[id], P = artPow(id), fwd = new THREE.Vector3(Math.sin(yaw0), 0, Math.cos(yaw0)), from = pos.clone(); let hit = 0, at = null;
  if (id === 'swallow_kick') { const [e] = foesIn(3.2, .3); if (e) { hitEnemy(e, P * 1.7); shove(e, pos, 2); hit++; if (L.mv[id].ev) setTimeout(() => e.dead <= 0 && hitEnemy(e, P * .9), 180); } }
  if (id === 'crescent_sweep') for (const e of foesIn(3.6, -2)) { hitEnemy(e, P * 1.3); hit++; }
  if (id === 'comet_thrust') { for (let i = 0; i < 8; i++) { const nx = pos.x + fwd.x * .25, nz = pos.z + fwd.z * .25; if (blocked(nx, nz, .22, pos.y)) break; pos.x = nx; pos.z = nz; }
    for (const e of enemies()) { if (e.dead > 0 || !e.g.visible) continue; const to = e.g.position.clone().sub(from).setY(0), along = to.dot(fwd), side = Math.abs(to.x * fwd.z - to.z * fwd.x); if (along > 0 && along < 7 && side < 1) { hitEnemy(e, P * 1.9); hit++; } } }
  if (id === 'triple_volley') { const fs = foesIn(Math.min(70, 18 + L.level * 1.2), .6); for (let i = 0; i < (L.mv[id].ev ? 5 : 3); i++) { const s = (i - 1) * .14, d = aimDir().clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), s); castBolt(fs[i] || null, P * .9, d, true); } hit = 1; }
  if (id === 'azure_ward') { const amt = (30 + L.level * 5) * (L.mv[id].ev ? 1.6 : 1); L.ward = { hp: amt, t: 12 }; if (L.wardFx) L.wardFx.life = 0; L.wardFx = fxShell(player, a.col, 12); toast(`Azure Ward: it will swallow ${Math.round(amt)} damage.`); }
  if (id === 'gale_step' || id === 'moonveil_step') { const far = id === 'gale_step' ? 7 : 10; artIframe = .45; artVisual(id, pos.clone(), yaw0);
    for (let i = 0; i < far * 4; i++) { const nx = pos.x + fwd.x * .25, nz = pos.z + fwd.z * .25; if (id === 'gale_step' && blocked(nx, nz, .22, pos.y)) break; if (id === 'moonveil_step' && blocked(nx, nz, .22, pos.y) && i > far * 4 - 4) break; pos.x = nx; pos.z = nz; }
    while (blocked(pos.x, pos.z, .22, pos.y) && pos.distanceTo(from) > .3) { pos.x -= fwd.x * .25; pos.z -= fwd.z * .25; } pos.y = Math.max(pos.y, floorAt(pos.x, pos.z, .15, pos.y + 1)); mvel.set(fwd.x * 3, 0, fwd.z * 3); }
  if (id === 'ember_lotus') for (const e of foesIn(6, -2)) { hitEnemy(e, P * 2.2); hit++; }
  if (id === 'beast_roar') { SFX.roar && SFX.roar(); for (const e of foesIn(10, .5)) { hitEnemy(e, P * 1.2); shove(e, pos, 3); e.cd = Math.max(e.cd || 0, 2.5); e.stun = 2.5; hit++; } for (const n of npcs) if (n.g.position.distanceTo(pos) < 14 && !n.guard) n.fear = 4; }
  if (id === 'stoneheart') { L.stone = 15 * (L.mv[id].ev ? 1.5 : 1); toast('Stoneheart Body: physical blows do half damage for a while.'); }
  if (id === 'starfall_palm') { const [e] = foesIn(16, .7); at = e ? e.g.position.clone() : pos.clone().addScaledVector(fwd, 8); setTimeout(() => { if (!L) return; for (const f of enemies()) { if (f.dead > 0 || !f.g.visible) continue; if (Math.hypot(f.g.position.x - at.x, f.g.position.z - at.z) < 3) hitEnemy(f, P * 3); } }, 300); hit = 1; }
  if (id !== 'gale_step' && id !== 'moonveil_step') artVisual(id, from, yaw0, at); else artVisual(id, pos.clone(), yaw0);
  if (hit && ['swallow_kick', 'crescent_sweep', 'comet_thrust'].includes(id)) SFX.hit && SFX.hit(); }
var artIframe = 0;
function artTick(dt, t) { for (const k in artCd) artCd[k] = Math.max(0, artCd[k] - dt); artIframe = Math.max(0, artIframe - dt); fxTick(dt);
  if (L.ward) { L.ward.t -= dt; if (L.ward.t <= 0 || L.ward.hp <= 0) { L.ward = null; if (L.wardFx) L.wardFx.life = 0; L.wardFx = null; } }
  if (L.stone > 0) L.stone = Math.max(0, L.stone - dt);
  if (ARTUSE && pv) { const a = ARTS[ARTUSE.id]; ARTUSE.k += dt / a.dur; pv.st.art = { id: ARTUSE.id, k: ARTUSE.k, err: 0, seed: 0 };
    if (!ARTUSE.done && ARTUSE.k >= a.hitK) { ARTUSE.done = true; artImpact(ARTUSE.id, ARTUSE.yaw); }
    if (ARTUSE.k >= 1) { ARTUSE = null; pv.st.art = null; } }
  for (const e of MONSTERS) if (e.stun > 0) e.stun -= dt;
  trainTick(dt, t); ghostTick(dt, t); updateArtBtns(); insightTick(dt); }
// absorb damage with the ward / harden with stoneheart / slip through blows during a step (called from damage())
function artShield(n, type) { if (artIframe > 0 && type === 'phys') return 0; if (L.stone > 0 && type === 'phys') n = Math.ceil(n * .5);
  if (L.ward && type !== 'fall') { const s = Math.min(L.ward.hp, n); L.ward.hp -= s; n -= s; if (L.ward.hp <= 0) toast('Your Azure Ward shatters.'); } return n; }
// combos: each art answers one unique pattern of the buttons you already have
function pressed(k) { INBUF.push({ k, t: performance.now() }); if (INBUF.length > 8) INBUF.shift(); }
function recent(k, ms) { const now = performance.now(); for (let i = INBUF.length - 1; i >= 0; i--) if (INBUF[i].k === k && now - INBUF[i].t < ms) return true; return false; }
function artCombo(k) { if (!L || !L.mv || FORM) { pressed(k); return false; } const run = (keys.shift || touchRun || pad.run) && mspeed > 3, air = pos.y > floorAt(pos.x, pos.z, .15, pos.y) + .25 && recent('jump', 1400);
  let want = null;
  if (k === 'atk') want = air ? 'jump_atk' : recent('roll', 700) || rollT > 0 ? 'roll_atk' : recent('spell', 600) ? 'spell_atk' : stance === 'crouch' ? 'crouch_atk' : stance === 'kneel' ? 'kneel_atk' : run ? 'run_atk' : null;
  if (k === 'spell') want = air ? 'jump_spell' : stance === 'crouch' ? 'crouch_spell' : stance === 'kneel' ? 'kneel_spell' : run ? 'run_spell' : null;
  if (k === 'roll') want = recent('roll', 800) || rollT > 0 ? 'roll_roll' : null;
  pressed(k); if (!want) return false;
  const id = Object.keys(ARTS).find(i => ARTS[i].combo === want && artKnown(i)); if (!id) return false;
  if (useArt(id)) { INBUF.length = 0; if (rollT > 0) rollT = 0; return true; } return false; }

// ---- the skill buttons (and keys 1-4): your four chosen arts ----
function updateArtBtns() { if (!L) return; const sl = L.slots || []; for (let i = 0; i < 4; i++) { const b = document.querySelector(`#artbar [data-k="a${i + 1}"]`); if (!b) continue; const id = sl[i];
    if (!id || !artKnown(id)) { if (b.style.display !== 'none') b.style.display = 'none'; continue; } if (b.style.display === 'none') b.style.display = '';
    const cd = artCd[id] || 0, txt = cd > 0 ? `${Math.ceil(cd)}s` : ARTS[id].name.split(' ').map(w => w[0]).join(''); if (b.textContent !== txt) b.textContent = txt; b.classList.toggle('cool', cd > 0); b.style.borderColor = '#' + ARTS[id].col.toString(16).padStart(6, '0'); } }
function slotPress(i) { const id = (L.slots || [])[i]; if (id) useArt(id); }

// ---- seeing an art before you learn it: the preview card (the demonstrator keeps repeating the form behind it) ----
function artCard(id, src) { closeArtCard(); const a = ARTS[id], R = artReqs(id), ok = R.every(r => r[1]), q = src.q || 1, sess = artSessions(id, q), prog = Math.round((L.mvp && L.mvp[id]) || 0), known = artKnown(id);
  (L.seenArt ||= {})[id] = 1;
  const d = document.createElement('div'); d.id = 'artCard'; ARTCARD = { id, src, d }; if (document.pointerLockElement) document.exitPointerLock();
  d.style.cssText = 'position:fixed;right:12px;top:50%;transform:translateY(-50%);width:min(310px,38vw);max-height:84vh;overflow:auto;z-index:35;background:rgba(14,18,30,.84);border:1px solid rgba(160,190,255,.35);border-radius:14px;padding:11px;color:#e8eeff;font:13px system-ui;box-shadow:0 8px 30px rgba(0,0,0,.5)';
  const col = '#' + a.col.toString(16).padStart(6, '0');
  d.innerHTML = `<div style="font-size:11px;opacity:.7;letter-spacing:.08em;text-transform:uppercase">${esc(src.title)}</div><div style="font-size:20px;font-weight:700;color:${col};margin:2px 0">${esc(a.name)}</div>
  <div class="small" style="opacity:.85">${ART_GRADE[a.grade]}-grade art · ${a.el} · trains ${SKILLS[a.skill]}</div>
  <div style="margin:10px 0">${esc(a.desc)}</div>
  <div class="small"><b>Cost:</b> ${a.cost} energy · <b>Cooldown:</b> ${a.cd} s${a.need ? ` · needs a ${a.need} in hand` : ''}</div>
  <div class="small" style="margin-top:4px"><b>How to use it:</b> its own skill button, or <b>${ART_COMBO[a.combo]}</b></div>
  <div class="small" style="margin-top:8px"><b>Requirements:</b> ${R.length ? R.map(r => `<div style="color:${r[1] ? '#9fe08a' : '#ff9a7a'}">${r[1] ? '✓' : '✗'} ${esc(r[0])}</div>`).join('') : '<span style="color:#9fe08a">none, anyone can learn it</span>'}</div>
  <div class="small" style="margin-top:8px"><b>Learning time here:</b> about ${sess} session${sess > 1 ? 's' : ''} of ${ART_SESSION} s (${src.how})${prog ? `, you are ${prog}% of the way` : ''}. Your ${RACES[L.race].name.toLowerCase()} blood and ${CLASSES[L.cls].name} path learn ${SKILLS[a.skill].toLowerCase()} at ×${learnRate(a.skill).toFixed(2)}.</div>
  ${src.note ? `<div class="small" style="margin-top:6px;color:#f1c86a">${esc(src.note)}</div>` : ''}
  <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button id="acNo" style="flex:1">Not now</button><button id="acGo" class="on" style="flex:2"${known || !ok || src.block ? ' disabled' : ''}>${known ? 'Already learned' : src.block ? esc(src.block) : !ok ? 'Requirements not met' : prog ? 'Continue training' : src.verb || 'Begin training'}</button></div>`;
  document.body.appendChild(d);
  d.querySelector('#acNo').onclick = () => { closeArtCard(); endDemo(); };
  d.querySelector('#acGo').onclick = () => { closeArtCard(); startTraining(id, src); }; }
function closeArtCard() { if (ARTCARD) { ARTCARD.d.remove(); ARTCARD = null; } }
// a teacher shows the art: they step back, face you and perform it at full speed with its effect, then keep repeating it slowly
var DEMO = null;
function demoArt(n, id) { if (!L) return; closeDialog(); const a = ARTS[id];
  const to = new THREE.Vector3(pos.x - n.g.position.x, 0, pos.z - n.g.position.z); if (to.length() < 3) { to.normalize(); const p = n.g.position.clone().addScaledVector(to, 3.2); if (!blocked(p.x, p.z, .22, pos.y)) { pos.x = p.x; pos.z = p.z; } }
  player.rotation.y = Math.atan2(n.g.position.x - pos.x, n.g.position.z - pos.z); n.drill = true; DEMO = { n, id, t: 0, src: { title: `${n.name} demonstrates`, how: `with ${n.name}`, q: teacherQ(n), teacher: n } };
  toast(`${n.name}: "Watch closely. This is ${a.name}."`);
  const S = DEMO.src; if (!L.masters || !L.masters[n.name]) { S.block = 'Ask to be their student first'; S.note = `Only ${n.name}'s students may train with them. Ask to be their student, then ask for this lesson again.`; } }
function endDemo() { if (DEMO) { DEMO.n.drill = false; DEMO.n.st.art = null; DEMO = null; } }
function demoTick(dt, t) { if (!DEMO) return; const D = DEMO, n = D.n, a = ARTS[D.id]; D.t += dt;
  const first = D.t < a.dur + .6, per = a.dur * 2.2 + 1, k = first ? Math.max(0, (D.t - .6) / a.dur) : ((D.t - a.dur - .6) % per) / (a.dur * 2.2);
  n.st.art = { id: D.id, k: Math.min(1, k), err: 0, seed: 0 }; const was = D.k || 0; D.k = Math.min(1, k);
  if (was < a.hitK && D.k >= a.hitK) artVisual(D.id, n.g.position.clone(), n.g.rotation.y, n.g.position.clone().add(new THREE.Vector3(Math.sin(n.g.rotation.y), 0, Math.cos(n.g.rotation.y)).multiplyScalar(5)));
  if (D.t > a.dur + 1.2 && !ARTCARD && !TRAIN && !D.carded) { D.carded = true; artCard(D.id, D.src); }
  if (n.g.position.distanceTo(pos) > 12) { closeArtCard(); endDemo(); } }

// ---- training: timed sessions in which you copy the form, a beat late and sloppy at first ----
function startTraining(id, src) { const a = ARTS[id]; if (L.energy < 15) { toast('You are too tired to train. Rest first (15 energy).'); endDemo(); return; }
  if (riding) dismount(); if (drawn) sheathe(true); if (stance !== 'stand') { stance = 'stand'; updateMoveBtns(); } setPose('stand');
  const sess = artSessions(id, src.q || 1); L.mvp ||= {}; TRAIN = { id, src, t: 0, sess, start: L.mvp[id] || 0, lineT: 3, seed: Math.random() * 9 };
  if (DEMO) { DEMO.n.drill = true; DEMO.keep = true; }
  let bar = $('trainBar'); if (!bar) { bar = document.createElement('div'); bar.id = 'trainBar'; bar.style.cssText = 'position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:34;width:min(460px,70vw);background:rgba(14,18,30,.82);border:1px solid rgba(160,190,255,.35);border-radius:12px;padding:8px 12px;color:#e8eeff;font:13px system-ui;text-align:center';
    bar.innerHTML = '<div id="tbT"></div><div style="height:8px;background:rgba(255,255,255,.12);border-radius:4px;margin:6px 0;overflow:hidden"><div id="tbF" style="height:100%;width:0;background:linear-gradient(90deg,#6ab0ff,#b8f0ff)"></div></div><div id="tbS" class="small" style="opacity:.8"></div><button id="tbX" style="margin-top:4px;padding:4px 14px">Stop</button>'; document.body.appendChild(bar);
    bar.querySelector('#tbX').onclick = () => stopTraining('You stop to rest.'); }
  bar.style.display = 'block'; toast(`Training ${a.name}: copy the movement. Moving away stops the session.`); }
function stopTraining(msg) { if (!TRAIN) return; const T = TRAIN; TRAIN = null; const b = $('trainBar'); if (b) b.style.display = 'none'; if (pv) pv.st.art = null;
  if (T.src.teacher) { T.src.teacher.drill = false; T.src.teacher.st.art = null; } if (DEMO) DEMO = null; if (ARTGHOST) ARTGHOST.on = false;
  if (msg) toast(msg); save(); }
var TRAIN_LINES = { hi: ['"No. Watch my hips, not my hands."', '"Too stiff. Breathe out as you move."', '"Your weight is on the wrong foot."', '"Slower. Get the shape first, speed comes later."', '"You are copying my face. Copy my feet."'],
  mid: ['"Better. Again."', '"Keep the elbow in."', '"Good. Now don\'t think about it."', '"Almost. Finish the movement."'], lo: ['"Yes. That is it."', '"Again, and feel the energy follow."', '"Now you are not copying me any more."'] };
function trainTick(dt, t) { demoTick(dt, t); if (!TRAIN || !pv || !L) return; const T = TRAIN, a = ARTS[T.id];
  const mv = Math.hypot(touchMove.x + pad.move.x, touchMove.y + pad.move.y) > .3 || keys.w || keys.a || keys.s || keys.d || keys.arrowup || keys.arrowdown;
  if (mv) { stopTraining(`You break off the training. ${a.name}: ${Math.round(L.mvp[T.id])}%.`); return; }
  const n = T.src.teacher; if (n && (n.dead > 0 || n.g.position.distanceTo(pos) > 8)) { stopTraining('Your teacher is gone.'); return; }
  T.t += dt; const per = a.dur * 2.2 + 1, kk = (T.t % per) / (a.dur * 2.2), gain = 100 / T.sess / ART_SESSION * dt;
  L.mvp[T.id] = Math.min(100, (L.mvp[T.id] || 0) + gain); L.energy = Math.max(0, L.energy - 15 / ART_SESSION * dt); const prog = L.mvp[T.id], err = Math.max(.04, 1 - prog / 100);
  // the model (teacher or spirit echo) moves on the beat; you follow late by up to half a second, less as you learn
  const lag = (.12 + .45 * err) / (a.dur * 2.2); if (n) { n.st.art = { id: T.id, k: Math.min(1, kk), err: 0, seed: 0 }; const want = Math.atan2(pos.x - n.g.position.x, pos.z - n.g.position.z); n.g.rotation.y = want; }
  if (ARTGHOST && ARTGHOST.on) ARTGHOST.st.art = { id: T.id, k: Math.min(1, kk), err: 0, seed: 0 };
  pv.st.art = { id: T.id, k: Math.max(0, Math.min(1, kk - lag)), err, seed: T.seed };
  if (n) player.rotation.y = Math.atan2(n.g.position.x - pos.x, n.g.position.z - pos.z); else if (ARTGHOST && ARTGHOST.on) player.rotation.y = Math.atan2(ARTGHOST.g.position.x - pos.x, ARTGHOST.g.position.z - pos.z);
  const was = T.prevK || 0; T.prevK = kk; if (was < a.hitK && kk >= a.hitK && prog > 55) artVisual(T.id, pos.clone(), player.rotation.y); // the effect starts to appear in your own copy past halfway
  T.lineT -= dt; if (T.lineT <= 0) { T.lineT = 5 + Math.random() * 3; const who = n ? n.name : T.src.voice || 'The echo'; toast(`${who}: ${oneOf(TRAIN_LINES[err > .6 ? 'hi' : err > .25 ? 'mid' : 'lo'])}`); }
  const sessDone = T.t >= ART_SESSION;
  $('tbT').innerHTML = `<b>${esc(a.name)}</b> · ${esc(T.src.how)}`; $('tbF').style.width = prog.toFixed(1) + '%';
  $('tbS').textContent = `${Math.round(prog)}% learned · session ${Math.min(T.sess, Math.floor((T.start + (prog - T.start)) / (100 / T.sess)) + 1)} of ${T.sess} · ${Math.max(0, Math.ceil(ART_SESSION - T.t))} s left · energy ${Math.round(L.energy)}`;
  if (prog >= 100) { learnArt(T.id, T.src); stopTraining(); return; }
  if (sessDone || L.energy <= 1) { L.hour += 1; if (L.hour >= 24) { L.hour -= 24; L.day++; } gainXp(Math.round(4 + ART_GRADE_T[a.grade] * 4), `training ${a.name}`); if (n) addRel(n.name, 1);
    stopTraining(L.energy <= 1 ? `You are exhausted. ${a.name}: ${Math.round(prog)}%. Rest and train again.` : `An hour of drilling passes. ${a.name}: ${Math.round(prog)}%. Ask again for the next session.`); } }
function learnArt(id, src) { const a = ARTS[id]; L.mv ||= {}; L.mv[id] = { m: 0, ev: 0, from: src ? src.how : '' }; L.mvp && delete L.mvp[id]; L.slots ||= [];
  if (L.slots.filter(Boolean).length < 4) { let i = 0; while (L.slots[i]) i++; L.slots[i] = id; }
  banner && banner(`New art: ${a.name}`); SFX.level && SFX.level(); gainXp(30 + a.grade * 40, `learning ${a.name}`);
  toast(`You learned ${a.name}! Use its skill button${L.slots.includes(id) ? ` (key ${L.slots.indexOf(id) + 1})` : ''} or: ${ART_COMBO[a.combo]}.`); save(); }

// ---- the spirit echo: a translucent figure that performs the art for scrolls, tablets and bloodline visions ----
function ghostAt(p, yaw0, col) { if (!ARTGHOST) { const { holder, rig } = makeNPC(BASE[L.look || 0] || BASE[0], [], 1.72); const mat = new THREE.MeshBasicMaterial({ color: 0x6aa8ff, transparent: true, opacity: .5, depthWrite: false });
    holder.traverse(o => { if (o.isMesh) { o.material = mat; o.castShadow = false; o.renderOrder = 5; } }); ARTGHOST = { g: holder, rig, st: { walk: 0, phase: 0 }, mat, on: false }; }
  ARTGHOST.mat.color.setHex(col || 0x6aa8ff); ARTGHOST.g.position.copy(p); ARTGHOST.g.rotation.y = yaw0; ARTGHOST.on = true; ARTGHOST.g.visible = true; ARTGHOST.t = 0; return ARTGHOST; }
function ghostTick(dt, t) { if (!ARTGHOST) return; const G = ARTGHOST; G.g.visible = G.on; if (!G.on) return; G.t += dt;
  if (!TRAIN && G.id) { const a = ARTS[G.id], per = a.dur * 2.2 + 1, k = (G.t % per) / (a.dur * 2.2); G.st.art = { id: G.id, k: Math.min(1, k), err: 0, seed: 0 }; const was = G.k || 0; G.k = k; if (was < a.hitK && k >= a.hitK && k < 1) artVisual(G.id, G.g.position.clone(), G.g.rotation.y); }
  animate(G.rig, G.st, t); G.g.position.y = (G.base ?? G.g.position.y) + (G.st.artLift || 0); G.mat.opacity = .45 + Math.sin(t * 3) * .1;
  if (!TRAIN && !ARTCARD && G.t > 2) G.on = false; if (G.g.position.distanceTo(pos) > 14 && !TRAIN) { G.on = false; closeArtCard(); } }
// study a scroll, a tablet, or a vision: the echo appears in front of you and performs it, then the card shows what it is
function studyArt(id, src) { if (!L) return; closeDialog(); if (panel) closePanel(); const yaw0 = player.rotation.y, f = new THREE.Vector3(Math.sin(yaw0), 0, Math.cos(yaw0));
  const p = (src.at ? src.at.clone() : pos.clone().addScaledVector(f, 3)); p.y = floorAt(p.x, p.z, .15, pos.y + .5); const G = ghostAt(p, Math.atan2(pos.x - p.x, pos.z - p.z), src.col); G.id = id; G.base = p.y; G.t = 0;
  if (src.at) player.rotation.y = Math.atan2(p.x - pos.x, p.z - pos.z); toast(src.intro); setTimeout(() => { if (ARTGHOST && ARTGHOST.on && !TRAIN) artCard(id, src); }, (ARTS[id].dur + 1.3) * 1000); }

// ---- sources: scrolls you own, tablets in the Warren, the ruined Hollow Bell Sect and the Starveil secret realm ----
function scrollSrc(id) { return { title: 'You unroll the scroll', how: 'studying the scroll', q: .85, intro: 'The brush strokes seem to move. A faint figure rises from the scroll and performs the art.', voice: 'The scroll', verb: 'Study it' }; }
function tabletSrc(id, at, where) { return { title: `Stone tablet · ${where}`, how: `deciphering the tablet in ${where}`, q: .7, at, intro: 'You trace the worn carving. The echo of whoever carved it rises from the stone and moves through the art.', voice: 'The echo', verb: 'Decipher and copy it' }; }
function artRows() { const rows = []; L.mv ||= {}; L.slots ||= []; L.scrolls ||= [];
  for (const id of Object.keys(L.mv)) { const a = ARTS[id], M = L.mv[id], si = L.slots.indexOf(id);
    rows.push({ label: `${M.ev ? a.evo : a.name}${si >= 0 ? ` · button ${si + 1}` : ''}`, col: '#' + a.col.toString(16).padStart(6, '0'), sub: `${ART_GRADE[a.grade]} · ${a.el} · ${ART_COMBO[a.combo]} · ${a.cost} energy · mastery ${Math.round(M.m || 0)}%${M.ev ? ' · evolved' : ''}`, btn: si >= 0 ? 'Unslot' : 'Put on a button', act: () => { if (si >= 0) L.slots[si] = null; else { let i = L.slots.findIndex(x => !x); if (i < 0 || i > 3) i = L.slots.length < 4 ? L.slots.length : 3; L.slots[i] = id; } } }); }
  for (const id of L.scrolls) if (!artKnown(id)) rows.push({ label: `Scroll: ${ARTS[id].name}`, sub: `${Math.round((L.mvp && L.mvp[id]) || 0)}% learned · ${ART_GRADE[ARTS[id].grade]}-grade`, btn: 'Study', act: () => studyArt(id, scrollSrc(id)) });
  for (const id of Object.keys(L.mvp || {})) if (!artKnown(id) && !L.scrolls.includes(id)) rows.push({ label: `Half-learned: ${ARTS[id].name}`, sub: `${Math.round(L.mvp[id])}% · go back to where you found it to continue` });
  if (!rows.length) rows.push({ label: 'No arts yet', sub: 'Ask a teacher to show you a technique, buy a scroll, or find stone tablets in dungeons and ruins.' }); return rows; }
function openArts() { openPanel('Your arts', () => ({ head: '<div class="small">Arts are techniques with their own button and combo. Up to four sit on your skill buttons (keys 1-4). Mastery grows each time you use one; a mastered art can evolve through insight while you meditate.</div>', rows: artRows() })); }
// insight: meditating with a mastered art may evolve it (comprehension)
function insightTick(dt) { if (!meditating || !L.mv) return; for (const id in L.mv) { const M = L.mv[id]; if (M.m >= 100 && !M.ev && Math.random() < dt / 40) { M.ev = 1; banner && banner('Insight'); toast(`Insight! Sitting with ${ARTS[id].name} in your mind, you see what it could be. It evolves into ${ARTS[id].evo} (+40% power).`); save(); return; } }
  // bloodline awakening: a vision comes to dragon and tiger blood from level 10
  if (!artKnown('beast_roar') && L.race === 2 && ['dragon', 'tiger'].includes(L.beast) && L.level >= 10 && !TRAIN && !ARTCARD && (!ARTGHOST || !ARTGHOST.on) && Math.random() < dt / 25) {
    setPose('stand'); studyArt('beast_roar', { title: 'A vision in your blood', how: 'meditating on the vision', q: 1.1, col: 0xffd27a, intro: `Your ${BLOODLINES[L.beast].title.toLowerCase()} blood burns. A golden shade of an ancestor stands before you and roars.`, voice: 'The ancestor', verb: 'Follow the vision' }); } }

// tablets and places
var TABLETS = [], RUINS = null, REALM = { x: 700, z: 0, r: 30 };
function tabletMesh(x, y, z, yaw0, glow) { const g = new THREE.Group(), st = std({ color: 0x7a7a70, roughness: 1, flatShading: true }); const slab = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.9, .28), st); slab.position.y = .95; slab.castShadow = true; g.add(slab);
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.6, .3, .6), st); base.position.y = .15; g.add(base);
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 192; const c = cv.getContext('2d'); c.strokeStyle = '#' + glow.toString(16).padStart(6, '0'); c.lineWidth = 3; c.globalAlpha = .9;
  for (let i = 0; i < 7; i++) { c.beginPath(); for (let j = 0; j < 5; j++) { const px = 18 + j * 22 + Math.sin(i * 3 + j) * 6, py = 18 + i * 24 + Math.cos(i + j * 2) * 5; j ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
  c.beginPath(); c.arc(64, 100, 28, 0, 6.28); c.stroke(); const tex = new THREE.CanvasTexture(cv);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.65), new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); face.position.set(0, .97, .145); g.add(face);
  g.position.set(x, y, z); g.rotation.y = yaw0; scene.add(g); return { g, face }; }
function addTablet(id, x, z, yaw0, where, y = null) { const T = tabletMesh(x, y ?? groundY(x, z), z, yaw0, ARTS[id].col); T.id = id; T.where = where; T.at = new THREE.Vector3(x + Math.sin(yaw0) * 2.2, 0, z + Math.cos(yaw0) * 2.2); TABLETS.push(T);
  addCol(x, z, 1.5, .5, (y ?? groundY(x, z)) + 2, yaw0);
  hint(new THREE.Vector3(x + Math.sin(yaw0) * 1, 0, z + Math.cos(yaw0) * 1), 2.4, () => artKnown(id) ? `E: Stone tablet (${ARTS[id].name}, learned)` : `E: Study the stone tablet`, () => {
    if (artKnown(id)) { toast(`The carving of ${ARTS[id].name}. You know it by heart now.`); return; }
    const src = tabletSrc(id, null, where); src.at = new THREE.Vector3(x + Math.sin(yaw0) * .9, 0, z + Math.cos(yaw0) * .9); src.at.add(new THREE.Vector3(Math.cos(yaw0), 0, -Math.sin(yaw0)).multiplyScalar(1.4));
    if (!artReady(id)) src.note = 'You can see the art, but your body is not ready for it yet. Come back when you meet the requirements.';
    studyArt(id, src); }); return T; }
function buildArtPlaces() {
  // 1) the Warren: a scout's tablet on the wall of the second chamber (no requirements: the danger of the place is the gate)
  addTablet('gale_step', 392.2, -22, Math.PI / 2, 'Hollowroot Warren', 0);
  // 2) the ruins of the Hollow Bell Sect: pick an empty spot of the wilds, away from towns, camps, roads and water
  const free = (x, z) => groundY(x, z) > .2 && !VILLAGES.some(V => Math.hypot(x - V.x, z - V.z) < V.r + 40) && !MON_CAMPS.some(C => Math.hypot(x - C.x, z - C.z) < 40) && !MED_SPOTS.some(m => Math.hypot(x - m.x, z - m.z) < 25) && !inLand('demon', x, z) && !inLand('beast', x, z)
    && !WORLD_ROADS.some(R => R.some((p, i) => i && segDist(x, z, [R[i - 1][0], R[i - 1][1], p[0], p[1]]) < 16)) && Math.abs(groundY(x + 6, z) - groundY(x - 6, z)) < 2 && Math.abs(groundY(x, z + 6) - groundY(x, z - 6)) < 2;
  let at = null; for (const [x, z] of [[-95, -320], [95, -260], [-75, -95], [150, -150], [-250, -260], [80, 40], [-60, 80], [180, -40], [-170, -420], [110, -470]]) if (free(x, z)) { at = [x, z]; break; }
  if (!at) at = [-95, -320]; const [rx, rz] = at, y0 = groundY(rx, rz); RUINS = { x: rx, z: rz };
  const stone = std({ color: 0x5e5a52, roughness: 1, flatShading: true }), moss = std({ color: 0x4a6a34, roughness: 1 }), red = std({ color: 0x6a2a22, roughness: .9 }), bronze = std({ color: 0x6a5a30, roughness: .5, metalness: .6 });
  // a cracked stone platform with steps, broken pillars, a fallen roof beam, a toppled bronze bell and a moss-eaten wall
  { const p = mesh(new THREE.BoxGeometry(22, .6, 18), stone, rx, y0 + .1, rz, scene); p.receiveShadow = true; colliders.push({ x0: rx - 11, x1: rx + 11, z0: rz - 9, z1: rz + 9, y1: y0 + .4, plat: true, step: true }); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, x = rx + Math.cos(a) * 8.5, z = rz + Math.sin(a) * 6.8, h = [4.5, 1.2, 3.1, .8, 4.2, 2.0, .6, 3.6][i];
    const c = mesh(new THREE.CylinderGeometry(.42, .5, h, 10), stone, x, y0 + .4 + h / 2, z, scene); c.rotation.z = (i % 3 === 1) ? .08 : 0; addCol(x, z, 1, 1, y0 + h + .4); if (h > 3) mesh(new THREE.BoxGeometry(1.2, .3, 1.2), stone, x, y0 + .45 + h, z, scene); }
  { const beam = mesh(new THREE.BoxGeometry(9, .5, .6), red, rx + 2, y0 + 1.1, rz - 3, scene); beam.rotation.set(.1, .4, .22); }
  for (let i = 0; i < 5; i++) { const w = mesh(new THREE.BoxGeometry(2.4, 2.6 - i * .4, .6), stone, rx - 10 + i * 2.5, y0 + 1.3 - i * .2, rz + 8.6, scene); w.rotation.z = (i - 2) * .03; }
  colliders.push({ x0: rx - 11.5, x1: rx + 1, z0: rz + 8.2, z1: rz + 9.2, y1: y0 + 2.6 });
  { const bell = new THREE.Group(); const b1 = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.4, 2.4, 16, 1, true), bronze); b1.material.side = THREE.DoubleSide; bell.add(b1); const cap = new THREE.Mesh(new THREE.SphereGeometry(.9, 16, 8, 0, 6.28, 0, 1.57), bronze); cap.position.y = 1.2; bell.add(cap);
    bell.position.set(rx + 6, y0 + 1.3, rz + 4); bell.rotation.set(0, .5, 1.35); scene.add(bell); addCol(rx + 6, rz + 4, 2.6, 2.4, y0 + 2); }
  for (let i = 0; i < 30; i++) { const x = rx + (Math.random() - .5) * 24, z = rz + (Math.random() - .5) * 20; const r = mesh(new THREE.DodecahedronGeometry(.2 + Math.random() * .4), Math.random() < .4 ? moss : stone, x, y0 + .5, z, scene); r.rotation.set(Math.random() * 3, Math.random() * 3, 0); }
  addTablet('ember_lotus', rx - 4, rz + 6.5, Math.PI, 'the Hollow Bell ruins', y0 + .4);
  SKY_MARKS.push({ x: rx, z: rz, beam: skyBeam(rx, rz, .9, 90, 0xd8a060, .14), sp: skyLabel('Hollow Bell ruins', '#e8c890'), y: 30, near: 30, far: 260 });
  zones.unshift({ name: 'Ruins of the Hollow Bell Sect', test: p => Math.abs(p.x) < 350 && Math.hypot(p.x - rx, p.z - rz) < 16 });
  // 3) the Starveil Gate: a restricted portal in the ruins (level 8+) to a small secret realm floating in the void
  const gx = rx + 4, gz = rz - 6; portalArch(gx, y0 + .4, gz, 0, 0xb8a0ff);
  hint(new THREE.Vector3(gx, 0, gz + .6), 2.6, () => 'E: Step through the Starveil Gate', () => { if (L.level < 8) { toast('The gate\'s light pushes you back. A voice in the stone: "Return when you have reached level 8."'); return; } enterRealm(); });
  buildRealm(); }
function portalArch(x, y, z, yaw0, col) { const g = new THREE.Group(), st = std({ color: 0x5a5868, roughness: .8, flatShading: true });
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.6, 4, .6), st); p.position.set(s * 1.6, 2, 0); g.add(p); } const top = new THREE.Mesh(new THREE.BoxGeometry(4.4, .6, .8), st); top.position.y = 4.2; g.add(top);
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d'), gr = c.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, '#' + col.toString(16).padStart(6, '0')); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(Math.random() * 128, Math.random() * 128, 1.5, 1.5); }
  const tex = new THREE.CanvasTexture(cv), disc = new THREE.Mesh(new THREE.CircleGeometry(1.45, 40), new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); disc.position.y = 2; disc.scale.y = 1.25; g.add(disc);
  const light = new THREE.PointLight(col, 2, 9, 2); light.position.y = 2; g.add(light);
  g.position.set(x, y, z); g.rotation.y = yaw0; scene.add(g); PORTALS.push(disc); addCol(x - 1.6, z, .7, .7, y + 4.5); addCol(x + 1.6, z, .7, .7, y + 4.5); return g; }
var PORTALS = [];
// the Starveil Realm: a floating island under a violet sky, with a Warden that tests you and a tablet left by a dead master
var WARDEN = null, REALM_ITEMS = null;
function inRealm(x, z) { return Math.hypot(x - REALM.x, z - REALM.z) < REALM.r - .6; }
function buildRealm() { const { x, z, r } = REALM, rock = std({ color: 0x4a4458, roughness: 1, flatShading: true }), grass = std({ color: 0x6a8a9a, roughness: 1, emissive: 0x2a3050 });
  const top = new THREE.Mesh(new THREE.CylinderGeometry(r, r * .92, 1, 40), grass); top.position.set(x, -.5, z); top.receiveShadow = true; scene.add(top);
  const under = new THREE.Mesh(new THREE.ConeGeometry(r * .92, r * 1.4, 16, 3), rock); under.rotation.x = Math.PI; under.position.set(x, -1 - r * .7, z); scene.add(under);
  for (let i = 0; i < 24; i++) { const a = Math.random() * 6.28, d = r * (.35 + Math.random() * .55), cx = x + Math.cos(a) * d, cz = z + Math.sin(a) * d, h = .6 + Math.random() * 2.4; const c = mesh(new THREE.OctahedronGeometry(.3 + Math.random() * .4), new THREE.MeshBasicMaterial({ color: 0xc8b8ff }), cx, h, cz, scene, false); c.scale.y = 2.2; }
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + .3, cx = x + Math.cos(a) * r * .8, cz = z + Math.sin(a) * r * .8, h = 3 + Math.random() * 4; mesh(new THREE.CylinderGeometry(.5, .6, h, 8), rock, cx, h / 2, cz, scene); addCol(cx, cz, 1.2, 1.2, h); }
  const sg = new THREE.BufferGeometry(), sa = new Float32Array(600 * 3); for (let i = 0; i < 600; i++) { const a = Math.random() * 6.28, b = Math.random() * 3.14, R = 160; sa.set([x + Math.cos(a) * Math.sin(b) * R, Math.cos(b) * R * .8, z + Math.sin(a) * Math.sin(b) * R], i * 3); }
  sg.setAttribute('position', new THREE.BufferAttribute(sa, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 1.2, sizeAttenuation: false })));
  for (const [dx, dz] of [[0, 0], [-14, -10], [14, -10], [0, 14]]) { const rl = new THREE.PointLight(0xc8b0ff, 4, 45, 1); rl.position.set(x + dx, 9, z + dz); scene.add(rl); }
  addTablet('starfall_palm', x, z - 18, 0, 'the Starveil Realm', 0);
  zones.unshift({ name: 'The Starveil Realm', test: p => p.x > 600 });
  portalArch(x, 0, z + 22, Math.PI, 0x9fd8ff); hint(new THREE.Vector3(x, 0, z + 21.2), 2.6, () => 'E: Return through the gate', leaveRealm);
  // the inheritance chest: once per life
  { const ch = mesh(new THREE.BoxGeometry(1.2, .8, .8), std({ color: 0x5a3a2a }), x + 6, .4, z - 18, scene); addCol(x + 6, z - 18, 1.4, 1, .9);
    hint(new THREE.Vector3(x + 6, 0, z - 17), 1.8, () => L.realmChest ? '' : (WARDEN && WARDEN.dead <= 0 ? 'The Warden guards the chest' : 'E: Open the inheritance chest'), () => { if (WARDEN && WARDEN.dead <= 0) { toast('The Starveil Warden turns its stone face toward you. Defeat it first.'); return; } if (L.realmChest) return; L.realmChest = 1; L.coins += 180; give('starsilver', 2, true); gainXp(150, 'the Starveil inheritance'); toast('A dead master\'s inheritance: 180 coins and two bars of starsilver. A note: "The palm on the tablet was my life\'s work. Take it further than I did."'); save(); }); }
  // the Warden: a stone guardian that must be beaten before the tablet will answer
  const M = makeMonster('troll', 2); M.g.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material = o.material.clone(); o.material.color.lerp(new THREE.Color(0x8a90a8), .7); } }); M.g.position.set(x, 0, z - 8); scene.add(M.g); M.g.visible = false;
  WARDEN = { kind: 'guardian', mk: 'troll', tier: 2, M, g: M.g, name: 'Starveil Warden', lv: 14, hp: 900, max: 900, dead: 0, cd: 0, home: new THREE.Vector3(x, 0, z - 8), last: M.g.position.clone() }; }
function enterRealm() { if (riding) dismount(); fadeTo(() => { pos.set(REALM.x, 0, REALM.z + 18); vel.set(0, 0, 0); yaw = Math.PI; player.rotation.y = Math.PI; if (WARDEN && WARDEN.dead > 0 && WARDEN.dead < 1e8 && L.wardenDay !== L.day) { WARDEN.dead = 0; WARDEN.hp = WARDEN.max; }
  toast(L.wardenBeat ? 'The Starveil Realm. The Warden stands silent; it remembers you.' : 'The Starveil Realm: a shard of a dead master\'s world, floating in the void. A stone Warden guards what he left behind.'); }); }
function leaveRealm() { fadeTo(() => { const p = new THREE.Vector3(RUINS.x + 4, 0, RUINS.z - 3.6); pos.set(p.x, groundY(p.x, p.z) + .4, p.z); vel.set(0, 0, 0); yaw = 0; }); }
function wardenTick(dt, t) { for (const d of PORTALS) d.rotation.z += dt * .8; const W = WARDEN; if (!W) return; const here = pos.x > 600; W.g.visible = here && W.dead <= 0; if (!here || W.dead > 0) return;
  const g = W.g, d = Math.hypot(g.position.x - pos.x, g.position.z - pos.z); W.cd -= dt; if (W.stun > 0) { W.stun -= dt; W.M.update(dt, 0, t); return; }
  let goal = null; if ((d < 14 || W.angry > 0) && L.hp > 0) goal = pos; else if (g.position.distanceTo(W.home) > 1) goal = W.home; W.angry = Math.max(0, (W.angry || 0) - dt);
  if (goal) { const to = new THREE.Vector3(goal.x - g.position.x, 0, goal.z - g.position.z), l = to.length(); if (l > (goal === pos ? W.M.reach : .3)) { to.normalize(); const nx = g.position.x + to.x * 2.4 * dt, nz = g.position.z + to.z * 2.4 * dt; if (inRealm(nx, nz)) { g.position.x = nx; g.position.z = nz; } } g.rotation.y = Math.atan2(to.x, to.z); }
  if (goal === pos && d < W.M.reach + .4 && W.cd <= 0) { W.cd = 2.2; W.M.swing(); setTimeout(() => { if (!L || W.dead > 0) return; if (Math.hypot(W.g.position.x - pos.x, W.g.position.z - pos.z) < W.M.reach + .9) damage(Math.round(14 + W.lv * 2.2), 'the Starveil Warden'); }, 450); }
  const v = Math.hypot(g.position.x - W.last.x, g.position.z - W.last.z) / Math.max(dt, 1e-3); W.last.copy(g.position); g.position.y = 0; W.M.update(dt, v, t); }
function hitWarden(e, dmg) { if (e.puppet) { e.hp -= dmg; e.M.hurt = .25; target = { e, t: 5 }; if (e.hp <= 0) { e.dead = 1; e.g.visible = false; } return; } e.hp -= dmg; e.angry = 12; e.M.hurt = .25; target = { e, t: 5 }; if (e.hp > 0) return; e.dead = 1e9; e.g.visible = false; L.wardenBeat = 1; L.wardenDay = L.day;
  gainXp(400, 'defeating the Starveil Warden'); banner && banner('The Warden yields'); toast('The Warden kneels and crumbles into starlit sand. The tablet behind it begins to glow. The chest is unguarded.'); trialDone && trialDone(e); save(); }

// ================= SOCIETY: spirit stones, the sect ladder and its robes, the auction house and the under-market =================
// From Samba's world spec (2026-12-18), our own version: two currencies (coins for mortal life, graded spirit stones that are both
// money and cultivation fuel), a disciple ladder where the robe you wear is your rank, a realm-tiered auction and a no-fighting black market.
var STONES = [['low', 'Low-grade spirit stone', 0x8ad8ff], ['mid', 'Mid-grade spirit stone', 0x6ab0ff], ['high', 'High-grade spirit stone', 0xb08aff], ['top', 'Top-grade spirit stone', 0xffe08a]];
var STONE_COIN = 100; // one low-grade stone is worth about 100 coins at the open changer; each grade is worth 100 of the one below
function ss(k) { L.ss ||= { low: 0, mid: 0, high: 0, top: 0 }; return k ? L.ss[k] || 0 : L.ss; }
function addSS(k, n) { ss(); L.ss[k] = Math.max(0, (L.ss[k] || 0) + n); }
function ssText() { const s = ss(); const t = STONES.filter(([k]) => s[k]).map(([k]) => `${s[k]} ${k}`); return t.length ? t.join(' · ') : 'none'; }
// absorbing a stone: raw qi straight into your veins. Better while meditating, and worth less once your realm outgrows the grade
function absorbStone(k) { if (ss(k) < 1) return; const gi = STONES.findIndex(s => s[0] === k), ri = realmIdx(L.level), base = [60, 900, 9000, 60000][gi];
  addSS(k, -1); const eff = base * (meditating ? 1.5 : 1) * (ri > gi + 1 ? .35 : 1); gainXp(Math.round(eff), `absorbing a ${k}-grade spirit stone`); L.energy = Math.min(100, L.energy + 15);
  toast(`The stone crumbles to grey dust as its qi floods your veins${meditating ? ' (meditating: ×1.5)' : ''}.`); }
function stoneRows() { const rows = []; for (const [k, name] of STONES) if (ss(k)) rows.push({ label: `${name} ×${ss(k)}`, col: '#' + STONES.find(s => s[0] === k)[2].toString(16), sub: `Money and cultivation fuel. Absorb for XP${meditating ? ' (you are meditating: ×1.5)' : ' (×1.5 while meditating)'}.`, btn: 'Absorb one', act: () => absorbStone(k) }); return rows; }
// the money changer: buys and sells stones for coins at the open market rate (taxed, so you lose a little each way)
function changerPanel(where) { openPanel(`${where} · Money changer`, () => ({ head: `<div>You have <b>${L.coins}</b> coins and ${ssText()} stones. Open-market rate: 1 low-grade stone = ${STONE_COIN} coins; each higher grade is worth 100 of the grade below. The changer takes a 10% fee each way.</div>`, rows: [
  { label: 'Buy a low-grade spirit stone', sub: `${Math.round(STONE_COIN * 1.1)} coins`, btn: 'Buy', off: L.coins < STONE_COIN * 1.1, act: () => { L.coins -= Math.round(STONE_COIN * 1.1); addSS('low', 1); } },
  { label: 'Sell a low-grade spirit stone', sub: `${Math.round(STONE_COIN * .9)} coins`, btn: 'Sell', off: ss('low') < 1, act: () => { L.coins += Math.round(STONE_COIN * .9); addSS('low', -1); } },
  { label: 'Change 100 low-grade into 1 mid-grade', sub: 'Lighter to carry, same value', btn: 'Change', off: ss('low') < 100, act: () => { addSS('low', -100); addSS('mid', 1); } },
  { label: 'Break 1 mid-grade into 95 low-grade', sub: 'The changer keeps 5', btn: 'Break', off: ss('mid') < 1, act: () => { addSS('mid', -1); addSS('low', 95); } }] })); }

// ---- the disciple ladder: rank shows in the robe; the robe is armour; promotion by realm, merit and an examination ----
var SECT_RANKS = [
  { name: 'Menial disciple', robe: 'sect_menial', lv: 5, merit: 0, stip: 0, note: 'chores for merit; no sect techniques' },
  { name: 'Outer disciple', robe: 'sect', lv: 10, merit: 0, stip: 1, note: 'blue robe; sect missions and the merit exchange' },
  { name: 'Inner disciple', robe: 'sect_inner', lv: 15, merit: 250, stip: 3, note: 'white robe; inner scrolls, a private room' },
  { name: 'Core disciple', robe: 'sect_core', lv: 22, merit: 800, stip: 8, note: 'white robe with gold trim; core scrolls; an elder\'s attention' },
  { name: 'Direct disciple', robe: 'sect_direct', lv: 30, merit: 2000, stip: 15, note: 'personal student of an elder; heir to a lineage' }];
Object.assign(OUTFITS, {
  sect_menial: { name: 'Menial disciple tunic', tint: 0x9a9488, acc: 'sash', accCol: 0x5a5448, note: 'Sect rank: menial. Armour 5%.', armor: .05, rank: 0 },
  sect_inner: { name: 'Inner disciple robe (white)', tint: 0xf0f2f8, acc: 'robe', accCol: 0xdfe8ff, note: 'Sect rank: inner. Earth-grade robe, armour 15%.', armor: .15, rank: 2 },
  sect_core: { name: 'Core disciple robe (white and gold)', tint: 0xf4f2ea, acc: 'robe', accCol: 0xe0b040, note: 'Sect rank: core. Heaven-grade robe, armour 22%.', armor: .22, rank: 3 },
  sect_direct: { name: 'Direct disciple robe (white, azure sash)', tint: 0xf4f6fb, acc: 'sash', accCol: 0x3a7ae8, note: 'Sect rank: direct. Mysterious-grade robe, armour 30%.', armor: .3, rank: 4 } });
OUTFITS.sect.armor = .08; OUTFITS.sect.rank = 1; OUTFITS.sect.note = 'Sect rank: outer. +10% XP from sect missions, armour 8%.';
function srank() { return L.sect ? (L.srank ?? 1) : L.menial ? 0 : -1; }
function robeArmor() { const o = OUTFITS[L.outfit]; return o && o.armor ? o.armor : 0; }
function giveRobe(k) { if (!L.wardrobe.includes(k)) L.wardrobe.push(k); L.outfit = k; applyOutfit(); }
// sect grounds: around the Mission Pavilion (the envoy's post); the mountain terraces join this later
function onSectGrounds() { if (sectTier(pos) >= 0) return true; const k = npcs.find(n => n.name === 'Kaelen'); return !!k && Math.hypot(pos.x - k.g.position.x, pos.z - k.g.position.z) < 14; }
function sectTalk() { const r = srank(), R = SECT_RANKS[r], next = SECT_RANKS[r + 1], opts = [];
  if (r >= 0) opts.push([`Collect my stipend (${R.stip} low-grade stone${R.stip === 1 ? '' : 's'})`, -1, collectStipend]);
  if (next) opts.push([`Request the ${next.name.toLowerCase()} examination`, -1, () => requestExam(r + 1)]);
  opts.push(['Explain the ranks to me.', -1, () => openRanks()]); return opts; }
function collectStipend() { const r = srank(), R = SECT_RANKS[r]; if (!R.stip) { toast('Kaelen: "Menial disciples earn merit, not stones. Work, and rise."'); return; }
  if (L.stipDay === L.day) { toast('Kaelen: "You have had today\'s allowance."'); return; }
  const o = OUTFITS[L.outfit]; if (!o || o.rank === undefined) { toast(`Kaelen: "Where is your robe? A disciple on sect grounds wears the sect's robe. No allowance today."`); L.stipDay = L.day; return; }
  if (o.rank > r) { suspicion(true); return; }
  L.stipDay = L.day; addSS('low', R.stip); toast(`Kaelen counts ${R.stip} low-grade spirit stone${R.stip === 1 ? '' : 's'} into your palm. "Cultivate well."`); }
function openRanks() { openPanel('Azure Pine Sect · The ladder', () => ({ head: `<div class="small">Rank shows in the robe: the colour is the rank, and the robe's grade is its armour. You rise by realm, by merit earned for the sect (you have earned <b>${L.meritTotal || 0}</b> in all), and by passing an examination: a sparring bout with a sect puppet. Disciples must wear their robe on sect grounds or lose that day's allowance. Wearing a higher rank's robe that you did not earn is an offence.</div>`,
  rows: SECT_RANKS.map((R, i) => ({ label: `${i === srank() ? '▶ ' : ''}${R.name}`, sub: `Level ${R.lv}+${R.merit ? ` · ${R.merit} merit earned` : ''} · stipend ${R.stip} low-grade stone${R.stip === 1 ? '' : 's'} a day · ${R.note}`, col: '#' + OUTFITS[R.robe].tint.toString(16) })) })); }
function requestExam(to) { const R = SECT_RANKS[to];
  if (L.level < R.lv) { toast(`Kaelen: "The ${R.name.toLowerCase()} examination needs level ${R.lv}. You are level ${L.level}."`); return; }
  if ((L.meritTotal || 0) < R.merit) { toast(`Kaelen: "You have earned ${L.meritTotal || 0} merit for the sect. The ${R.name.toLowerCase()} rank asks ${R.merit}."`); return; }
  if (L.examDay === L.day) { toast('Kaelen: "One examination a day. Rest, and come back tomorrow."'); return; }
  L.examDay = L.day; closeDialog(); startExam(to); }
// the examination: a wooden sparring puppet animated by an array; beat it within 90 seconds
var EXAM = null;
function startExam(to) { const k = npcs.find(n => n.name === 'Kaelen'), base = k ? k.g.position : pos, a = Math.atan2(pos.x - base.x, pos.z - base.z), p = new THREE.Vector3(base.x + Math.sin(a) * 6, 0, base.z + Math.cos(a) * 6);
  const M = makeMonster('kobold', Math.min(3, to)); M.g.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material = o.material.clone(); o.material.color.lerp(new THREE.Color(0xb08a5a), .8); } });
  M.g.position.set(p.x, groundY(p.x, p.z), p.z); scene.add(M.g); const lv = SECT_RANKS[to].lv, max = Math.round((40 + lv * 16) * (1 + to * .3));
  EXAM = { to, t: 90, e: { kind: 'guardian', puppet: true, mk: 'kobold', tier: to, M, g: M.g, name: 'Sparring puppet', lv, hp: max, max, dead: 0, cd: 1, home: p.clone(), last: p.clone() } };
  banner(`${SECT_RANKS[to].name} examination`); toast(`Kaelen: "Defeat the puppet within 90 seconds. Begin!"`); }
function examTick(dt, t) { if (!EXAM) return; const E = EXAM, e = E.e, g = e.g; E.t -= dt; if (L.hp <= 0) return;
  if (E.t <= 0 || e.dead > 0 || Math.hypot(pos.x - g.position.x, pos.z - g.position.z) > 30) { const won = e.dead > 0; scene.remove(g); EXAM = null;
    if (won) { L.srank = E.to; if (E.to >= 1) L.sect = true; giveRobe(SECT_RANKS[E.to].robe); banner(SECT_RANKS[E.to].name); gainXp(80 + E.to * 120, 'passing the sect examination'); deed(4, `rose to ${SECT_RANKS[E.to].name.toLowerCase()} of the Azure Pine Sect`);
      toast(`Kaelen bows slightly. "You are now a ${SECT_RANKS[E.to].name.toLowerCase()}. Wear this robe; it is your rank and your armour."`); save(); }
    else toast(E.t <= 0 ? 'Time! The puppet still stands. Kaelen: "Not today. Come back tomorrow."' : 'You left the examination ground. The examination is failed.'); return; }
  const d = Math.hypot(g.position.x - pos.x, g.position.z - pos.z); e.cd -= dt; const to = new THREE.Vector3(pos.x - g.position.x, 0, pos.z - g.position.z); g.rotation.y = Math.atan2(to.x, to.z);
  if (d > e.M.reach) { to.normalize(); g.position.x += to.x * 2.6 * dt; g.position.z += to.z * 2.6 * dt; }
  else if (e.cd <= 0) { e.cd = 1.6; e.M.swing(); setTimeout(() => { if (EXAM && EXAM.e === e && Math.hypot(g.position.x - pos.x, g.position.z - pos.z) < e.M.reach + .9) damage(Math.round(6 + e.lv * 1.2), 'a sparring puppet'); }, 400); }
  g.position.y = groundY(g.position.x, g.position.z); const v = Math.hypot(g.position.x - e.last.x, g.position.z - e.last.z) / Math.max(dt, 1e-3); e.last.copy(g.position); e.M.update(dt, v, t);
  if (Math.floor(E.t + dt) !== Math.floor(E.t) && Math.floor(E.t) % 15 === 0) toast(`${Math.floor(E.t)} seconds left. The puppet has ${Math.max(0, Math.round(e.hp / e.max * 100))}% left.`); }
// a robe you didn't earn: sect members notice the wrong rank. Your stealth and persuasion decide whether you talk your way out
var suspT = 0;
function suspicion(direct) { const o = OUTFITS[L.outfit]; if (!o || o.rank === undefined || o.rank <= srank()) return;
  const chance = Math.max(.15, .8 - skill('stealth') / 120 - skill('persuasion') / 150);
  if (!direct && Math.random() > chance) return;
  const fine = 80 + o.rank * 60; L.coins = Math.max(0, L.coins - fine); L.wardrobe = L.wardrobe.filter(k => k !== L.outfit); L.outfit = 'village'; applyOutfit(); addRel('Kaelen', -15); deed(-6, 'wore a sect robe of a rank they never earned', nearestVillage(pos));
  toast(`Kaelen: "That ${o.name.split(' (')[0].toLowerCase()} is not yours. No ${SECT_RANKS[o.rank].name.toLowerCase()} has your face." The robe is taken and you are fined ${fine} coins.`); }
function societyTick(dt, t) { examTick(dt, t); suspT -= dt; if (suspT <= 0) { suspT = 20; if (onSectGrounds()) suspicion(false); } }

// ---- the auction house (Varenhold): a hall for each realm, so wealth and strength meet their match. Bids are in coins or spirit stones ----
var AUCTION = null;
var HALLS = [{ name: 'Forged Body Hall', realm: 0, cur: 'coins' }, { name: 'First Breath Hall', realm: 1, cur: 'low' }, { name: 'Rising Wind Hall', realm: 2, cur: 'low' }];
function lotsFor(h, day) { const r = (i) => fhash('lot' + day + h + i);
  const pool = [[{ k: 'w', id: 'iron_sword' }, 140], [{ k: 'w', id: 'moon_mirror' }, 320], [{ k: 'i', id: 'starsilver', n: 3 }, 160], [{ k: 'i', id: 'spiritpill', n: 1 }, 90], [{ k: 'i', id: 'healpill', n: 3 }, 70], [{ k: 'scroll', id: 'azure_ward' }, 120], [{ k: 'scroll', id: 'triple_volley' }, 150], [{ k: 'scroll', id: 'comet_thrust' }, 150], [{ k: 's', id: 'mid', n: 1 }, 10000]];
  const P2 = h ? pool.filter(x => x[1] >= 140) : pool.slice(0, -1), out = []; for (let i = 0; i < 3; i++) { const [L1, v] = P2[Math.floor(r(i) * P2.length)]; out.push({ ...L1, v: h === 0 ? v : Math.max(1, Math.round(v / STONE_COIN * (1 + h * .6))), i }); } return out; }
function lotName(o) { return o.k === 'w' ? WEAPONS[o.id].name : o.k === 'i' ? `${ITEMS[o.id].name} ×${o.n}` : o.k === 'scroll' ? `Art scroll: ${ARTS[o.id].name}` : `${STONES.find(s => s[0] === o.id)[1]} ×${o.n}`; }
function payable(h) { return HALLS[h].cur === 'coins' ? L.coins : ss('low'); }
function pay(h, n) { if (HALLS[h].cur === 'coins') L.coins -= n; else addSS('low', -n); }
function curName(h, n) { return HALLS[h].cur === 'coins' ? `${n} coins` : `${n} low-grade stone${n === 1 ? '' : 's'}`; }
function openAuction() { openPanel('Varenhold Auction House', () => ({ head: `<div class="small">Three halls; each admits only cultivators of its realm or higher. Lots change every day. You have ${L.coins} coins and ${ssText()} stones.</div>`,
  rows: HALLS.map((H, h) => { const ok = realmIdx(L.level) >= H.realm; return { label: H.name, sub: ok ? `Bids in ${H.cur === 'coins' ? 'coins' : 'spirit stones'} · today: ${lotsFor(h, L.day).filter(o => !(L.won || []).includes(L.day + ':' + h + ':' + o.i)).map(lotName).join(', ') || 'all sold'}` : `The doorman bars the way: ${REALMS[H.realm].name} realm only`, btn: ok ? 'Enter' : 'Closed', off: !ok, act: () => openHall(h) }; }) })); }
function openHall(h) { openPanel(`${HALLS[h].name}`, () => ({ head: `<div class="small">Bid against the room. Each raise is +10%; rivals drop out as the price passes what the lot is worth to them. You have ${curName(h, payable(h))}.</div>${AUCTION && AUCTION.h === h ? `<div style="margin:6px 0"><b>${esc(lotName(AUCTION.o))}</b>: highest bid ${curName(h, AUCTION.bid)} by <b>${esc(AUCTION.by)}</b>. ${AUCTION.log}</div>` : ''}`,
  rows: lotsFor(h, L.day).map(o => { const key = L.day + ':' + h + ':' + o.i, sold = (L.won || []).includes(key), cur = AUCTION && AUCTION.h === h && AUCTION.o.i === o.i;
    if (sold) return { label: lotName(o), sub: 'Sold' };
    if (!cur) return { label: lotName(o), sub: `Opening bid ${curName(h, Math.max(1, Math.round(o.v * .5)))}`, btn: 'Open bidding', act: () => { AUCTION = { h, o, bid: Math.max(1, Math.round(o.v * .5)), by: 'the opening', log: '', rivals: ['a merchant of the Silk Road House', 'a clan steward in grey', 'a masked buyer', 'a sect elder\'s servant'].map((nm, j) => ({ nm, max: o.v * (.75 + fhash(key + j) * .85) })) }; } };
    const next = Math.max(AUCTION.bid + 1, Math.round(AUCTION.bid * 1.1)), mine = AUCTION.by === 'you';
    return { label: `▶ ${lotName(o)}`, sub: mine ? `You lead at ${curName(h, AUCTION.bid)}. Wait for the hammer.` : `Raise to ${curName(h, next)}`, btn: mine ? 'Hammer' : 'Bid', off: !mine && payable(h) < next, act: () => mine ? hammer() : bidUp(next) }; }) })); }
function bidUp(n) { const A = AUCTION; A.bid = n; A.by = 'you'; const r = A.rivals.filter(x => x.max >= Math.round(n * 1.1)); if (r.length) { const x = oneOf(r); A.bid = Math.round(n * 1.1); A.by = x.nm; A.log = `${x.nm} raises at once.`; } else A.log = 'The room goes quiet.'; }
function hammer() { const A = AUCTION, h = A.h; if (payable(h) < A.bid) { toast('You cannot cover your bid. The lot goes to the next bidder, and the house remembers.'); AUCTION = null; return; }
  pay(h, A.bid); (L.won ||= []).push(L.day + ':' + h + ':' + A.o.i); const o = A.o; if (o.k === 'w') { if (!L.weapons.includes(o.id)) L.weapons.push(o.id); } else if (o.k === 'i') give(o.id, o.n, true); else if (o.k === 'scroll') (L.scrolls ||= []).includes(o.id) || L.scrolls.push(o.id); else addSS(o.id, o.n);
  toast(`The hammer falls: ${lotName(o)} is yours for ${curName(h, A.bid)}.`); AUCTION = null; save(); }

// ---- the Under-Lantern Market beneath Accord: no questions asked, and no fighting (the market's own enforcers see to that) ----
function openUnder() { openPanel('Under-Lantern Market', () => ({ head: '<div class="small">Lanterns under the streets of Accord. The only law here: no blades drawn. Goods come without stories, and stones fetch more coins than upstairs (130 each).</div>',
  rows: [
    { label: 'Sell a low-grade spirit stone', sub: '130 coins (open rate 90)', btn: 'Sell', off: ss('low') < 1, act: () => { addSS('low', -1); L.coins += 130; } },
    { label: 'A "spare" inner disciple robe', sub: '260 coins · white, Azure Pine cut. Wear it at your own risk: the sect knows its own.', btn: L.wardrobe.includes('sect_inner') ? 'Owned' : 'Buy', off: L.wardrobe.includes('sect_inner') || L.coins < 260, act: () => { L.coins -= 260; L.wardrobe.push('sect_inner'); toast('You roll the robe into your pack. Change into it from your bag.'); } },
    { label: 'Art scroll: Gale Step (a rubbing of the Warren tablet)', sub: '220 coins · a smudged copy; studying it is slower than the stone itself', btn: (L.scrolls || []).includes('gale_step') ? 'Owned' : 'Buy', off: (L.scrolls || []).includes('gale_step') || artKnown('gale_step') || L.coins < 220, act: () => { L.coins -= 220; (L.scrolls ||= []).push('gale_step'); } },
    { label: 'Moon mirror (no questions)', sub: `${Math.round(WEAPONS.moon_mirror.price * .7)} coins · 30% under Sable's price`, btn: L.weapons.includes('moon_mirror') ? 'Owned' : 'Buy', off: L.weapons.includes('moon_mirror') || L.coins < Math.round(WEAPONS.moon_mirror.price * .7), act: () => { L.coins -= Math.round(WEAPONS.moon_mirror.price * .7); L.weapons.push('moon_mirror'); } },
    ...sellRows(() => true).map(r => r)] })); }
function changeClothes() { openPanel('Change clothes', () => ({ head: '<div class="small">You carry your robes with you. The robe you wear shows your rank to anyone who looks.</div>', rows: L.wardrobe.map(k => ({ label: OUTFITS[k].name, sub: OUTFITS[k].note, btn: L.outfit === k ? 'Wearing' : 'Wear', off: L.outfit === k, act: () => { L.outfit = k; applyOutfit(); } })) })); }
// the places: a changer's table and the auction pavilion in Varenhold, a changer and the under-market stair in Accord
function buildMarkets() { const spot = (V, a0) => { for (let i = 0; i < 40; i++) { const a = a0 + i * .37, r = V.r * (.35 + (i % 5) * .1), x = V.x + Math.cos(a) * r, z = V.z + Math.sin(a) * r; let ok = true; for (let dx = -3; dx <= 3 && ok; dx += 1.5) for (let dz = -3; dz <= 3 && ok; dz += 1.5) if (blocked(x + dx, z + dz, .3, groundY(x, z))) ok = false; if (ok) return [x, z]; } return [V.x + V.r * .4, V.z]; };
  const wood = std({ color: 0x6a4a2a }), cloth = std({ color: 0x8a2a2a }), gold = std({ color: 0xc8a040, metalness: .5, roughness: .4 });
  const stall = (x, z, col, label) => { const y = groundY(x, z); mesh(new THREE.BoxGeometry(2.4, .9, 1), wood, x, y + .45, z, scene); for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.06, .06, 2.4, 6), wood, x + s * 1.1, y + 1.2, z - .4, scene);
    mesh(new THREE.BoxGeometry(2.6, .08, 1.4), std({ color: col }), x, y + 2.4, z - .2, scene); for (let i = 0; i < 5; i++) mesh(new THREE.OctahedronGeometry(.08), new THREE.MeshBasicMaterial({ color: 0x8ad8ff }), x - .6 + i * .3, y + .98, z, scene); addCol(x, z, 2.4, 1, y + 1); return y; };
  const V = VILLAGES.find(v => v.id === 'varenhold'), A = VILLAGES.find(v => v.id === 'accord');
  if (V) { const [x, z] = spot(V, .4); stall(x, z, 0x2a5a8a); hint(new THREE.Vector3(x, 0, z + 1.3), 2.2, () => 'E: Money changer (spirit stones)', () => changerPanel('Varenhold'));
    const [ax, az] = spot(V, 2.2), y = groundY(ax, az); // the auction pavilion: a raised hall with red pillars and a gold-roofed bell gable
    const p = mesh(new THREE.BoxGeometry(9, .5, 7), std({ color: 0x7a7468 }), ax, y + .25, az, scene); for (const [dx, dz] of [[-4, -3], [4, -3], [-4, 3], [4, 3]]) mesh(new THREE.CylinderGeometry(.22, .25, 4, 10), cloth, ax + dx, y + 2.5, az + dz, scene);
    const roof = mesh(new THREE.ConeGeometry(7, 2.4, 4), gold, ax, y + 5.6, az, scene); roof.rotation.y = Math.PI / 4; roof.scale.z = .8;
    mesh(new THREE.BoxGeometry(1.4, .9, .9), wood, ax, y + .95, az - 1.5, scene); addCol(ax, az - 1.5, 1.4, .9, y + 1.4);
    SKY_MARKS.push({ x: ax, z: az, beam: new THREE.Object3D(), sp: skyLabel('Auction House', '#f1c86a', 384), y: 9, near: 0, far: 90 }); hint(new THREE.Vector3(ax, 0, az), 3.5, () => 'E: Varenhold Auction House', openAuction); }
  if (A) { const [x, z] = spot(A, 1.1); stall(x, z, 0x5a3a7a); hint(new THREE.Vector3(x, 0, z + 1.3), 2.2, () => 'E: Money changer (spirit stones)', () => changerPanel('Accord'));
    const [ux, uz] = spot(A, 4), y = groundY(ux, uz); mesh(new THREE.BoxGeometry(2.2, .2, 2.2), std({ color: 0x2a2620 }), ux, y + .1, uz, scene); const hole = mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ color: 0x050403 }), ux, y + .22, uz, scene, false); hole.rotation.x = -Math.PI / 2;
    for (const s of [-1, 1]) { mesh(new THREE.CylinderGeometry(.05, .05, 1.8, 6), wood, ux + s * 1.2, y + .9, uz - 1.2, scene); const l = mesh(new THREE.SphereGeometry(.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff9a3a }), ux + s * 1.2, y + 1.9, uz - 1.2, scene, false); }
    hint(new THREE.Vector3(ux, 0, uz), 2.2, () => 'E: Go down to the Under-Lantern Market', openUnder); } }

// ================= THE AZURE PINE SECT ON ITS TERRACES: the higher you stand, the higher your rank =================
// Samba's spec (our own version): a sect reads as a hierarchy you can see. Four stone terraces climb the slope. The Outer Court has the
// gate, the training yard, the mission pavilion and outer quarters (open to visitors). The Inner Court has the five-storey Scripture
// Pavilion and the pill hall (inner disciples). The Core Court has the grand hall and the ancestral shrine (core disciples). The summit
// has the sect master's residence and the sealed Forbidden Ground (direct disciples). Robes are checked at each stair.
var SECT = null;
function buildSect() {
  const free = (x, z) => !VILLAGES.some(V => Math.hypot(x - V.x, z - V.z) < V.r + 45) && !MON_CAMPS.some(C => Math.hypot(x - C.x, z - C.z) < 55) && !MED_SPOTS.some(m => Math.hypot(x - m.x, z - m.z) < 40) && !inLand('demon', x, z) && !inLand('beast', x, z)
    && !(RUINS && Math.hypot(x - RUINS.x, z - RUINS.z) < 60) && !WORLD_ROADS.some(R => R.some((p, i) => i && segDist(x, z, [R[i - 1][0], R[i - 1][1], p[0], p[1]]) < 40)) && Math.abs(x) < 262 && z < 140 && z > -780;
  let at = null; for (let z = 100; z > -740 && !at; z -= 15) for (let x = -230; x <= 230 && !at; x += 15) for (const ff of [1, -1]) { let ok = true, lo = 1e9, hi = -1e9; for (let a = -28; a <= 28 && ok; a += 7) for (let b = -10; b <= 76 && ok; b += 7) { const px = x + a, pz = z + b * ff; if (!free(px, pz)) ok = false; const y = groundY(px, pz); lo = Math.min(lo, y); hi = Math.max(hi, y); } if (ok && lo > -.2 && hi - lo < 6) { at = [x, z, ff]; break; } }
  if (!at) at = [-200, 60, -1]; const [ox, oz, f] = at; // the first open, fairly flat stretch of land big enough for the four terraces
  const W = (lx, lz) => [ox + lx, oz + lz * f]; let y0 = -1e9; for (let a = -26; a <= 26; a += 4) for (let b = 0; b <= 72; b += 4) { const [x, z] = W(a, b); y0 = Math.max(y0, groundY(x, z)); }
  y0 += .3; SECT = { ox, oz, f, y0, W, tiers: [] };
  const stone = std({ color: 0x8c8a84, roughness: .95 }), stone2 = std({ color: 0x77736c, roughness: 1 }), red = std({ color: 0x9a2a22, roughness: .7 }), wallM = std({ color: 0xcfc4ae, roughness: .9 }), wood = std({ color: 0x5a3a24 }), tileB = std({ color: 0x24304a, roughness: .55, metalness: .1 }), gold = std({ color: 0xc8a040, metalness: .5, roughness: .35 }), jade = std({ color: 0x6aa890, roughness: .4 });
  const box = (lx, lz, w, d, yb, h, m, col = true, plat = false) => { const [x, z] = W(lx, lz); const g = mesh(new THREE.BoxGeometry(w, h, d), m, x, yb + h / 2, z, scene); g.receiveShadow = true; if (col) { const c = addCol(x, z, w, d, yb + h); if (plat) c.plat = true; } return g; };
  // terraces: [half width, front lz, back lz, top height]
  const T = [[25, 0, 70, 0], [17, 20, 70, 4], [12, 34, 70, 8], [7, 56, 70, 12]];
  T.forEach(([hw, z0, z1, h], k) => { const top = y0 + h + .5; box(0, (z0 + z1) / 2, hw * 2, z1 - z0, top - (h + 3), h + 3, k ? stone2 : stone, true, true); SECT.tiers.push({ hw, z0, z1, top });
    // a low balustrade on the front edge (with a gap for the stair)
    if (k) for (const s of [-1, 1]) box(s * (hw + 2.5) / 2, z0 + .3, hw - 2.5, .35, top, .7, stone, true); });
  // stairs: 16 steps of 25 cm over 8 m in front of each upper terrace, with red-lacquered lantern posts
  for (let k = 1; k < 4; k++) { const [, z0] = T[k], lo = SECT.tiers[k - 1].top, hi = SECT.tiers[k].top, n = 16;
    for (let i = 0; i < n; i++) { const lz = z0 - 8 + (i + .5) * .5, yt = lo + (hi - lo) * (i + 1) / n, [x, z] = W(0, lz), g = mesh(new THREE.BoxGeometry(4, yt - lo + .02, .5), stone, x, lo + (yt - lo) / 2, z, scene); const c = addCol(x, z, 4, .5, yt); c.plat = true; c.step = true; }
    for (const s of [-1, 1]) { const [x, z] = W(s * 2.6, z0 - 8.4); mesh(new THREE.CylinderGeometry(.12, .14, 2.4, 8), red, x, lo + 1.2, z, scene); mesh(new THREE.SphereGeometry(.22, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffb060 }), x, lo + 2.5, z, scene, false); } }
  // a Chinese-style hall: stone plinth, red pillars, pale walls with a dark doorway, and a wide curved-looking hip roof (one or two eaves)
  const hall = (lx, lz, w, d, h, yb, roofM = tileB, eaves = 1, label) => { box(lx, lz, w + 1, d + 1, yb, .4, stone, false); box(lx, lz, w - .4, d - .4, yb + .4, h, wallM, true);
    for (const a of [-1, 1]) for (const b of [-1, 1]) { const [x, z] = W(lx + a * w / 2, lz + b * d / 2); mesh(new THREE.CylinderGeometry(.2, .22, h, 10), red, x, yb + .4 + h / 2, z, scene); }
    { const [x, z] = W(lx, lz - d / 2 * 1); const door = mesh(new THREE.PlaneGeometry(Math.min(2, w * .3), h * .7), new THREE.MeshBasicMaterial({ color: 0x1a120c }), x, yb + .4 + h * .35, z - .21 * f, scene, false); door.rotation.y = f > 0 ? Math.PI : 0; }
    for (let e = 0; e < eaves; e++) { const s = 1 - e * .3, [x, z] = W(lx, lz), r = mesh(new THREE.ConeGeometry(Math.hypot(w, d) * .62 * s + .8, 1.6 + e * .4, 4), roofM, x, yb + .4 + h + .8 + e * 1.5, z, scene); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, d / w); }
    if (label) { const [x, z] = W(lx, lz); SKY_MARKS.push({ x, z, beam: new THREE.Object3D(), sp: skyLabel(label, '#f1e0b0', 384), y: yb - groundY(x, z) + h + 4.2, near: 0, far: 45 }); } };
  const t0 = SECT.tiers[0].top, t1 = SECT.tiers[1].top, t2 = SECT.tiers[2].top, t3 = SECT.tiers[3].top;
  // the mountain gate: two red pillars, two beams and a little roof, with the sect's name
  { const yb = t0; for (const s of [-1, 1]) box(s * 3.4, -1, .7, .7, yb, 6, red, true); box(0, -1, 8.4, .5, yb + 5.2, .5, wood, false); box(0, -1, 7.6, .4, yb + 4.2, .4, red, false);
    const [x, z] = W(0, -1); const r = mesh(new THREE.ConeGeometry(5.4, 1.4, 4), tileB, x, yb + 6.4, z, scene); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, .2);
    SKY_MARKS.push({ x, z, beam: skyBeam(x, z, 1, 120, 0x8ab8ff, .16), sp: skyLabel('Azure Pine Sect', '#bcd8ff'), y: 40, near: 25, far: 700 }); }
  // Outer Court: mission pavilion, outer quarters (two long halls), the training yard with posts, the stipend hall and examination ring
  hall(-15, 9, 8, 6, 3.6, t0, tileB, 1, 'Mission Pavilion'); hall(15, 9, 8, 6, 3.6, t0, tileB, 1, 'Stipend Hall');
  hall(-21.5, 32, 6, 22, 3.2, t0, tileB, 1, 'Outer Quarters'); hall(21.5, 32, 6, 22, 3.2, t0, tileB, 1, 'Outer Quarters');
  { const [x, z] = W(0, 15); const ring = mesh(new THREE.RingGeometry(3.2, 3.5, 40), new THREE.MeshBasicMaterial({ color: 0xc8a040 }), x, t0 + .03, z, scene, false); ring.rotation.x = -Math.PI / 2; }
  // Inner Court: the five-storey Scripture Pavilion and the pill hall
  { const lx = -10, lz = 27, yb = t1; box(lx, lz, 7.5, 7.5, yb, .4, stone, false); let y = yb + .4; for (let s = 0; s < 5; s++) { const w = 6 - s * .8, h = 2.4; box(lx, lz, w, w, y, h, wallM, s === 0); for (const a of [-1, 1]) for (const b of [-1, 1]) { const [x, z] = W(lx + a * w / 2, lz + b * w / 2); mesh(new THREE.CylinderGeometry(.14, .16, h, 8), red, x, y + h / 2, z, scene); }
      const [x, z] = W(lx, lz), r = mesh(new THREE.ConeGeometry(w * .95 + .6, 1, 4), tileB, x, y + h + .4, z, scene); r.rotation.y = Math.PI / 4; y += h + .6; }
    const [x, z] = W(lx, lz); mesh(new THREE.ConeGeometry(.3, 1.6, 8), gold, x, y + .8, z, scene); SKY_MARKS.push({ x, z, beam: new THREE.Object3D(), sp: skyLabel('Scripture Pavilion', '#f1e0b0', 384), y: y - groundY(x, z) + 3, near: 0, far: 60 }); }
  hall(10, 27, 8, 6, 3.6, t1, tileB, 1, 'Pill Hall'); { const [x, z] = W(10, 22.5); const c = mesh(new THREE.CylinderGeometry(.9, .7, 1.2, 12), std({ color: 0x5a4a30, metalness: .6, roughness: .4 }), x, t1 + .6, z, scene); addCol(x, z, 1.8, 1.8, t1 + 1.2); }
  // Core Court: the grand hall with a double gold roof, nine-bronze-cauldron plaza (three here), the ancestral shrine
  hall(0, 40, 14, 6, 5, t2, gold, 2, 'Grand Hall'); for (const s of [-9, 9]) { const [x, z] = W(s, 46); mesh(new THREE.CylinderGeometry(.8, .55, 1.3, 12), std({ color: 0x4a5a40, metalness: .6, roughness: .45 }), x, t2 + .65, z, scene); addCol(x, z, 1.6, 1.6, t2 + 1.3); }
  hall(-8, 52, 3, 3, 2.6, t2, jade, 1); // ancestral shrine
  // Summit: the sect master's residence and the Forbidden Ground's sealed cave in the cliff behind
  hall(0, 64, 9, 5, 3.6, t3, gold, 2, "Sect Master's Residence");
  { const [x, z] = W(0, 72.5); const cliff = mesh(new THREE.BoxGeometry(30, 22, 4), stone2, x, y0 + 11, z, scene); addCol(x, z, 30, 4, y0 + 22); const [cx, cz] = W(5.5, 70.4); const cave = mesh(new THREE.CircleGeometry(1.4, 20, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0x050505 }), cx, t3, cz, scene, false); cave.rotation.y = f > 0 ? Math.PI : 0; const seal = mesh(new THREE.CircleGeometry(1.5, 32), fxMat(0x9a7aff, .35), cx, t3 + 1.1, cz - .05 * f, scene, false); seal.rotation.y = f > 0 ? Math.PI : 0; PORTALS.push(seal); }
  // terraces for meditation: disciples sit on the outer court; the Forbidden Ground is the strongest spot in the land
  const med = (lx, lz, top, name, lv, mult) => { const [x, z] = W(lx, lz); MED_SPOTS.push({ name, x, z, lv, mult, y: top - groundY(x, z) + .02, sect: true }); };
  med(0, 15, t0, 'the outer court meditation ring', 10, 1.6); med(5.5, 68.6, t3, 'the Forbidden Ground', 30, 2.6);
  // places to use: board, stipend, examination, scripture floors, pill hall, master, forbidden ground
  const H = (lx, lz, top, r, prompt, use) => { const [x, z] = W(lx, lz); const p = new THREE.Vector3(x, top, z); interactables.push({ pos: p, range: r, prompt: () => Math.abs(pos.y - top) < 1.5 ? prompt() : '', use }); };
  H(-15, 5.2, t0, 2.6, () => 'E: Mission Pavilion (sect missions)', () => { if (srank() < 0) { toast('A disciple at the desk: "Missions are for disciples. Speak to the sect envoy, Kaelen, in Willowmere."'); return; } openBoard('sect'); });
  H(15, 5.2, t0, 2.6, () => 'E: Stipend Hall (daily spirit stones)', () => { if (srank() < 0) { toast('"Only disciples draw an allowance."'); return; } collectStipend(); });
  H(0, 15, t0, 3.6, () => srank() >= 0 && SECT_RANKS[srank() + 1] ? `E: Examination ring (${SECT_RANKS[srank() + 1].name})` : '', () => requestExam(srank() + 1));
  H(-10, 22.5, t1, 3, () => 'E: Scripture Pavilion', openScripture);
  H(10, 23.2, t1, 2.4, () => 'E: Pill Hall', () => openPanel('Pill Hall', () => ({ head: '<div class="small">The alchemists trade pills for merit.</div>', rows: [
    { label: 'Healing pill', sub: '25 merit', btn: 'Exchange', off: L.merit < 25, act: () => { L.merit -= 25; give('healpill'); } }, { label: 'Spirit-gathering pill', sub: '60 merit · inner disciples and above', btn: 'Exchange', off: L.merit < 60 || srank() < 2, act: () => { L.merit -= 60; give('spiritpill'); } }] })));
  H(0, 60.5, t3, 3, () => 'E: Pay respects to the Sect Master', () => toast(srank() >= 4 ? 'Sect Master Orlan Vey: "My student. The Forbidden Ground is open to you; sit there when you are ready to break a wall."' : srank() >= 2 ? 'Sect Master Orlan Vey looks up from a scroll. "Climb further, and we will speak of lineages."' : 'An attendant bows. "The Sect Master does not receive visitors today."'));
  H(5.5, 69.4, t3, 2.4, () => 'E: The sealed Forbidden Ground', () => toast(srank() >= 4 ? 'The seal knows your robe and parts like water. Sit here to meditate: qi pours from the mountain\'s heart (×2.6, level 30+).' : 'The seal hums and pushes you back. Only direct disciples may enter the Forbidden Ground.'));
  zones.unshift({ name: 'Azure Pine Sect · Outer Court', test: p => Math.abs(p.x) < 350 && sectTier(p) === 0 }); zones.unshift({ name: 'Azure Pine Sect · Inner Court', test: p => Math.abs(p.x) < 350 && sectTier(p) === 1 });
  zones.unshift({ name: 'Azure Pine Sect · Core Court', test: p => Math.abs(p.x) < 350 && sectTier(p) === 2 }); zones.unshift({ name: 'Azure Pine Sect · Summit', test: p => Math.abs(p.x) < 350 && sectTier(p) === 3 });
  buildSectFolk(); }
// which terrace you're standing on (-1: not in the sect)
function sectTier(p) { if (!SECT) return -1; const lx = p.x - SECT.ox, lz = (p.z - SECT.oz) * SECT.f; let k = -1; SECT.tiers.forEach((T, i) => { if (Math.abs(lx) <= T.hw && lz <= T.z1 && (lz >= T.z0 ? p.y >= T.top - (i ? 4.5 : 1.5) : i && lz >= T.z0 - 8 && Math.abs(lx) <= 2.4 && p.y > SECT.tiers[i - 1].top + .3)) k = i; }); return k; }
var TIER_RANK = [-1, 2, 3, 4], TIER_NAME = ['Outer Court', 'Inner Court', 'Core Court', 'Summit'];
// robes are checked at each stair: the rank you wear decides where you may stand (a stolen robe lets you in, but risks being noticed)
function sectGate(dt) { if (!SECT) return; const k = sectTier(pos); if (k < 1) { SECT.last = pos.clone(); return; } const need = TIER_RANK[k], o = OUTFITS[L.outfit], worn = o && o.rank !== undefined ? o.rank : -1, have = Math.max(worn, -1);
  const lz = (pos.z - SECT.oz) * SECT.f; if (lz < SECT.tiers[k].z0) { return; } // still on the stair
  if (have < need) { const back = SECT.W(0, SECT.tiers[k].z0 - 9); pos.set(back[0], SECT.tiers[k - 1].top, back[1]); vel.set(0, 0, 0); mvel.set(0, 0, 0);
    toast(`A disciple in ${['', 'white', 'white and gold', 'an azure sash'][k]} blocks the top of the stair. "The ${TIER_NAME[k]} is for ${SECT_RANKS[need].name.toLowerCase()}s${need < 4 ? ' and above' : ''}. Your robe says otherwise."`); return; }
  if (worn > srank() && Math.random() < dt / 12) suspicion(true); }
function openScripture() { const floors = [[0, 'Ground floor · outer disciples', 'azure_ward'], [1, 'Second floor · outer disciples', 'triple_volley'], [2, 'Third floor · inner disciples', 'comet_thrust'], [3, 'Fourth floor · core disciples', 'ember_lotus'], [4, 'Top floor · direct disciples', 'starfall_palm']];
  openPanel('Scripture Pavilion', () => ({ head: `<div class="small">Each floor holds copies of arts; the floor you may climb depends on your rank (${srank() >= 0 ? SECT_RANKS[srank()].name : 'not a disciple'}). Copying a scroll costs merit. Copies teach more slowly than a master, but you can study them anywhere. You have ${L.merit} merit.</div>`,
    rows: floors.map(([r, label, id]) => { const own = (L.scrolls || []).includes(id) || artKnown(id), cost = 60 + ARTS[id].grade * 80, ok = srank() >= Math.max(1, r === 0 ? 1 : r);
      return { label: `${label}: ${ARTS[id].name}`, sub: ok ? `${ART_GRADE[ARTS[id].grade]}-grade · copy for ${cost} merit` : 'Your rank does not open this floor', btn: own ? 'Owned' : 'Copy', off: own || !ok || L.merit < cost, act: () => { L.merit -= cost; (L.scrolls ||= []).push(id); toast(`An archivist copies ${ARTS[id].name} for you. Study it from your bag (Arts).`); } }; }) })); }
// disciples in their robes: outer disciples drill a form in the yard (in time with each other), inner ones read, core ones guard, an elder watches
var SECT_FOLK = [];
function buildSectFolk() { if (!BASE[0] || !SECT) return; const S = SECT, t = S.tiers.map(x => x.top);
  const add = (lx, lz, top, robe, art, face) => { const o = OUTFITS[robe]; const { holder, rig } = makeNPC(BASE[SECT_FOLK.length % 2 ? 1 : 0] || BASE[0], [[/^huku|wear|Tops|Bottoms/i, o.tint], [/^hair/i, 0x1a1a24]], 1.66 + (SECT_FOLK.length % 3) * .05); const [x, z] = S.W(lx, lz); holder.position.set(x, top, z); holder.rotation.y = face ?? (S.f > 0 ? 0 : Math.PI);
    SECT_FOLK.push({ g: holder, rig, st: { walk: 0, phase: 0 }, art, top, off: SECT_FOLK.length * .13 }); };
  for (let i = 0; i < 6; i++) add(-5 + (i % 3) * 5, 2.5 + Math.floor(i / 3) * 3.5, t[0], 'sect', 'swallow_kick');
  add(-6, 22.5, t[1], 'sect_inner', null); add(-14.5, 23, t[1], 'sect_inner', 'ward'); add(14, 31, t[1], 'sect_inner', 'stance');
  for (const s of [-1, 1]) { add(s * 2.9, 20.8, t[1], 'sect_inner', null); add(s * 2.9, 34.8, t[2], 'sect_core', null); add(s * 2.9, 56.8, t[3], 'sect_direct', null); }
  add(-9.5, 40, t[2], 'sect_core', 'stance'); add(9.5, 40, t[2], 'sect_core', 'palm'); add(0, 60, t[3], 'sect_direct', null); }
function sectTick(dt, t) { sectGate(dt); if (!SECT) return; const near = Math.hypot(pos.x - SECT.ox, pos.z - (SECT.oz + 28 * SECT.f)) < 110;
  for (const F of SECT_FOLK) { F.g.visible = near; if (!near) continue; if (F.art) { const a = ARTS[F.art] ? ARTS[F.art] : { dur: 1.1 }, per = (a.dur || 1) * 2.4 + 1.2, k = ((t + (F.art === 'swallow_kick' ? 0 : F.off)) % per) / ((a.dur || 1) * 2.4); F.st.art = { id: F.art, k: Math.min(1, k), err: F.art === 'swallow_kick' ? .12 : 0, seed: F.off * 7 }; } else F.st.art = null;
    animate(F.rig, F.st, t + F.off); F.g.position.y = F.top + (F.st.artLift || 0); } }

// ================= FOOD: mortal, spirit and treasure food; cooking; spirit wine; restaurants, the sect dining hall and banquets =================
// Samba's food spec, our own version. Mortal food only fills you. Spirit food (spirit rice, herbs, spirit-beast meat) carries qi: it
// speeds cultivation for a while and slows your aging. Treasure food changes you for good: years of life, youth, a stronger body.
// The rules: a dish does what its ingredients do; raw food gives under half its effect, cooking strips impurities and gives the full
// effect (more as your Cooking skill grows); spirit wine is brewed 8 rice to 1 and is the gift that opens doors.
SKILLS.cooking = 'Cooking'; SKILL_KIND.cooking = 'craft';
Object.assign(ITEMS, {
  spirit_rice: { name: 'Spirit rice', tier: 'Fine', price: 12, use: 'Eat raw', note: 'spirit food · grown in the sect\'s spirit paddies · qi' },
  spirit_meat: { name: 'Spirit-beast meat', tier: 'Fine', price: 18, use: 'Eat raw', note: 'spirit food · from spirit foxes · body' },
  wine: { name: 'Spirit wine', tier: 'Rare', price: 120, use: 'Drink', note: 'brewed 8 rice to 1 · a fine gift for a master or an elder' },
  lotus_seed: { name: 'Thousand-year lotus seed', tier: 'Treasure', price: 900, use: 'Eat raw', note: 'treasure food · from the Starveil Realm\'s pond · lifespan' },
  ember_peach: { name: 'Ember peach', tier: 'Treasure', price: 700, use: 'Eat', note: 'treasure food · ripens once a month on the tree in the Hollow Bell ruins · youth' },
  d_roast: { name: 'Roast meat', tier: 'Common', price: 8, use: 'Eat', note: 'mortal dish · +35 energy, +10 health' },
  d_stew: { name: 'Mushroom stew', tier: 'Common', price: 9, use: 'Eat', note: 'mortal dish · +40 energy, +20 health' },
  d_rice: { name: 'Spirit rice bowl', tier: 'Fine', price: 20, use: 'Eat', note: 'spirit dish · XP ×1.15 and aging −10% for 10 min' },
  d_moonrice: { name: 'Moonpetal rice', tier: 'Fine', price: 35, use: 'Eat', note: 'spirit dish · XP ×1.25 and aging −15% for 10 min' },
  d_ember: { name: 'Emberroot beast broth', tier: 'Rare', price: 45, use: 'Eat', note: 'spirit dish · body tempering: +2 max health for good (up to +40), warm for 10 min' },
  d_tea: { name: 'Silverfern tea', tier: 'Fine', price: 25, use: 'Drink', note: 'spirit dish · learning arts and skills ×1.2 for 10 min' },
  d_coresoup: { name: 'Fox-core soup', tier: 'Rare', price: 60, use: 'Eat', note: 'spirit dish · a beast core\'s power: 150 XP and +1% XP for good (up to +10%)' },
  d_congee: { name: 'Lotus-seed congee', tier: 'Treasure', price: 1200, use: 'Eat', note: 'treasure dish · +5 years of life and a full heal' } });
var RECIPES = [['d_roast', { meat: 1 }], ['d_stew', { browncap: 2, dewleaf: 1 }], ['d_rice', { spirit_rice: 1 }], ['d_moonrice', { spirit_rice: 1, moonpetal: 1 }], ['d_tea', { silverfern: 2 }],
  ['d_ember', { spirit_meat: 1, emberroot: 1 }], ['d_coresoup', { foxcore: 1, spirit_meat: 1 }], ['d_congee', { lotus_seed: 1, spirit_rice: 2 }]];
// effects, scaled by k (raw 0.4, cooked 1 + cooking/200)
function foodEffect(k, q) { const B = L.buffs ||= {}, T = 600 * Math.min(1.5, q);
  const add = (id, m, t) => { B[id] = { m: Math.max(m, B[id] && B[id].t > 0 ? B[id].m : 0), t: Math.max(t, B[id] ? B[id].t : 0) }; };
  const raws = { spirit_rice: 'd_rice', spirit_meat: 'd_ember' }; if (raws[k]) k = raws[k];
  if (k === 'd_roast') { L.energy = Math.min(100, L.energy + 35 * q); L.hp = Math.min(maxHp(L), L.hp + 10 * q); }
  if (k === 'd_stew') { L.energy = Math.min(100, L.energy + 40 * q); L.hp = Math.min(maxHp(L), L.hp + 20 * q); }
  if (k === 'd_rice') { L.energy = Math.min(100, L.energy + 25); add('xp', 1 + .15 * q, T); add('slow', .1 * q, T); }
  if (k === 'd_moonrice') { L.energy = Math.min(100, L.energy + 30); add('xp', 1 + .25 * q, T); add('slow', .15 * q, T); }
  if (k === 'd_tea') { add('learn', 1 + .2 * q, T); }
  if (k === 'd_ember') { L.energy = Math.min(100, L.energy + 30); if (q >= .9) L.bodyT = Math.min(40, (L.bodyT || 0) + 2); add('warm', 1, T); L.hp = Math.min(maxHp(L), L.hp + 20); }
  if (k === 'd_coresoup') { gainXp(Math.round(150 * q), 'a fox-core soup'); if (q >= .9) L.coreXp = Math.min(.1, (L.coreXp || 0) + .01); }
  if (k === 'd_congee' || k === 'lotus_seed') { L.lifeBonus = (L.lifeBonus || 0) + (k === 'd_congee' ? 5 : 2); L.hp = maxHp(L); toast(`Warmth spreads to your bones. Your lifespan grows by ${k === 'd_congee' ? 5 : 2} years (now ${Math.round(lifespan(L))}).`); }
  if (k === 'ember_peach') { if (L.age > ADULT_AGE + 2) { L.age = Math.max(ADULT_AGE, L.age - 2); toast('The peach tastes of sunlight. Two years fall away from you.'); } else toast('The peach tastes of sunlight. You are too young for it to give you youth, but you feel wonderful.'); gainXp(200, 'an ember peach'); }
  if (k === 'wine') { add('xp', 1.2, 300); L.energy = Math.min(100, L.energy + 10); } }
function eatFood(k) { const cooked = k.startsWith('d_') || k === 'wine' || k === 'ember_peach'; if (!count(k)) return; take(k); const q = cooked ? 1 + skill('cooking') / 200 : .4;
  if (L.race === 1 && (k === 'd_roast' || k === 'spirit_meat' || k === 'd_ember')) toast('Elves seldom eat flesh. You manage it.');
  foodEffect(k, q); toast(`${cooked ? 'You eat' : 'You eat it raw (under half the effect; cooking does better):'} ${ITEMS[k].name}.`); }
function cookRows() { return RECIPES.map(([d, ing]) => { const can = Object.entries(ing).every(([k, n]) => count(k) >= n), need = Object.entries(ing).map(([k, n]) => `${n} ${ITEMS[k].name.toLowerCase()} (${count(k)})`).join(' + ');
  return { label: ITEMS[d].name, col: TIERCOL[ITEMS[d].tier], sub: `${need} · ${ITEMS[d].note}`, btn: 'Cook', off: !can, act: () => { for (const [k, n] of Object.entries(ing)) take(k, n); give(d, 1, true); practice('cooking', 3); fxBurst(pos.clone().setY(pos.y + .4), 0xffa040, 14, 1.5, .8); toast(`You cook ${ITEMS[d].name.toLowerCase()}. It's in your bag.`); } }; }); }
function openCook() { openPanel('Cook a meal', () => ({ head: `<div class="small">You build a small fire and cook. Cooked food does what its ingredients do, at full strength (raw food gives under half). Cooking skill ${Math.round(skill('cooking'))}: dishes are ${Math.round(skill('cooking') / 2)}% stronger.${buffText()}</div>`, rows: cookRows() })); }
function buffText() { const B = L.buffs || {}, s = []; if (B.xp && B.xp.t > 0) s.push(`XP ×${B.xp.m.toFixed(2)}`); if (B.slow && B.slow.t > 0) s.push(`aging −${Math.round(B.slow.m * 100)}%`); if (B.learn && B.learn.t > 0) s.push(`learning ×${B.learn.m.toFixed(2)}`); if (B.warm && B.warm.t > 0) s.push('warm');
  return s.length ? `<br>Active: ${s.join(' · ')}.` : ''; }
function buffTick(dt) { const B = L.buffs; if (!B) return; for (const k in B) { if (B[k].t > 0) { B[k].t -= dt; if (B[k].t <= 0) { const m = { xp: 'The qi from your meal fades.', learn: 'Your mind loses its tea-sharpness.' }[k]; if (m) toast(m); } } } }
var buffM = k => { const b = L && L.buffs && L.buffs[k]; return b && b.t > 0 ? b.m : (k === 'slow' ? 0 : 1); };
// spirit wine: brew 8 spirit rice at a restaurant; it is ready the next day
function brewRows(where) { const B = L.brew; return [B ? { label: `Your wine (${B.n} jar${B.n > 1 ? 's' : ''})`, sub: B.day < L.day ? 'Ready' : 'Still fermenting: ready tomorrow', btn: 'Collect', off: B.day >= L.day, act: () => { give('wine', B.n, true); toast(`You collect ${B.n} jar${B.n > 1 ? 's' : ''} of spirit wine.`); L.brew = null; } }
  : { label: 'Brew spirit wine', sub: '8 spirit rice → 1 jar, ready tomorrow', btn: 'Brew', off: count('spirit_rice') < 8, act: () => { take('spirit_rice', 8); L.brew = { n: 1, day: L.day }; toast('The brewer seals your rice in a jar with a red cloth. Come back tomorrow.'); } }]; }
// restaurants: a mortal menu in coins and a spirit menu in stones, each dish listing its effect; and banquets
function restaurant(name, V) { openPanel(name, () => ({ head: `<div class="small">Mortal dishes for coins, spirit dishes for spirit stones. Every dish lists what it does. You have ${L.coins} coins and ${ss('low')} low-grade stones.${buffText()}</div>`, rows: [
  ...[['d_roast', 10], ['d_stew', 12]].map(([d, c]) => ({ label: ITEMS[d].name, sub: `${c} coins · ${ITEMS[d].note}`, btn: 'Order', off: L.coins < c, act: () => { L.coins -= c; give(d, 1, true); eatFood(d); } })),
  ...[['d_rice', 1], ['d_moonrice', 2], ['d_tea', 1], ['d_ember', 3]].map(([d, c]) => ({ label: ITEMS[d].name, sub: `${c} low-grade stone${c > 1 ? 's' : ''} · ${ITEMS[d].note}`, btn: 'Order', off: ss('low') < c, act: () => { addSS('low', -c); give(d, 1, true); eatFood(d); } })),
  { label: 'Buy spirit rice ×4', sub: '1 low-grade stone · to cook or brew', btn: 'Buy', off: ss('low') < 1, act: () => { addSS('low', -1); give('spirit_rice', 4, true); } },
  ...brewRows(name),
  { label: 'Host a banquet for the town', sub: '6 low-grade stones · the town remembers it; guests warm to you; the chef may serve a treasure dish', btn: 'Host', off: ss('low') < 6, act: () => banquet(V) }] })); }
function banquet(V) { addSS('low', -6); const near = npcs.filter(n => n.dead <= 0 && n.vid === (V && V.id)); for (const n of near.slice(0, 30)) addRel(n.name, 5); deed(6, `hosted a banquet in ${V ? V.name : 'town'}`, V);
  const B = L.buffs ||= {}; B.xp = { m: 1.3, t: 900 }; banner('A banquet'); SFX.level && SFX.level();
  if (Math.random() < .15) { foodEffect('d_congee', 1); toast('The chef, honoured, brings out a lotus-seed congee for the host.'); } else toast(`Lanterns, music and ${near.length || 'many'} guests. ${V ? V.name : 'The town'} will talk about this for weeks. (XP ×1.3 for 15 min)`); save(); }
// the sect dining hall: a free daily meal by rank (the menu is a map of the hierarchy)
function openDining() { const r = srank(); if (r < 0) { toast('"Disciples only, friend."'); return; } const menu = [['d_stew'], ['d_rice'], ['d_moonrice'], ['d_moonrice', 'd_ember'], ['d_moonrice', 'd_ember', 'wine']][r];
  openPanel('Sect dining hall', () => ({ head: `<div class="small">Each rank eats at its own tables. Your table (${SECT_RANKS[r].name}): ${menu.map(d => ITEMS[d].name.toLowerCase()).join(', ')}.${buffText()}</div>`, rows: [{ label: 'Take your daily meal', sub: L.mealDay === L.day ? 'You have eaten today' : menu.map(d => ITEMS[d].note).join(' · '), btn: 'Eat', off: L.mealDay === L.day, act: () => { L.mealDay = L.day; for (const d of menu) { give(d, 1, true); eatFood(d); } } }] })); }
// gathering: spirit paddies by the sect (a menial chore pays merit), the lotus pond in the Starveil Realm, the ember peach tree in the ruins
var FOODSPOTS = [];
function buildFoodPlaces() {

  if (SECT) { const t0 = SECT.tiers[0].top, wood = std({ color: 0x7a4a2a }), roofM = std({ color: 0x24304a });
    for (const [lx, lz] of [[12.5, 15], [17.5, 15], [12.5, 18], [17.5, 18]]) { const [x, z] = SECT.W(lx, lz); mesh(new THREE.BoxGeometry(3, .12, 1.1), wood, x, t0 + .75, z, scene); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(.12, .7, .9), wood, x + s * 1.3, t0 + .35, z, scene); addCol(x, z, 3, 1.1, t0 + .8);
      for (let i = 0; i < 3; i++) mesh(new THREE.CylinderGeometry(.13, .1, .08, 10), std({ color: 0xf0ece0 }), x - .9 + i * .9, t0 + .85, z, scene, false); }
    for (const a of [-1, 1]) for (const b of [-1, 1]) { const [x, z] = SECT.W(15 + a * 4.6, 16.5 + b * 2.4); mesh(new THREE.CylinderGeometry(.14, .16, 3, 8), std({ color: 0x8a2a20 }), x, t0 + 1.5, z, scene); }
    { const [x, z] = SECT.W(15, 16.5), r = mesh(new THREE.ConeGeometry(6.4, 1.4, 4), roofM, x, t0 + 3.6, z, scene); r.rotation.y = Math.PI / 4; r.scale.z = .6;
      SKY_MARKS.push({ x, z, beam: new THREE.Object3D(), sp: skyLabel('Dining Hall', '#f1e0b0', 384), y: t0 - groundY(x, z) + 5.2, near: 0, far: 45 }); }
    { const [x, z] = SECT.W(15, 13.4); FOODSPOTS.push({ nm: 'dining', x, z }); hint(new THREE.Vector3(x, 0, z), 2.8, () => 'E: Sect dining hall (daily meal by rank)', openDining); } }
  if (SECT) { const water = std({ color: 0x4a7a6a, roughness: .2, metalness: .1 }), rice = std({ color: 0x9ac850, roughness: .9 });
    for (const s of [-1, 1]) { const [x, z] = SECT.W(s * 9, -12), y = groundY(x, z); const p = mesh(new THREE.BoxGeometry(10, .25, 8), water, x, y + .1, z, scene); p.receiveShadow = true;
      const g = new THREE.ConeGeometry(.08, .5, 4), im = new THREE.InstancedMesh(g, rice, 140), m4 = new THREE.Matrix4(); for (let i = 0; i < 140; i++) { m4.makeTranslation(x - 4.5 + (i % 14) * .7, y + .45, z - 3.5 + Math.floor(i / 14) * .75); im.setMatrixAt(i, m4); } scene.add(im); }
    const [hx, hz] = SECT.W(-9, -7.6); hint(new THREE.Vector3(hx, 0, hz), 3, () => L.riceDay === L.day ? 'The spirit rice is harvested for today' : 'E: Harvest spirit rice', () => { if (L.riceDay === L.day) return; L.riceDay = L.day; give('spirit_rice', 3); if (srank() === 0) { L.merit += 10; L.meritTotal = (L.meritTotal || 0) + 10; toast('Chore done: +10 merit.'); } practice('herbalism', 1); }); }
  { const x = REALM.x - 12, z = REALM.z + 6, pond = mesh(new THREE.CircleGeometry(4, 32), std({ color: 0x3a5a8a, roughness: .1, metalness: .2 }), x, .03, z, scene, false); pond.rotation.x = -Math.PI / 2;
    for (let i = 0; i < 6; i++) { const a = i, l = mesh(new THREE.CircleGeometry(.5, 12), std({ color: 0x4a8a4a }), x + Math.cos(a) * 2.4, .06, z + Math.sin(a) * 2.4, scene, false); l.rotation.x = -Math.PI / 2; mesh(new THREE.SphereGeometry(.18, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffc8e8 }), x + Math.cos(a) * 2.4, .25, z + Math.sin(a) * 2.4, scene, false); }
    hint(new THREE.Vector3(x, 0, z), 4.5, () => (L.lotusDay || -99) + 10 > L.day ? 'The lotus pods are still green' : 'E: Pick a thousand-year lotus seed', () => { if ((L.lotusDay || -99) + 10 > L.day) return; L.lotusDay = L.day; give('lotus_seed'); toast('One pod is ripe. Its seed glows faintly. (Ripens every 10 days)'); }); }
  if (RUINS) { const x = RUINS.x + 8, z = RUINS.z - 6, y = groundY(x, z); mesh(new THREE.CylinderGeometry(.18, .3, 2.6, 8), MAT.bark, x, y + 1.3, z, scene); const leafM = std({ color: 0x4a6a2e, flatShading: true }); for (let i = 0; i < 7; i++) { const a = i * 2.4, rr = i ? 1 : 0, c = mesh(new THREE.IcosahedronGeometry(.75 + (i % 3) * .15, 1), leafM, x + Math.cos(a) * rr, y + 2.9 + (i % 2) * .5 + (i ? 0 : .5), z + Math.sin(a) * rr, scene); c.scale.y = .75; }
    for (const [bx, bz] of [[.7, .4], [-.6, .5]]) { const br = mesh(new THREE.CylinderGeometry(.05, .09, 1.4, 6), MAT.bark, x + bx * .5, y + 2.4, z + bz * .5, scene); br.rotation.z = -bx; br.rotation.x = bz; } addCol(x, z, .6, .6, y + 2);
    const fr = mesh(new THREE.SphereGeometry(.16, 10, 8), std({ color: 0xff7a3a, emissive: 0x8a2a00 }), x + 1.1, y + 2.3, z + .9, scene, false);
    hint(new THREE.Vector3(x, 0, z), 2.6, () => (L.peachDay || -99) + 30 > L.day ? 'The ember peach tree (no ripe fruit)' : 'E: Pick the ember peach', () => { if ((L.peachDay || -99) + 30 > L.day) return; L.peachDay = L.day; give('ember_peach'); toast('A single ember peach, warm as a coal. (Ripens once a month)'); });
    (RUINS.fx = fr); }
  for (const id of ['varenhold', 'accord', 'willowmere']) { const V = VILLAGES.find(v => v.id === id) || (id === 'willowmere' ? WILLOW : null); if (!V) continue; const nm = id === 'willowmere' ? 'Willow Noodle Stall' : 'The Jade Ladle'; let at = null;
    for (let i = 0; i < 40 && !at; i++) { const a = 3.1 + i * .41, r = V.r * (.3 + (i % 5) * .1), x = V.x + Math.cos(a) * r, z = V.z + Math.sin(a) * r; let ok = true; for (let dx = -3; dx <= 3 && ok; dx += 1.5) for (let dz = -3; dz <= 3 && ok; dz += 1.5) if (blocked(x + dx, z + dz, .3, groundY(x, z))) ok = false; if (ok) at = [x, z]; }
    if (!at) continue; const [x, z] = at, y = groundY(x, z), wood = std({ color: 0x6a4a2a }); mesh(new THREE.BoxGeometry(2.6, .9, 1), wood, x, y + .45, z, scene); addCol(x, z, 2.6, 1, y + 1);
    mesh(new THREE.BoxGeometry(2.8, .1, 1.6), std({ color: 0x2a6a4a }), x, y + 2.4, z - .2, scene); for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.06, .06, 2.4, 6), wood, x + s * 1.2, y + 1.2, z - .5, scene);
    const pot = mesh(new THREE.CylinderGeometry(.3, .25, .35, 12), std({ color: 0x3a3a3a, metalness: .5 }), x - .6, y + 1.08, z, scene); for (let i = 0; i < 3; i++) mesh(new THREE.CylinderGeometry(.14, .12, .1, 10), std({ color: 0xf0ece0 }), x + .2 + i * .3, y + .95, z, scene);
    SKY_MARKS.push({ x, z, beam: new THREE.Object3D(), sp: skyLabel(nm, '#9fe0b0', 384), y: 4, near: 0, far: 45 }); FOODSPOTS.push({ nm, x, z }); hint(new THREE.Vector3(x, 0, z + 1.3), 2.4, () => `E: ${nm} (food and spirit dishes)`, () => restaurant(nm, V)); }
}

// ================= ECOSYSTEM: the living web (src/ecosystem.js) tied to the world =================
// One simulated day per game day (offline days are caught up, up to a year). What you do feeds in: every deer, wolf or fox you kill
// and every herb you cut comes out of its habitat's numbers. What the web does comes back out: herbs go missing when grazers boom,
// rabbits and deer breed in step with their habitat, hungry wolves raid the village herds, starving ember hounds hunt travellers.
var ECO = null, ecoNewsT = 0;
function habitatAt(x, z) { if (x > 600) return 'realm'; if (x > 350) return 'warren'; if (x < -350) return null;
  if (inLand('demon', x, z)) return 'wastes'; if (inLand('beast', x, z)) return 'steppe';
  if (Math.hypot(x + 210, z + 60) < 90 || groundY(x, z) > 14) return 'mountain'; if (riverDist(x, z) < 9) return 'wetland';
  return [WILLOW, ...VILLAGES].some(V => V.race === 0 && Math.hypot(V.x - x, V.z - z) < V.r + 70) ? 'meadow' : 'forest'; }
function ecoLoad() { try { const s = localStorage.getItem('nf_eco'); if (s) { const E = JSON.parse(s); if (E && E.x && E.x.forest && E.x.forest.wolf !== undefined) return E; } } catch (e) {} const E = ecoNew(); for (let i = 0; i < 200; i++) ecoDay(E, 'summer'); E.lastDay = null; E.flags = {}; return E; }
function ecoSave() { try { localStorage.setItem('nf_eco', JSON.stringify(ECO)); } catch (e) {} }
var ecoX = (id, h) => { if (!ECO) return 1; h = h || habitatAt(pos.x, pos.z) || 'forest'; const v = ECO.x[h] && ECO.x[h][id]; return v === undefined ? 1 : v; };
function ecoTake(id, x, z, n = 1) { if (!ECO) return; const h = habitatAt(x, z); if (h) ecoKill(ECO, h, id, n); }
function ecoNews(s, loud) { if (ECO.mute) return; ECO.news.unshift(`${dateStr(true)} · ${s}`); ECO.news.length = Math.min(ECO.news.length, 14); if (loud) toast(s); }
function ecoTick(dt) { if (!L || phase !== 'play') return; if (!ECO) ECO = ecoLoad(); ECO.flags ||= {};
  if (ECO.lastDay === null || ECO.lastDay > L.day) ECO.lastDay = L.day;
  const k = Math.min(365, L.day - ECO.lastDay); if (k <= 0) return; ECO.lastDay = L.day;
  for (let i = 0; i < k; i++) { ECO.mute = i < k - 15; ecoDay(ECO, calendar(L.day - k + i + 1).season); ecoEvents(i === k - 1); } ECO.mute = false; ecoSave(); }
function ecoEvents(live) { const E = ECO, F = E.flags, f = E.x.forest;
  // wolves without deer turn to the herds
  for (const h of ['forest', 'meadow']) { const X = E.x[h]; if (X.wolf > .25 && (fed(E, h, 'wolf') < .88 || X.deer < .4) && Math.random() < .3) wolfRaid(h, live); }
  for (const F2 of (FAUNA.FARM || [])) if (F2.gone && L.day >= F2.gone) { F2.gone = 0; F2.g.visible = true; }
  // trophic cascades and keystones: each says so once when it starts and once when it ends
  const flag = (id, on, off, start, end) => { if (on && !F[id]) { F[id] = 1; ecoNews(start, live); } else if (off && F[id]) { F[id] = 0; if (end) ecoNews(end, false); } };
  flag('deerboom', f.deer > 1.5 && f.wolf < .5, f.deer < 1.2, 'With the wolves gone, the deer herds swell and strip the forest floor. Dewleaf and berries are getting scarce.', 'The forest floor is greening again.');
  flag('deerlow', f.deer < .4, f.deer > .7, 'Deer have become rare in the forests. The wolves are going hungry.', 'Fawns are being seen again in the forests.');
  flag('weed', E.x.wetland.lakeweed < .75 && E.x.wetland.otter < .6, E.x.wetland.lakeweed > .9, 'Few otters are left, so the carp have eaten the lakeweed down. The ponds turn muddy.', 'The lakeweed is growing back.');
  flag('moth', E.x.meadow.glowmoth < .3, E.x.meadow.glowmoth > .45, 'Glowmoths are disappearing. Without them, moonpetal cannot set seed.', '');
  flag('matri', E.x.warren.matriarch < .05, false, 'The Hollow Matriarch is dead. Warren spiders and blind salamanders swarm the tunnels, eating the cave beetles.', '');
  flag('hounds', fed(E, 'wastes', 'emberhound') < .85, fed(E, 'wastes', 'emberhound') > .95, 'The ember hounds of the Wastes are starving. Travellers who cross the Wastes are going missing.', 'The ember hounds have fed. The Wastes are a little quieter.');
  flag('rabbits', E.x.meadow.rabbit > 1.6, E.x.meadow.rabbit < 1.2, 'It is a rabbit year: the meadows are full of them. Foxes and owls will follow.', ''); }
function wolfRaid(h, live) { const herds = [WILLOW, ...VILLAGES].filter(V => V.pasture && (FAUNA.FARM || []).some(F => F.home[0] === V.pasture[0] && !F.gone));
  if (!herds.length) return; const V = herds[Math.floor(Math.random() * herds.length)], cow = FAUNA.FARM.find(F => F.home[0] === V.pasture[0] && !F.gone && F.type === 'cow') || FAUNA.FARM.find(F => F.home[0] === V.pasture[0] && !F.gone);
  cow.gone = L.day + 20; cow.g.visible = false; ECO.raids++; ecoKill(ECO, h, 'deer', 0);
  const mine = (L.deerKills || []).filter(d => d > L.day - 60).length;
  ecoNews(`Wolves took a ${cow.type} from ${V.name}'s pasture in the night. The farmers say the woods have no deer left.`, live);
  if (mine >= 6) { deed(-4, `emptied the woods of deer, so the wolves now raid ${V.name}'s herds`, V); if (live) setTimeout(() => toast(`The farmers of ${V.name} blame you: you shot ${mine} deer in two months.`), 2500); } }
function ecoPanel(h) { if (!ECO) ECO = ecoLoad(); h = h || habitatAt(pos.x, pos.z) || 'forest'; const H = HABITATS[h], X = ECO.x[h];
  const col = ['#7ee08a', '#d8d8d8', '#f1c86a', '#ffa860', '#ff6a6a', '#b89a7a'];
  openPanel(`Wildlife ledger · ${H.name}`, () => ({ head: `<div class="small">${Object.keys(X).length} species live here. Spirit vein strength: ${H.vein}. A bar shows a species' numbers against its natural level; arrows show the change over the last month. Energy thins at each step up the web, so plants outnumber plant-eaters, and plant-eaters outnumber hunters.${H.closed ? ' <b>This web is closed:</b> nothing walks in from outside, so a species that dies out here stays gone.' : ''}</div>`
    + `<div class="small" style="margin-top:6px"><b>Habitats:</b> ${Object.keys(HABITATS).map(k => k === h ? `<b>${HABITATS[k].name}</b>` : `<a href="#" data-hab="${k}" style="color:#9fd0ff">${HABITATS[k].name}</a>`).join(' · ')}</div>`
    + (ECO.news.length ? `<div class="small" style="margin-top:6px"><b>News from the wild:</b><br>${ECO.news.slice(0, 4).join('<br>')}</div>` : ''),
    rows: Object.keys(X).sort((a, b) => SP[a].lv - SP[b].lv || SP[b].n - SP[a].n).map(id => { const s = SP[id], x = X[id], tr = trend(ECO, h, id), bar = '▮'.repeat(Math.round(Math.min(2, x) * 5)) + '▯'.repeat(Math.max(0, 10 - Math.round(Math.min(2, x) * 5)));
      const nm = k => (k === 'cultivators' ? 'travelling cultivators' : k === 'detritus' ? 'the dead' : SP[k].name.toLowerCase());
      const tags = [s.order ? `spirit beast, order ${s.order}: its core can be refined` : '', s.keystone ? `keystone: ${s.keystone}` : '', s.demon ? 'demon beast: hunts cultivators' : '', s.endemic ? 'found only here' : '', s.spirit ? 'needs a spirit vein' : '', s.scavenger ? 'scavenger' : ''].filter(Boolean);
      return { label: `${s.name} · ${LEVEL[s.lv]}`, col: col[s.lv], sub: `${bar} ${s.lv === 5 ? 'countless' : `about ${heads(ECO, h, id).toLocaleString()}${s.lv ? '' : ' patches'}`} ${x < .02 ? '(gone)' : tr > .05 ? `↑${Math.round(tr * 100)}%` : tr < -.05 ? `↓${Math.round(-tr * 100)}%` : '→'}${s.eats.length ? ` · eats ${s.eats.filter(k => k === 'cultivators' || k === 'detritus' || X[k] !== undefined).map(nm).join(', ')}` : ''}${s.eatenBy.filter(k => X[k] !== undefined).length ? ` · eaten by ${s.eatenBy.filter(k => X[k] !== undefined).map(nm).join(', ')}` : ''}${tags.length ? ` · ${tags.join(' · ')}` : ''}` }; }) }));
 }
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-hab]'); if (a) { e.preventDefault(); ecoPanel(a.dataset.hab); } });

// ================= WILD BEASTS: fantasy variants of real animals (src/variants.js) living in lairs =================
// Each lair holds a family of one variant in the habitat that suits it: Elder wolf packs and Awakened beasts in the forests,
// prides of lions on the steppe, crystal tigers and armoured bears in the crags, Blighted beasts in the Ember Wastes,
// and one Beast Monarch deep in the southern forest. Threat is readable before the fight: size, colour, glow, aura, shape.
var WILDB = [], WILD_LAIRS = [];
// a dragon's true body grows with its realm (our own ladder): Forged Body 1×, First Breath 1.3×, Rising Wind 1.65×, Twin Path 2.1×, Open Sky 2.7×
var DRAGON_GROW = [1, 1.3, 1.65, 2.1, 2.7];
var WILD_KIND = { wolf: { hp: 45, dmg: 1, spd: 6.2, eco: 'wolf' }, tiger: { hp: 90, dmg: 1.35, spd: 6.6, eco: 'snowpard' }, lion: { hp: 100, dmg: 1.3, spd: 6, eco: 'steppelion' }, bear: { hp: 130, dmg: 1.5, spd: 5.2, eco: 'ironbear' } };
var EL_DMG = { Ember: 'fire', Frost: 'cold', Storm: 'phys', Shade: 'dark', Dawn: 'phys', Stone: 'phys', Gale: 'phys', Tide: 'cold', Venom: 'poison' };
var CORE_ITEM = [null, null, 'core_aw', 'core_as', 'core_so', 'core_mo', 'core_bl'];
Object.assign(ITEMS, {
  core_aw: { name: 'Awakened beast core', tier: 'Fine', price: 60, use: 'Absorb', note: 'a beast core of the low orders · absorb for 300 XP, or sell' },
  core_as: { name: 'Ascended beast core', tier: 'Rare', price: 400, use: 'Absorb', note: 'a mid-order beast core · absorb for 2,500 XP' },
  core_so: { name: 'Sovereign beast core', tier: 'Treasure', price: 2500, use: 'Absorb', note: 'a high-order beast core · absorb for 15,000 XP' },
  core_mo: { name: 'Monarch core', tier: 'Treasure', price: 12000, use: 'Absorb', note: 'the heart-core of a Beast Monarch · absorb for 60,000 XP' },
  core_bl: { name: 'Blighted core', tier: 'Rare', price: 300, use: 'Absorb', note: 'corrupted: 2,000 XP, but it burns your meridians (−30% health)' } });
var CORE_XP = { core_aw: 300, core_as: 2500, core_so: 15000, core_mo: 60000, core_bl: 2000 };
function absorbCore(k) { take(k); const xp = CORE_XP[k]; if (realmIdx(L.level) >= 2 && k === 'core_aw') { gainXp(Math.round(xp * .35), 'a beast core'); toast('The small core barely stirs your qi now.'); return; }
  gainXp(xp, 'absorbing a beast core'); if (k === 'core_bl') { damage(Math.round(maxHp(L) * .3), 'a Blighted core', 'dark'); toast('Black heat claws through your meridians. Power, at a price.'); } else toast(`The core melts into your dantian. +${xp} XP.`); }
function buildWildLairs() { const R = (i, k) => fhash('lair' + i + ':' + k);
  const LAIRS = [
    ['forest', 'wolf', 1, 'Ember', null, 3], ['forest', 'wolf', 2, 'Frost', null, 2], ['forest', 'bear', 1, 'Stone', null, 1], ['forest', 'tiger', 2, 'Ember', null, 1],
    ['forest', 'tiger', 3, 'Storm', null, 1], ['forest', 'bear', 3, 'Stone', null, 1], ['forest', 'wolf', 3, 'Shade', null, 2], ['forest', 'wolf', 4, 'Shade', 'twin', 1],
    ['forest', 'tiger', 4, 'Gale', 'wings', 1], ['forest', 'tiger', 5, 'Dawn', null, 1],
    ['steppe', 'lion', 1, 'Dawn', null, 3], ['steppe', 'lion', 3, 'Dawn', null, 1], ['steppe', 'lion', 4, 'Ember', 'tails', 1], ['steppe', 'tiger', 2, 'Venom', null, 1],
    ['mountain', 'tiger', 3, 'Frost', null, 1], ['mountain', 'bear', 4, 'Frost', 'armour', 1], ['mountain', 'wolf', 2, 'Storm', null, 2],
    ['wastes', 'wolf', 6, 'Shade', null, 3], ['wastes', 'tiger', 6, 'Shade', null, 1], ['wastes', 'lion', 6, 'Shade', null, 1], ['wetland', 'bear', 2, 'Tide', null, 1] ];
  LAIRS.forEach(([hab, kind, tier, el, shape, n], i) => { let at = null;
    for (let t = 0; t < 400 && !at; t++) { const x = -285 + R(i, t * 2) * 570, z = -790 + R(i, t * 2 + 1) * 1080; if (habitatAt(x, z) !== hab || groundY(x, z) < .3) continue;
      if ([WILLOW, ...VILLAGES].some(V => Math.hypot(x - V.x, z - V.z) < V.r + 55) || MON_CAMPS.some(C => Math.hypot(x - C.x, z - C.z) < 35) || WILD_LAIRS.some(L2 => Math.hypot(x - L2.x, z - L2.z) < 45)) continue;
      if (tier === 5 && z > -380) continue; if (blocked(x, z, 1.2, groundY(x, z))) continue; at = [x, z]; }
    if (!at) return; const lair = { x: at[0], z: at[1], kind, tier, el, hab }; WILD_LAIRS.push(lair);
    for (let j = 0; j < n; j++) spawnWild(kind, tier, el, shape || SHAPES[(i + j) % 4], lair, j); }); }
function spawnWild(kind, tier, el, shape, lair, j) { const M = makeVariant(kind, tier, el, shape), K = WILD_KIND[kind], x = lair.x + (j % 2 ? 4 : -4) * j, z = lair.z + j * 3;
  M.g.position.set(x, groundY(x, z), z); M.g.traverse(o => { if (o.isMesh) o.frustumCulled = true; }); scene.add(M.g);
  const lv = TIER_LV[tier] + j, max = Math.round(K.hp * TIER_HP[tier] * (1 + lv / 30));
  WILDB.push({ kind: 'wildbeast', base: kind, M, g: M.g, name: M.name, grade: TIERS[tier], tier, el, lv, hp: max, max, dead: 0, cd: 1, ecd: 3, lair, home: new THREE.Vector3(x, 0, z), goal: null, wait: Math.random() * 5, angry: 0, warned: 0, spd: 0 }); }
var wildTalk = { wolf: ['"Two-legged one. You walk in my hunting ground."', '"The pack remembers your scent. Go."'], tiger: ['"Little cultivator, this forest is mine. Leave, or be eaten."', '"You fight well... for food."'], lion: ['"Kneel to the pride, or feed it."', '"Your blood is warm. I will remember it."'], bear: ['"These mountains were old before your kind. Leave."', '"Hm. You sting."'] };
function wildTick(dt, t) { if (!L || phase !== 'play') return; const inside = pos.x < -350 || pos.x > 350;
  for (const B of WILDB) { const g = B.g, d = Math.hypot(g.position.x - pos.x, g.position.z - pos.z);
    if (B.dead > 0) { B.dead -= dt; if (B.dead <= 0 && d > 60) { B.hp = B.max; g.position.set(B.home.x, groundY(B.home.x, B.home.z), B.home.z); g.visible = true; B.angry = 0; B.warned = 0; } else B.dead = Math.max(B.dead, .01); continue; }
    g.visible = !inside && d < 150; if (!g.visible) continue;
    const homeD = Math.hypot(g.position.x - B.home.x, g.position.z - B.home.z), aggro = B.tier === 6 ? 26 : 6 + B.tier * 3.5;
    let tx = null, tz = null, run = false;
    if (homeD > 45) { B.angry = 0; tx = B.home.x; tz = B.home.z; run = true; B.hp = Math.min(B.max, B.hp + B.max * .05 * dt); }
    else if ((B.angry > 0 || d < aggro) && B.tier >= 1 && !anyOverlay()) {
      if (!B.warned) { B.warned = 1; SFX.growl && SFX.growl(); if (B.tier >= 3) { fxRing(g.position, 3 * B.M.size, B.M.col, 1.2); fxBurst(g.position.clone().setY(g.position.y + B.M.size), B.M.col, 30, 6, 1); }
        toast(B.tier === 5 ? `${B.name}: ${wildTalk[B.base][0]}` : B.tier === 6 ? `The ${B.name.toLowerCase()} shrieks and charges. Its red eyes do not blink.` : B.tier >= 3 ? `The ${B.name.toLowerCase()} roars. Its aura flares (level ${B.lv}).` : `The ${B.name.toLowerCase()} growls and lowers its head (level ${B.lv}).`); }
      if (B.tier <= 1 && !B.angry && d > 5) { tx = null; } else { tx = pos.x; tz = pos.z; run = true; }
      B.angry = Math.max(0, B.angry - dt);
      const reach = B.M.reach * B.M.size * .75 + .7;
      B.cd -= dt; if (d < reach && B.cd <= 0) { B.cd = 1.7 - B.tier * .08; B.M.pounce(); damage(Math.round((4 + B.lv * 1.6) * WILD_KIND[B.base].dmg * (B.tier === 6 ? 1.3 : 1)), `the ${B.name.toLowerCase()}`, B.tier === 6 ? 'dark' : 'phys'); }
      B.ecd -= dt; if (B.tier >= 3 && d < 16 && B.ecd <= 0) { B.ecd = 7 - Math.min(3, B.tier - 3); wildSpell(B); } }
    else { B.wait -= dt; if (B.wait <= 0) { B.wait = 4 + Math.random() * 8; const a = Math.random() * 6.28, r = Math.random() * 12; B.goal = Math.random() < .6 ? [B.home.x + Math.cos(a) * r, B.home.z + Math.sin(a) * r] : null; } if (B.goal) { tx = B.goal[0]; tz = B.goal[1]; } }
    let speed = 0; if (tx !== null) { const dx = tx - g.position.x, dz = tz - g.position.z, dd = Math.hypot(dx, dz), stop = tx === pos.x ? B.M.reach * B.M.size * .6 : .8;
      if (dd > stop) { const want = run ? WILD_KIND[B.base].spd * (1 + B.tier * .06) : 1.3 * Math.sqrt(B.M.size); B.spd += (want - B.spd) * Math.min(1, dt * 3); const nx = g.position.x + dx / dd * B.spd * dt, nz = g.position.z + dz / dd * B.spd * dt;
        if (!blocked(nx, nz, .4 * B.M.size, g.position.y)) { g.position.x = nx; g.position.z = nz; } else B.goal = null; speed = B.spd; }
      else { B.spd = 0; if (!run) B.goal = null; }
      const ry = Math.atan2(dx, dz); let dr = ry - g.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); g.rotation.y += dr * Math.min(1, dt * 6); }
    g.position.y = groundY(g.position.x, g.position.z);
    if (d < 90) B.M.update(dt, speed / B.M.size, t); } }
function wildSpell(B) { const p = pos.clone(), c = B.M.col, el = B.tier === 6 ? 'Shade' : B.tier === 5 ? 'Dawn' : B.el, dmg = Math.round((6 + B.lv * 1.3) * (B.tier === 6 ? 1.2 : 1));
  if (el === 'Storm' || el === 'Dawn') fxPillar(p, c, 1.2, 30, .8); else if (el === 'Frost' || el === 'Stone' || el === 'Tide') { fxRing(p, 3.5, c, .9); fxBurst(p.clone().setY(p.y + .3), c, 24, 5, .9); } else { fxBurst(B.g.position.clone().setY(B.g.position.y + B.M.size), c, 36, 9, 1); fxRing(p, 2.5, c, .8); }
  const verb = { Ember: 'breathes fire', Frost: 'breathes freezing mist', Storm: 'calls down lightning', Shade: 'lashes out with shadow', Dawn: 'blazes with golden light', Stone: 'splits the ground with crystal spikes', Gale: 'slashes the air into blades', Tide: 'crashes a wave over you', Venom: 'spits venom' }[el];
  if (Math.hypot(B.g.position.x - pos.x, B.g.position.z - pos.z) < 16) { damage(dmg, `the ${B.name.toLowerCase()}'s ${el.toLowerCase()} attack`, B.tier === 6 ? 'dark' : EL_DMG[el]); toast(`The ${B.name.toLowerCase()} ${verb}!`); } }
function hitWild(e, dmg) { e.hp -= dmg; e.angry = 15; target = { e, t: 5 }; if (e.hp > 0) { if (e.tier === 5 && e.hp < e.max * .3 && !e.said) { e.said = 1; toast(`${e.name}: ${wildTalk[e.base][1]}`); } return; }
  e.dead = e.tier >= 5 ? 2400 : e.tier >= 3 ? 900 : 300; e.g.visible = false; e.M.g.visible = false;
  const xp = Math.round(20 * (1 + e.tier) ** 2 * (1 + e.lv / 20) * (e.tier === 6 ? 1.3 : 1)), c = Math.round(3 + e.lv * (1 + e.tier)); L.coins += c; gainXp(xp, `defeating a ${e.name.toLowerCase()}`);
  give(e.base === 'wolf' ? 'pelt' : 'hide', 1, true); give('meat', 2 + e.tier, true); if (e.tier >= 2) give('spirit_meat', 1, true); const ci = CORE_ITEM[e.tier]; if (ci) give(ci, 1, true);
  ecoTake(e.tier === 6 ? 'emberhound' : WILD_KIND[e.base].eco, e.g.position.x, e.g.position.z);
  toast(`The ${e.name.toLowerCase()} falls. +${c} coins, meat and ${e.base === 'wolf' ? 'a pelt' : 'a hide'}${ci ? `, and a ${ITEMS[ci].name.toLowerCase()}` : ''}.`);
  if (e.tier >= 4) { deed(e.tier === 5 ? 8 : 4, `slew the ${e.name}`); banner(`${e.name} slain`); } bountyKill(e); }

// ================= CHARACTER CREATION STAGE: your future self stands on a spirit-stone dais while you choose =================
// Samba asked for a creation screen that feels like the game already started: the chosen people shown in 3D, turning slowly
// on a rune-ringed dais under the first sky, with mist and drifting motes; drag to turn them. The cards on the right carry each
// people's story and numbers. Our own presentation, inspired by how big RPGs stage their character creators.
var STAGE = null;
var RACE_LORE = [
  ['Children of the river towns of Varendell', 'Short-lived and restless, humans learn every art faster than any other people, and their kingdoms cover the Cradle.'],
  ['Wardens of the Silverleaf woods', 'They live four centuries, hear danger before it comes and shape qi like water, but their bodies are slight.'],
  ['Peoples of the Ashmane Steppe', 'Each is born with a beast\'s blood: wolf, tiger, snake, even the rare dragon. Some are born in beast shape.'],
  ['Stone-born folk of Ironhold', 'Their forges ring day and night and their oaths bind like law. No people crafts or mines as well.'],
  ['Born where a spirit vein breaks the earth', 'One element sings in their blood, and the heavens guard them against the dark arts.']];
var CLASS_WEAPON = { Mage: 'oak_staff', 'Weapon Master': 'iron_sword', Elementalist: 'oak_staff' };
function buildStage() { const S = new THREE.Scene(); S.background = new THREE.Color(0x0b1020); S.fog = new THREE.Fog(0x0b1020, 9, 26);
  S.add(new THREE.HemisphereLight(0x8aa0ff, 0x1a1408, .9));
  const key = new THREE.DirectionalLight(0xffe2b8, 2.4); key.position.set(3, 6, 5); S.add(key);
  const rim = new THREE.DirectionalLight(0x7ab0ff, 2.2); rim.position.set(-4, 3, -5); S.add(rim);
  const up = new THREE.PointLight(0xffc860, 6, 5, 2); up.position.set(0, .3, .8); S.add(up);
  const stone = new THREE.MeshStandardMaterial({ color: 0x3a3e4a, roughness: .85, metalness: .1 });
  const dais = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.7, .4, 48), stone); dais.position.y = -.2; S.add(dais);
  const step = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.4, .2, 48), stone); step.position.y = -.5; S.add(step);
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.25, 1.38, 64), new THREE.MeshBasicMaterial({ color: 0xf1c86a, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = .01; S.add(ring);
  const runes = new THREE.Group(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, r = new THREE.Mesh(new THREE.PlaneGeometry(.12, .2), ring.material); r.position.set(Math.cos(a) * 1.1, .015, Math.sin(a) * 1.1); r.rotation.set(-Math.PI / 2, 0, -a); runes.add(r); } S.add(runes);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.4, 12, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0x9fb8ff, transparent: true, opacity: .06, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = 6; S.add(beam);
  const g = new THREE.BufferGeometry(), n = 260, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([(Math.random() - .5) * 14, Math.random() * 6, (Math.random() - .5) * 10 - 2], i * 3); g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const motes = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffe0a0, size: .045, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false })); S.add(motes);
  for (let i = 0; i < 9; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(.4 + Math.random() * .8, 0), stone); const ang = -1.2 + i * .35; r.position.set(Math.sin(ang) * (7 + Math.random() * 3), 1 + Math.random() * 4, -Math.cos(ang) * (7 + Math.random() * 3)); r.userData.bob = Math.random() * 6; S.add(r); }
  const sky = new THREE.BufferGeometry(), sa = new Float32Array(500 * 3); for (let i = 0; i < 500; i++) { const th = Math.random() * 6.28, ph = Math.random() * 1.4; sa.set([Math.cos(th) * Math.cos(ph) * 40, Math.sin(ph) * 40, Math.sin(th) * Math.cos(ph) * 40 - 10], i * 3); } sky.setAttribute('position', new THREE.BufferAttribute(sa, 3));
  S.add(new THREE.Points(sky, new THREE.PointsMaterial({ color: 0xffffff, size: 1.4, sizeAttenuation: false })));
  const cam = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 100);
  STAGE = { S, cam, ring, runes, motes, up, holder: null, rig: null, st: { phase: 0 }, key: '', tok: 0, rot: .4, spin: 0, drag: null };
  const cv = renderer.domElement;
  $('create').addEventListener('pointerdown', e => { if (e.target === $('create') || e.target.id === 'stageHint') STAGE.drag = e.clientX; });
  addEventListener('pointermove', e => { if (STAGE.drag !== null) { STAGE.rot += (e.clientX - STAGE.drag) * .012; STAGE.drag = e.clientX; STAGE.spin = 3; } });
  addEventListener('pointerup', () => { STAGE.drag = null; }); }
async function stageModel() { if (!STAGE) buildStage(); const key = [cRace, cLook, cCls, cElem].join(':'); if (STAGE.key === key) return; STAGE.key = key; const tok = ++STAGE.tok;
  const base = await loadBase(cLook); if (tok !== STAGE.tok) return;
  if (STAGE.holder) STAGE.S.remove(STAGE.holder);
  const root = SkeletonUtils.clone(base.vrm.scene), holder = new THREE.Group(); holder.add(root); const rig = new Rig(root, base.names);
  const R = RACES[cRace], C = CLASSES[cCls], useEl = R.name === 'Spiritborn' || C.name === 'Elementalist', col = useEl ? ELEMENTS[cElem][1] : 0x9fd0ff;
  try { raceLook({ root, rig, race: cRace, seed: .37, beast: cRace === 2 ? 'tiger' : undefined, elem: col, female: cLook === 1, beard: cLook !== 1, robe: 0x6f9a78, cape: 0x2e4a3a, hair: 0x8a4a22 }); } catch (e) { console.warn('stage look', e); }
  if (R.halo && rig.b.head) { const h = new THREE.Mesh(new THREE.TorusGeometry(.12, .006, 8, 40), new THREE.MeshBasicMaterial({ color: col })); h.position.set(0, .25, -.02); h.rotation.x = Math.PI / 2 - .2; rig.b.head.add(h); }
  const wid = CLASS_WEAPON[C.name]; if (wid && WEAPONS[wid]) { const keep = L; try { L = { weapon: wid }; mountWeapon(rig, col); } catch (e) { console.warn('stage weapon', e); } L = keep; }
  holder.scale.setScalar(R.h / base.height); STAGE.S.add(holder); STAGE.holder = holder; STAGE.rig = rig; STAGE.st = { phase: 0 }; STAGE.h = R.h;
  STAGE.ring.material.color.setHex(useEl ? col : C.magic ? 0xb8a8ff : 0xf1c86a); STAGE.up.color.setHex(useEl ? col : 0xffc860);
  holder.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); }
function stageFrame(dt, t) { if (!STAGE) return; const S = STAGE, w = innerWidth, h = innerHeight, wide = w > h * 1.2;
  S.cam.aspect = w / h; const H = Math.max(1.5, S.h || 1.75), d = 2.6 + H * 2.1; S.cam.position.set(0, H * .75, d); S.cam.lookAt(0, H * .66, 0);
  if (wide) S.cam.setViewOffset(w, h, w * .2, 0, w, h); else S.cam.clearViewOffset(); S.cam.updateProjectionMatrix();
  S.spin = Math.max(0, S.spin - dt); if (!S.spin) S.rot += dt * .25; if (S.holder) { S.holder.rotation.y = S.rot; animate(S.rig, S.st, t); }
  S.runes.rotation.y = t * .15; S.ring.material.opacity = .6 + Math.sin(t * 2) * .25;
  const a = S.motes.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) + dt * (.15 + (i % 7) * .04); if (y > 6) y = 0; a.setY(i, y); } a.needsUpdate = true;
  for (const o of S.S.children) if (o.userData.bob !== undefined) o.position.y += Math.sin(t * .6 + o.userData.bob) * .002;
  renderer.render(S.S, S.cam); }

function update(dt, t) {
  const sdt = dt * timeSpeed; pollPad(dt);
  advanceAge(sdt); L.hour += sdt * 24 / SEC_PER_DAY; if (L.hour >= 24) { L.hour -= 24; L.day++; }
  climateTick(dt, sdt); caravanTick(dt, t); newsTick(dt, t); bountyTick(dt, t); artTick(dt, t); buffTick(dt); ecoTick(dt); wildTick(dt, t); wardenTick(dt, t); societyTick(dt, t); sectTick(dt, t);
  L.energy = Math.max(0, L.energy - sdt * .05);
  if (L.age >= lifespan(L)) { die('old age'); return; }
  const R = RACES[L.race], H = heightOf(L), ri = realmIdx(L.level);
  let mx = 0, mz = 0;
  if (!anyOverlay()) { if (keys.w || keys.arrowup) mz += 1; if (keys.s || keys.arrowdown) mz -= 1; if (keys.a || keys.arrowleft) mx += 1; if (keys.d || keys.arrowright) mx -= 1; mx += -touchMove.x - pad.move.x; mz += touchMove.y + pad.move.y; }
  const mlen = Math.hypot(mx, mz);
  if (mlen > .1 && pose !== 'stand') setPose('stand', pose === 'lie' ? new THREE.Vector3(HOME.x + 1.6, .31, HOME.z - 2.2) : null);
  const climbed = moveActions(dt, mx, mz); if (stance === 'kneel' && mlen > .1) { stance = 'stand'; updateMoveBtns(); }
  const running = (keys.shift || touchRun || pad.run) && L.energy > 1 && stance === 'stand';
  const speed = (2.6 + L.level * .04 + (ri >= 1 ? 1.2 : 0)) * R.spd * (OUTFITS[L.outfit].speed || 1) * (riding ? rideSpeed() : 1) * (running ? 1.9 : 1) * (FORM ? FORM.beast.spd : 1) * (.7 + .3 * growth(L.age)) * (PAF ? PAF.spd : 1) * (pos.x > -350 && pos.x < 350 && groundY(pos.x, pos.z) < -.3 ? .5 : 1) * (STANCE_SPEED[stance] ?? 1); // wading through the river is slow
  // Locomotion the way action games do it: the stick sets a target velocity, the body accelerates toward it
  // and brakes to a stop (momentum, no instant starts), the facing turns at a limited rate, and the legs are
  // driven by the distance actually covered so the feet don't skate.
  let moving = false;
  { let tx = 0, tz = 0;
    if (mlen > .1 && !climbed && rollT <= 0) { const fx = Math.sin(yaw), fz = Math.cos(yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw), k = Math.min(1, mlen) / mlen; tx = (fx * mz + rx * mx) * k * speed; tz = (fz * mz + rz * mx) * k * speed; }
    if (rollT > 0) { tx = mvel.x; tz = mvel.z; }
    const accel = rollT > 0 ? 0 : mlen > .1 ? (riding ? 3 : 9) : (riding ? 2.5 : 12), kk = Math.min(1, accel * dt), ox = mvel.x, oz = mvel.z;
    mvel.x += (tx - mvel.x) * kk; mvel.z += (tz - mvel.z) * kk; if (Math.hypot(mvel.x, mvel.z) < .05 && mlen <= .1) mvel.set(0, 0, 0);
    const dx = mvel.x * dt, dz = mvel.z * dt, r = .22;
    if (dx && !blocked(pos.x + dx, pos.z, r, pos.y) && !bumpsPerson(pos.x + dx, pos.z)) pos.x += dx; else mvel.x = 0;
    if (dz && !blocked(pos.x, pos.z + dz, r, pos.y) && !bumpsPerson(pos.x, pos.z + dz)) pos.z += dz; else mvel.z = 0;
    const v = Math.hypot(mvel.x, mvel.z); mspeed = v;
    // acceleration felt by the body (for leaning into starts, stops and turns), smoothed
    const ax = (mvel.x - ox) / Math.max(dt, 1e-3), az = (mvel.z - oz) / Math.max(dt, 1e-3); macc.x += (ax - macc.x) * Math.min(1, dt * 6); macc.z += (az - macc.z) * Math.min(1, dt * 6);
    if (v > .15) { const face = Math.atan2(mvel.x, mvel.z); let df = face - player.rotation.y; df = Math.atan2(Math.sin(df), Math.cos(df));
      if (!fp) player.rotation.y += Math.sign(df) * Math.min(Math.abs(df), (running ? 7 : 9) * dt, Math.abs(df) * Math.min(1, 12 * dt));
      moving = true; }
    if (running && mlen > .1) L.energy = Math.max(0, L.energy - dt * 1.5); }
  // resting brings your breath back: standing still recovers energy, sitting or lying faster; walking recovers a little, running spends it
  if (!moving) { L.energy = Math.min(100, L.energy + dt * (pose === 'stand' ? 1.2 : 3) * (L.race === 4 ? 1.4 : 1)); L.hp = Math.min(maxHp(L), L.hp + dt * maxHp(L) * .003 * (L.race === 2 ? 2.2 : 1)); } else if (!running) L.energy = Math.min(100, L.energy + dt * .25);
  if (fp) player.rotation.y = yaw;
  if (pose === 'stand' && !(FORM && FORM.beast.fly) && !climbed) {
    let g = floorAt(pos.x, pos.z, .15, pos.y); if (PERCH && pos.x > PERCH.x0 - .1 && pos.x < PERCH.x1 + .1 && pos.z > PERCH.z0 - .1 && pos.z < PERCH.z1 + .1 && pos.y >= PERCH.y1 - .5) g = Math.max(g, PERCH.y1);
    vel.y -= 9.81 * dt; pos.y += vel.y * dt;
    if (pos.y <= g) { if (vel.y < -14) damage(Math.round((-vel.y - 14) * 6), 'a fall', 'fall'); pos.y = g; vel.y = 0; jumps = 0; }
  }
  // body: size from age only; children get slightly larger heads
  if (pv) {
    const AF = PAF = ageForm(playerVis(), L.look === 1, L.age >= 20 ? frailAge(L.age, lifespan(L)) : L.age); AF.cane = caneDue(L.race, lifespan(L) - L.age); // the age your body shows (cultivation slows it)
    const s = H / pv.modelHeight * ageComp(AF); pv.holder.scale.setScalar(s); if (Math.abs(s - (pv.lastScale || 0)) > .02) { pv.lastScale = s; pv.needReset = true; }
    const st = pv.st, walkV = speed / (running ? 1.9 : 1); // speed of a plain walk
    st.walk = riding ? (moving ? 1 : Math.max(0, (st.walk || 0) - dt * 5)) : pose === 'stand' ? Math.min(1, mspeed / (walkV * .45)) : Math.max(0, (st.walk || 0) - dt * 5);
    st.runK = Math.max(0, Math.min(1, (mspeed - walkV * 1.05) / (walkV * .7))); st.run = st.runK > .5;
    // stride-locked legs: one step (half a cycle) per step length; steps get longer as you speed up (about 0.4 of body height walking, 0.65 running)
    const stepLen = H * (.4 + .25 * st.runK) * (st.runK > .5 ? 1 : AF.stride); st.phase += mspeed * dt / stepLen * Math.PI;
    // lean into acceleration like a balancing body: forward when speeding up, back when braking, into the curve when turning
    { const c = Math.cos(player.rotation.y), sn = Math.sin(player.rotation.y), aF = macc.x * sn + macc.z * c, aS = macc.x * c - macc.z * sn;
      const lf = Math.max(-.1, Math.min(.14, Math.atan2(aF, 9.81) * .22 + st.runK * .07)), ls = Math.max(-.16, Math.min(.16, Math.atan2(aS, 9.81) * .45));
      st.leanF = (st.leanF || 0) + (lf - (st.leanF || 0)) * Math.min(1, dt * 8); st.leanS = (st.leanS || 0) + (ls - (st.leanS || 0)) * Math.min(1, dt * 8); }
    st.pose = pose === 'sit' ? (meditating ? 'meditate' : 'sit') : pose; st.swing = swing; st.stoop = AF.stoop; st.knee = AF.knee; st.stride = AF.stride; st.armsOut = AF.armsOut; st.waddle = AF.waddle; st.tremor = AF.tremor; st.cane = AF.cane && !L.weapon && !riding && pose === 'stand' && !st.runK; st.fist = !L.weapon || WEAPONS[L.weapon].kind === 'fist'; st.punchSide = punchSide; st.pose = riding ? 'ride' : st.pose; if (!riding && pose === 'stand') { if (CLIMBING || MANTLE) st.pose = 'climb'; else if (rollT > 0) st.pose = 'roll'; else if (stance !== 'stand') st.pose = stance; } st.rollK = 1 - rollT / .6; st.climbMove = CLIMBING && CLIMBING.moving ? 1 : 0; st.tt = (st.tt || 0) + (CLIMBING && CLIMBING.moving ? dt * 6 : 0);
    animate(pv.rig, st, t);
    updateForm(dt, t, st);
    ageApply(pv, pv.vrm.scene, pv.rig, AF, L.look === 1, fhash(L.name || 'me'));
    const headK = 7.5 / headsTall(AF.v); if (pv.rig.b.head) pv.rig.b.head.scale.setScalar(headK);
    pv.holder.position.set(0, st.walk > .1 ? (Math.abs(Math.cos(st.phase)) - .5) * (.04 + .03 * st.runK) * st.walk : 0, 0); pv.holder.rotation.set(pose === 'stand' && !riding ? st.leanF || 0 : 0, 0, pose === 'stand' && !riding ? -(st.leanS || 0) : 0);
    if (pose === 'lie') { pv.holder.rotation.x = -Math.PI / 2; pv.holder.position.set(0, .05, -H / 2 + .1); player.rotation.y = Math.PI; }
    if (pose === 'sit') pv.holder.position.y = meditating ? -.02 : -H * .26;
    // foot IK (like big open-world games): each foot finds the ground under it, the hips drop to the lower foot and the other knee bends
    { const ok = st.pose === 'stand' && !riding && !CLIMBING && !MANTLE && !(FORM) && Math.abs(pos.x) < 350; let dL = 0, dR = 0, drop = 0;
      if (ok) { const f = player.rotation.y, sx = Math.cos(f), sz = -Math.sin(f), w = H * .055, base = pos.y;
        const hL = floorAt(pos.x + sx * w, pos.z + sz * w, .04, base + .45), hR = floorAt(pos.x - sx * w, pos.z - sz * w, .04, base + .45), lo = Math.min(hL, hR, base);
        drop = Math.min(H * .18, base - lo); dL = Math.min(H * .18, hL - lo); dR = Math.min(H * .18, hR - lo); }
      const a = H * .245, knee = d => { const l = Math.max(a * .9, 2 * a - d * 1.05); return 2 * Math.acos(Math.min(1, l / (2 * a))); }, k = Math.min(1, dt * 10), fade = 1 - Math.min(1, st.walk || 0) * .6;
      st.ikL = (st.ikL || 0) + (knee(dL) * fade - (st.ikL || 0)) * k; st.ikR = (st.ikR || 0) + (knee(dR) * fade - (st.ikR || 0)) * k; st.ikDrop = (st.ikDrop || 0) + (drop * fade - (st.ikDrop || 0)) * k;
      pv.holder.position.y -= st.ikDrop || 0; }
    // the head turns to look at people and creatures nearby, then back to the road ahead
    { let tgt = null, bd = 7; if (dialog && dialog.n) tgt = dialog.n.g.position; else for (const n of npcs) { if (n.dead > 0 || !n.g.visible) continue; const d = n.g.position.distanceTo(pos); if (d < bd) { bd = d; tgt = n.g.position; } }
      let want = 0; if (tgt) { let rel = Math.atan2(tgt.x - pos.x, tgt.z - pos.z) - player.rotation.y; rel = Math.atan2(Math.sin(rel), Math.cos(rel)); if (Math.abs(rel) < 1.7) want = Math.max(-1.05, Math.min(1.05, rel)); }
      st.headYaw = (st.headYaw || 0) + (want - (st.headYaw || 0)) * Math.min(1, dt * 4); }
    // reaching out with the hand
    if (st.reachT > 0) { st.reachT -= dt; st.reach = Math.sin(Math.PI * Math.max(0, Math.min(1, 1 - st.reachT / .7))); st.bend = st.reachLow ? st.reach : 0; if (st.bend) { pv.holder.position.y -= H * .17 * st.bend; pv.holder.rotation.x += .3 * st.bend; } } else st.reach = st.bend = 0; // bend the knees to pick things up, don't topple
    if (st.pose === 'crouch') { pv.holder.position.y = -H * .2; pv.holder.rotation.x = .28; }
    if (st.pose === 'kneel') pv.holder.position.y = -H * .23;
    if (st.pose === 'prone') { pv.holder.rotation.x = Math.PI / 2; pv.holder.position.set(0, .12, H / 2 - .15); }
    if (st.pose === 'roll') { const a = st.rollK * Math.PI * 2, c = H * .32; pv.holder.rotation.x = a; pv.holder.position.set(0, c - c * Math.cos(a) - H * .18 * Math.sin(st.rollK * Math.PI), -c * Math.sin(a)); } // tumble around the tucked hips, not the feet
    if (st.pose === 'climb') { pv.holder.position.z = -.05; pv.holder.rotation.x = -.08; }
    if (riding) pv.holder.position.y = horseSeat() - H * .44;
    if (st.art) pv.holder.position.y += st.artLift || 0;
    // blinking and expressions
    pv.blinkT -= dt; const em = pv.vrm.expressionManager;
    if (em) { let b = 0; if (pv.blinkT < .15) b = 1 - Math.abs(pv.blinkT / .075 - 1); if (pv.blinkT < 0) pv.blinkT = 2 + Math.random() * 3; em.setValue('blink', pose === 'lie' && sleeping ? 1 : Math.max(0, b));
      em.setValue('happy', pulse > 0 ? Math.min(1, pulse) : 0); em.setValue('angry', swing > 0 ? .4 : 0); em.setValue('sad', hurt > 0 ? .6 : 0); }
    if (pv.needReset) { pv.vrm.scene.updateMatrixWorld(true); pv.vrm.springBoneManager?.reset(); pv.needReset = false; }
    // expressions only: spring-bone hair physics is unstable at low frame rates, so hair keeps its modelled shape
    pv.vrm.expressionManager?.update(); pv.vrm.nodeConstraintManager?.update(); ageFace(pv.vrm.scene, AF, true);
    pv.holder.visible = !fp && !FORM; caneTick(pv, pv.holder, pv.rig, player.rotation.y, st, st.cane && !fp && !FORM && st.pose === 'stand');
    for (const e of pv.extras) { if (e.userData.halo) e.rotation.z += dt; if (e.userData.float) e.position.y = .02 + Math.sin(t * 3) * .02; }
    pv.aura.material.opacity = (ri >= 3 ? .1 + .04 * Math.sin(t * 3) : 0) + (pulse > 0 ? pulse * .2 : 0) + (meditating ? .08 + .05 * Math.sin(t * 4) : 0);
  }
  if (pv && pv.lastPos && pv.lastPos.distanceTo(pos) > .8) pv.vrm.springBoneManager?.reset();
  if (pv) (pv.lastPos ||= new THREE.Vector3()).copy(pos);
  player.position.copy(pos);
  dashCd -= dt; pulse = Math.max(0, pulse - dt); swing = Math.max(0, swing - dt); atkCd -= dt; hurt = Math.max(0, hurt - dt);
  torchFlame.visible = torchOn; if (torchOn) { torchFlame.getWorldPosition(tv); torch.position.copy(tv).add(new THREE.Vector3(0, .25, 0)); torch.intensity = 3 + Math.sin(t * 20) * .3; } else torch.intensity = 0;
  updateDoors(dt);
  if (door) { const h = door.userData.hinge; h.rotation.y += ((doorOpen ? 1.7 : 0) - h.rotation.y) * Math.min(1, 8 * dt); }
  dummies.forEach(g => { g.rotation.x *= .9; g.rotation.z *= .9; g.userData.cd.t -= dt; });
  if (meditating) { medTick += dt; if (medTick > 1 / ((OUTFITS[L.outfit].med || 1) * (L.manual ? 1.25 : 1) * (medSpot ? medSpot.mult : 1))) { medTick = 0; gainXp(L.race === 4 ? 4 : 3, 'meditation'); } }
  runeRing.rotation.z += dt * .3;
  // villagers: work by day, home at night
  updateNPCs(dt, t);
  if (dialog && dialog.n.g.position.distanceTo(pos) > 5) closeDialog();
  if (panel && panel.at.distanceTo(pos) > 6) closePanel();
  updateSkyMarks(); tickTails(t, dt); updateNPCForms(dt, t); updateMonsters(dt, t); updateSight(dt); lifeTick(dt); updateTribulation(dt); NATURE.tick(dt, t); FAUNA.tick(dt, t); SFX.tick(dt); CLIMB.tick(dt); BEASTS.tick(dt, t); updateGoblins(dt, t); updateLaw(dt, t); updateRiding(dt, t); updateVillageRules(dt); if (L) { updateHerd(dt); updateLives(dt); updateLazyCrowds(); }
  for (const v of VGROUPS) v.g.visible = Math.abs(pos.x) < 350 && Math.hypot(pos.x - v.x, pos.z - v.z) < v.r + 260;
  for (const o of SAILS) { if (o.userData.float !== undefined) o.position.y += Math.sin(t * 1.3 + o.userData.float) * .004; else o.rotation.z -= dt * .6; } updateWildlife(dt, t);
  if (pv && pv.cape) pv.cape.rotation.x = .08 + pv.st.walk * (pv.st.run ? .55 : .28) + Math.sin(t * 2) * .02;
  if (target) { target.t -= dt; const e = target.e; if (target.t <= 0 || e.dead > 0) { target = null; $('target').style.display = 'none'; }
    else { $('target').style.display = 'block'; $('target').innerHTML = `<b>${esc(e.name)}</b> · ${e.grade} · Lv ${e.lv}<div class="bar"><i style="width:${Math.max(0, e.hp / e.max * 100).toFixed(1)}%;background:#d8473a"></i></div>`; } }
  // spirit foxes
  for (const f of foxes) {
    f.mixer.update(dt);
    if (f.dead > 0) { f.dead -= dt; if (f.dead <= 0) { f.hp = f.max; f.g.position.copy(f.home); f.g.visible = true; } continue; }
    const to = pos.clone().sub(f.g.position); to.y = 0; const d = to.length();
    const night = L.hour < 5 || L.hour > 20, aggro = night ? 16 : 11;
    f.fear = Math.max(0, (f.fear || 0) - dt); const goal = d < aggro && pose === 'stand' && f.fear <= 0 ? pos : f.home;
    const dir = goal.clone().sub(f.g.position); dir.y = 0; const dl = dir.length();
    if (dl > 1.3) { dir.normalize(); const sp = d < aggro ? 3.6 : 1.6; f.g.position.addScaledVector(dir, sp * dt); f.g.rotation.y = Math.atan2(dir.x, dir.z); foxAct(f, d < aggro ? 'run' : 'walk'); }
    else { foxAct(f, 'idle'); if (d < aggro) f.g.rotation.y = Math.atan2(to.x, to.z); }
    f.g.position.y = groundY(f.g.position.x, f.g.position.z) + (f.flash > 0 ? .1 : 0); if (f.flash > 0) f.flash -= dt;
    // a fox attack you can see: it crouches, then springs at you with its claws out; you can step away before it lands
    f.cd -= dt; if (d < 1.9 && f.cd <= 0 && f.fear <= 0 && !f.pounce && !anyOverlay()) { f.cd = 1.6; f.pounce = .7; f.bit = false; SFX.growl(f.g.position); }
    if (f.pounce > 0) { f.pounce = Math.max(0, f.pounce - dt); const p = 1 - f.pounce / .7; f.g.rotation.y = Math.atan2(to.x, to.z);
      if (p < .4) { const c = Math.sin(p / .4 * Math.PI / 2); f.m.position.set(0, -.08 * c, -.12 * c); f.m.rotation.x = -.18 * c; }
      else { const q = (p - .4) / .6, arc = Math.sin(q * Math.PI); f.m.position.set(0, .45 * arc, Math.min(d - .5, 1.1) * arc); f.m.rotation.x = .35 * arc - .18 * (1 - q) * (q < .2 ? 1 : 0);
        if (!f.bit && q > .45) { f.bit = true; if (d < 2.3) { const n = 6 + f.lv * 2; damage(n, 'a spirit fox'); claws(); toast(`The spirit fox leaps and claws you: -${n} health.`); } else toast('You dodge the fox\'s leap!'); } }
      if (f.pounce === 0) { f.m.position.set(0, 0, 0); f.m.rotation.x = 0; } }
  }
  if (phase !== 'play') return;
  for (let i = bolts.length - 1; i >= 0; i--) { const b = bolts[i]; b.t += dt; const step = 20 * dt;
    if (b.target && b.target.dead <= 0) { const tp = b.target.g.position.clone().setY(b.target.g.position.y + (b.target.kind === 'goblin' ? .9 : .5)); b.dir = tp.clone().sub(b.m.position).normalize(); if (b.m.position.distanceTo(tp) < step + .6) { hitEnemy(b.target, b.dmg); b.t = 9; } }
    // the bolt is a real thing in the world: it stops at walls, rocks and the ground, and it hits trees, beasts and birds on its way
    const np = b.m.position.clone().addScaledVector(b.dir, step);
    if (b.t < 9) { const c = blocked(np.x, np.z, .08, np.y); if (c && c.tree) { if (!b.hitT || b.hitT !== c) { b.hitT = c; const left = damageTree(c, b.dmg, b.dir, np.clone()); if (left > 0) b.dmg = left; else b.t = 9; } }
      else if (c || np.y < groundY(np.x, np.z) + .05) { boltBurst(np); b.t = 9; }
      for (const f of enemies()) { if (b.t >= 9 || f === b.target || f.dead > 0 || !f.g.visible) continue; if (f.g.position.clone().setY(f.g.position.y + .5).distanceTo(np) < .8) { hitEnemy(f, b.dmg); b.t = 9; } }
      for (const bd of birds) { if (b.t >= 9 || bd.dead > 0) continue; if (bd.g.position.distanceTo(np) < 1.4) { bd.dead = 60; gainXp(6, 'a shot at a flying bird'); toast('You bring down a bird.'); b.t = 9; } } }
    b.m.position.copy(np); if (b.arrow) { b.dir.y -= dt * .25; b.m.lookAt(np.clone().add(b.dir)); }
    const fr = Math.min(1, b.start.distanceTo(np) / b.range); b.dmg = Math.min(b.dmg, b.dmg0 * (1 - fr * .6)); // the farther it flies, the weaker it lands
    if (!b.arrow) { b.m.scale.setScalar(b.size * (1 - fr * .75)); b.m.material.opacity = 1 - fr * .8; if (b.m.children[0]) b.m.children[0].intensity = 2 * (1 - fr);
      if (Math.random() < .7) { const tm = new THREE.Mesh(CHIP_G, new THREE.MeshBasicMaterial({ color: b.el, transparent: true, opacity: .7 })); tm.scale.setScalar(b.size * 1.5 * (1 - fr * .7)); tm.position.copy(np); scene.add(tm); CHIPS.push({ m: tm, v: new THREE.Vector3((Math.random() - .5) * .6, .4, (Math.random() - .5) * .6), t: .7 }); } }
    if (fr >= 1 || b.t >= 9) { if (fr >= 1 && b.t < 9 && !b.arrow) boltBurst(np); scene.remove(b.m); bolts.splice(i, 1); } }
  updateTrees(dt); if (drawn && (drawT -= dt) <= 0) sheathe(true);
  regionT -= dt; if (regionT <= 0) { regionT = .5; const z = zones.find(z => z.test(pos)).name;
    refreshNodes(); refreshForage(); for (const n of NODES) if (n.g.userData.glow) n.g.userData.glow.emissiveIntensity = (L.hour < 5.5 || L.hour > 19) ? 1.4 : 0;
    if (L.fate && L.fate.secret === 1) for (const n of NODES) if (!n.rock && !n.ring) { n.ring = mesh(new THREE.TorusGeometry(.45, .02, 6, 24), new THREE.MeshBasicMaterial({ color: 0x9fffb0, transparent: true, opacity: .7 }), 0, .05, 0, n.g, false); n.ring.rotation.x = Math.PI / 2; }
    if (z !== currentZone && pos.x > -350) { const isNew = !L.regions.includes(z); if (isNew) L.regions.push(z); if (currentZone !== null || isNew) banner((isNew ? 'Discovered: ' : '') + z); currentZone = z; } }
  // camera
  const eye = FORM ? FORM.beast.height * (FORM.beast.fly ? .6 : 1) * FORM.sc : (pose === 'lie' ? .9 : H * .92) + (riding ? horseSeat() - H * .44 : 0);
  if (fp) {
    camera.position.set(pos.x + Math.sin(yaw) * .1, pos.y + eye, pos.z + Math.cos(yaw) * .1);
    camTarget.set(pos.x + Math.sin(yaw) * Math.cos(pitch), pos.y + eye - Math.sin(pitch), pos.z + Math.cos(yaw) * Math.cos(pitch)); camera.lookAt(camTarget);
  } else {
    const head = new THREE.Vector3(pos.x, pos.y + eye, pos.z); let dd = dist * (.6 + .4 * growth(L.age)) * (FORM ? (FORM.beast.fly ? 2.6 * FORM.sc : Math.max(1, FORM.beast.height * 1.2 * FORM.sc)) : 1);
    const back = new THREE.Vector3(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
    const inside = pos.x > HOME.x - 4.6 && pos.x < HOME.x + 4.6 && pos.z > HOME.z - 4.1 && pos.z < HOME.z + 4.1;
    for (let s = .3; s < dd; s += .2) { const p = head.clone().addScaledVector(back, s);
      if (blocked(p.x, p.z, .12, p.y) || treeCam.some(c => p.y > c.y0 && Math.hypot(p.x - c.x, p.z - c.z) < c.r) || (inside && p.y > 3.2) || (p.x > 350 && p.y > 3.9) || (p.x < -350 && p.y > 3.0) || p.y < groundY(p.x, p.z) + .2) { dd = Math.max(.5, s - .25); break; } }
    camera.position.copy(head).addScaledVector(back, dd); camera.lookAt(head);
    if (FX && FX.shake) { camera.position.x += (Math.random() - .5) * FX.shake; camera.position.y += (Math.random() - .5) * FX.shake; }
  }
  hudT -= dt; if (hudT <= 0) { hudT = .2; hud(); updateTracker(); }
  updateActs();
  updateMedBtn();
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
  moon.intensity = .8 * (1 - day) * brightness * (CLIM ? (.45 + .55 * CLIM.moon) * (1 - .7 * CLIM.cloud) : 1); moon.color.set(0x9fb4ff).multiply(tint);
  hemi.intensity = (.35 + .4 * day) * brightness; hemi.color.set(0xcfe3ff).lerp(tmpC.set(0x2a3a70), 1 - day).multiply(tint);
  hemi.groundColor.set(0x5a6a3a).lerp(tmpC.set(0x101820), 1 - day);
  if (TRIB && TRIB.dark > 0) { const k = 1 - TRIB.dark * .8; sun.intensity *= k; moon.intensity *= k; hemi.intensity *= .35 + .65 * k; }
  renderer.toneMappingExposure = (.75 + .2 * day) * brightness;
  sky.visible = sy > -.25;
  scene.background = sy > -.25 ? null : tmpC.set(0x060914).clone().multiply(tint);
  const fogC = new THREE.Color(0x0a1022).lerp(tmpC.set(0xa8c0d8), day).lerp(tmpC.set(0xe0a080), duskK * .5).multiply(tint);
  scene.fog.color.copy(fogC); scene.fog.density = 1.6 / SIGHT.far + (1 - day) * .004;
  if (TRIB && TRIB.dark > 0) { const k = TRIB.dark; renderer.toneMappingExposure *= 1 - .5 * k; scene.fog.color.lerp(tmpC.set(0x1a1c26), k * .85); scene.fog.density += .012 * k; }
  if (CLIM) climateLight(day, duskK);
  moonDisc.position.copy(camera.position).addScaledVector(sunDir, -800); moonDisc.visible = sy < .1;
  stars.material.opacity = Math.max(0, 1 - day * 1.6) * (CLIM ? 1 - CLIM.cloud * .95 : 1); stars.position.copy(camera.position);
  // reflections/ambient from the sky, refreshed as the hour changes
  if (Math.abs(hour - envHour) > .5 || envRT === null) {
    envHour = hour; envSky.material.uniforms.sunPosition.value.copy(sunDir);
    for (const k of ['turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG']) envSky.material.uniforms[k].value = skyU[k].value;
    if (envRT) envRT.dispose(); envRT = pmrem.fromScene(envScene, 0, .1, 1000);
    scene.environment = envRT.texture;
  }
  scene.environmentIntensity = (.15 + .55 * day) * brightness;
  const under = phase === 'play' && pos.x > 350;
  warrenLights.forEach((l, i) => { if (l.visible !== under) l.visible = under; if (under) l.intensity = (i === 0 ? 14 : 11) * (.9 + Math.sin(t * 9 + i) * .06 + Math.sin(t * 5.3) * .05) * brightness; });
  if (warrenLights[0].userData.fire) warrenLights[0].userData.fire.scale.y = 1 + Math.sin(t * 12) * .15;
  const indoor = phase === 'play' && pos.x < -350; roomLight.visible = indoor; if (indoor) { const R = roomAt(pos.x, pos.z); if (R) { if (R.big) roomLight.position.set(pos.x, 4.5, pos.z + 2); else roomLight.position.set(R.x, 2.7, R.z); } roomLight.distance = R && R.big ? 24 : 16; roomLight.intensity = 9 * brightness; }
  if (under || indoor) { sun.intensity = 0; moon.intensity = 0; hemi.intensity = (indoor ? .7 : .95) * brightness; hemi.color.set(0xffd8b0).multiply(tint); hemi.groundColor.set(0x3a2a20);
    renderer.toneMappingExposure = 1.15 * brightness; sky.visible = false; scene.background = tmpC.set(0x000000).clone(); scene.fog.color.set(0x0c0806); scene.fog.density = indoor ? .005 : .02;
    moonDisc.visible = false; stars.material.opacity = 0; scene.environmentIntensity = .12 * brightness; }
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
    spawnNPCs(); spawnGoblins(); spawnHunters(); spawnCaravans(); buildArtPlaces(); buildMarkets(); buildSect(); buildFoodPlaces(); buildTaverns(); buildWildLairs(); buildBounties(); await spawnFoxes(); await loadHorse();
  } catch (err) { $('loadMsg').textContent = 'Could not load the characters: ' + err.message; console.error(err); return; }
  $('loadMsg').textContent = 'Looking for your saved life…';
  const local = store.get(), remote = await cloud.get();
  const saved = [local, remote].filter(x => x && x.name).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0))[0];
  if (saved) await begin(saved, true); else { phase = 'create'; show('create'); }
}
frame(); start();
// ---- every house in every village is a real home: a kitchen and living room, a bedroom with beds, a wardrobe and a chest ----
// Five styles, one per people (human, elf, beastkin, dwarf, spiritborn); each house uses the style of its village.
const KNOCK_IN = ["'Oh, a visitor! Come in, come in, mind the step.'", "'Come in out of the wind. Sit, warm yourself by the fire.'", "'You look tired, traveller. Come in for a moment.'"];
const KNOCK_NO = ["The door opens a crack. 'Good day. We are busy, sorry.' It closes again.", "A voice: 'Who is it? We do not let strangers in.'", "A child peeks out, giggles, and shuts the door.", "'If you seek the chief, try the big house in the middle of the village.' The door closes."];
const FAMILY = ['Ashford', 'Brightwater', 'Fenn', 'Holt', 'Marsh', 'Reed', 'Stone', 'Thatcher', 'Miller', 'Cooper', 'Weaver', 'Hale'];
const HOME_STYLE = [
  { wall: () => MAT.plaster, floor: MAT.floor, beam: MAT.darkwood, quilt: 0x8a3a3a },
  { wall: () => std({ map: repTex(TEX.wood, 3, 1), color: 0xc8d8b0 }), floor: MAT.floor, beam: std({ color: 0x5a7a4a }), quilt: 0x4a7a5a },
  { wall: () => std({ map: TEX.linen, color: 0xa07850, roughness: 1 }), floor: std({ map: repTex(TEX.wood, 2, 2), color: 0x8a6a4a }), beam: MAT.darkwood, quilt: 0x8a5a2a },
  { wall: () => std({ map: repTex(TEX.stone, 4, 1), color: 0xb0a898 }), floor: std({ map: repTex(TEX.stone, 4, 4), color: 0x9a9088 }), beam: MAT.iron, quilt: 0x6a4a8a },
  { wall: () => std({ color: 0xf2ecdc, roughness: .9 }), floor: std({ map: repTex(TEX.wood, 3, 3), color: 0xd8c8a0 }), beam: MAT.darkwood, quilt: 0x3a6a8a }];
let curHome = null;
const HOME_ROOMS = HOME_STYLE.map((S, k) => {
  const R = { x: -400, z: 320 + k * 40, w: 12, d: 9, h: 3, house: null, style: k }; ROOMS.push(R); const WX = R.x, WZ = R.z;
  const g = new THREE.Group(); g.position.set(R.x, 0, R.z); scene.add(g); const wallM = S.wall();
  mesh(boxG(R.w, .1, R.d), S.floor, 0, -.05, 0, g, false); mesh(boxG(R.w, .1, R.d), MAT.wood, 0, R.h + .05, 0, g, false);
  for (const [w, x, z, ry] of [[R.w, 0, -R.d / 2, 0], [R.w, 0, R.d / 2, 0], [R.d, -R.w / 2, 0, Math.PI / 2], [R.d, R.w / 2, 0, Math.PI / 2]]) mesh(worldUV(boxG(w, R.h, .2), .5), wallM, x, R.h / 2, z, g).rotation.y = ry;
  for (let q = -5; q <= 5; q += 1.25) mesh(boxG(.14, .14, R.d - .2), S.beam, q, R.h - .08, 0, g, false);
  // the wall between the living room (front) and the bedroom (back), with an open doorway on the right
  const pz = -.8; mesh(worldUV(boxG(8.4, R.h, .16), .5), wallM, -1.8, R.h / 2, pz, g); mesh(worldUV(boxG(1.8, R.h, .16), .5), wallM, 5.1, R.h / 2, pz, g); mesh(boxG(1.4, .6, .16), wallM, 3.5, R.h - .3, pz, g);
  addCol(WX - 1.8, WZ + pz, 8.4, .2, 3); addCol(WX + 5.1, WZ + pz, 1.8, .2, 3);
  // windows that glow with daylight
  for (const [x, z, ry] of [[-R.w / 2 + .11, 1.8, Math.PI / 2], [R.w / 2 - .11, 1.8, Math.PI / 2], [-2, -R.d / 2 + .11, 0], [3, -R.d / 2 + .11, 0]]) { const p = mesh(boxG(1.1, 1, .06), std({ color: 0xbfd8ff, emissive: 0xfff0c8, emissiveIntensity: .9 }), x, 1.7, z, g, false); p.rotation.y = ry; }
  // living room: the hearth with a fire, a cooking pot, the family table and stools, a shelf of dishes, barrels, a rug
  mesh(worldUV(boxG(2.2, 1.6, .9), .6), std({ map: repTex(TEX.stone, 1, 1), color: 0x8a8078 }), -R.w / 2 + 1.2, .8, 2.2, g).rotation.y = Math.PI / 2; mesh(boxG(.3, 1.4, .5), std({ map: repTex(TEX.stone, 1, 1), color: 0x7a7068 }), -R.w / 2 + .3, 2.3, 2.2, g);
  const fire = mesh(new THREE.ConeGeometry(.28, .55, 8), new THREE.MeshBasicMaterial({ color: 0xff8a2a }), -R.w / 2 + 1.25, .5, 2.2, g, false); fire.userData.fire = true; SAILS.push(fire); fire.userData.float = 0;
  mesh(new THREE.SphereGeometry(.26, 12, 8, 0, 6.3, 0, 1.9), MAT.iron, -R.w / 2 + 1.25, 1.0, 2.2, g); addCol(WX - R.w / 2 + 1.2, WZ + 2.2, 1.2, 2.4, 1.6);
  furnTable(g, -1.2, 2, 1.8, 1); addCol(WX - 1.2, WZ + 2, 1.8, 1, .8); for (const [x, z] of [[-2.4, 2], [0, 2], [-1.6, 3], [-.8, 3], [-1.6, 1], [-.8, 1]]) { mesh(new THREE.CylinderGeometry(.18, .2, .45, 10), MAT.wood, x, .22, z, g); addCol(WX + x, WZ + z, .4, .4, .45); }
  // the front door you leave by: a real door with a frame, a handle and daylight around it, so the way out is obvious
  { const fd = new THREE.Group(); fd.position.set(0, 0, R.d / 2 - .11); g.add(fd); mesh(rbox(1.15, 2.15, .08, .02), MAT.darkwood, 0, 1.08, -.02, fd); for (const sx of [-1, 1]) mesh(boxG(.12, 2.3, .14), MAT.wood, sx * .64, 1.15, 0, fd); mesh(boxG(1.4, .14, .14), MAT.wood, 0, 2.3, 0, fd); mesh(new THREE.SphereGeometry(.04, 8, 6), MAT.iron, .4, 1.05, -.08, fd); mesh(boxG(1.0, .05, .02), std({ color: 0xfff0c8, emissive: 0xffe0a0, emissiveIntensity: 1.2 }), 0, .03, -.07, fd, false); const mat = mesh(boxG(1.3, .02, .8), MAT.cloth(0x7a3a2a), 0, .01, -.5, fd, false); }
  for (const [x, z] of [[-1.6, 2.1], [-.8, 1.9]]) { mesh(new THREE.CylinderGeometry(.13, .1, .04, 14), std({ color: 0xe8e0d0 }), x, .83, z, g); mesh(new THREE.SphereGeometry(.05, 8, 6), std({ color: 0xc08040 }), x, .86, z, g); }
  furnShelf(g, 1.5, R.d / 2 - .3, Math.PI, true); addCol(WX + 1.5, WZ + R.d / 2 - .3, 1.4, .4, 2);
  for (const [x, z] of [[R.w / 2 - .6, 3.6], [R.w / 2 - .6, 2.9]]) { mesh(new THREE.CylinderGeometry(.32, .3, .8, 14), MAT.wood, x, .4, z, g); addCol(WX + x, WZ + z, .6, .6, .8); }
  const rug = mesh(new THREE.CircleGeometry(1.4, 28), MAT.cloth(S.quilt), -1.2, .01, 2, g, false); rug.rotation.x = -Math.PI / 2; rug.scale.y = .7;
  // bedroom: the parents' bed, a child's bed, a wardrobe, a chest, a little table with a candle
  furnBed(g, -R.w / 2 + 1, -R.d / 2 + 1.25); addCol(WX - R.w / 2 + 1, WZ - R.d / 2 + 1.25, 1.1, 2.1, .55);
  furnBed(g, -R.w / 2 + 2.4, -R.d / 2 + 1.25); addCol(WX - R.w / 2 + 2.4, WZ - R.d / 2 + 1.25, 1.1, 2.1, .55);
  const kid = furnBed(g, 1.2, -R.d / 2 + 1.1); kid.scale.set(.8, .9, .75); addCol(WX + 1.2, WZ - R.d / 2 + 1.1, .9, 1.6, .5);
  const wd = new THREE.Group(); wd.position.set(R.w / 2 - .4, 0, -2.6); wd.rotation.y = -Math.PI / 2; g.add(wd); mesh(rbox(1.2, 2.1, .6, .03), MAT.darkwood, 0, 1.05, 0, wd); for (const sx of [-1, 1]) mesh(rbox(.54, 1.8, .04, .02), MAT.wood, sx * .29, 1.1, .31, wd); addCol(WX + R.w / 2 - .4, WZ - 2.6, .6, 1.2, 2.2);
  mesh(rbox(1, .55, .6, .03), MAT.wood, 3.2, .28, -R.d / 2 + .45, g); for (const x of [-.3, .3]) mesh(boxG(.05, .57, .62), MAT.iron, 3.2 + x, .28, -R.d / 2 + .45, g); addCol(WX + 3.2, WZ - R.d / 2 + .45, 1, .6, .6);
  mesh(rbox(.5, .6, .4, .02), MAT.wood, -R.w / 2 + 1.7, .3, -R.d / 2 + .3, g); mesh(new THREE.CylinderGeometry(.03, .03, .14, 8), std({ color: 0xf4ecd8, emissive: 0xffc060, emissiveIntensity: .8 }), -R.w / 2 + 1.7, .67, -R.d / 2 + .3, g, false);
  // what you can do here
  hint(new THREE.Vector3(WX - R.w / 2 + 1.7, 0, WZ - R.d / 2 + 2.6), 1.5, () => curHome && curHome.mine() ? 'Sleep in your bed' : 'Lie down on the bed (not yours)', () => { if (curHome && curHome.mine()) sleep(); else toast('This family would not like a stranger sleeping in their bed.'); });
  hint(new THREE.Vector3(WX + R.w / 2 - 1.2, 0, WZ - 2.6), 1.4, () => curHome && curHome.mine() ? 'Open your wardrobe' : '', () => openCloset());
  hint(new THREE.Vector3(WX + 3.2, 0, WZ - R.d / 2 + 1.3), 1.3, () => curHome && curHome.mine() ? 'Open the family chest' : 'Open the chest (stealing)', () => { if (curHome && curHome.mine()) { toast('Spare clothes, a few coins your parents saved, and old toys.'); } else { const n = 3 + Math.floor(rnd() * 12); L.coins += n; toast(`You take ${n} coins from the chest.`); practice('stealth', 2); } });
  hint(new THREE.Vector3(WX - 1.2, 0, WZ + 3.1), 1.4, () => 'Sit at the table and eat', () => { if (!curHome || (!curHome.mine() && !curHome.guest)) { toast('Nobody offered you food here.'); return; } L.hp = Math.min(maxHp(L), L.hp + 25); L.energy = Math.min(100, L.energy + 30); toast(curHome.mine() ? 'You eat a warm bowl of stew from the pot. (+health, +energy)' : 'Your hosts share their bread and stew with you. (+health, +energy)'); });
  hint(new THREE.Vector3(WX - R.w / 2 + 2.2, 0, WZ + 2.2), 1.3, () => 'Warm your hands at the fire', () => { L.energy = Math.min(100, L.energy + 10); toast('The fire crackles. You feel warm and rested.'); });
  hint(new THREE.Vector3(WX, 0, WZ + R.d / 2 - .6), 2.2, () => 'Go outside', () => { const H = curHome; if (!H) { fadeTo(() => { pos.set(VILLAGES[0].x, 0, VILLAGES[0].z); }); return; } leaveRoom(H); curHome = null; L.inside = null; });
  return R; });
// every door that has no other use becomes a home
const GHOMES = [];
DOORS.forEach((D, i) => { if (interactables.some(it => Math.hypot(it.pos.x - D.x, it.pos.z - D.z) < 1.6)) return;
  let V = null, bd = 1e9; for (const v of VILLAGES) { const d = Math.hypot(v.x - D.x, v.z - D.z); if (d < bd) { bd = d; V = v; } }
  const id = 'g' + i, H = { id, gen: true, V, door: [D.x, D.z], out: [D.x, D.z], D, label: `the ${FAMILY[i % FAMILY.length]} family's house`, style: V ? V.race : 0, guest: false,
    mine() { return L && (L.home === id || L.keys.includes(id)); } };
  H.room = HOME_ROOMS[Math.min(4, H.style)]; GHOMES.push(H);
  hint(new THREE.Vector3(D.x, 0, D.z), 1.7, () => H.mine() ? (L.home === id ? 'Open the door: go into your family\'s house' : `Unlock the door (you have the key)`) : 'Knock on the door', () => {
    if (H.mine()) { swingDoor(D, 2); enterHome(H, false); return; }
    SFX.knock(); const night = L.hour >= 22 || L.hour < 6;
    if (night || rnd() < .3) { toast(night ? 'You knock. No answer: everyone inside is asleep. The door is locked.' : 'You knock. Nobody answers. The door is locked.'); return; }
    swingDoor(D, 2.5); if (rnd() < .45) { toast(KNOCK_IN[Math.floor(rnd() * KNOCK_IN.length)]); setTimeout(() => enterHome(H, true), 900); } else toast(KNOCK_NO[Math.floor(rnd() * KNOCK_NO.length)]); }); });
function enterHome(H, guest) { if (riding) dismount(); H.guest = guest; curHome = H; L.inside = H.id; const R = H.room; fadeTo(() => { setPose('stand'); pos.set(R.x + 3.5, 0, R.z + R.d / 2 - 1.3); vel.set(0, 0, 0); yaw = Math.PI; banner(H.mine() && L.home === H.id ? 'Your family\'s house' : H.label[0].toUpperCase() + H.label.slice(1)); }); }
// your family's home: the house nearest where you were born; you begin your life inside it
function familyHome(life) { const V = VILLAGES.find(v => life.fate && v.name === life.fate.village); if (!V) return null; const b = BIRTH[V.id] || [0, 0], x = V.x + b[0], z = V.z + b[1];
  let best = null, bd = 6; for (const H of GHOMES) { const d = Math.hypot(H.door[0] - x, H.door[1] - z); if (d < bd) { bd = d; best = H; } }
  if (!best) { bd = 1e9; for (const H of GHOMES) { if (H.V !== V) continue; const d = Math.hypot(H.door[0] - x, H.door[1] - z); if (d < bd) { bd = d; best = H; } } } return best; }
function restoreHome() { if (!L) return; if (!L.home) { const F = familyHome(L); if (F) L.home = F.id; } const H = L.inside && GHOMES.find(h => h.id === L.inside); curHome = H || null; if (!H && pos.x < -350 && pos.z > 300) { const F = familyHome(L); if (F) curHome = F; } }
spawnMonsters();
window.__game = { ageForm, humanEq, visAge, playerVis, folkBody, ageApply, ageShape, get PAF() { return PAF; }, get VOICE() { return VOICE; }, get FOLK() { return FOLK; }, folkRec, jobOf, learnFact, recall, knowDay, get NEWS() { return NEWS; }, get BNT() { return BNT; }, genBoard, openBounties, bountyAccept, bountyKill, bountyEnd, sendLetter, royalLetter, letterArrive, openTavern, hearStory, courierPanel, takeLetter, chiefOf, tellerAt, get npcsAll() { return npcs; }, snapAt(px, py, pz, tx, ty, tz) { const c = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, .1, 2000); c.position.set(px, py, pz); c.lookAt(tx, ty, tz); renderer.render(scene, c); return renderer.domElement.toDataURL("image/jpeg", .88); }, get STAGE() { return STAGE; }, get WILLOW() { return WILLOW; }, get dist() { return dist; }, WILDB, WILD_LAIRS, hitWild, makeVariant, absorbCore, get ECO() { return ECO; }, ecoPanel, habitatAt, ecoTick, ecoEvents, wolfRaid, ecoFed: (h, id) => fed(ECO, h, id), eatFood, openCook, restaurant, openDining, banquet, foodEffect, get BUFFS() { return L.buffs; }, FOODSPOTS, lifespan, REALM, get SECT() { return SECT; }, sectTier, openScripture, changerPanel, openAuction, openHall, openUnder, startExam, srank, addSS, ss, get EXAM() { return EXAM; }, get AUCTION() { return AUCTION; }, giveRobe, ARTS, demoArt, studyArt, learnArt, useArt, artCombo, openArts, startTraining, enterRealm, leaveRealm, teacherArt, artSessions, get TRAIN() { return TRAIN; }, get DEMO() { return DEMO; }, get RUINS() { return RUINS; }, get TABLETS() { return TABLETS; }, get WARDEN() { return WARDEN; }, get ARTCARD() { return ARTCARD; }, reachFor, groundY, learnRate, skillCap, weaponPower, focusMul, castSpell, art, get CLIM() { return CLIM; }, setStance, dodgeRoll, climbBtn, get CLIMBING() { return CLIMBING; }, get stance() { return stance; }, get rollT() { return rollT; }, get CARAVANS() { return CARAVANS; }, offerTrial, trialFoe, teachSkill, askStudent, lesson, openDialog, advanceAge, tribPrompt, tribLuck, offlineCatchUp, maxHp, startTribulation, updateTribulation, get TRIB() { return TRIB; }, MED_SPOTS, breakthrough, trialDone, usePill, deed, repAt, LIFE, senseLv, senseRange, askHelp, dailyLife, lifeInit, priceMul, get HELPER() { return HELPER; }, get MONSTERS() { return MONSTERS; }, SIGHT, kingNow: () => { kingT = 0; }, get NFORMS() { return NFORMS; }, toggleForm, setForm, get FORM() { return FORM; }, get FX() { return FX; }, camSet: (y, p, d) => { yaw = y; pitch = p; dist = d; }, player, get TENTS() { return TENTS; }, get NATURE() { return NATURE; }, get FAUNA() { return FAUNA; }, get CLIMB() { return CLIMB; }, get interactables() { return interactables; }, get VILLAGES() { return VILLAGES; }, get colliders() { return colliders; }, get BEASTS() { return BEASTS; }, GHOMES, enterHome, familyHome, get curHome() { return curHome; }, updateTracker, hud, get pv() { return pv; }, SWORD_ROT, remountWeapon, drawWeapon, sheathe, get drawn() { return drawn; }, floorAt, DOORS, babyNPCs, blocked, worldYears, updateLives, folkAge,  pick: (x, y) => { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(x, y), camera); const h = rc.intersectObjects(scene.children, true)[0]; if (!h) return "none"; let o = h.object, path = []; while (o && path.length < 4) { path.push((o.type) + ":" + (o.geometry ? o.geometry.type + JSON.stringify(o.geometry.parameters || {}).slice(0, 80) : "") + ":" + o.children.length + ":" + JSON.stringify(o.position)); o = o.parent; } return JSON.stringify({ d: h.distance.toFixed(2), p: h.point, path }); }, fingerDbg: () => { const out = {}; for (const s of ["left", "right"]) { const a = new THREE.Vector3(), b = new THREE.Vector3(), h = new THREE.Vector3(); pv.rig.b[s + "Hand"].getWorldPosition(h); pv.rig.b[s + "MiddleProximal"].getWorldPosition(a); (pv.rig.b[s + "MiddleDistal"] || pv.rig.b[s + "MiddleIntermediate"]).getWorldPosition(b); const inv = player.matrixWorld.clone().invert(); h.applyMatrix4(inv); a.applyMatrix4(inv); b.applyMatrix4(inv); out[s] = { handX: +h.x.toFixed(3), proxX: +a.x.toFixed(3), tipX: +b.x.toFixed(3), handZ: +h.z.toFixed(3), tipZ: +b.z.toFixed(3) }; } return out; }, handShot: (side) => { const hb = pv && pv.rig.b[side + "Hand"]; if (!hb) return "nohand"; const p = new THREE.Vector3(); hb.getWorldPosition(p); const c = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .01, 50); const f = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)), sd = new THREE.Vector3(f.z, 0, -f.x).multiplyScalar(side === "left" ? 1 : -1); c.position.copy(p).addScaledVector(sd, .45).addScaledVector(f, .25); c.position.y += .05; c.lookAt(p); renderer.render(scene, c); return renderer.domElement.toDataURL("image/jpeg", .85); }, get dbg() { return { atkCd, aim: aimVillager && aimVillager.t, now: performance.now(), phase }; }, guildBoard, reception, HOUSES, enterRoom, leaveRoom, mount, dismount, meditateBtn, npcs, hunters, crime, hitVillager, mageShop, equipWeapon, addRel, practice, get riding() { return riding; }, get horse() { return horse; }, give: (k, n) => give(k, n, true), openBoard, openBag, openCloset, tailorShop, smithShop, herbShop, enterWarren, leaveWarren, closePanel, applyOutfit, get panel() { return panel; }, goblins, attack, setPos: (x, y, z) => pos.set(x, y, z), get L() { return L; }, set speed(s) { timeSpeed = s; }, pos, setYaw: v => { yaw = v; }, setPitch: v => { pitch = v; }, toggleCam, die, gainXp, get phase() { return phase; }, setPose };

// phones: never zoom the page, whatever you tap or how fast (iOS ignores the viewport tag for double-tap and pinch)
{ let lastEnd = 0; const stop = e => e.preventDefault();
  document.addEventListener('gesturestart', stop, { passive: false }); document.addEventListener('gesturechange', stop, { passive: false }); document.addEventListener('dblclick', stop, { passive: false });
  document.addEventListener('touchend', e => { const now = performance.now(); if (now - lastEnd < 350 && !(e.target.closest && e.target.closest('input,select,textarea'))) e.preventDefault(); lastEnd = now; }, { passive: false });
  document.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false }); }

// landscape and full screen: ask to turn the phone, and offer full screen (Android/desktop directly; iPhone through Add to Home Screen)
{ const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), standalone = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone;
  let upright = sessionStorage.getItem('ninefold.upright') === '1';
  const canFs = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen) && !ios;
  $('fsTip').textContent = standalone ? '' : ios ? 'For true full screen on iPhone: tap the Share button in Safari, choose "Add to Home Screen", then open the game from its new icon. It opens with no browser bars, like an app.' : '';
  $('rotFs').style.display = canFs && !standalone ? 'inline-block' : 'none';
  const goFs = () => { const d = document.documentElement; const f = d.requestFullscreen || d.webkitRequestFullscreen; if (f && !document.fullscreenElement) Promise.resolve(f.call(d)).then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {})).catch(() => {}); };
  $('rotFs').onclick = goFs; $('rotNo').onclick = () => { upright = true; sessionStorage.setItem('ninefold.upright', '1'); check(); };
  const check = () => { const touch = matchMedia('(pointer:coarse)').matches, portrait = innerHeight > innerWidth; $('rotate').style.display = touch && portrait && !upright && phase === 'play' ? 'flex' : 'none'; };
  addEventListener('resize', check); addEventListener('orientationchange', () => setTimeout(check, 300)); setInterval(check, 1000);
  // turning to landscape inside the game goes full screen by itself where the browser allows it
  addEventListener('orientationchange', () => setTimeout(() => { if (canFs && innerWidth > innerHeight && phase === 'play') goFs(); }, 400));
  addEventListener('pointerdown', () => { if (canFs && innerWidth > innerHeight && phase === 'play' && !document.fullscreenElement) goFs(); }, { once: false, passive: true }); }

// Menu: full screen on / off. iPhone Safari does not allow a page to hide its own bars, so there it shows the steps to install the game as an app, which opens full screen.
{ const d = document.documentElement, ios = /iPhone|iPad|iPod/.test(navigator.userAgent), app = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone;
  const on = () => !!(document.fullscreenElement || document.webkitFullscreenElement), canFs = !ios && !!(d.requestFullscreen || d.webkitRequestFullscreen);
  const label = () => { $('mFs').textContent = app ? 'Full screen: on (game app)' : canFs ? (on() ? 'Leave full screen' : 'Full screen') : 'Full screen (how to on iPhone)'; };
  $('mFs').onclick = () => { if (app) return; if (canFs) { if (on()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else (d.requestFullscreen || d.webkitRequestFullscreen).call(d); setTimeout(label, 400); return; }
    const h = $('fsHelp'); h.style.display = h.style.display === 'none' ? 'block' : 'none';
    h.innerHTML = '<b>iPhone full screen, once (about 20 seconds):</b><br>1. In Safari, tap the <b>Share</b> button (the square with an arrow).<br>2. Scroll and tap <b>Add to Home Screen</b>.<br>3. Keep <b>Open as Web App</b> switched on, then tap <b>Add</b>.<br>4. Close Safari and open <b>Ninefold Sky</b> from its new icon on your home screen.<br>It opens full screen with no bars or tabs. Note: the app keeps its own save, separate from Safari, so you begin a new life there the first time. To leave, swipe up to go home as with any app.'; };
  document.addEventListener('fullscreenchange', label); label(); }

// ---- Move buttons and HUD: drag the joystick, the action buttons, the HUD, Bag/Menu and the tap-buttons anywhere; sizes too. Saved per orientation. ----
{ const PARTS = [['stick', 'Joystick'], ['touch', 'Action buttons'], ['hud', 'HUD'], ['topbtn', 'Bag / Menu'], ['acts', 'Tap buttons (Talk, Open…)'], ['qtrack', 'Mission']];
  const key = () => 'ninefold.layout.' + (innerWidth > innerHeight ? 'land' : 'port');
  let lay = {}; const load = () => { try { lay = JSON.parse(localStorage.getItem(key()) || '{}'); } catch (e) { lay = {}; } };
  const apply = (reload = true) => { if (reload) load(); for (const [id] of PARTS) { const el = $(id), o = lay[id]; for (const p of ['left', 'top', 'right', 'bottom', 'transform', 'transform-origin']) el.style.removeProperty(p);
      if (!o) continue; el.style.setProperty('left', (o.x * innerWidth).toFixed(0) + 'px', 'important'); el.style.setProperty('top', (o.y * innerHeight).toFixed(0) + 'px', 'important');
      el.style.setProperty('right', 'auto', 'important'); el.style.setProperty('bottom', 'auto', 'important'); el.style.setProperty('transform-origin', '0 0', 'important'); el.style.setProperty('transform', `scale(${o.s || 1})`, 'important'); } };
  addEventListener('resize', () => setTimeout(apply, 200)); apply();
  let boxes = [], sel = null, drag = null, shownActs = false;
  const rectOf = id => { const el = $(id); return el.getBoundingClientRect(); };
  const draw = () => { boxes.forEach(b => b.remove()); boxes = []; for (const [id, name] of PARTS) { const r = rectOf(id); if (!r.width || !r.height) continue; const b = document.createElement('div'); b.className = 'editBox' + (sel === id ? ' sel' : ''); Object.assign(b.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); b.innerHTML = `<b>${name}</b>`; document.body.appendChild(b); boxes.push(b); } };
  const save = () => localStorage.setItem(key(), JSON.stringify(lay));
  const cur = id => { if (!lay[id]) { const r = rectOf(id); lay[id] = { x: r.left / innerWidth, y: r.top / innerHeight, s: 1 }; } return lay[id]; };
  const open = () => { hideScreens(); $('editLayer').style.display = 'block'; ['stick', 'touch', 'hud', 'topbtn'].forEach(i => { if (getComputedStyle($(i)).display === 'none') $(i).style.display = i === 'touch' ? 'grid' : 'block'; });
    if (!$('acts').children.length) { shownActs = true; $('acts').innerHTML = '<button>Talk to someone</button>'; } if (getComputedStyle($('qtrack')).display === 'none') $('qtrack').style.display = 'none'; draw(); };
  const close = () => { $('editLayer').style.display = 'none'; boxes.forEach(b => b.remove()); boxes = []; if (shownActs) { $('acts').innerHTML = ''; shownActs = false; actsKey = ''; } sel = null; };
  $('mNature').onclick = () => { hideScreens(); natureJournal(); };
  $('mLore').onclick = () => { hideScreens(); worldLore(); };
  $('mEco').onclick = () => { hideScreens(); ecoPanel(); };
  $('mLayout').onclick = open; $('eDone').onclick = close;
  $('eReset').onclick = () => { localStorage.removeItem(key()); lay = {}; apply(); draw(); };
  const size = k => { if (!sel) { $('editSel').textContent = 'Tap something first, then change its size.'; return; } const o = cur(sel); o.s = Math.max(.6, Math.min(1.8, (o.s || 1) + k)); save(); apply(); draw(); };
  $('eSmall').onclick = () => size(-.1); $('eBig').onclick = () => size(.1);
  $('editLayer').addEventListener('pointerdown', e => { if (e.target.closest('#editBar')) return; e.preventDefault();
    for (const [id, name] of [...PARTS].reverse()) { const r = rectOf(id); if (r.width && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) { sel = id; $('editSel').textContent = name + ' selected: drag it, or make it bigger or smaller.'; const o = cur(id); drag = { id, dx: e.clientX - o.x * innerWidth, dy: e.clientY - o.y * innerHeight }; $('editLayer').setPointerCapture(e.pointerId); draw(); return; } } });
  $('editLayer').addEventListener('pointermove', e => { if (!drag) return; const o = cur(drag.id), r = rectOf(drag.id); o.x = Math.max(0, Math.min(innerWidth - r.width, e.clientX - drag.dx)) / innerWidth; o.y = Math.max(0, Math.min(innerHeight - r.height, e.clientY - drag.dy)) / innerHeight; apply(false); draw(); });
  const up = () => { if (drag) { drag = null; save(); } }; $('editLayer').addEventListener('pointerup', up); $('editLayer').addEventListener('pointercancel', up); }

// ================= SOUND =================
// Every sound is made live by the Web Audio API (synthesised, no recordings), so there is nothing to download or license.
// Music: a calm generative tune on a plucked zither-like voice over a soft drone (pentatonic, like cultivation dramas). Ambience: wind, birds by day, crickets by night.
const SFX = (() => {
  let ac = null, master, mus, fx, amb, noiseBuf, windG, rainG, cricketT = 0, birdT = 2, noteT = 1, stepAcc = 0, last = null, droneOn = false;
  const vol = { music: +(localStorage.getItem('ninefold.vMusic') ?? .5), fx: +(localStorage.getItem('ninefold.vFx') ?? .8) };
  function init() { if (ac) { if (ac.state !== 'running') ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = new AC();
    master = ac.createGain(); master.gain.value = .9; master.connect(ac.destination);
    mus = ac.createGain(); mus.gain.value = vol.music * .55; mus.connect(master); fx = ac.createGain(); fx.gain.value = vol.fx; fx.connect(master); amb = ac.createGain(); amb.gain.value = vol.fx * .6; amb.connect(master);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // a soft echo for the music
    const dl = ac.createDelay(1), fb = ac.createGain(); dl.delayTime.value = .42; fb.gain.value = .32; mus.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(master); mus.echo = dl;
    // wind bed
    const n = ac.createBufferSource(); n.buffer = noiseBuf; n.loop = true; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380; windG = ac.createGain(); windG.gain.value = .05; n.connect(lp); lp.connect(windG); windG.connect(amb); n.start();
    const rn = ac.createBufferSource(); rn.buffer = noiseBuf; rn.loop = true; rn.playbackRate.value = .9; const rf = ac.createBiquadFilter(); rf.type = 'bandpass'; rf.frequency.value = 2600; rf.Q.value = .4; rainG = ac.createGain(); rainG.gain.value = 0; rn.connect(rf); rf.connect(rainG); rainG.connect(amb); rn.start(); }
  ['pointerdown', 'keydown', 'touchend'].forEach(ev => addEventListener(ev, init, { capture: true, passive: true }));
  const now = () => ac.currentTime;
  function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
  function tone(type, f0, f1, dur, peak, out = fx, t = now(), a = .005) { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur); env(g, t, a, peak, dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + a + dur + .05); return o; }
  function noise(dur, peak, ftype, f0, f1, q = 1, out = fx, t = now(), a = .004) { if (!ac) return; const n = ac.createBufferSource(); n.buffer = noiseBuf; n.playbackRate.value = .8 + Math.random() * .4; const f = ac.createBiquadFilter(); f.type = ftype; f.Q.value = q; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ac.createGain(); env(g, t, a, peak, dur); n.connect(f); f.connect(g); g.connect(out); n.start(t, Math.random()); n.stop(t + a + dur + .05); }
  const near = p => !p ? 1 : Math.max(0, 1 - Math.hypot(p.x - pos.x, p.z - pos.z) / 25);
  // plucked string (Karplus-like: short bright attack, fast decay) for the music
  function pluck(f, t, v = .12) { tone('triangle', f, 0, 1.6, v, mus, t, .004); tone('sine', f * 2, 0, .6, v * .35, mus, t, .003); }
  const SCALE = [146.8, 174.6, 196, 220, 261.6, 293.7, 349.2, 392, 440, 523.3]; // D minor pentatonic
  let phrase = [], pi = 0;
  function music(dt) { if (!droneOn) { droneOn = true; for (const f of [73.4, 110]) { const o = ac.createOscillator(), g = ac.createGain(), lf = ac.createOscillator(), lg = ac.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.value = .035; lf.frequency.value = .07 + Math.random() * .05; lg.gain.value = .02; lf.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(mus); o.start(); lf.start(); } }
    noteT -= dt; if (noteT > 0) return;
    if (pi >= phrase.length) { let k = 3 + Math.floor(Math.random() * 4); phrase = Array.from({ length: 4 + Math.floor(Math.random() * 4) }, () => { k = Math.max(0, Math.min(SCALE.length - 1, k + [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)])); return SCALE[k]; }); pi = 0; noteT = 2.5 + Math.random() * 3; return; }
    pluck(phrase[pi++], now()); noteT = [.45, .45, .9, .3][Math.floor(Math.random() * 4)]; }
  function ambience(dt) { const inside = Math.abs(pos.x) > 350, night = L && (L.hour < 5.5 || L.hour > 20.5);
    const wf = CLIM ? CLIM.wind : 1, rf = CLIM ? CLIM.rain : 0; windG.gain.setTargetAtTime((inside ? .008 : .05) * (.6 + wf * .7), now(), .5); if (rainG) rainG.gain.setTargetAtTime(rf * (inside ? .05 : .22), now(), .8);
    if (inside) return;
    if (!night) { birdT -= dt; if (birdT <= 0) { birdT = 1.5 + Math.random() * 5; const t = now(), f = 2200 + Math.random() * 1800, n = 2 + Math.floor(Math.random() * 4);
        for (let i = 0; i < n; i++) tone('sine', f * (1 + Math.random() * .2), f * (1.25 + Math.random() * .3), .09, .03, amb, t + i * .13); } }
    else { cricketT -= dt; if (cricketT <= 0) { cricketT = .6 + Math.random() * .9; const t = now(); for (let i = 0; i < 3; i++) tone('sine', 4300 + Math.random() * 200, 0, .03, .012, amb, t + i * .05); } } }
  function steps(dt) { if (!last) { last = pos.clone(); return; } const d = Math.hypot(pos.x - last.x, pos.z - last.z); last.copy(pos); if (d > 2 || phase !== 'play') return;
    const ground = Math.abs(pos.y - groundY(pos.x, pos.z)) < .25 || pos.x < -350 || pos.x > 350; if (!ground && !riding) return;
    stepAcc += d; const stride = riding ? 1.1 : .62 * Math.max(.6, heightOf(L) / 1.75); if (stepAcc < stride) return; stepAcc = 0;
    if (riding) { noise(.06, .25, 'bandpass', 600, 300, 2); tone('sine', 140, 80, .08, .15); return; }
    const indoor = Math.abs(pos.x) > 350, town = VILLAGES.some(V => Math.hypot(pos.x - V.x, pos.z - V.z) < V.r * .7);
    if (indoor) { tone('sine', 180, 120, .06, .1); noise(.04, .06, 'bandpass', 900, 0, 3); }
    else if (town) { noise(.05, .12, 'bandpass', 1500 + Math.random() * 400, 700, 2.5); }
    else noise(.09, .09, 'lowpass', 2400, 600, .7); }
  return {
    get on() { return !!ac; }, vol,
    setVol(k, v) { vol[k] = v; localStorage.setItem(k === 'music' ? 'ninefold.vMusic' : 'ninefold.vFx', v); if (!ac) return; if (k === 'music') mus.gain.value = v * .55; else { fx.gain.value = v; amb.gain.value = v * .6; } },
    tick(dt) { if (!ac || ac.state !== 'running') return; music(dt); ambience(dt); steps(dt); },
    swing(kind) { if (!ac) return; if (kind === 'sword') { noise(.22, .35, 'bandpass', 900, 3200, 4); tone('sine', 1800, 900, .15, .02); } else if (kind === 'spear') noise(.18, .3, 'bandpass', 600, 1800, 3); else noise(.12, .22, 'bandpass', 500, 1200, 1.5); },
    spell(el, size = 1) { if (!ac) return; const f = 300 + (el % 7) * 40; tone('sawtooth', f, f * 2.5, .35, .05 * size); tone('sine', f * 2, f * 4, .5, .07); noise(.4, .12 * size, 'bandpass', 800, 4000, 5); },
    bell() { if (!ac) return; for (const d of [0, 1.1, 2.2]) { tone('sine', 523, 0, 2.6, .16, fx, now() + d, .002); tone('sine', 1444, 0, 1.2, .05, fx, now() + d, .002); tone('sine', 262, 0, 3, .08, fx, now() + d, .002); } },
    arrow() { if (!ac) return; tone('triangle', 220, 110, .12, .2); noise(.25, .12, 'highpass', 3000, 6000, 1); },
    hit(big) { if (!ac) return; tone('sine', 160, 50, .18, .5); noise(.1, .35, 'lowpass', 1800, 300, 1); if (big) tone('square', 90, 40, .25, .08); },
    hurt() { if (!ac) return; tone('sine', 220, 90, .2, .3); noise(.15, .25, 'bandpass', 1200, 400, 2); },
    // thunder: a sharp crack, then a long low rumble rolling away
    thunder(near = 1) { if (!ac) return; const t = now(); noise(.18, .9 * near, 'highpass', 1800, 900, .7, fx, t); noise(3.2, .7 * near, 'lowpass', 420, 60, .8, fx, t + .05, .02); noise(2.4, .4 * near, 'lowpass', 160, 40, 1, fx, t + .4, .3); },
    // a roar: a growling throat tone that falls in pitch, with breath noise, bigger and lower for bigger beasts
    roar(big = 1, p) { if (!ac) return; const v = near(p); if (v <= 0) return; const t = now(); for (const [f0, ty, pk] of [[170 / big, 'sawtooth', .22], [118 / big, 'square', .1]]) { const o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter(), lf = ac.createOscillator(), lg = ac.createGain(); o.type = ty; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * .45, t + 1.4); lf.frequency.value = 23; lg.gain.value = f0 * .12; lf.connect(lg); lg.connect(o.frequency); lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(260, t + 1.5); env(g, t, .12, pk * v, 1.5); o.connect(lp); lp.connect(g); g.connect(fx); o.start(t); lf.start(t); o.stop(t + 1.8); lf.stop(t + 1.8); } noise(1.3, .25 * v, 'bandpass', 600, 220, 1.2, fx, t, .1); },
    claw() { if (!ac) return; const t = now(); for (let i = 0; i < 3; i++) noise(.07, .3, 'highpass', 2500, 5000, 1, fx, t + i * .06); },
    growl(p) { if (!ac) return; const v = near(p); if (v <= 0) return; const t = now(), o = ac.createOscillator(), g = ac.createGain(), lf = ac.createOscillator(), lg = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 85; lf.frequency.value = 28; lg.gain.value = 18; lf.connect(lg); lg.connect(o.frequency);
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600; env(g, t, .05, .18 * v, .5); o.connect(f); f.connect(g); g.connect(fx); o.start(t); lf.start(t); o.stop(t + .6); lf.stop(t + .6); },
    chop() { if (!ac) return; tone('sine', 260, 120, .1, .35); noise(.08, .3, 'bandpass', 1400, 600, 2); },
    fall() { if (!ac) return; const t = now(); noise(1.4, .25, 'lowpass', 900, 120, 1, fx, t, .4); for (let i = 0; i < 6; i++) tone('triangle', 300 + Math.random() * 300, 120, .08, .12, fx, t + .1 + i * .12); tone('sine', 70, 30, .6, .5, fx, t + 1.2); },
    door(p) { if (!ac) return; const v = near(p); if (v <= .05) return; tone('sawtooth', 180, 120, .5, .03 * v, fx, now(), .05); noise(.4, .05 * v, 'bandpass', 700, 500, 8); },
    knock() { if (!ac) return; const t = now(); for (let i = 0; i < 3; i++) { tone('sine', 140, 90, .07, .35, fx, t + i * .22); noise(.04, .2, 'bandpass', 900, 0, 3, fx, t + i * .22); } },
    level() { if (!ac) return; const t = now(); [523.3, 659.3, 784, 1046.5].forEach((f, i) => { tone('triangle', f, 0, .8, .14, fx, t + i * .1); tone('sine', f * 2, 0, .5, .05, fx, t + i * .1); }); },
    sleep() { if (!ac) return; const t = now(); [392, 329.6, 261.6].forEach((f, i) => tone('sine', f, 0, 1.2, .1, fx, t + i * .35, .1)); },
    jump() { if (!ac) return; noise(.08, .1, 'lowpass', 1200, 400, 1); },
    click() { if (!ac) return; tone('sine', 900, 600, .04, .08); },
  };
})();
// hook the sounds onto what already happens in the game
{ const _attack = attack; attack = function () { const before = atkCd; _attack(); if (atkCd > before && swing >= .29 && L) { const W = WEAPONS[L.weapon], C = CLASSES[L.cls]; if (!C.magic && !(W && W.kind === 'bow')) SFX.swing(W ? W.kind : 'fist'); } };
  const _cast = castBolt; castBolt = function (t, d, a, arrow) { if (arrow) SFX.arrow(); else SFX.spell(L.elem >= 0 ? L.elem : 3, Math.min(2, .7 + L.level * .04)); return _cast(t, d, a, arrow); };
  const _hit = hitEnemy; hitEnemy = function (e, d) { SFX.hit(d > 40); return _hit(e, d); };
  const _dmg = damage; damage = function (n, src) { if (phase === 'play') SFX.hurt(); return _dmg(n, src); };
  const _claws = claws; claws = function () { SFX.claw(); return _claws(); };
  const _tree = damageTree; damageTree = function (c, d, dir, at) { const r = _tree(c, d, dir, at); if (c.off) SFX.fall(); else SFX.chop(); return r; };
  const _door = swingDoor; swingDoor = function (D, secs) { if (D && D.t <= 0) SFX.door(D); return _door(D, secs); };
  const _sleep = sleep; sleep = function () { SFX.sleep(); return _sleep(); };
  const _jump = jump; jump = function () { if (pose === 'stand') SFX.jump(); return _jump(); };
  const _xp = gainXp; gainXp = function (n, why) { const lv = L && L.level; const r = _xp(n, why); if (L && L.level > lv) SFX.level(); return r; };
  const _toast = toast; toast = function (m) { return _toast(m); };
  document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('.screen button, #panel button, #dialog button, #topbtn button')) SFX.click(); }, true);
  const mv = $('vMusic'), fv = $('vFx'); mv.value = SFX.vol.music; fv.value = SFX.vol.fx; mv.oninput = () => SFX.setVol('music', +mv.value); fv.oninput = () => SFX.setVol('fx', +fv.value); }

// ---- voices (Samba): people speak real English you can understand, through the browser's own speech voices.
// Each person keeps one voice (picked from their name), pitched by sex, age and people: dwarves low, elves light, children high.
// Loudness falls with distance like real sound, and how far you can hear depends on your ears: beastkin hear furthest, then
// elves. Words spoken TO you or out loud carry about 8 m; a private chat between two friends is murmured, so you only make out
// the words up close, unless you train Eavesdropping, which grows each time you catch a conversation (up to ~4x the range).
const HEAR = [1, 1.25, 1.7, .9, 1.1];
var LISTEN = { on: false, cd: 0 }; // hold Listen (button, or H) to strain your ears: costs energy, may be noticed
const VOICE = (() => { const S = window.speechSynthesis, ok = !!S && typeof SpeechSynthesisUtterance !== 'undefined'; let voices = [], unlocked = false, ambT = 8;
  const load = () => { if (!ok) return; voices = S.getVoices().filter(v => /^en/i.test(v.lang)); }; if (ok) { load(); S.onvoiceschanged = load; }
  const FEM = /samantha|karen|victoria|moira|tessa|fiona|zira|susan|serena|female|kate|allison|ava|nicky|martha|catherine|hazel|libby|sonia|aria|jenny|emma|amy|joanna|salli/i;
  const pick = n => { if (!voices.length) return null; const fem = voices.filter(v => FEM.test(v.name)), mal = voices.filter(v => !FEM.test(v.name)), pool = (n.female ? fem : mal).length ? (n.female ? fem : mal) : voices; return pool[Math.floor(fhash(n.name + '#v') * pool.length) % pool.length]; };
  const race = n => n.mixRace !== undefined ? n.mixRace : n.race !== undefined ? n.race : vRace(n.vid || 'willowmere');
  function utter(n, text, vol, rate) { const u = new SpeechSynthesisUtterance(text.replace(/[*_]/g, '')); const v = pick(n); if (v) u.voice = v; u.lang = v ? v.lang : 'en-GB';
    const r = race(n), kid = n.child || (n.curAge !== undefined && n.curAge < 13); let p = (n.female ? 1.15 : .85) + (fhash(n.name + '#p') - .5) * .2 + [0, .12, -.08, -.25, .05][r] + (kid ? .45 : 0);
    // the voice ages too: a boy's voice breaks (it drops, and now and then cracks high), the middle-aged speak lower and slower,
    // old men's voices go thinner and higher, old women's a little lower, and the very old speak slowly and softly
    const va = n.vis ?? n.curAge ?? (n.old ? 70 : 30), man = !n.female;
    p += (man && va >= 12 && va < 16.5 ? (Math.random() < .2 ? .4 : -.15) : 0) - (va >= 40 && va < 60 ? .05 : 0) + (va >= 60 ? (man ? .1 : -.06) : 0);
    const ar = va >= 75 ? .8 : va >= 60 ? .9 : va >= 40 ? .96 : 1, av = va >= 75 ? .75 : 1;
    u.pitch = Math.max(.1, Math.min(2, p)); u.rate = (rate || 1) * ar * (.92 + fhash(n.name + '#r') * .16) * (r === 3 ? .92 : 1); u.volume = Math.max(0, Math.min(1, vol * av * (SFX.vol.fx ?? 1))); return u; }
  const hearK = () => L ? (HEAR[L.race] || 1) * (L.race === 2 && /wolf|fox|rabbit/.test(L.beast || '') ? 1.15 : 1) : 1;
  const listenR = () => 2.6 * hearK() * (LISTEN.on && L.energy > 1 ? 1.4 + skill('listening') / 33 : 1);
  return { ok, hearK, listenR,
    unlock() { if (!ok || unlocked) return; unlocked = true; const u = new SpeechSynthesisUtterance(' '); u.volume = 0; S.speak(u); },
    // say: n speaks text out loud. prio cuts off whoever was talking (a person talking to you), otherwise it waits its turn.
    say(n, text, vol = 1, prio = false, rate) { if (!ok || !text || !L || vol <= .02 || (SFX.vol.fx ?? 1) <= 0) return false; if (S.speaking || S.pending) { if (!prio) return false; S.cancel(); } S.speak(utter(n, text, vol, rate)); return true; },
    // loudness of a normal speaking voice at the listener, 0..1
    at(n, carry = 8) { const d = n.g.position.distanceTo(pos), R = carry * hearK(); return d >= R ? 0 : Math.pow(1 - d / R, 1.3); },
    stop() { if (ok) S.cancel(); },
    // village life you can hear: now and then someone nearby says something out loud (calls to a friend, a trader's cry, a child)
    ambient(dt) { if (!ok || !L || phase !== 'play' || dialog || Math.abs(pos.x) > 350) return; ambT -= dt; if (ambT > 0) return; ambT = 9 + Math.random() * 12;
      const near = npcs.filter(m => m.dead <= 0 && m.g.visible && !m.chat && m.g.position.distanceTo(pos) < 9 * hearK()); if (!near.length) return; const n = near[Math.floor(Math.random() * near.length)], v = this.at(n); if (v < .08) return;
      const job = n.role || '', kid = n.child || /child/.test(job), line = kid ? oneOf(['Catch me if you can!', 'Mum! Look what I found!', 'You\'re it!', 'Can we go to the river?']) : /trader|merchant|baker|stall/i.test(job) ? oneOf(['Fresh bread! Two coins a loaf!', 'Good prices today, come and look!', 'Spirit rice, fresh from the paddies!']) : /guard|captain|sergeant|watch/i.test(job) ? oneOf(['Move along now.', 'Keep the peace.', 'All quiet on the road today.']) : /farm|shepherd|miller/i.test(job) ? oneOf(['The paddies need water again.', 'Rain would do the wheat good.', 'Mind the sheep, they bolt.']) : oneOf(['Good day to you.', 'Have you eaten yet?', 'Another hot one today.', 'Back to work, I suppose.', 'See you at the well tonight!']);
      this.say(n, line, v); } }; })(); // passing chatter is voice only: subtitles only when you talk to someone or hold Listen (Samba)
// a line of speech also shows as a subtitle, fainter the further the speaker is
function subtitle(who, line, v = 1, muffled) { const el = $('subs'); if (!el) return; const d = document.createElement('div'); d.className = 'sub'; d.style.opacity = Math.max(.45, Math.min(1, .35 + v)); d.innerHTML = muffled ? `<b>${esc(who)}</b> <i>${esc(line)}</i>` : `<b>${esc(who)}:</b> ${esc(line)}`; el.appendChild(d); while (el.children.length > 3) el.firstChild.remove(); setTimeout(() => d.remove(), 5500); }
document.addEventListener('pointerdown', () => VOICE.unlock(), { once: false });
// ================= VILLAGERS WHO WORK, LEARN, EARN AND HAVE THEIR OWN WAYS (Samba) =================
// Every grown villager with a trade works it each game day whether you are there or not: a farmer brings in rice, a hunter
// meat, a smith iron. What they make depends on their skill, which grows slowly with every day of work (fast when young
// at it, slower near mastery). They sell at the market (every third day is market day, when most of it goes), pay for food,
// and when they have saved enough they buy better tools and get better still. Their stall stock is what you can buy from
// them. The world remembers all of this outside your life (localStorage 'nf_folk'), and the days you were away are worked
// through when you come back, with the news of what happened. Each person also has a temperament (cheerful, gruff, shy,
// talkative, proud, kind, greedy, nervous), a favourite gift and one they can't stand, so no two answer you the same way.
const JOBS = [[/farm/i, 'farmer', 'spirit_rice', 4, 'sacks of rice', 'the paddies'], [/herb|healer/i, 'herbalist', 'dewleaf', 3, 'bundles of herbs', 'the herb garden'], [/hunt/i, 'hunter', 'meat', 2, 'cuts of meat', 'the woods'],
  [/smith|forge/i, 'smith', 'iron', 1, 'iron bars', 'the forge'], [/min(er|ing)/i, 'miner', 'copper', 2, 'lumps of copper', 'the hills'], [/cook|baker|inn|brew/i, 'cook', 'd_stew', 3, 'bowls of stew', 'the kitchen'],
  [/shepherd|weaver|tailor|tanner/i, 'weaver', 'hide', 2, 'hides', 'the workshop'], [/miller/i, 'miller', 'spirit_rice', 3, 'sacks of milled rice', 'the mill'], [/beekeep|gather|forag/i, 'gatherer', 'berries', 4, 'baskets of berries', 'the hedges']];
const TRAITS = {
  cheerful: { hi: ['Ha! Good to see you!', 'What a day, eh? Lovely!', 'Well, look who it is!'], like: 'Oh, these are my favourite! You shouldn\'t have!', ok: 'How kind of you. Thank you!', bad: 'Ha... well. I\'m sure I\'ll find a use for it.', slow: 1 },
  gruff: { hi: ['What do you want?', 'Hmph. You again.', 'Make it quick.'], like: '...Hm. That\'s actually good. Thanks.', ok: 'Fine. I\'ll take it.', bad: 'What am I supposed to do with this?', slow: 1.1 },
  shy: { hi: ['Oh! Um... hello.', 'H-hi. Did you need something?', 'Oh... it\'s you. Hello.'], like: 'For me? I... thank you. I really like these.', ok: 'Th-thank you. That\'s kind.', bad: 'Oh... um. Thank you anyway.', slow: 1.5 },
  talkative: { hi: ['Oh, you\'re just in time, have you heard the news?', 'Sit, sit! I was just telling everyone...', 'Hello, hello! Busy day, busy day.'], like: 'My favourite! How did you know? Wait till I tell everyone!', ok: 'A gift! For me! Well, isn\'t that nice.', bad: 'Oh. Well. It\'s the thought that counts, they say.', slow: .7 },
  proud: { hi: ['Ah. A visitor.', 'You\'ve come to see the best in the village, I take it.', 'Yes?'], like: 'You have taste. I accept.', ok: 'Acceptable.', bad: 'Is this meant to impress me?', slow: 1.2 },
  kind: { hi: ['Hello, dear. Are you eating well?', 'Come in out of the sun, friend.', 'It\'s good to see you safe.'], like: 'Oh, how thoughtful! These are just what I love.', ok: 'Thank you, that\'s very sweet of you.', bad: 'That\'s kind of you. Don\'t worry about me.', slow: 1.1 },
  greedy: { hi: ['Buying or selling?', 'Got coin? Then we can talk.', 'Hello, customer.'], like: 'Now THAT is worth something. Thank you!', ok: 'Hm. Worth a few coins, I suppose.', bad: 'This is worth nothing.', slow: .9 },
  nervous: { hi: ['Oh! You startled me.', 'Is something wrong? Did something happen?', 'Hello... is it safe out there today?'], like: 'For me? Really? Oh, thank you, thank you.', ok: 'Oh. Thank you. That\'s... nice.', bad: 'Oh... is this... a joke?', slow: 1.3 } };
const TRAIT_KEYS = Object.keys(TRAITS), GIFTABLE = ['berries', 'browncap', 'moonpetal', 'silverfern', 'emberroot', 'foxcore', 'meat', 'spirit_rice'];
var FOLK = null;
function folkLoad() { try { const s = localStorage.getItem('nf_folk'); if (s) { const F = JSON.parse(s); if (F && F.p) return F; } } catch (e) {} return { day: null, p: {} }; }
function folkSave() { try { localStorage.setItem('nf_folk', JSON.stringify(FOLK)); } catch (e) {} }
const folkKey = n => (n.key || n.name) + '@' + (n.vid || '');
function jobOf(n) { const r = n.role || ''; for (const J of JOBS) if (J[0].test(r) && ITEMS[J[2]]) return J; return null; }
function folkRec(n) { FOLK ||= folkLoad(); const k = folkKey(n); let r = FOLK.p[k];
  if (!r) { const li = Math.floor(fhash(k + 'l') * GIFTABLE.length); r = FOLK.p[k] = { sk: Math.round(5 + fhash(k) * 35), coins: Math.round(15 + fhash(k + 'c') * 60), stock: Math.round(fhash(k + 's') * 8), sold: 0, mood: .6, tools: 0,
    trait: TRAIT_KEYS[Math.floor(fhash(k + 't') * TRAIT_KEYS.length)], likes: GIFTABLE[li], hates: GIFTABLE[(li + 1 + Math.floor(fhash(k + 'h') * (GIFTABLE.length - 1))) % GIFTABLE.length] }; }
  return r; }
const folkPrice = (r, J) => Math.max(1, Math.round(ITEMS[J[2]].price * (.75 + r.sk / 250)));
const skillWord = sk => sk < 20 ? 'still learning' : sk < 40 ? 'decent' : sk < 60 ? 'skilled' : sk < 80 ? 'one of the best around' : 'a master';
function folkDay(n, r, J, day) { const V = VILLAGES.find(v => v.id === n.vid) || WILLOW;
  const out = Math.max(0, Math.round(J[3] * (.6 + r.sk / 60) * (.7 + Math.random() * .6) * (n.af ? 1 - .3 * n.af.elder - .15 * n.af.anc : n.old ? .7 : 1))); r.stock += out;
  const before = r.sk; r.sk = Math.min(100, r.sk + (.12 + Math.random() * .2) * (1 - r.sk / 110));
  const market = day % 3 === 0, sell = Math.min(r.stock, Math.round(r.stock * (market ? .8 : .2))), pr = folkPrice(r, J);
  r.stock = Math.min(40, r.stock - sell); r.coins += sell * pr; r.sold += sell; r.coins = Math.max(0, r.coins - 2);
  if (r.coins > 420) { r.coins -= 300; r.tools++; r.sk = Math.min(100, r.sk + 3); LIFE.events.push({ vid: n.vid, line: `${n.name} the ${J[1]} saved up and bought ${oneOf(['new tools', 'a better workshop', 'a second field', 'an ox to help'])}. Says the work goes twice as fast now.`, big: 1 }); }
  if (market && sell >= 5 && Math.random() < .25) LIFE.events.push({ vid: n.vid, line: `${n.name} sold ${sell} ${J[4]} at the ${V.name} market. ${oneOf(['Good prices, they say.', 'Everyone wanted some.', 'Sold out by noon!'])}` });
  for (const m of [40, 60, 80]) if (before < m && r.sk >= m) LIFE.events.push({ vid: n.vid, line: `${n.name} has become ${skillWord(r.sk)} at ${J[1] === 'cook' ? 'cooking' : J[1] + '\'s work'}. People come from other villages for it now.`, big: 1 });
  r.mood = Math.max(.1, Math.min(1, r.mood + (sell > 0 ? .04 : -.06) + (Math.random() - .5) * .1));
  // rising and falling: elders, apprentices, marriages, hard times
  if (!r.elder && r.sk >= 80 && (n.curAge ?? 40) > 35 && Math.random() < .01) { r.elder = 1; LIFE.events.push({ vid: n.vid, line: `${n.name} has been made an elder of ${V.name}. Folk come to them for advice now.`, big: 1 }); }
  if (!r.appr && r.sk >= 55 && Math.random() < .006) { const a = npcs.find(o => o.vid === n.vid && o !== n && !o.child && !o.guard && o.crowd && !folkRec(o).master); if (a) { r.appr = a.name; const ar = folkRec(a); ar.master = n.name; ar.sk = Math.max(ar.sk, 10); LIFE.events.push({ vid: n.vid, line: `${n.name} the ${J[1]} took ${a.name} on as an apprentice.`, big: 1 }); } }
  if (r.master && Math.random() < .5) r.sk = Math.min(100, r.sk + .1); // an apprentice learns faster
  if (!r.spouse && n.pal && !n.pal.child && n.pal.dead <= 0 && Math.random() < .002) { r.spouse = n.pal.name; folkRec(n.pal).spouse = n.name; LIFE.events.push({ vid: n.vid, line: `${n.name} and ${n.pal.name} were married! The whole village came.`, big: 1 }); }
  r.poor = r.coins < 5 ? (r.poor || 0) + 1 : 0; if (r.poor === 12) { r.sk = Math.max(1, r.sk - 4); r.mood = .2; LIFE.events.push({ vid: n.vid, line: `${n.name} fell on hard times and had to sell their tools.`, big: 1 }); } }
function folkTick() { if (!L || phase !== 'play' || npcs.length < 10) return; FOLK ||= folkLoad(); if (FOLK.day == null || FOLK.day > L.day) FOLK.day = L.day;
  const k = Math.min(120, L.day - FOLK.day); if (k <= 0) return; FOLK.day = L.day; const ev0 = LIFE.events.length;
  for (let i = 0; i < k; i++) for (const n of npcs) { if (n.dead > 0 || n.child || n.guard || n.info?.king) continue; const J = jobOf(n); if (J) folkDay(n, folkRec(n), J, L.day - k + i + 1); if (n.crowd || n.role) knowDay(n); }
  if (LIFE.events.length > 60) LIFE.events.splice(0, LIFE.events.length - 60);
  if (k >= 2) { const big = LIFE.events.slice(Math.max(0, ev0 - (LIFE.events.length > 60 ? 60 : 0))).filter(e => e.big).slice(-2); if (big.length) toast(`While you were away (${k} days): ${big.map(e => e.line).join(' ')}`); }
  folkSave(); }
// what a villager says first: their temperament, how work is going, and how they feel about you
function folkOpener(n) { const r = folkRec(n), T = TRAITS[r.trait], J = jobOf(n), rr = rel(n.name); let s = pickNR(n, 'hi', T.hi);
  if (rr >= 40) s = oneOf([`${L.name}! My friend!`, `Ah, ${L.name}. Always good to see you.`]) + ' ' + s.replace(/^.*?[.!?] ?/, '');
  if (J && Math.random() < .6) s += ' ' + (r.mood > .7 ? oneOf([`Work's going well. ${r.stock ? `I've got ${r.stock} ${J[4]} if you're buying.` : 'Sold out, even!'}`, `${J[5][0].toUpperCase() + J[5].slice(1)} were good to me this week.`]) : r.mood < .35 ? oneOf([`Bad week at ${J[5]}. Nobody's buying.`, `I'm tired. ${J[5][0].toUpperCase() + J[5].slice(1)} wore me out.`]) : oneOf([`Another day at ${J[5]}.`, `Busy, busy.`]));
  return s; }
function folkSpeak(n, line, delay = 1.2) { setTimeout(() => { if (!L) return; toast(`${n.name}: "${line}"`); if (n.g) VOICE.say(n, line, Math.max(.4, VOICE.at(n)), true); }, delay * 1000); }
// ================= WHAT VILLAGERS KNOW, AND HOW THEY ANSWER (Samba's NPC spec) =================
// You can ask anyone anything (type it, or speak it with the microphone). The answer comes only from what that person
// would really know, in three tiers: their own trade (deep), their own village and area (roads, people, gossip), and the
// common facts of the kingdom. Travellers, guards, traders and the old know more places; a young farmer in a hamlet knows
// little beyond it. Outside what they know they never invent: they say so in their own manner and point you to someone
// who would know, by name when that person lives in the village. Rumours are told as rumours. Directions are given by
// landmarks and walking time, with warnings. Nobody repeats the same line twice in a row, and asking the same thing
// again and again makes people impatient or suspicious.
const lastSaid = new Map();
function pickNR(n, key, arr) { const k = (n ? n.name : '') + '|' + key, last = lastSaid.get(k); let c = arr.filter(x => x !== last); if (!c.length) c = arr; const s = c[Math.floor(Math.random() * c.length)]; lastSaid.set(k, s); return s; }
const BRAIN_TALK = { far: /trader|merchant|guard|captain|sergeant|watch|chief|elder|reeve|warden|hunter|caravan|innkeep|noble|priest|scholar|mage/i };
function npcCard(n) { const V = VILLAGES.find(v => v.id === n.vid) || WILLOW, J = jobOf(n), fr = n.crowd || J ? folkRec(n) : null, age = n.curAge ?? 30;
  const big = /capital|city|kingdom hold/.test(V.size || ''), far = BRAIN_TALK.far.test(n.role || '') || age > 55 || big || (fr && fr.elder);
  return { V, J, fr, trait: fr ? fr.trait : (n.guard ? 'gruff' : 'kind'), far, age, K: KINGDOMS[V.kingdom] }; }
const compass = (dx, dz) => ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][Math.round(((Math.atan2(dx, dz) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 4)) % 8];
function walkTime(d) { return d < 90 ? 'just a short walk' : d < 220 ? 'about an hour on foot' : d < 450 ? 'half a day on foot' : d < 800 ? 'a long day\'s walk' : 'days away'; }
function directions(C, T) { const V = C.V, dx = T.x - V.x, dz = T.z - V.z, d = Math.hypot(dx, dz); if (d < V.r) return `You're standing in it! This is ${T.name}.`;
  const parts = [`${T.name}? Head ${compass(dx, dz)} from here. It's ${walkTime(d)}.`];
  const via = [WILLOW, ...VILLAGES].filter(U => U !== V && U !== T && Math.hypot(U.x - V.x, U.z - V.z) < d && vSegD2(U.x, U.z, V.x, V.z, T.x, T.z) < 70).sort((a, b) => Math.hypot(a.x - V.x, a.z - V.z) - Math.hypot(b.x - V.x, b.z - V.z))[0];
  if (via) parts.push(`You'll pass ${via.name} on the way.`); if (ROAD_PTS.some(R => R.some(([x, z]) => Math.hypot(x - T.x, z - T.z) < T.r + 30))) parts.push('Keep to the road and you can\'t miss it.');
  const mx = (V.x + T.x) / 2, mz = (V.z + T.z) / 2; if (riverDist(mx, mz) < 40) parts.push('You\'ll have to cross the river.');
  const camp = MON_CAMPS.find(c => vSegD2(c.x, c.z, V.x, V.z, T.x, T.z) < 60), lair = (typeof WILD_LAIRS !== 'undefined' ? WILD_LAIRS : []).find(c => vSegD2(c.x, c.z, V.x, V.z, T.x, T.z) < 50);
  if (camp) parts.push(`Careful though: there are ${camp.kind}s camped ${compass(camp.x - V.x, camp.z - V.z)} of the road. Don't go at night.`); else if (lair) parts.push('Watch yourself, a big beast has its lair near that way.');
  if (T.entry && /level|toll|dawn|night/i.test(String(T.rules || ''))) parts.push(`And mind their rules at the gate. ${T.rules[1] || T.rules[0]}`);
  return parts.join(' '); }
const IDK = { cheerful: ['Ha! No idea, I\'m afraid.', 'You\'ve got me there!', 'That\'s a new one on me!'], gruff: ['Don\'t know.', 'Not my business.', 'How would I know that?'], shy: ['I... I don\'t really know, sorry.', 'Um... I wouldn\'t know.', 'Sorry, I don\'t know about that.'],
  talkative: ['Oh, I wish I knew! Everyone asks me things, but that one, no.', 'Now that, I\'ve never heard a word about. Strange, isn\'t it?'], proud: ['That is beneath my concern.', 'I deal in what I know. That is not it.'], kind: ['I\'m sorry, dear, I don\'t know that.', 'I wish I could help you with that, I really do.'],
  greedy: ['Information costs, friend, and that one I don\'t even have.', 'No idea. And I\'d sell it if I had it.'], nervous: ['Why are you asking me that? I don\'t know anything!', 'I-I don\'t know. Please don\'t ask me things like that.'] };
function whoKnows(C, re, fallback) { const m = npcs.find(o => o !== ASKING && o.vid === C.V.id && o.dead <= 0 && !o.child && !/^your\b|mother|father|sister|brother|guardian/i.test(o.role || '') && re.test(o.role || '')); return m ? `Ask ${m.name}, the ${m.role}. ${C.V.name} is small, you'll find them.` : fallback; }
function placeIn(s) { return [WILLOW, ...VILLAGES].find(P => s.includes(P.name.toLowerCase().split(' ')[0])) || (/ruin/.test(s) && RUINS ? { name: 'the Hollow Bell ruins', x: RUINS.x, z: RUINS.z, r: 20 } : null) || (/sect/.test(s) && SECT ? { name: 'the sect', x: SECT.x, z: SECT.z, r: 30 } : null); }
var ASKING = null;
function answerQ(n, q) { ASKING = n; const C = npcCard(n), T = C.trait, s = q.toLowerCase(), rr = rel(n.name); n._asked ||= {};
  let unsure = false; const idk = () => { unsure = true; return pickNR(n, 'idk', IDK[T] || IDK.kind); }, fact = rr > -40 ? recall(n, q) : null, fr0 = folkRec(n);
  let topic = 'other', ans = null;
  const place = placeIn(s);
  if (rr <= -40) { topic = 'hostile'; ans = pickNR(n, 'hostile', ['I\'ve nothing to say to you.', 'Get away from me.', 'Ask someone else. Anyone else.', 'You\'ve got some nerve talking to me.', 'Leave, before I call the guards.']); }
  else if (place && /where|way|get to|how far|direction|road|find|go to|reach/.test(s)) { topic = 'dir:' + place.name; const known = C.far || Math.hypot(place.x - C.V.x, place.z - C.V.z) < 260 || VILLAGES.find(v => v.name === place.name)?.kingdom === C.V.kingdom;
    ans = known ? directions(C, place) : `${idk()} I've never been to ${place.name}. ${whoKnows(C, /trader|merchant|guard|hunter|caravan/i, 'A trader or a guard would know the roads better than me.')}`; }
  else if (/^(hi|hello|hey|good (morning|day|evening))\b/.test(s) || /how are you|how do you do/.test(s)) { topic = 'greet'; const fr = C.fr; ans = pickNR(n, 'greet', [`${oneOf(TRAITS[T]?.hi || ['Hello.'])}`, fr && fr.mood > .7 ? 'Doing well, thank you. Work\'s been good.' : fr && fr.mood < .35 ? 'Honestly? Tired. It\'s been a hard week.' : 'Can\'t complain. You?', 'Well enough, well enough.', 'Better now the sun\'s out.']); }
  else if (/your name|who are you/.test(s)) { topic = 'name'; ans = pickNR(n, 'name', [`I'm ${n.name}. I'm the ${n.role} here in ${C.V.name}.`, `${n.name}. ${n.role ? 'The ' + n.role + '.' : ''}`, `Name's ${n.name}. Born in ${C.V.name}, most like.`]); }
  else if (/weather|rain|season|cold|hot|snow/.test(s)) { topic = 'weather'; const se = calendar(L.day).season, w = !CLIM ? null : CLIM.snow > .3 ? 'snowing' : CLIM.rain > .3 ? 'raining' : CLIM.fog > .4 ? 'foggy' : CLIM.cloud > .6 ? 'grey and cloudy' : 'clear'; ans = pickNR(n, 'weather', [`It's ${se}. ${w ? 'Today it\'s ' + String(w).replace(/_/g, ' ') + '.' : ''} ${se === 'winter' ? 'Keep warm.' : se === 'summer' ? 'Drink plenty of water.' : 'Good working weather.'}`, `${se[0].toUpperCase() + se.slice(1)}, and ${C.J ? 'the ' + C.J[5] + ' feel it' : 'we all feel it'}.`, `My knees say rain soon. My knees are usually right.`]); }
  else if (C.J && (C.J[0].test(s) || new RegExp(C.J[1] + '|' + C.J[2].replace('_', ' ') + '|work|job|trade|price|sell|buy|' + C.J[5].split(' ').pop(), 'i').test(s))) { topic = 'trade'; const fr = C.fr, J = C.J, pr = folkPrice(fr, J);
    ans = pickNR(n, 'trade', [`${J[1][0].toUpperCase() + J[1].slice(1)}'s work is all I know, and I know it well. I'm ${skillWord(fr.sk)} by now. ${J[4][0].toUpperCase() + J[4].slice(1)} go for about ${pr} coins each, ${fr.stock ? `and I've ${fr.stock} on hand.` : 'but I\'m sold out.'}`,
      `The trick with ${J[1] === 'farmer' ? 'rice is the water: too much and the roots rot, too little and the grain stays empty' : J[1] === 'smith' ? 'iron is the heat: you work it orange, never white, or it goes brittle' : J[1] === 'hunter' ? 'hunting is the wind: always come at them with it in your face' : J[1] === 'herbalist' ? 'herbs is picking them at dawn, before the sun burns the spirit out of them' : J[1] === 'cook' ? 'a stew is patience. Nobody has patience any more' : 'this work is doing it every single day, rain or shine'}.`,
      `I sell most of it on market day, every third day. ${fr.sold ? `I've sold ${fr.sold} ${J[4]} so far.` : ''}`]); }
  else if (/farm|rice|crop|forge|iron|metal|sword|blade|armou?r|herb|hunt|meat|weav|cook|stew|smith|pill|alchem/.test(s)) { topic = 'othertrade'; const want = /farm|rice|crop/.test(s) ? /farm/i : /forge|iron|metal|smith|sword|blade|armou?r/.test(s) ? /smith|forge/i : /herb|pill|alchem/.test(s) ? /herb|healer|alchem/i : /hunt|meat/.test(s) ? /hunt/i : /cook|stew/.test(s) ? /cook|baker|inn/i : /weav|tailor|shepherd/i;
    ans = `${C.J ? `I'm a ${C.J[1]}, not that.` : 'That\'s not my trade.'} ${whoKnows(C, want, 'Nobody here does that. Try a bigger town.')}`; }
  else if (/who told you|where did you hear|who said/.test(s) && n._lastFact) { topic = 'who'; const f = n._lastFact; ans = f.from === 'you' ? 'You did!' : f.from === 'overheard' ? `I overheard ${f.who}. Go and ask them yourself.` : f.official ? `${f.from} read it out in the square. It came in a letter.` : pickNR(n, 'trace', [`${f.from} told me. Ask them where they got it.`, `It was ${f.from}. They hear everything.`, `${f.from}, I think. Or was it someone else? No, ${f.from}.`]); }
  else if (/news|rumou?r|gossip|heard|happen|going on/.test(s)) { topic = 'news'; const ev = LIFE.events.filter(e => e.vid === C.V.id).slice(-4), nw = (L.news || []).filter(N => N.from === C.V.id || (N.heard || []).includes(C.V.id)).slice(-2);
    ans = ev.length || nw.length ? pickNR(n, 'news', [...ev.map(e => `They say ${e.line.charAt(0).toLowerCase() + e.line.slice(1)} Don't quote me.`), ...nw.map(N => `I heard someone ${N.what}. Could be just talk.`)]) : pickNR(n, 'news', ['Quiet lately. Nothing worth repeating.', 'Nothing much. Same as always.', 'If anything happens here, you\'ll be the first to know. It won\'t.']); }
  else if (/monster|danger|beast|wolf|wolves|tiger|bear|lion|safe|bandit|goblin|orc|lair/.test(s)) { topic = 'danger'; const V = C.V, cs = MON_CAMPS.map(c => [c, Math.hypot(c.x - V.x, c.z - V.z)]).sort((a, b) => a[1] - b[1])[0], lr = (typeof WILD_LAIRS !== 'undefined' ? WILD_LAIRS : []).map(c => [c, Math.hypot(c.x - V.x, c.z - V.z)]).sort((a, b) => a[1] - b[1])[0];
    ans = [cs && cs[1] < (C.far ? 400 : 220) ? `There's a ${cs[0].kind} camp ${compass(cs[0].x - V.x, cs[0].z - V.z)} of here, ${walkTime(cs[1])}.` : '', lr && lr[1] < (C.far ? 400 : 200) ? `${C.far ? 'Hunters' : 'People'} say a great beast has its lair to the ${compass(lr[0].x - V.x, lr[0].z - V.z)}. ${C.far ? 'I\'ve seen its tracks myself.' : 'I\'ve never seen it, mind.'}` : ''].join(' ').trim() || 'It\'s safe enough round here, if you stay on the roads by day.'; }
  else if (/king|queen|ruler|politic|capital|kingdom|council|lord|throne/.test(s)) { topic = 'politics'; const deep = /secret|plot|cousin|succession|army|treaty|spy|heir|war/.test(s);
    ans = deep ? (C.far ? `${pickNR(n, 'rumor', ['There are whispers,', 'I\'ve heard talk,', 'Rumour has it,'])} but nothing I'd swear to. That's palace business. ${whoKnows(C, /captain|guard|noble|scholar/i, 'Someone in the capital might know.')}` : `${idk()} I'm just a ${n.role || 'villager'}. Palace business is for palace people.`)
      : pickNR(n, 'pol', [`We're ${C.K ? C.K.name.replace(/^the /, 'the ') : 'free folk'}. ${C.K ? C.K.ruler + ' rules us.' : ''}`, `${C.K ? C.K.ruler : 'The council'}? ${T === 'gruff' ? 'Takes our taxes, that\'s what I know.' : 'Fair enough, as rulers go.'}`, `The capital is ${VILLAGES.find(v => v.id === CAPITAL[C.V.kingdom])?.name || 'far from here'}. ${C.far ? 'I\'ve been, twice.' : 'Never been myself.'}`]); }
  else if (/cultivat|sect|realm|qi|immortal|spirit stone|technique|breakthrough|tribulation|dao/.test(s)) { topic = 'cult'; const high = /realm|tribulation|breakthrough|dao|immortal|technique/.test(s);
    ans = high && !/mage|scholar|elder|priest/i.test(n.role || '') ? `${idk()} That's cultivator business, far above a ${n.role || 'villager'} like me. ${whoKnows(C, /mage|scholar|priest|elder/i, 'Ask at the sect up in the hills, or at the guild.')}` : pickNR(n, 'cult', ['The sect on the mountain takes in disciples now and then. Most come back down disappointed.', 'Spirit stones? I\'ve seen one, once. Glows like a coal that never burns out.', 'They say cultivators live hundreds of years. Must get lonely.']); }
  else { topic = 'other:' + kwords(q).join(' ').slice(0, 30); ans = `${idk()} ${whoKnows(C, C.far ? /scholar|priest|elder|mage/i : /trader|merchant|elder|chief|reeve|guard/i, pickNR(n, 'redir', ['Maybe ask at the guild.', 'The elder might know.', 'Try someone who\'s travelled more than me.', 'Ask a merchant, they hear everything.', 'The guards know more than they let on.']))}`; }
  // what they picked up: overheard, told, or asked around
  if (fact && (unsure || topic.startsWith('other') || topic === 'news')) { ans = factLine(n, fact); n._lastFact = fact; topic = 'fact:' + fact.t.slice(0, 24); unsure = false; }
  else if (unsure && fr0.askFail && kwords(fr0.askFail).filter(w => kwords(q).includes(w)).length >= 2) { ans = pickNR(n, 'askfail', ['I asked everyone I know. Nobody here has a clue, sorry.', 'I asked around like I said. No one knew. Try the guild.', 'Nobody in the village knew. You\'ll need someone who has travelled.']); unsure = false; }
  else if (unsure && !fr0.askQ && rr > -10 && !n.guard) { fr0.askQ = { q, day: L.day }; ans += ' ' + pickNR(n, 'askaround', ['But I\'ll ask around for you. Come back tomorrow.', 'Let me ask the others tonight. Come and see me tomorrow.', 'I\'ll find out. Give me a day.', 'Someone here must know. I\'ll ask and tell you tomorrow.', 'Leave it with me. I\'ll ask my friends.']); folkSave(); }
  // asking the same thing over and over
  const k = n._asked[topic] = (n._asked[topic] || 0) + 1;
  if (k === 2 && topic !== 'greet') ans = pickNR(n, 'again', ['Like I said: ', 'As I told you, ', 'Again? ', 'I just said. ']) + ans;
  if (k >= 3) ans = pickNR(n, 'annoyed', T === 'kind' ? ['You\'ve asked me that three times, dear. Are you feeling all right?', 'I\'ve told you twice now. Is something wrong?'] : T === 'nervous' || T === 'gruff' ? ['Why do you keep asking me that?', 'Are you deaf, or a spy?', 'I already told you. Twice.'] : ['I already told you. Twice.', 'We\'re going round in circles here.', 'Write it down this time.']);
  return { ans, slow: topic.startsWith('dir') || topic === 'politics' ? 1.5 : 1 }; }
function askNPC(text) { if (!dialog || !text.trim()) return; const n = dialog.n, tell = isTell(text), { ans, slow } = tell ? { ans: tellNPC(n, text.trim()), slow: 1 } : answerQ(n, text); practice('persuasion', .2); if (tell) folkSave();
  dialog.nodes.push({ line: ans, slow, you: text, opts: [['Back', 0], ['Goodbye.']] }); dialog.i = dialog.nodes.length - 1; renderDialog(); }
// ---- what villagers know: facts they overhear, are told, or go and ask about (Samba, 2026-12-18) ----
const STOPW = new Set('that this what with from have there their they them were your about know does dont where when which would could should into over just like been said told some will than then also very much here the and for you who how why any was are has did its not but can our out his her him she get got say anything something someone people tell heard hear really'.split(' '));
function kwords(t) { return [...new Set(String(t).toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOPW.has(w)).map(w => w.length > 4 ? w.replace(/(ing|den|ed|es|s)$/, '') : w))]; }
function learnFact(n, t, from, extra) { if (!n || n.child || n.dead > 0) return false; const r = folkRec(n), w = kwords(t); r.facts ||= []; if (w.length < 2 || r.facts.some(f => f.t === t)) return false;
  r.facts.push({ t, w, from, d: L ? L.day : 0, ...(extra || {}) }); if (r.facts.length > 24) r.facts.shift(); return true; }
function recall(n, q) { const r = folkRec(n), qw = kwords(q); if (!r.facts || !qw.length) return null; let best = null, bs = 0;
  for (const f of r.facts) { const sc = f.w.filter(w => qw.includes(w)).length; if (sc > bs || (sc === bs && best && f.d > best.d)) { bs = sc; best = f; } }
  return bs >= 2 || (bs >= 1 && qw.length <= 3) ? best : null; }
function factLine(n, f) { const t = f.t.replace(/[\s.!]*$/, '') + (/[?]$/.test(f.t) ? '' : '.');
  if (f.from === 'you') return pickNR(n, 'fyou', [`You told me yourself, remember? "${t}"`, `Didn't you tell me that? "${t}"`, `Only what you told me: "${t}"`]);
  if (f.from === 'overheard') return pickNR(n, 'fover', [`I overheard ${f.who} talking about that. "${t}" Don't tell them I was listening.`, `Funny you ask. I caught ${f.who} saying: "${t}"`, `I only overheard it, mind. Something like: "${t}"`, `I heard ${f.who} whispering about it: "${t}"`, `Well... I wasn't meant to hear, but ${f.who} said: "${t}"`]);
  if (f.asked) return pickNR(n, 'fask', [`I asked ${f.from} for you. They said: "${t}"`, `I went round and asked. ${f.from} says: "${t}"`, `I found out! ${f.from} told me: "${t}"`, `${f.from} knew. Their words: "${t}"`, `I kept my promise and asked ${f.from}: "${t}"`]);
  return pickNR(n, 'ftold', [`${f.from} told me: "${t}"`, `I heard it from ${f.from}: "${t}" Could be true.`, `According to ${f.from}: "${t}"`, `${f.from} was saying: "${t}" I believe them.`, `Word is, from ${f.from}: "${t}"`]); }
// the player tells a villager something: they keep it and pass it on
function tellNPC(n, text) { const r = folkRec(n), T = r.trait, rr = rel(n.name), had = recall(n, text);
  if (rr < -20) return pickNR(n, 'nobelieve', ['Why would I believe anything you say?', 'Hmph. Lies, probably.', 'Tell it to someone who trusts you.', 'I\'ll believe that when I see it.', 'Save your breath.']);
  if (had && had.w.filter(w => kwords(text).includes(w)).length >= Math.max(2, kwords(text).length - 1)) return had.from === 'you' ? pickNR(n, 'knowyou', ['You told me that already.', 'Yes, yes, I remember.', 'I know, you said.', 'You mentioned it before.', 'I haven\'t forgotten.']) : `I know. ${had.from === 'overheard' ? 'I overheard ' + had.who + ' talking about it.' : had.from + ' told me already.'}`;
  learnFact(n, text, 'you'); addRel(n.name, 1); practice('persuasion', .4);
  return pickNR(n, 'learn', T === 'gruff' || T === 'nervous' ? ['Hm. If you say so. I\'ll keep it in mind.', 'Is that so? We\'ll see.', 'Huh. Didn\'t know that.', 'Really? ...Fine, I\'ll remember it.', 'You\'re sure? All right.'] : T === 'talkative' ? ['No! Really? Wait till I tell everyone!', 'Ooh, I didn\'t know that! Thank you!', 'Now that\'s news. My friends will want to hear this.', 'Really? Ha! I\'m telling the others tonight.', 'Is that so! I love hearing new things.']
    : ['I didn\'t know that. Thank you, I\'ll remember.', 'Is that so? Good to know.', 'Oh! I\'ll keep that in mind.', 'Huh. You learn something every day.', 'Thank you for telling me.']); }
const isTell = t => { t = t.trim(); return !/\?\s*$/.test(t) && !/^(who|what|where|when|why|how|which|is|are|am|do|does|did|can|could|will|would|should|have|has|tell me|hi|hello|hey|good|bye|goodbye|thanks|thank)\b/i.test(t) && kwords(t).length >= 2; };
// a villager who promised to ask around does it the next day, and friends share what they know
function knowDay(n) { const r = folkRec(n);
  if (r.askQ && L.day > r.askQ.day) { const q = r.askQ.q; delete r.askQ; let got = null;
    for (const o of npcs) { if (o === n || o.vid !== n.vid || o.child || o.dead > 0) continue; const f = recall(o, q); if (f) { got = [o.name, f.t]; break; } }
    if (!got) { const P = placeIn(q.toLowerCase()); if (P) { const o = npcs.find(o => o.vid === n.vid && o !== n && !o.child && o.dead <= 0 && npcCard(o).far); if (o) got = [o.name, directions(npcCard(o), P)]; } }
    if (!got && /realm|cultivat|sect|qi|breakthrough|technique/i.test(q)) { const o = npcs.find(o => o.vid === n.vid && /mage|scholar|priest|elder/i.test(o.role || '') && o !== n); if (o) got = [o.name, `${oneOf(['Each realm is a wall. You break it with qi, patience and a good teacher, never alone.', 'The sect masters say the next realm comes when your foundation is full and your heart is calm.', 'Pills help, but only meditation at a strong spot opens the next realm.'])}`]; }
    if (got) learnFact(n, got[1], got[0], { asked: 1, q }); else r.askFail = q; }
  if (n.pal && r.facts && r.facts.length && Math.random() < .35) { const f = oneOf(r.facts.slice(-6)), h = (f.hops || 0) + 1; learnFact(n.pal, f.dist && h >= 2 ? f.dist[Math.min(h - 2, f.dist.length - 1)] : f.t, n.name, { hops: h, dist: f.dist }); } }
// ================= LETTERS, COURIERS, ANNOUNCEMENTS, TAVERNS, STORYTELLERS (Samba, 2026-12-18) =================
// Letters are real things carried across the map by riders, runners and birds. They take time (distance, weather, season, night),
// can be bought, robbed or shot down and read; when a public one reaches a village, the chief rings the bell, the village gathers
// and the chief reads it aloud. Everyone learns the official words; then it gets retold, and twisted, from friend to friend.
const NEWS = { letters: [], seq: 0, nextT: 0, ann: null, tellers: [], taverns: [], posted: {} };
const absH = () => L ? L.day * 24 + L.hour : 0;
const RIDER_MPH = 95, CARRIER = { rider: { k: 1, name: 'royal rider', loyal: .8 }, runner: { k: 1.5, name: 'beastkin runner', loyal: .97 }, bird: { k: 2.4, name: 'carrier bird', loyal: 1 }, foot: { k: .45, name: 'village runner', loyal: .5 } };
function travelMul(kind) { let m = 1; if (CLIM) { if (CLIM.storm > .5) m *= kind === 'bird' ? 99 : 2; else if (CLIM.snow > .4) m *= 1.5; else if (CLIM.rain > .5) m *= 1.25; if (CLIM.fog > .5) m *= 1.3; }
  if (calendar(L.day).season === 'winter') m *= 1.5; return m; }
const SEALS = { wax: 'a plain wax seal', signet: 'the royal signet in red wax', sect: 'the sect\'s jade emblem', binding: 'a glowing spirit binding' };
function chiefOf(V) { return npcs.find(n => n.vid === V.id && n.info && n.info.chief && n.dead <= 0) || npcs.find(n => n.vid === V.id && /chief|reeve|elder|warden|speaker/i.test(n.role || '') && n.dead <= 0); }
const vOf = id => VILLAGES.find(v => v.id === id) || (id === 'willowmere' ? WILLOW : null);
// what the crown writes, and how villagers twist it as it is retold
function royalLetter(V) { const K = KINGDOMS[V.kingdom] || KINGDOMS.varendell, cap = vOf(CAPITAL[V.kingdom]) || V, se = calendar(L.day).season, camp = MON_CAMPS.map(c => [c, Math.hypot(c.x - V.x, c.z - V.z)]).sort((a, b) => a[1] - b[1])[0];
  const opts = [
    { kind: 'tax', text: `By order of ${K.ruler}: the harvest tax rises from one tenth to one eighth, due by the next market day. Any household that does not pay loses its grazing rights.`, act: 'pay the new tax', dist: ['They\'re doubling the tax!', 'The crown is taking half of everything we grow.', 'They say the king will seize the fields of anyone who can\'t pay.'] },
    camp && camp[1] < 260 ? { kind: 'warning', text: `A warning from ${cap.name}: a ${camp[0].kind} camp stands ${compass(camp[0].x - V.x, camp[0].z - V.z)} of ${V.name}. Keep children inside after dark. The crown pays 40 coins to whoever clears it.`, act: 'stay inside after dark', dist: [`There's a whole army of ${camp[0].kind}s out there.`, `The ${camp[0].kind}s are coming for the children, I swear it.`, `They say a hundred ${camp[0].kind}s burned a village already.`] } : null,
    { kind: 'festival', text: `The ${se} Lantern Festival will be held in ${cap.name} in five days. Every village is to send two dancers and a cart of food. All are welcome.`, act: 'prepare dancers and food', dist: ['The king himself is coming to the festival!', 'They say there\'ll be free wine for a week.', 'I heard the prince is choosing a bride at the festival.'] },
    { kind: 'recruit', text: `${K.ruler} seeks ten strong young people for the road guard. Pay is 3 coins a day and a meal. Volunteers report to the captain at ${cap.name} before the month ends.`, act: 'volunteer if able', dist: ['The king is taking our young people for a war!', 'They\'re conscripting every boy over twelve.', 'I heard there\'s a war coming from the east.'] },
    { kind: 'edict', text: `A new law from ${cap.name}: no one may cut living trees within fifty paces of the king's road. Offenders pay 10 coins.`, act: 'leave the roadside trees', dist: ['You can\'t even pick up firewood now, they say.', 'Touch a tree and they hang you, I heard.', 'The king owns every tree now.'] }];
  const good = (L.news || []).filter(N => N.amt > 0).slice(-1)[0];
  if (good && Math.random() < .35) opts.push({ kind: 'praise', text: `${K.ruler} thanks the ${RACES[L.race].name.toLowerCase()} traveller ${L.name}, who ${good.what}. Let every village know their name.`, act: 'honour the traveller', dist: [`They say ${L.name} saved the whole kingdom!`, `${L.name}? The one who killed a dragon with bare hands?`, `I heard ${L.name} is the king's secret child.`] });
  return { ...oneOf(opts.filter(Boolean)), from: K.ruler, fromV: cap.id, seal: 'signet', cipher: 0 }; }
function sendLetter(o) { const A = vOf(o.fromV) || WILLOW, B = vOf(o.to) || WILLOW, d = Math.hypot(B.x - A.x, B.z - A.z), C = CARRIER[o.carrier] || CARRIER.rider;
  const Lt = { id: ++NEWS.seq, ...o, x0: A.x, z0: A.z, x1: B.x, z1: B.z, d, u: 0, status: 'transit', t0: absH(), eta: absH() + d / (RIDER_MPH * C.k) * travelMul(o.carrier), seal0: o.seal, sealOk: true, loyal: C.loyal * (.7 + Math.random() * .3) };
  NEWS.letters.push(Lt); return Lt; }
function letterArrive(Lt) { const V = vOf(Lt.to); Lt.status = 'delivered'; if (Lt.g) { scene.remove(Lt.g); Lt.g = null; }
  if (!V) return; const ch = chiefOf(V), pub = ['tax', 'warning', 'festival', 'recruit', 'edict', 'praise'].includes(Lt.kind);
  if (Lt.byPlayer && Lt.toName) { const n = npcs.find(x => x.name === Lt.toName); if (n) { learnFact(n, Lt.text, L.name, { letter: 1 }); addRel(n.name, 3); } LIFE.events.push({ vid: V.id, line: `${Lt.toName} got a letter from ${L.name}.` }); return; }
  if (!pub) { if (ch) learnFact(ch, Lt.text, Lt.from, { letter: 1 }); return; }
  (NEWS.posted[V.id] ||= []).push({ day: L.day, text: Lt.text, from: Lt.from, kind: Lt.kind, tampered: !Lt.sealOk }); if (NEWS.posted[V.id].length > 6) NEWS.posted[V.id].shift();
  for (const n of npcs) if (n.vid === V.id && !n.child && n.dead <= 0) learnFact(n, Lt.text, ch ? ch.name : 'the chief', { official: 1, dist: Lt.dist, hops: 0 });
  LIFE.events.push({ vid: V.id, line: `A letter from ${Lt.from} was read out in the square: ${Lt.act ? 'everyone must ' + Lt.act : 'news from the capital'}.`, big: 1 });
  if (ch && !NEWS.ann) NEWS.ann = { V, ch, Lt, t: 0, i: 0, lines: [`People of ${V.name}! Gather round! A letter has come from ${Lt.from}.`, Lt.sealOk ? `The seal is ${SEALS[Lt.seal] || 'intact'}, unbroken.` : 'Its seal was broken on the road. Someone has read this before me. Remember that.', ...Lt.text.match(/[^.!?]+[.!?]+/g).map(s => s.trim()), Lt.act ? `So: we must ${Lt.act}. Questions, come to me. Back to your work.` : 'That is all. Back to your work.'] }; }
// --- the travelling storytellers: walk a ring of villages, stay two days, tell stories at the tavern every evening
const TELLER_NAMES = [['Wenlo the Teller', 0, 'varendell'], ['Old Pell of the Long Road', 0, 'varendell'], ['Sefa Lutehand', 1, 'accord']];
function tellerRoute(k) { const vs = VILLAGES.filter(v => k === 'accord' ? ['accord', 'stonebridge', 'ferncross', 'thornfield'].includes(v.id) : v.kingdom === k && v.r > 20).map(v => v.id); if (k === 'varendell') vs.push('willowmere'); return vs; }
function tellerAt(T, day) { const n = T.route.length, cyc = Math.floor((day + T.off) / 3), i = ((cyc % n) + n) % n, ph = ((day + T.off) % 3 + 3) % 3; return { V: vOf(T.route[i]), next: vOf(T.route[(i + 1) % n]), travel: ph === 2 }; }
function exaggerate(w) { return w.replace(/\b(a|an|one) (wolf|goblin|bandit|beast|bear|tiger|lion)\b/i, (_, a, b) => `a pack of ${oneOf(['twenty', 'fifty', 'a hundred'])} ${b}s`).replace(/camp chief|chief/i, 'king').replace(/helped/i, 'saved').replace(/killed/i, oneOf(['slew', 'tore apart', 'cut down'])) + oneOf([', with one blow', ', bare-handed', ', at midnight in a storm', ', while wounded', '']); }
function story(T, V) { const types = [], cs = MON_CAMPS.slice().sort((a, b) => Math.hypot(a.x - V.x, a.z - V.z) - Math.hypot(b.x - V.x, b.z - V.z)), lr = (typeof WILD_LAIRS !== 'undefined' ? WILD_LAIRS : []).slice().sort((a, b) => Math.hypot(a.x - V.x, a.z - V.z) - Math.hypot(b.x - V.x, b.z - V.z));
  const off = () => (Math.random() - .5) * 70, mine = (L.news || []).filter(N => N.amt > 0);
  if (lr[0]) types.push(() => { const l = lr[0], x = l.x + off(), z = l.z + off(); return { title: 'The beast of the ' + compass(l.x - V.x, l.z - V.z) + 'ern hills', text: `Hear this! ${compass(l.x - V.x, l.z - V.z)} of here, ${walkTime(Math.hypot(l.x - V.x, l.z - V.z))}, lives a ${['', '', 'strange', 'glowing-eyed', 'monstrous', 'crowned'][l.tier] || 'great'} ${l.kind} as big as a barn. Three hunters went in. One came back, and he never spoke again.`, mark: { x, z, tx: l.x, tz: l.z, name: 'Beast lair?' } }; });
  if (cs[0]) types.push(() => { const c = cs[0], x = c.x + off(), z = c.z + off(); return { title: `The ${c.kind}s of the old road`, text: `Out ${compass(c.x - V.x, c.z - V.z)}, a ${c.kind} camp grows fat on stolen sheep. Their chief wears a crown of bones. Whoever brings him down will drink free in every tavern from here to the capital!`, mark: { x, z, tx: c.x, tz: c.z, name: `${c.kind} camp?` } }; });
  if (typeof RUINS !== 'undefined' && RUINS) types.push(() => ({ title: 'The bell that rings by itself', text: 'In the Hollow Bell ruins the old bell still rings at midnight, though it has no rope. Those who sit beneath it dream of techniques no living master knows.', mark: { x: RUINS.x + off(), z: RUINS.z + off(), tx: RUINS.x, tz: RUINS.z, name: 'Hollow Bell ruins?' } }));
  types.push(() => ({ title: 'The miller\'s daughter and the river guard', text: 'A miller\'s daughter loved a river guard her father hated. Every night she floated a lantern down the river for him. The night the flood came, he followed the lanterns upstream and carried the whole family out. The miller gave them his mill as a wedding gift.' }));
  types.push(() => ({ title: 'The Battle of the Red Ford', text: 'Forty winters ago the demon host crossed the Red Ford. The old king held it for three days with two hundred spears. The river ran red, and that is why the Ember Wastes stop where they stop.' }));
  types.push(() => ({ title: 'The winter that ate a village', text: 'Up north a village ignored the crows when they flew south early. Snow came to the rooftops in a night. Listen to the birds, friends. They know before we do.' }));
  if (mine.length) types.push(() => { const N = oneOf(mine); return { title: `The legend of ${L.name}`, text: `Now, the tale everyone asks for: ${L.name}, a ${RACES[L.race].name.toLowerCase()} from ${L.fate && L.fate.village || 'a small village'}, ${exaggerate(N.what)}. I saw it with my own eyes! Well. My cousin did.`, mine: 1 }; });
  return oneOf(types)(); }
function hearStory(T, V) { const S = story(T, V); T.told = (T.told || 0) + 1; L.stories ||= []; if (!L.stories.some(s => s.title === S.title)) L.stories.push({ title: S.title, day: L.day });
  VOICE.say(T.n || { name: T.name, female: T.f }, S.text, 1, true, .95); subtitle(T.name, S.text, 1);
  if (S.mark && !(L.rumours || []).some(r => r.name === S.mark.name)) { (L.rumours ||= []).push({ ...S.mark, day: L.day }); rumourMark(S.mark); toast(`New rumour on your map: ${S.mark.name} (the storyteller may be off by a fair walk).`); }
  if (S.mine) toast('You hear your own legend. It has grown a lot in the telling.');
  for (const n of npcs) if (n.vid === V.id && !n.child && n.dead <= 0 && Math.random() < .5) learnFact(n, S.text.split('. ')[0] + '.', T.name, { hops: 1 });
  practice('listening', .5); return S; }
function rumourMark(m) { const sp = skyLabel('? ' + m.name, '#e8c8ff', 420); m.sp = sp; SKY_MARKS.push({ x: m.x, z: m.z, beam: skyBeam(m.x, m.z, .25, 40, 0xc8a0ff, .15), sp, y: 26, near: 8, far: 600, rumour: m }); }
// --- taverns: one per village, on the square's edge
const TAVERN_NAMES = ['The Tipsy Crane', 'The Copper Kettle', 'The Sleeping Ox', 'The Lantern and Lute', 'The Red Boar', 'The Willow Cup', 'The Three Moons', 'The Iron Pot', 'The Laughing Heron', 'The Golden Millstone', 'The Wandering Goose', 'The Ember Hearth'];
function tavernMesh(x, z, y, ang, name) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ang; scene.add(g);
  const wall = std({ color: 0xcdb890, roughness: .95 }), timber = std({ color: 0x4a2e1a, roughness: .85 }), tile = std({ color: 0x9a4a32, roughness: .8 }), stone = std({ color: 0x8a8278, roughness: 1 });
  mesh(new THREE.BoxGeometry(8.4, .5, 6.4), stone, 0, .25, 0, g); mesh(new THREE.BoxGeometry(8, 3.4, 6), wall, 0, 2.2, 0, g);
  for (const sx of [-4, -1.3, 1.3, 4]) for (const sz of [-3, 3]) mesh(new THREE.BoxGeometry(.22, 3.5, .22), timber, sx, 2.2, sz, g);
  for (const sz of [-3, 3]) mesh(new THREE.BoxGeometry(8.2, .2, .22), timber, 0, 3.85, sz, g);
  for (const s of [-1, 1]) { const r = mesh(new THREE.BoxGeometry(9.2, .14, 4), tile, 0, 4.9, s * 1.75, g); r.rotation.x = s * .55; }
  const gab = new THREE.Shape([new THREE.Vector2(-3.05, 0), new THREE.Vector2(3.05, 0), new THREE.Vector2(0, 1.75)]); for (const s of [-1, 1]) { const m = mesh(new THREE.ShapeGeometry(gab), wall, s * 4, 3.9, 0, g); m.rotation.y = Math.PI / 2; m.material.side = THREE.DoubleSide; }
  mesh(new THREE.BoxGeometry(1, 2.1, 1.4), stone, 3, 5, -1.2, g); // chimney
  const door = mesh(new THREE.BoxGeometry(1.4, 2.3, .1), timber, 0, 1.65, 3.04, g); for (const sx of [-2.5, 2.5]) { const w = mesh(new THREE.BoxGeometry(1.3, .9, .08), new THREE.MeshStandardMaterial({ color: 0xffc070, emissive: 0xc07020, emissiveIntensity: .6 }), sx, 2.2, 3.03, g); }
  // hanging sign: an arm out from the wall with a painted board
  mesh(new THREE.BoxGeometry(.08, .08, 1.4), timber, 1.4, 3.3, 3.7, g); const tex = signTex(256, 160, (c, W, H) => { c.fillStyle = '#5a3a1e'; c.fillRect(0, 0, W, H); c.strokeStyle = '#2a1a0a'; c.lineWidth = 8; c.strokeRect(4, 4, W - 8, H - 8);
    c.fillStyle = '#e8c070'; c.beginPath(); c.moveTo(98, 40); c.lineTo(150, 40); c.lineTo(146, 112); c.lineTo(102, 112); c.closePath(); c.fill(); c.strokeStyle = '#e8c070'; c.lineWidth = 9; c.beginPath(); c.arc(155, 74, 18, -1.3, 1.3); c.stroke(); c.fillStyle = '#fff4d8'; c.fillRect(98, 40, 52, 10);
    c.font = 'bold 22px Georgia'; c.fillStyle = '#f4e0b0'; c.textAlign = 'center'; c.fillText(name.replace(/^The /, ''), W / 2, 145); });
  const sg = mesh(new THREE.BoxGeometry(1.3, .85, .05), new THREE.MeshStandardMaterial({ map: tex }), 1.4, 2.85, 4.25, g); sg.rotation.y = Math.PI / 2; for (const sy of [3.15]) mesh(new THREE.BoxGeometry(.02, .3, .02), timber, 1.4, sy, 4.25, g);
  const nb = signTex(512, 96, (c, W, H) => { c.fillStyle = '#3a2210'; c.fillRect(0, 0, W, H); c.font = 'bold 54px Georgia'; c.fillStyle = '#f0d090'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(name, W / 2, H / 2 + 2); }); mesh(new THREE.BoxGeometry(2.4, .46, .06), new THREE.MeshStandardMaterial({ map: nb }), 0, 3.2, 3.2, g);
  const lamp = mesh(new THREE.SphereGeometry(.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd080 }), -2.4, 3.1, 3.3, g, false);
  // bench, barrels, trough and hitching post outside
  mesh(new THREE.BoxGeometry(2.2, .1, .45), timber, -2.6, .55, 3.7, g); for (const sx of [-3.5, -1.7]) mesh(new THREE.BoxGeometry(.1, .5, .4), timber, sx, .3, 3.7, g);
  for (const [bx, bz] of [[3.4, 3.6], [3.9, 3.3]]) mesh(new THREE.CylinderGeometry(.35, .35, .8, 12), timber, bx, .45, bz, g);
  mesh(new THREE.BoxGeometry(1.8, .5, .6), timber, -4.6, .3, 2, g); mesh(new THREE.BoxGeometry(1.7, .05, .5), std({ color: 0x3a5a7a, roughness: .1 }), -4.6, .52, 2, g, false);
  for (const sx of [5, 6.6]) mesh(new THREE.CylinderGeometry(.07, .07, 1.1, 6), timber, sx, .55, 3.2, g); mesh(new THREE.CylinderGeometry(.05, .05, 1.7, 6), timber, 5.8, 1, 3.2, g).rotation.z = Math.PI / 2;
  g.traverse(o => { if (o.isMesh) o.receiveShadow = true; }); g.updateMatrixWorld(true); return { g, lamp, door: new THREE.Vector3(0, 0, 3.9).applyMatrix4(g.matrixWorld) }; }
function buildTaverns() { let k = 0;
  for (const V of [WILLOW, ...VILLAGES]) { if (!V || V.r < 18 || ['ashmane', 'deepforge', 'cloudstep'].includes(V.id)) continue; let at = null;
    for (let i = 0; i < 140 && !at; i++) { const a = fhash(V.id + 'tav') * 6.28 + i * .53, r = (V.sq || 12) + 6 + (i % 10) * 3, x = V.x + Math.cos(a) * r, z = V.z + Math.sin(a) * r, y = groundY(x, z); let ok = true;
      for (let dx = -5.5; dx <= 5.5 && ok; dx += 1.1) for (let dz = -4.5; dz <= 5.5 && ok; dz += 1.1) { const ca = Math.cos(a), sa = Math.sin(a); if (blocked(x + dx, z + dz, .2, y) || Math.abs(groundY(x + dx, z + dz) - y) > 1.2) ok = false; }
      if (ok) at = [x, z, y, Math.atan2(V.x - x, V.z - z)]; }
    if (!at) continue; const [x, z, y, ang] = at, name = TAVERN_NAMES[k++ % TAVERN_NAMES.length], M = tavernMesh(x, z, y, ang, name);
    const cs = Math.cos(ang), sn = Math.sin(ang); addCol(x, z, Math.abs(8 * cs) + Math.abs(6 * sn), Math.abs(8 * sn) + Math.abs(6 * cs), y + 4.5);
    const T = { V, name, x, z, M, keeper: oneOf(['Mother Tama', 'Big Orrin', 'Hessa', 'Dunlo', 'Widow Prue', 'Red Garet']) + '', kRel: 0 }; NEWS.taverns.push(T);
    hint(M.door, 2.6, () => `E: ${name} (tavern)`, () => openTavern(T)); }
  NEWS.tellers = TELLER_NAMES.map(([name, f, kd], i) => ({ name, f, route: tellerRoute(kd), off: i * 7, n: null })).filter(T => T.route.length > 1); }
function tavernOf(V) { return NEWS.taverns.find(t => t.V === V); }
function tellerIn(V) { return NEWS.tellers.find(T => { const A = tellerAt(T, L.day); return !A.travel && A.V === V; }); }
function gossipFor(V, n = 1) { const pool = []; for (const x of npcs) { if (x.vid !== V.id || x.dead > 0) continue; const r = FOLK && FOLK.p[folkKey(x)]; if (r && r.facts) for (const f of r.facts) pool.push(`${x.name} ${f.from === 'overheard' ? 'swears they overheard' : 'has been saying'}: "${f.t}"`); }
  for (const e of LIFE.events.filter(e => e.vid === V.id).slice(-6)) pool.push(e.line); for (const N of (L.news || []).slice(-4)) pool.push(`A traveller says someone ${N.what}.`);
  for (const C of CARAVANS.slice(0, 3)) pool.push(`${C.name} came through with ${C.cargo[0]}, heading for ${C.to.name}.`);
  const out = []; while (out.length < n && pool.length) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]); return out.length ? out : ['Quiet week. Nothing worth a coin.']; }
function openTavern(T) { const V = T.V, tl = tellerIn(V), night = L.hour >= 17 || L.hour < 1, posted = NEWS.posted[V.id] || [], held = (L.letters || []).filter(l => !l.done);
  openPanel(T.name, () => ({ head: `<div class="small">Smoke from the hearth, a long counter, benches full of farmers, a stuffed boar's head over the fire and a notice board by the door. ${T.keeper} keeps the place. You have ${L.coins} coins.${tl ? ` <b>${tl.name}</b>, a travelling storyteller, is ${night ? 'holding the room by the fire tonight' : 'here until tomorrow; stories start at dusk'}.` : ' No storyteller is in town.'}</div>`, rows: [
    { label: 'Buy a drink and chat with the keeper', sub: '2 coins · a bit of gossip, and the keeper remembers good customers', btn: 'Drink', off: L.coins < 2, act: () => { L.coins -= 2; T.kRel += 2; L.energy = Math.min(100, (L.energy || 0) + 4); const g = gossipFor(V)[0]; toast(`${T.keeper}: "${g}"`); VOICE.say({ name: T.keeper }, g, .9, true); } },
    { label: 'Buy a round for the whole room', sub: '12 coins · tongues loosen; drunk patrons say things they shouldn\'t · locals warm to you', btn: 'Round', off: L.coins < 12, act: () => { L.coins -= 12; T.kRel += 5; for (const n of npcs.filter(n => n.vid === V.id && n.dead <= 0).slice(0, 12)) addRel(n.name, 2); const gs = gossipFor(V, 3); toast('Cheers go up. ' + gs.map(s => `"${s}"`).join(' · ')); deed(1, `bought a round at ${T.name}`, V); } },
    { label: 'Ask the keeper about travellers and prices', sub: T.kRel >= 10 ? 'free for a regular' : '3 coins', btn: 'Ask', off: T.kRel < 10 && L.coins < 3, act: () => { if (T.kRel < 10) L.coins -= 3; const tr = CARAVANS.filter(C => Math.hypot(C.g.position.x - V.x, C.g.position.z - V.z) < 150).map(C => C.name), it = ['spirit_rice', 'meat', 'iron', 'herb'].filter(k => ITEMS[k]).map(k => `${ITEMS[k].name} ${Math.round(ITEMS[k].price * priceMul())}`);
      toast(`${T.keeper}: "${tr.length ? tr.join(' and ') + ' passed through lately.' : 'No traders this week.'} ${tl ? tl.name + ' is in town.' : ''} Prices here: ${it.join(', ')} coins."`); } },
    { label: 'Read the notice board', sub: posted.length ? `${posted.length} notice${posted.length > 1 ? 's' : ''} pinned` : 'only old, faded notices', btn: 'Read', act: () => { toast(posted.length ? posted.slice(-3).map(p => `[${p.from}${p.tampered ? ', seal was broken' : ''}] ${p.text}`).join('  ·  ') : 'A lost goat, a wedding last spring, a faded warning about wolves.'); } },
    ...(tl ? [{ label: `Listen to ${tl.name}`, sub: night ? '3 coins in the hat · monster, hero, war, love and ghost stories, and sometimes yours' : 'stories only at dusk', btn: 'Listen', off: !night || L.coins < 3, act: () => { L.coins -= 3; const S = hearStory(tl, V); toast(`"${S.title}"`); } },
      { label: `Tell ${tl.name} your own story`, sub: 'they carry it to the next village (bigger each time)', btn: 'Tell', off: !(L.news || []).some(N => N.amt > 0), act: () => { const N = (L.news || []).filter(N => N.amt > 0).slice(-1)[0], nx = tellerAt(tl, L.day).next; if (nx) { L.news.push({ amt: Math.max(2, N.amt), from: nx.id, what: exaggerate(N.what), day: L.day }); L.fame = (L.fame || 0) + 2; } toast(`${tl.name}: "Oh, that's a good one. ${nx ? nx.name + ' will hear it, I promise. With a few improvements.' : ''}"`); } }] : []),
    { label: 'Look at the bounty board', sub: 'contracts: hunts, escorts, letters to carry, missing people, and wanted posters', btn: 'Look', act: () => openBounties(V) },
    { label: 'Write a letter', sub: 'to anyone you know, carried by a runner, a rider or your own bird', btn: 'Write', act: () => letterDesk(V) },
    ...(held.length ? [{ label: `Your letters (${held.length})`, sub: 'letters you took from couriers', btn: 'Open', act: () => openLetters() }] : []),
    { label: 'Rent a bed upstairs', sub: '5 coins · sleep until morning', btn: 'Sleep', off: L.coins < 5, act: () => { L.coins -= 5; closePanel(); sleep(); } }] })); }
// --- writing your own letters
function letterDesk(V) { closePanel(); const box = document.createElement('div'); box.id = 'letterBox'; const known = Object.keys(L.rel || {}).filter(nm => npcs.some(n => n.name === nm && n.dead <= 0)).slice(0, 30);
  const chiefs = [WILLOW, ...VILLAGES].map(v => v && chiefOf(v)).filter(Boolean).map(n => n.name), who = [...new Set([...chiefs, ...known])];
  box.innerHTML = `<div class="lbIn"><b>Write a letter</b><select id="lbTo">${who.map(n => { const x = npcs.find(q => q.name === n), vv = x && vOf(x.vid); return `<option>${esc(n)}${vv ? ' (' + esc(vv.name) + ')' : ''}</option>`; }).join('')}</select><textarea id="lbTx" rows="4" placeholder="What do you want to tell them?"></textarea><select id="lbBy"><option value="foot">Village runner (2 coins, slow, may be read)</option><option value="rider">Royal rider (8 coins + distance, fast, reliable)</option>${(L.inv || {}).carrier_bird ? '<option value="bird">Your carrier bird (free, fastest, grounded in storms)</option>' : ''}</select><div style="display:flex;gap:6px"><button id="lbSend">Seal and send</button><button id="lbBird">${(L.inv || {}).carrier_bird ? 'Bird ready' : 'Buy a carrier bird (40)'}</button><button id="lbX">Cancel</button></div></div>`;
  document.body.appendChild(box); const q = id => box.querySelector('#' + id); box.querySelectorAll('textarea,select').forEach(e => e.addEventListener('keydown', ev => ev.stopPropagation()));
  q('lbX').onclick = () => box.remove(); q('lbBird').onclick = () => { if ((L.inv || {}).carrier_bird || L.coins < 40) return; L.coins -= 40; give('carrier_bird', 1, true); box.remove(); letterDesk(V); };
  q('lbSend').onclick = () => { const to = q('lbTo').value.replace(/ \(.*\)$/, ''), tx = q('lbTx').value.trim(), by = q('lbBy').value, n = npcs.find(x => x.name === to); if (!tx || !n) return; const B = vOf(n.vid) || WILLOW, d = Math.hypot(B.x - V.x, B.z - V.z), cost = by === 'rider' ? 8 + Math.round(d / 60) : by === 'foot' ? 2 : 0;
    if (L.coins < cost) { toast(`That costs ${cost} coins.`); return; } L.coins -= cost; const Lt = sendLetter({ kind: 'personal', text: tx, from: L.name, fromV: V.id, to: B.id, toName: to, carrier: by, seal: 'wax', cipher: 0, byPlayer: 1 });
    box.remove(); toast(`Sealed and sent with a ${CARRIER[by].name}. ${to} should have it in about ${Math.max(1, Math.round(Lt.eta - absH()))} hours.`); save(); }; }
// --- stopping couriers: bribe, rob, or bring down a bird
function courierPanel(Lt) { const C = CARRIER[Lt.carrier], bribe = 10 + Math.round(Lt.d / 25);
  openPanel(`A ${C.name}`, () => ({ head: `<div class="small">${Lt.carrier === 'bird' ? 'A carrier bird with a message tube on its leg.' : `The courier eyes you and keeps a hand on the satchel. "A letter for ${vOf(Lt.to)?.name || 'the next town'}, from ${Lt.from}. Sealed. Not for you."`}</div>`, rows: Lt.carrier === 'bird' ? [
    { label: 'Bring the bird down', sub: 'a thrown stone or a spell · hunting skill helps', btn: 'Throw', act: () => { closePanel(); if (Math.random() < .35 + skill('hunting') / 120) { takeLetter(Lt); toast('Got it! The bird tumbles down. You pull the tube from its leg.'); } else { toast('Missed. The bird climbs and is gone.'); Lt.shy = 1; } } }] : [
    { label: `Bribe them to let you read it`, sub: `${bribe} coins · loyal couriers refuse`, btn: 'Bribe', off: L.coins < bribe, act: () => { closePanel(); if (Math.random() > Lt.loyal - skill('persuasion') / 200) { L.coins -= bribe; readLetter(Lt, true); toast('The courier looks around, then breaks the seal for you... and reseals it badly.'); Lt.sealOk = false; } else { toast('"Are you trying to buy the king\'s mail? Get away before I call the guards."'); deed(-2, 'tried to bribe a royal courier'); Lt.shy = 1; } } },
    { label: 'Take it by force', sub: 'a crime if anyone sees · the courier will report you', btn: 'Rob', act: () => { closePanel(); takeLetter(Lt); crime('theft', null); deed(-6, `robbed a courier carrying ${Lt.from}'s letter`); toast('You wrench the satchel away. The courier runs back the way they came, shouting.'); } },
    { label: 'Let them go', btn: 'Go', act: () => { closePanel(); Lt.shy = 1; } }] })); }
function takeLetter(Lt) { Lt.status = 'held'; if (Lt.g) { scene.remove(Lt.g); Lt.g = null; } (L.letters ||= []).push(Lt); setTimeout(() => openLetters(), 300); }
function cipherRead(t, need) { const s = skill('cipher'); if (s >= need) return t; return t.split(' ').map((w, i) => fhash(w + i) * need > s + 5 ? w.replace(/[a-z]/gi, ch => '*') : w).join(' '); }
function readLetter(Lt, quiet) { Lt.read = 1; const t = Lt.cipher ? cipherRead(Lt.text, Lt.cipher * 20) : Lt.text; if (Lt.cipher) practice('cipher', 2); if (!quiet) Lt.sealOk = false; toast(`From ${Lt.from} to ${Lt.toName || vOf(Lt.to)?.name}: "${t}"`); return t; }
function openLetters() { const held = (L.letters || []).filter(l => !l.done); if (!held.length) return closePanel();
  openPanel('Letters you hold', () => ({ head: '<div class="small">Read them, reseal and send them on (a good forger leaves no trace), burn them, or keep them as proof.</div>', rows: held.flatMap(Lt => [
    { label: `${Lt.from} → ${Lt.toName || vOf(Lt.to)?.name}`, sub: `${SEALS[Lt.seal0] || 'sealed'} · ${Lt.read ? 'read' : 'unopened'}${Lt.cipher ? ' · written in cipher' : ''}`, btn: 'Read', act: () => { readLetter(Lt); renderPanel(); } },
    { label: '   Reseal and send it on', sub: 'stealth and skill decide if the recipient notices', btn: 'Send on', act: () => { Lt.done = 1; Lt.status = 'transit'; Lt.sealOk = !Lt.read || Math.random() < .25 + skill('stealth') / 120 + skill('cipher') / 200; Lt.eta = absH() + (Lt.d * (1 - Lt.u)) / (RIDER_MPH * CARRIER[Lt.carrier].k) + 2; practice('stealth', 1); toast(Lt.sealOk ? 'The seal looks untouched.' : 'You did your best, but the wax is clearly cracked.'); renderPanel(); } },
    { label: '   Burn it', sub: 'it never arrives; the sender will send another', btn: 'Burn', act: () => { Lt.done = 1; Lt.status = 'destroyed'; NEWS.nextT = Math.min(NEWS.nextT, absH() + 20); toast('The letter curls into ash.'); renderPanel(); } }]) })); }
// --- the meshes of couriers on the road, and the daily world
function courierMesh(Lt) { const g = new THREE.Group(); scene.add(g);
  if (Lt.carrier === 'bird') { const m = std({ color: 0x6a6a72, roughness: .9 }); const b = mesh(new THREE.SphereGeometry(.12, 10, 8), m, 0, 0, 0, g); b.scale.set(1, .9, 1.9); mesh(new THREE.SphereGeometry(.08, 8, 6), m, 0, .06, .2, g); const bk = mesh(new THREE.ConeGeometry(.025, .08, 5), std({ color: 0xd8a040 }), 0, .05, .3, g); bk.rotation.x = Math.PI / 2;
    Lt.wings = [-1, 1].map(s => { const w = new THREE.Group(); w.position.set(s * .08, .04, 0); g.add(w); const p = new THREE.Mesh(new THREE.PlaneGeometry(.38, .16), std({ color: 0x5a5a62, side: THREE.DoubleSide })); p.rotation.x = -Math.PI / 2; p.position.x = s * .19; w.add(p); return w; }); return g; }
  const look = Lt.carrier === 'runner' ? 0 : Math.random() < .5 ? 0 : 1; if (!BASE[look] && !BASE[0]) return g; const { holder, rig } = makeNPC(BASE[look] || BASE[0], look ? M1(0x2a3a6a, 0xc8a040, 0x3a2a1a) : M0(0x2a3a6a, 0xc8a040), 1.0); g.add(holder); holder.position.set(0, 0, 0); Lt.rig = rig; Lt.st = { phase: 0, walk: 1 };
  mesh(new THREE.BoxGeometry(.3, .26, .12), std({ color: 0x5a3a1a }), .22, .95, -.05, holder);
  if (Lt.carrier === 'rider' && horseGLTF) { const h = SkeletonUtils.clone(horseGLTF.scene); h.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.add(h);
    Lt.hmx = new THREE.AnimationMixer(h); Lt.hmx.clipAction(horseGLTF.animations[0]).play(); holder.position.y = 1.62 * .92; Lt.st.pose = 'ride'; Lt.st.walk = 0; }
  return g; }
function newsTick(dt, t) { if (!L || phase !== 'play') return; const now = absH();
  if (!NEWS.nextT) NEWS.nextT = now + 6; if (now > NEWS.nextT) { NEWS.nextT = now + 20 + Math.random() * 22; const vs = VILLAGES.filter(v => v.kingdom === 'varendell' && v.id !== CAPITAL.varendell && chiefOf(v)).concat(chiefOf(WILLOW) ? [WILLOW] : []); if (vs.length) { const V = oneOf(vs), o = royalLetter(V); sendLetter({ ...o, to: V.id, carrier: Math.random() < .3 ? 'bird' : 'rider' }); } }
  for (const Lt of NEWS.letters) { if (Lt.status !== 'transit') continue; const span = Math.max(.01, Lt.eta - Lt.t0); if (CLIM && CLIM.storm > .5 && Lt.carrier === 'bird') Lt.eta += dt / 60; Lt.u = Math.min(1, (now - Lt.t0) / span);
    if (now >= Lt.eta) { letterArrive(Lt); continue; }
    const x = Lt.x0 + (Lt.x1 - Lt.x0) * Lt.u, z = Lt.z0 + (Lt.z1 - Lt.z0) * Lt.u, near = Math.hypot(x - pos.x, z - pos.z) < 110 && Math.abs(pos.x) < 350;
    if (!near) { if (Lt.g) { scene.remove(Lt.g); Lt.g = null; } continue; }
    if (!Lt.g) { Lt.g = courierMesh(Lt); if (!Lt.it) { Lt.it = { pos: new THREE.Vector3(), range: Lt.carrier === 'bird' ? 14 : 3, prompt: () => Lt.status === 'transit' && Lt.g && !Lt.shy ? (Lt.carrier === 'bird' ? 'E: A carrier bird flies low overhead' : `E: Stop the ${CARRIER[Lt.carrier].name}`) : '', use: () => { if (Lt.status === 'transit' && !Lt.shy) courierPanel(Lt); } }; interactables.push(Lt.it); } }
    const ang = Math.atan2(Lt.x1 - Lt.x0, Lt.z1 - Lt.z0), y = groundY(x, z); Lt.g.position.set(x, Lt.carrier === 'bird' ? y + 7 + Math.sin(t * .7 + Lt.id) * 1.5 : y, z); Lt.g.rotation.y = ang; Lt.it.pos.set(x, y, z);
    if (Lt.wings) for (const [i, w] of Lt.wings.entries()) w.rotation.z = (i ? -1 : 1) * Math.sin(t * 14) * .7;
    if (Lt.rig) { Lt.st.phase += dt * (Lt.st.pose === 'ride' ? 0 : 7); Lt.st.run = Lt.st.pose === 'ride' ? 0 : 1; animate(Lt.rig, Lt.st, t); } if (Lt.hmx) Lt.hmx.update(dt * 1.6); }
  if (NEWS.letters.length > 60) NEWS.letters = NEWS.letters.filter(l => l.status === 'transit' || l.status === 'held').slice(-40);
  annTick(dt); tellerTick(dt, t);
  for (const r of L.rumours || []) if (!r.ok && Math.hypot(pos.x - r.tx, pos.z - r.tz) < 30) { r.ok = 1; toast(`The story was true: ${r.name.replace('?', '')} is real.`); deed(2, `confirmed the tale of ${r.name.replace('?', '')}`); gainXp && gainXp(30); } }
// --- the gathering in the square
function annTick(dt) { const A = NEWS.ann; if (!A) return; A.t += dt; const V = A.V, here = Math.hypot(pos.x - V.x, pos.z - V.z) < V.r + 20;
  if (A.t < .1 && here) { SFX.bell && SFX.bell(); toast(`The bell rings in ${V.name}. ${A.ch.name} is calling everyone to the square.`); }
  if (A.t > 28 && A.i < A.lines.length && A.t > 28 + A.i * 7) { const line = A.lines[A.i++]; if (here) { const d = A.ch.g.position.distanceTo(pos), v = VOICE.at(A.ch, 22); if (v > 0) { VOICE.say(A.ch, line, Math.max(.35, v), true, .92); if (LISTEN.on) subtitle(A.ch.name, line, Math.max(.4, v)); } else if (LISTEN.on) subtitle(A.ch.name, '(too far to hear the words)', .3, true); } }
  if (A.i >= A.lines.length && A.t > 28 + A.i * 7 + 6) { if (here) { const re = { tax: ['That\'s robbery!', 'How are we supposed to pay that?', 'Typical.'], warning: ['Monsters? So close?', 'Lock the doors tonight!', 'Someone should deal with them.'], festival: ['A festival!', 'I\'ll dance!', 'Free food, finally.'], recruit: ['Not my boy, they won\'t.', 'Three coins a day is good money.', 'A guard\'s life is no life.'], edict: ['Fair enough.', 'Where will we get firewood?', 'More rules.'], praise: ['Who is that?', 'I\'ve met them!', 'Good for them.'] }[A.Lt.kind] || ['Hm.'];
      const folk = npcs.filter(n => n.vid === V.id && !n.child && n.dead <= 0 && n !== A.ch && n.g.position.distanceTo(pos) < 14).slice(0, 3); folk.forEach((n, i) => setTimeout(() => { const l = oneOf(re); VOICE.say(n, l, .6, false); subtitle(n.name, l, .6); }, i * 1500)); }
    NEWS.ann = null; } }
// villagers walk to the square while the chief reads
function annGoal(n) { const A = NEWS.ann; if (!A || n.vid !== A.V.id || n.child || n.guard || n === A.ch || A.t > 28 + A.lines.length * 7 + 4) return null; const a = fhash(n.name) * 6.28, r = 3.5 + fhash(n.name + 'r') * 4; return new THREE.Vector3(A.ch.g.position.x + Math.cos(a) * r, 0, A.ch.g.position.z + Math.sin(a) * r); }
// --- the storyteller as a person you can see: at the tavern door in the evening, on the road when travelling
function tellerTick(dt, t) { for (const T of NEWS.tellers) { const A = tellerAt(T, L.day); let P = null;
    if (A.travel && A.next) { const f = Math.min(1, Math.max(0, (L.hour - 7) / 10)); P = [A.V.x + (A.next.x - A.V.x) * f, A.V.z + (A.next.z - A.V.z) * f]; }
    else { const tv = tavernOf(A.V); if (tv) P = [tv.M.door.x + 1.6, tv.M.door.z + 1.2]; }
    const near = P && Math.hypot(P[0] - pos.x, P[1] - pos.z) < 90;
    if (!near) { if (T.g) T.g.visible = false; continue; }
    if (!T.g && BASE[0]) { const { holder, rig } = makeNPC(BASE[T.f] || BASE[0], T.f ? M1(0x6a2a5a, 0xd8b060, 0x3a2a1a) : M0(0x6a2a5a, 0xd8b060), T.f ? 1.66 : 1.74); T.g = holder; T.rig = rig; T.st = { phase: 0 }; T.n = { name: T.name, female: !!T.f, g: holder };
      mesh(new THREE.BoxGeometry(.25, .35, .08), std({ color: 0x8a5a2a }), -.2, 1.1, -.15, holder); // lute on the back
      T.it = { pos: holder.position, range: 2.6, prompt: () => `E: Talk to ${T.name} (storyteller)`, use: () => { const V = tellerAt(T, L.day).V; if (L.hour >= 17 || L.hour < 1) { if (L.coins >= 3) { L.coins -= 3; const S = hearStory(T, V); toast(`"${S.title}"`); } else toast(`${T.name}: "Stories cost a coin or three, friend. Or a drink."`); } else toast(`${T.name}: "${A.travel ? 'On my way to ' + A.next.name + '. Catch me at the tavern there.' : 'Come to ' + (tavernOf(V)?.name || 'the tavern') + ' at dusk. I\'ll have a new one tonight.'}"`); } }; interactables.push(T.it); }
    if (!T.g) continue; T.g.visible = true; const ox = T.g.position.x, oz = T.g.position.z; T.g.position.set(P[0], groundY(P[0], P[1]), P[1]); const mv = Math.hypot(P[0] - ox, P[1] - oz);
    if (mv > .01 && mv < 2) T.g.rotation.y = Math.atan2(P[0] - ox, P[1] - oz); else T.g.rotation.y = Math.atan2(pos.x - P[0], pos.z - P[1]); T.st.walk = mv > .002 ? 1 : 0; T.st.phase += dt * 4 * T.st.walk; animate(T.rig, T.st, t); } }
// ================= BOUNTIES, MISSIONS, ESCORTS AND COURIER JOBS (Samba, 2026-12-18) =================
// A wooden bounty board stands by every tavern. Posters come from the chief, the crown, the merchants, families and,
// sometimes, nobody who will give a name. Each one is a contract: issuer, objective, condition, reward, deadline, penalty,
// how it is proved. Accepted posters show in the mission tracker. Rival hunters, deadlines and forged posters are real.
const BNT = { boards: [], posts: {}, day: -1, seq: 0, rt: {} };
const BTIER = ['', 'Trivial', 'Low', 'Moderate', 'High', 'Severe'];
const ISSUER = { chief: 'the village chief', crown: 'the royal court', merchants: 'the Lantern Road merchants', family: 'a worried family', black: 'no name given' };
const MISSING = [['Tam', 'the miller\'s son', 0], ['Liese', 'the weaver\'s daughter', 1], ['Old Bertil', 'a shepherd', 0], ['Yana', 'a herb girl', 1], ['Corwin', 'a young hunter', 0], ['Pell', 'the baker\'s boy', 0]];
function bReward(B) { const r = B.coins || 0; return `${r} coins${B.stones ? ` and ${B.stones} low-grade spirit stone${B.stones > 1 ? 's' : ''}` : ''}`; }
function bRankOk(B) { const r = L.guild ? L.guild.rank : 0; return B.tier - 1 <= r; }
function genBoard(V) { const out = [], sd = s => fhash(V.id + L.day + s), K = KINGDOMS[V.kingdom] || KINGDOMS.varendell, far = (x, z) => Math.hypot(x - V.x, z - V.z), id = () => 'b' + V.id + L.day + out.length;
  const camps = MON_CAMPS.filter(c => far(c.x, c.z) < 330).sort((a, b) => far(a.x, a.z) - far(b.x, b.z)), lairs = (typeof WILD_LAIRS !== 'undefined' ? WILD_LAIRS : []).filter(l => l.tier >= 2 && l.tier <= 5 && far(l.x, l.z) < 360).sort((a, b) => far(a.x, a.z) - far(b.x, b.z));
  const others = [WILLOW, ...VILLAGES].filter(v => v && v !== V && chiefOf(v) && far(v.x, v.z) < 520 && !['ashmane', 'deepforge', 'cloudstep'].includes(v.id));
  if (camps[0]) { const c = camps[Math.floor(sd('c') * Math.min(2, camps.length))], t = Math.min(5, c.boss + 1); out.push({ id: id(), kind: 'clear', tier: t, issuer: sd('i') < .5 ? 'chief' : 'crown', title: `Clear the ${c.kind} camp`, text: `The ${c.kind}s ${compass(c.x - V.x, c.z - V.z)} of ${V.name} steal sheep and frighten the children. Kill their chief.`, cond: 'Dead. Bring the chief\'s war-token as proof.', cx: c.x, cz: c.z, ck: c.kind, coins: 25 + t * 30, days: 5 }); }
  if (lairs[0]) { const l = lairs[Math.floor(sd('l') * Math.min(3, lairs.length))], t = Math.min(5, l.tier); out.push({ id: id(), kind: 'beast', tier: t, issuer: t >= 4 ? 'crown' : 'chief', title: `Hunt the ${['', '', 'awakened', 'ascended', 'sovereign', 'monarch'][l.tier]} ${l.kind}`, text: `A ${l.kind} of the ${l.el || 'wild'} kind has killed livestock ${compass(l.x - V.x, l.z - V.z)} of here, ${walkTime(far(l.x, l.z))}.`, cond: 'Dead. Its core is your proof (and yours to keep).', cx: l.x, cz: l.z, coins: 20 + t * 25, stones: t >= 4 ? t - 2 : 0, days: 6 }); }
  if (sd('m') < .7) { const [nm, who, f] = MISSING[Math.floor(sd('mn') * MISSING.length)], a = sd('ma') * 6.28, r = V.r + 60 + sd('mr') * 90; let x = V.x + Math.cos(a) * r, z = V.z + Math.sin(a) * r; x = Math.max(-280, Math.min(280, x));
    out.push({ id: id(), kind: 'missing', tier: 2, issuer: 'family', title: `Find ${nm}, ${who}`, text: `${nm} went to gather wood two days ago and never came home. Last seen ${compass(x - V.x, z - V.z)} of the village.`, cond: 'Alive if you can. Bring them home, or bring back something of theirs.', cx: x, cz: z, nm, f, dead: sd('md') < .25, coins: 30, days: 3 }); }
  if (others.length) { const T = others[Math.floor(sd('o') * others.length)], d = far(T.x, T.z); out.push({ id: id(), kind: 'courier', tier: 1 + (d > 300 ? 1 : 0), issuer: 'chief', title: `Carry a sealed letter to ${T.name}`, text: `${chiefOf(V)?.name || 'The chief'} needs a letter in ${chiefOf(T).name}'s hands at ${T.name}. Do not open it.`, cond: 'Delivered with the seal unbroken. Paid on delivery.', to: T.id, toName: chiefOf(T).name, coins: 10 + Math.round(d / 15), days: 1 + Math.ceil(d / 220), clause: 'Do not break the seal.' });
    const T2 = others[Math.floor(sd('e') * others.length)]; if (T2) { const d2 = far(T2.x, T2.z); out.push({ id: id(), kind: 'escort', tier: 2 + (d2 > 300 ? 1 : 0), issuer: 'merchants', title: `Escort a merchant to ${T2.name}`, text: `Merchant ${oneOf(['Halvard', 'Suni', 'Dobbs', 'Imra'])} must reach ${T2.name} with a cart of ${oneOf(['silk', 'salt', 'spirit herbs', 'iron tools'])}. Goblins have been seen on the road.`, cond: 'The merchant arrives alive. Paid on arrival.', to: T2.id, nm: oneOf(['Halvard', 'Suni', 'Dobbs', 'Imra']), coins: 30 + Math.round(d2 / 8), days: 2 + Math.ceil(d2 / 250), clause: 'Do not leave the merchant behind.' }); } }
  if (camps[1] || camps[0]) { const c = camps[1] || camps[0]; out.push({ id: id(), kind: 'recover', tier: Math.min(5, c.boss + 1), issuer: 'family', title: 'Recover a stolen heirloom', text: `${c.kind[0].toUpperCase() + c.kind.slice(1)}s took a jade hairpin, three generations old, from a house in ${V.name}. It is in their camp, ${compass(c.x - V.x, c.z - V.z)}.`, cond: 'The hairpin returned intact.', cx: c.x + 3, cz: c.z - 2, coins: 35 + c.boss * 15, days: 5 }); }
  const sc = (lairs[2] || camps[2] || (RUINS ? { x: RUINS.x, z: RUINS.z, kind: 'ruin' } : null)); if (sc) out.push({ id: id(), kind: 'scout', tier: 1, issuer: 'crown', title: `Scout the land ${compass(sc.x - V.x, sc.z - V.z)}`, text: `The crown wants eyes on what lies ${compass(sc.x - V.x, sc.z - V.z)}, ${walkTime(far(sc.x, sc.z))}. Go, look, come back and report.`, cond: 'An honest report. Paid when you return.', cx: sc.x, cz: sc.z, coins: 12, days: 4 });
  // the forged one: a real person, a false crime
  if (sd('f') < .5) { const inn = npcs.filter(n => n.vid && n.vid !== V.id && !n.child && !n.guard && !(n.info && n.info.chief) && n.dead <= 0 && n.role && !/your|mother|father/i.test(n.role)); const t = inn[Math.floor(sd('fi') * inn.length)];
    if (t) out.push({ id: id(), kind: 'false', tier: 3, issuer: 'black', title: `WANTED: ${t.name} of ${vOf(t.vid)?.name}`, text: `For poisoning the well at ${vOf(t.vid)?.name}. A ${t.role}. Dead, no questions asked.`, cond: 'Dead. Come back here to be paid.', nm: t.name, coins: 140, days: 5, forged: 1 }); }
  // the player's own poster
  if (L.bounty > 0) out.unshift({ id: 'wanted', kind: 'wanted', tier: 0, issuer: 'crown', title: `WANTED: ${L.name}`, text: `A ${L.look === 1 ? 'woman' : 'man'}, ${RACES[L.race].name.toLowerCase()}, ${L.level >= 20 ? 'dangerous' : 'armed'}. Charges: ${(L.charges || ['crimes against the crown']).join(', ')}.`, cond: `Brought to the guards. ${L.bounty} coins.`, coins: L.bounty });
  return out; }
function boardPosts(V) { if (BNT.day !== L.day) { BNT.day = L.day; BNT.posts = {}; } return BNT.posts[V.id] ||= genBoard(V).filter(B => !(L.jobs || []).some(j => j.id === B.id) && !((L.bDone || {})[B.id])); }
// the contract becomes a tracked mission (re-registered from L.jobs after a reload)
function bDef(id) { const B = (L && L.jobs || []).find(j => j.id === id); return B ? { id, board: 'bounty', type: 'bounty', need: 1, title: B.title, text: B.text, coins: B.coins, xp: 40 * B.tier, B } : null; }
function bGoal(B) { const V = vOf(B.vid) || WILLOW, R = BNT.rt[B.id] || {};
  if (B.done && B.kind !== 'courier' && B.kind !== 'escort') return { what: `Done. Claim your reward at the bounty board in ${V.name}.`, where: V.name, x: V.x, z: V.z };
  if (B.kind === 'courier') { const T = vOf(B.to), c = T && chiefOf(T); return { what: `Hand the letter to ${B.toName} (walk up to them).`, where: T ? T.name : '', x: c ? c.g.position.x : T.x, z: c ? c.g.position.z : T.z }; }
  if (B.kind === 'escort') { const T = vOf(B.to); return { what: R.n ? `Lead ${B.nm} to ${T.name}. Stay close; they follow you.` : `Meet ${B.nm} at the board in ${V.name}.`, where: T.name, x: R.n ? T.x : V.x, z: R.n ? T.z : V.z }; }
  if (B.kind === 'missing' && B.found) return { what: B.dead ? 'Bring the keepsake back to the family (claim at the board).' : `Bring ${B.nm} home. They follow you.`, where: V.name, x: V.x, z: V.z };
  if (B.kind === 'false') { const n = npcs.find(x => x.name === B.nm); return { what: B.warned ? 'You warned them. Nothing more to do.' : `Find ${B.nm}. Ask yourself why nobody signed this poster.`, where: vOf(n && n.vid)?.name || '', x: n ? n.g.position.x : V.x, z: n ? n.g.position.z : V.z }; }
  const verb = { clear: `Kill the ${B.ck} chief and take the war-token`, beast: 'Hunt the beast', recover: 'Find the hairpin in the camp', scout: 'Go and look', missing: `Search for ${B.nm}` }[B.kind] || 'Go';
  return { what: verb + '.', where: compass(B.cx - pos.x, B.cz - pos.z), x: B.cx, z: B.cz }; }
function bountyAccept(B, V) { L.jobs ||= []; if (L.jobs.length >= 4) return toast('You already carry four contracts. Finish or drop one.');
  if (!bRankOk(B)) toast(`The keeper raises an eyebrow: "That's ${BTIER[B.tier]} work, above your rank. Your funeral." (No extra pay for the risk.)`);
  B.vid = V.id; B.taken = L.day; B.due = L.day + (B.days || 4); L.jobs.push(B); BNT.posts[V.id] = (BNT.posts[V.id] || []).filter(x => x !== B);
  L.quests.push({ id: B.id, have: 0 }); trackIdx = L.quests.length - 1; trackHidden = false; if (B.kind === 'courier') give('sealed_letter', 1, true);
  toast(`You tear the poster off the board: ${B.title}. It's in your mission tracker.`); save(); }
function bountyEnd(B, ok, msg) { L.jobs = (L.jobs || []).filter(j => j !== B); L.quests = L.quests.filter(a => a.id !== B.id); (L.bDone ||= {})[B.id] = ok ? 1 : -1; const R = BNT.rt[B.id]; if (R && R.n) { scene.remove(R.n.g); } delete BNT.rt[B.id];
  if (B.kind === 'courier' && count('sealed_letter')) take('sealed_letter'); if (msg) toast(msg); }
function bountyPay(B) { const V = vOf(B.vid) || WILLOW, low = (L.guild ? L.guild.rank : 0) - (B.tier - 1) >= 2; let c = Math.round(B.coins * (low ? .7 : 1)); L.coins += c; if (B.stones) addSS('low', B.stones);
  gainXp(40 * B.tier, B.title); deed(2 + B.tier * 2, `${B.kind === 'escort' ? 'escorted a merchant safely' : B.kind === 'courier' ? 'carried a letter faithfully' : 'finished the bounty "' + B.title + '"'}`, V);
  if (L.guild) { L.guild.jobs++; const nx = RANKS[L.guild.rank + 1]; if (nx && L.guild.jobs >= nx.jobs && L.level >= nx.lv) { L.guild.rank++; banner(`${nx.name} rank adventurer`); } }
  bountyEnd(B, true, `Paid: ${c} coins${B.stones ? ` and ${B.stones} spirit stones` : ''}${low ? ' (low-rank work pays less at your rank)' : ''}. Word of it will spread.`); }
// the board itself
function openBounties(V) { const posts = boardPosts(V), mine = (L.jobs || []).filter(j => j.vid === V.id);
  openPanel(`Bounty board · ${V.name}`, () => ({ head: `<div class="small">Paper posters nailed over older ones, wax seals, a few with drawings. Your guild rank: <b>${RANKS[L.guild ? L.guild.rank : 0].name}</b>. Coins: ${L.coins}.</div>`, rows: [
    ...mine.map(B => ({ label: '▶ ' + B.title, col: B.done ? '#7ee08a' : '#f1c86a', sub: B.done ? 'Done. The issuer\'s agent checks your proof.' : `Due by day ${B.due}. ${B.cond}`, btn: B.done ? 'Claim' : 'Give up', act: () => { if (B.done) { if (B.kind === 'false') { bountyEnd(B, false); L.coins += 30; deed(-15, `murdered ${B.nm} for a forged bounty`); L.bounty = (L.bounty || 0) + 150; L.charges = [...(L.charges || []), `the murder of ${B.nm}`]; drawPoster(); toast('A hooded man pays 30 of the promised 140 coins and is gone. By morning there is a real poster, with your face, for the murder of an innocent.'); } else bountyPay(B); } else { bountyEnd(B, false); deed(-2, `gave up a contract in ${V.name}`, V); } } })),
    ...posts.map(B => B.kind === 'wanted' ? { label: '⚠ ' + B.title, col: '#ff8a7a', sub: `${esc(B.text)} ${esc(B.cond)}`, btn: `Pay ${Math.round(L.bounty * 1.5)}`, off: L.coins < L.bounty * 1.5, act: () => { L.coins -= Math.round(L.bounty * 1.5); clearBounty('You pay the fine and restitution at the guard post. The poster is torn down.'); BNT.posts[V.id] = null; } }
      : { label: `${B.title}`, col: B.forged ? '#d8b0ff' : undefined, sub: `<b>${BTIER[B.tier]}</b> · ${esc(B.text)} <i>${esc(B.cond)}</i> Issuer: ${ISSUER[B.issuer]}${B.forged ? ', a smudged seal' : ', ' + (B.issuer === 'crown' ? 'royal signet' : 'wax seal')}. Reward: ${bReward(B)}. ${B.days} days.${B.clause ? ' Clause: ' + esc(B.clause) : ''}${bRankOk(B) ? '' : ' <i>Above your rank.</i>'}`, btn: 'Take', act: () => bountyAccept(B, V) }),
    ...posts.filter(B => B.kind !== 'wanted' && !B.hag).slice(0, 2).map(B => ({ label: `   Haggle over "${B.title}"`, sub: 'persuasion and your name here decide it', btn: 'Haggle', act: () => { B.hag = 1; if (Math.random() < .3 + skill('persuasion') / 150 + repHere() / 200) { B.coins = Math.round(B.coins * 1.2); toast('The issuer grumbles and adds a fifth to the reward.'); } else { B.coins = Math.round(B.coins * .9); toast('"Take it or leave it." The reward drops a little for your cheek.'); } practice('persuasion', 1); renderPanel(); } })),
    ...posts.filter(B => B.forged && !B.checked).map(B => ({ label: `   Inspect the seal on "${B.title}"`, sub: 'a sharp eye (Ciphers) can spot a forgery', btn: 'Inspect', act: () => { B.checked = 1; practice('cipher', 2); toast(Math.random() < .35 + skill('cipher') / 60 ? 'The crane on the seal has three toes. The real magistrate\'s crane has four. This poster is forged.' : 'The seal is smudged. You can\'t tell.'); renderPanel(); } }))] })); }
function boardMesh(x, z, y, ang) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ang; scene.add(g); const w = std({ color: 0x5a3a20, roughness: .9 });
  for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.07, .08, 2.3, 7), w, s * .9, 1.15, 0, g); mesh(new THREE.BoxGeometry(2, 1.1, .08), std({ color: 0x7a5a38 }), 0, 1.55, 0, g); mesh(new THREE.BoxGeometry(2.3, .1, .4), w, 0, 2.2, 0, g).rotation.x = .2;
  const tex = signTex(256, 128, (c, W, H) => { c.fillStyle = '#7a5a38'; c.fillRect(0, 0, W, H); for (let i = 0; i < 7; i++) { const px = 10 + (i % 4) * 60 + (i > 3 ? 28 : 0), py = i > 3 ? 66 : 8; c.fillStyle = i === 2 ? '#e8d0c0' : '#efe4c8'; c.fillRect(px, py, 48, 54); c.fillStyle = '#3a2a1a'; for (let l = 0; l < 5; l++) c.fillRect(px + 6, py + 10 + l * 8, 36 - (l % 2) * 10, 2); c.fillStyle = '#a02020'; c.beginPath(); c.arc(px + 38, py + 46, 4, 0, 6.3); c.fill(); } c.font = 'bold 13px Georgia'; c.fillStyle = '#5a0000'; c.fillText('WANTED', 132, 82); });
  mesh(new THREE.PlaneGeometry(1.9, 1), new THREE.MeshStandardMaterial({ map: tex }), 0, 1.55, .05, g, false); g.updateMatrixWorld(true); return g; }
function buildBounties() { for (const T of NEWS.taverns) { const V = T.V, d = T.M.door, a = T.M.g.rotation.y, side = new THREE.Vector3(Math.cos(a), 0, -Math.sin(a)); let x = d.x + side.x * 4.6, z = d.z + side.z * 4.6;
    if (blocked(x, z, .5)) { x = d.x - side.x * 4.6; z = d.z - side.z * 4.6; } const y = groundY(x, z); boardMesh(x, z, y, a); addCol(x, z, 1.6, .5, y + 2.2); T.board = { x, z };
    hint(new THREE.Vector3(x, 0, z), 2.6, () => 'E: Bounty board', () => openBounties(V)); } }
// what happens out in the world
function bountyKill(e) { for (const B of L.jobs || []) { if (B.done) continue;
    if (B.kind === 'clear' && e.camp && Math.hypot(e.camp.x - B.cx, e.camp.z - B.cz) < 5 && e.tier === e.camp.boss) { give('war_token', 1, true); B.done = 1; toast(`You take the ${B.ck} chief's war-token. Bring it to the board in ${vOf(B.vid)?.name}.`); }
    if (B.kind === 'beast' && e.lair && Math.hypot(e.lair.x - B.cx, e.lair.z - B.cz) < 5) { B.done = 1; toast(`That was the beast on the poster. Claim the bounty in ${vOf(B.vid)?.name}.`); } } }
function npcAt(x, z, nm, f) { const { holder, rig } = makeNPC(BASE[f] || BASE[0], f ? M1(0x6a5a3a, 0x8a6a4a, 0x3a2a1a) : M0(0x5a4a2a, 0x6a5a3a), f ? 1.6 : 1.72); holder.position.set(x, groundY(x, z), z); return { g: holder, rig, st: { phase: 0 }, name: nm, hp: 40 }; }
function follow(R, dt, t, sp = 3.2) { const g = R.n.g, d = Math.hypot(pos.x - g.position.x, pos.z - g.position.z); if (d > 2.4) { const k = Math.min(1, (d > 6 ? Math.max(sp, 5.2) : sp) * dt / d) * (d > 80 ? 0 : 1); g.position.x += (pos.x - g.position.x) * k; g.position.z += (pos.z - g.position.z) * k; } g.position.y = groundY(g.position.x, g.position.z); g.rotation.y = Math.atan2(pos.x - g.position.x, pos.z - g.position.z); R.n.st.walk = d > 2.4 && d < 80 ? 1 : 0; R.n.st.phase += dt * 5 * R.n.st.walk; animate(R.n.rig, R.n.st, t); return d; }
function ambush(x, z) { for (let i = 0; i < 3; i++) { const M = makeMonster('goblin', i === 0 ? 1 : 0), a = i * 2.1, px = x + Math.cos(a) * 9, pz = z + Math.sin(a) * 9; M.g.position.set(px, groundY(px, pz), pz); scene.add(M.g);
    MONSTERS.push({ kind: 'monster', mk: 'goblin', tier: i === 0 ? 1 : 0, M, g: M.g, name: M.name, lv: Math.max(2, L.level - 1), hp: 60, max: 60, dead: 0, cd: 1, camp: { x, z, kind: 'goblin', boss: 1 }, home: new THREE.Vector3(px, 0, pz), goal: null, wait: 0, angry: 20, last: M.g.position.clone(), once: 1 }); }
  toast('Goblins burst out of the brush! "The cart! Get the cart!"'); }
function bountyTick(dt, t) { if (!L || phase !== 'play' || !L.jobs) return;
  for (let i = MONSTERS.length - 1; i >= 0; i--) if (MONSTERS[i].once && MONSTERS[i].dead > 0) { scene.remove(MONSTERS[i].g); MONSTERS.splice(i, 1); }
  for (const B of L.jobs.slice()) { const R = BNT.rt[B.id] ||= {}, V = vOf(B.vid) || WILLOW;
    if (L.day > B.due && !B.done) { bountyEnd(B, false, `Contract failed: "${B.title}" ran out of time.`); deed(-3, `failed a contract in ${V.name}`, V); continue; }
    if ((B.kind === 'clear' || B.kind === 'beast') && !B.done && L.day >= B.taken + 2 && !B.rivalCk) { B.rivalCk = L.day; if (Math.random() < .2) { bountyEnd(B, false, `A rival hunter, ${oneOf(['Grell One-Ear', 'Sabine of the Pike', 'the Ash Twins'])}, got there first and claimed "${B.title}".`); continue; } }
    const dP = B.cx != null ? Math.hypot(pos.x - B.cx, pos.z - B.cz) : 1e9;
    if (B.kind === 'scout' && !B.done && dP < 25) { B.done = 1; toast('You take a good look and fix the place in your memory. Report back at the board.'); }
    if (B.kind === 'recover' && !B.done && dP < 40 && !R.chest) { const y = groundY(B.cx, B.cz); R.chest = mesh(new THREE.BoxGeometry(.6, .4, .4), std({ color: 0x6a4a2a }), B.cx, y + .2, B.cz); R.it = { pos: new THREE.Vector3(B.cx, y, B.cz), range: 2, prompt: () => B.done ? '' : 'E: Search the stolen goods', use: () => { if (B.done) return; B.done = 1; give('heirloom', 1, true); scene.remove(R.chest); toast('Under a sack of stolen grain: the jade hairpin. Bring it home.'); } }; interactables.push(R.it); }
    if (B.kind === 'missing' && !B.found && dP < 60 && !R.n && BASE[0]) { R.n = npcAt(B.cx, B.cz, B.nm, B.f); if (B.dead) { R.n.g.rotation.z = Math.PI / 2; R.n.g.position.y += .2; } scene.add(R.n.g);
      R.it = { pos: R.n.g.position, range: 2.4, prompt: () => B.found ? '' : B.dead ? `E: Kneel by ${B.nm}` : `E: Talk to ${B.nm}`, use: () => { B.found = 1; if (B.dead) { give('keepsake', 1, true); B.done = 1; scene.remove(R.n.g); R.n = null; toast(`${B.nm} is dead. Wolves, by the marks. You take the carved bead bracelet for the family.`); } else { VOICE.say({ name: B.nm, female: !!B.f }, 'You came for me? I twisted my ankle and got lost. Please, take me home.', 1, true); subtitle(B.nm, 'You came for me? I twisted my ankle and got lost. Please, take me home.', 1); } } }; interactables.push(R.it); }
    if (B.kind === 'missing' && B.found && !B.dead && R.n) { follow(R, dt, t, 2.6); if (Math.hypot(R.n.g.position.x - V.x, R.n.g.position.z - V.z) < V.r * .7) { B.done = 1; toast(`${B.nm} is home. The family runs out crying. Claim the reward at the board.`); scene.remove(R.n.g); R.n = null; } }
    if (B.kind === 'courier' && !B.done) { const T = vOf(B.to), c = T && chiefOf(T); if (c && c.g.position.distanceTo(pos) < 3.2) { take('sealed_letter'); VOICE.say(c, 'A letter? The seal is good. Thank you, here is your fee.', 1, true); subtitle(c.name, 'A letter? The seal is good. Thank you, here is your fee.', 1); learnFact(c, `A letter came from ${V.name} by the hand of ${L.name}.`, L.name); bountyPay(B); continue; } }
    if (B.kind === 'escort') { const T = vOf(B.to); if (!R.n && Math.hypot(pos.x - V.x, pos.z - V.z) < V.r && BASE[0]) { R.n = npcAt(pos.x + 2, pos.z, B.nm, 0); scene.add(R.n.g); toast(`${B.nm}: "You're my guard? Good. Lead on, I'll keep up."`); R.x0 = pos.x; R.z0 = pos.z; }
      if (R.n) { const d = follow(R, dt, t, 2.8), g = R.n.g.position, tot = Math.hypot(T.x - (R.x0 ?? V.x), T.z - (R.z0 ?? V.z)), left = Math.hypot(T.x - g.x, T.z - g.z);
        if (!B.amb && left < tot * .55 && left > T.r) { B.amb = 1; ambush(g.x, g.z); }
        for (const e of MONSTERS) if (e.once && e.dead <= 0 && e.g.position.distanceTo(g) < 2.2) { R.n.hp -= dt * 5; if (Math.random() < dt) toast(`${B.nm} is being attacked!`); }
        if (R.n.hp <= 0) { bountyEnd(B, false, `${B.nm} is dead. The cart is plundered. The merchants will not forget.`); deed(-6, `let a merchant die on the road`, V); continue; }
        if (d > 60) { R.lost = (R.lost || 0) + dt; if (R.lost > 40) { bountyEnd(B, false, `You left ${B.nm} behind. They turned back, furious.`); deed(-5, 'abandoned a merchant on the road', V); continue; } } else R.lost = 0;
        if (left < T.r * .7) { toast(`${B.nm}: "${T.name}! Thank the skies. Here, as promised."`); bountyPay(B); continue; } } }
    if (B.kind === 'false' && !B.done) { const n = npcs.find(x => x.name === B.nm); if (n && n.dead > 0) { B.done = 1; toast(`${B.nm} is dead. Go back to the board to be paid... if anyone is there.`); }
      else if (n && !B.warned && n.g.position.distanceTo(pos) < 2.5 && !R.asked) { R.asked = 1; R.it = { pos: n.g.position, range: 2.6, prompt: () => B.warned ? '' : `E: Warn ${B.nm} about the poster`, use: () => { B.warned = 1; addRel(n.name, 35); addSS('low', 2); learnFact(n, `Someone posted a false bounty on me. ${L.name} warned me.`, L.name); toast(`${B.nm} goes pale. "Poison the well? I drew water from it with my own children! It must be my brother-in-law, he wants my land." They press two spirit stones into your hand. "I won't forget this."`); deed(5, `warned ${B.nm} about a forged bounty`); bountyEnd(B, true); } }; interactables.push(R.it); } } } }
// ---- the guided climb up and down the giant trees ----
const CLIMB = { path: null, i: 0, start(p) { if (riding) dismount(); this.path = p; this.i = 0; setPose('stand'); toast(p[0].y < p[p.length - 1].y ? 'You climb the winding stairs.' : 'You go back down the stairs.'); },
  tick(dt) { if (!this.path) return; const tg = this.path[this.i]; const d = tg.clone().sub(pos); const step = dt * 4.2;
    if (d.length() <= step) { pos.copy(tg); if (++this.i >= this.path.length) { this.path = null; } } else { pos.addScaledVector(d.normalize(), step); yaw = Math.atan2(d.x, d.z); } vel.set(0, 0, 0); } };
// ---- elf forests: great canopy trees whose crowns close over the sky, ferns, bushes, flowers and vines ----
{ const CROWN = [0x2a4a22, 0x30522a, 0x3a5a2c, 0x233f1e]; const CROWN_M = CROWN.map(c => std({ color: c, roughness: .95, flatShading: true })); CROWN_M.forEach(m => SWAY_MATS.push({ mat: m, amp: .006, stiff: 14, fl: .5 }));
  function canopyTree(x, z, k) { const g = new THREE.Group(); g.position.set(x, groundY(x, z) - .1, z); scene.add(g); CANOPY.push({ x, z, k });
    mesh(new THREE.CylinderGeometry(.7 * k, 1.3 * k, 20 * k, 10), MAT.bark, 0, 10 * k, 0, g);
    for (let i = 0; i < 4; i++) { const a = i * 1.57 + .4; const br = mesh(new THREE.CylinderGeometry(.2 * k, .4 * k, 7 * k, 6), MAT.bark, Math.cos(a) * 2.6 * k, 16 * k, Math.sin(a) * 2.6 * k, g); br.rotation.set(Math.sin(a) * .9, 0, -Math.cos(a) * .9); }
    for (let i = 0; i < 7; i++) { const a = i * 2.39996, r = (i ? 4.5 : 0) * k, c = new THREE.IcosahedronGeometry((5.5 - (i % 2)) * k, 1); const cp = c.attributes.position; for (let j = 0; j < cp.count; j++) cp.setY(j, cp.getY(j) * .38); c.computeVertexNormals();
      mesh(c, CROWN_M[i % 4], Math.cos(a) * r, (19 + (i % 3)) * k, Math.sin(a) * r, g); CROWN_CARDS.push([x + Math.cos(a) * r, groundY(x, z) - .1 + (19 + (i % 3)) * k, z + Math.sin(a) * r, (5.5 - (i % 2)) * k * 1.08, i]); }
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + .3, vx = Math.cos(a) * 3.5 * k, vz = Math.sin(a) * 3.5 * k; mesh(new THREE.CylinderGeometry(.03, .03, 9 * k, 4), std({ color: 0x3a6a2a }), vx, 13.5 * k, vz, g, false); }
    addCol(x, z, 1.8 * k, 1.8 * k, 99); treeCam.push({ x, z, r: 6 * k, y0: groundY(x, z) + 14 * k }); }
  const fernG = leafCluster(16, .5, .7, .35, .7, 17, .55), bushG = leafCluster(isTouch ? 26 : 40, .55, .8, .6, .8, 31), flowerG = new THREE.SphereGeometry(.09, 6, 5);
  const fernM = std({ map: LEAF_MAT.map, alphaTest: .45, side: THREE.DoubleSide, roughness: .85, color: 0xffffff }), bushM = std({ map: LEAF_MAT.map, alphaTest: .45, side: THREE.DoubleSide, roughness: .8, color: 0xffffff }), flowerM = std({ color: 0xffffff }); SWAY_MATS.push({ mat: fernM, amp: .12, stiff: -.4, fl: 1 }, { mat: bushM, amp: .05, stiff: -.3, fl: 1 });
  const free = (x, z) => !blocked(x, z, .8, 0) && !DOORS.some(D => Math.hypot(D.x - x, D.z - z) < 3);
  for (const V of VILLAGES.filter(v => v.race === 1)) { let sd = Math.floor(V.x * 7 + V.z * 3); const R = () => { sd = (sd * 16807 + 11) % 2147483647; return (sd & 0xffff) / 65536; };
    // big trees: a ring of canopy giants around the village and more scattered through the woods beyond
    for (let i = 0; i < 26; i++) { const a = R() * Math.PI * 2, r = V.r * (.45 + R() * 1.3), x = V.x + Math.cos(a) * r, z = V.z + Math.sin(a) * r; if (free(x, z) && !blocked(x, z, 4, 0)) canopyTree(x, z, .8 + R() * .5); }
    const N = 900, ferns = new THREE.InstancedMesh(fernG, fernM, N), bushes = new THREE.InstancedMesh(bushG, bushM, 300), flowers = new THREE.InstancedMesh(flowerG, flowerM, 700); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), col = new THREE.Color();
    let nf = 0, nb = 0, nl = 0;
    for (let t = 0; t < 4000 && (nf < N || nb < 300 || nl < 700); t++) { const a = R() * Math.PI * 2, r = Math.sqrt(R()) * V.r * 1.9, x = V.x + Math.cos(a) * r, z = V.z + Math.sin(a) * r; if (!free(x, z)) continue; const y = groundY(x, z), kind = R();
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), R() * 6.3);
      if (kind < .5 && nf < N) { const k = .6 + R() * 1.1; sc.set(k, k * (.7 + R() * .5), k); m4.compose(new THREE.Vector3(x, y + .3 * k, z), q, sc); ferns.setMatrixAt(nf, m4); ferns.setColorAt(nf++, col.setHSL(.27 + R() * .08, .45, .3 + R() * .15)); }
      else if (kind < .7 && nb < 300) { const k = .7 + R() * 1.2; sc.set(k, k * .75, k); m4.compose(new THREE.Vector3(x, y + .35 * k, z), q, sc); bushes.setMatrixAt(nb, m4); bushes.setColorAt(nb++, col.setHSL(.28 + R() * .06, .4, .25 + R() * .12)); }
      else if (nl < 700) { sc.setScalar(.7 + R() * .8); m4.compose(new THREE.Vector3(x, y + .12, z), q, sc); flowers.setMatrixAt(nl, m4); flowers.setColorAt(nl++, col.setHex([0xf4e05a, 0xe070b0, 0xb0a0ff, 0xffffff, 0x80c8ff][Math.floor(R() * 5)])); } }
    for (const [im, n] of [[ferns, nf], [bushes, nb], [flowers, nl]]) { im.count = n; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; scene.add(im); } } }
// ---- great beasts: two dragons that cross the sky now and then, and giant elderhorn stags in the elf woods ----
const BEASTS = { dragons: [], stags: [] };
{ BEASTS.dragons.push(Object.assign(makeDragon({ top: 0x6a1010, belly: 0xc89060, wing: 0x8a2018, eye: 0xffc030, scale: 1.6 }), { cx: -60, cz: -300, rx: 260, rz: 380, sp: .018, ph: 0, alt: 75 }));
  BEASTS.dragons.push(Object.assign(makeDragon({ top: 0x163a28, belly: 0xa8a070, wing: 0x24583a, eye: 0xd0ff60, scale: 1.4 }), { cx: -150, cz: -480, rx: 180, rz: 240, sp: -.024, ph: 2.5, alt: 60 }));
  BEASTS.dragons.push(Object.assign(makeDragon({ top: 0xdfe4ea, belly: 0xb8bcc8, wing: 0xc8d2dc, eye: 0x60c8ff, horn: 0x9aa0a8, scale: 1.5 }), { cx: -260, cz: -80, rx: 140, rz: 160, sp: .03, ph: 4, alt: 85 }));
  for (const D of BEASTS.dragons) { scene.add(D.g); D.swoop = 0; D.roarT = 20 + Math.random() * 30; }
  function stag() { const g = new THREE.Group(), fur = std({ color: 0x7a5a3a, roughness: 1 }), pale = std({ color: 0xd8c8a8, roughness: 1 }), horn = std({ color: 0xe8dcc0, emissive: 0x6080ff, emissiveIntensity: .25 });
    const b = mesh(new THREE.CapsuleGeometry(.9, 2.6, 6, 12), fur, 0, 3.2, 0, g); b.rotation.x = Math.PI / 2;
    const legs = []; for (const [lx, lz] of [[-.5, 1.1], [.5, 1.1], [-.5, -1.1], [.5, -1.1]]) { const lg = new THREE.Group(); lg.position.set(lx, 3, lz); g.add(lg); mesh(new THREE.CylinderGeometry(.16, .1, 3, 8), fur, 0, -1.5, 0, lg); legs.push(lg); }
    const neck = mesh(new THREE.CylinderGeometry(.4, .6, 2, 10), fur, 0, 4.3, 1.8, g); neck.rotation.x = .6; const hd = mesh(new THREE.CapsuleGeometry(.4, .9, 4, 10), pale, 0, 5.1, 2.6, g); hd.rotation.x = 1.3;
    for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const t = mesh(new THREE.CylinderGeometry(.05, .08, 1.4 - i * .2, 5), horn, sx * (.3 + i * .35), 6 + i * .45, 2.3 - i * .1, g); t.rotation.z = -sx * (.5 + i * .15); }
    g.scale.setScalar(1.3); scene.add(g); return { g, legs }; }
  for (const [vid, n] of [['silverbough', 2], ['lanternleaf', 1]]) { const V = VILLAGES.find(v => v.id === vid); for (let i = 0; i < n; i++) { const S = stag(); S.home = new THREE.Vector3(V.x + (i ? -1 : 1) * (V.r + 30), 0, V.z + 20 * i); S.g.position.copy(S.home); S.goal = S.home.clone(); S.ph = Math.random() * 6; BEASTS.stags.push(S); } }
    BEASTS.tick = (dt, t) => { const inside = Math.abs(pos.x) > 350;
    for (const D of BEASTS.dragons) { const far = Math.hypot(D.g.position.x - pos.x, D.g.position.z - pos.z) > 700; D.g.visible = !inside && !far; D.ph += D.sp * dt;
      D.swoop = Math.max(0, D.swoop - dt * .08); const x = D.cx + Math.cos(D.ph) * D.rx, z = D.cz + Math.sin(D.ph) * D.rz, alt = D.alt + Math.sin(D.ph * 3) * 18 - Math.sin(Math.min(1, D.swoop) * Math.PI) * (D.alt - 28);
      const e = .02 * Math.sign(D.sp), nx = D.cx + Math.cos(D.ph + e) * D.rx, nz = D.cz + Math.sin(D.ph + e) * D.rz, px = D.cx + Math.cos(D.ph - e) * D.rx, pz = D.cz + Math.sin(D.ph - e) * D.rz;
      const h1 = Math.atan2(nx - x, nz - z), h0 = Math.atan2(x - px, z - pz); let turn = Math.atan2(Math.sin(h1 - h0), Math.cos(h1 - h0));
      D.bank += (THREE.MathUtils.clamp(-turn * 18, -.7, .7) - D.bank) * Math.min(1, dt); D.g.position.set(x, alt, z); D.g.rotation.y = h1; D.g.rotation.x = -(alt - (D.lastAlt ?? alt)) / Math.max(dt, .001) * .02; D.lastAlt = alt;
      if (D.g.visible) updateDragon(D, t + D.ph * 7, dt);
      if (!inside && Math.hypot(x - pos.x, z - pos.z) < 220) { D.roarT -= dt; if (D.roarT <= 0) { D.roarT = 45 + Math.random() * 50; if (Math.random() < .5) D.swoop = 1.001; breathe(D); toast(D.swoop ? 'A dragon dives low over the land, breathing fire!' : 'A dragon roars and breathes fire across the sky.'); if (SFX.on) SFX.growl({ x: pos.x, z: pos.z }); } } }
    for (const S of BEASTS.stags) { const d = Math.hypot(S.g.position.x - pos.x, S.g.position.z - pos.z); S.g.visible = !inside && d < 260; if (!S.g.visible) continue;
      if (S.g.position.distanceTo(S.goal) < 2) { S.wait = (S.wait || 0) - dt; if (S.wait <= 0) { S.goal.set(S.home.x + (Math.random() - .5) * 70, 0, S.home.z + (Math.random() - .5) * 70); S.wait = 6 + Math.random() * 10; } }
      const dir = S.goal.clone().sub(S.g.position); dir.y = 0; const moving = dir.length() > 2 && (S.wait || 0) <= 0; if (moving) { dir.normalize(); const nx = S.g.position.x + dir.x * 1.6 * dt, nz = S.g.position.z + dir.z * 1.6 * dt; if (!blocked(nx, nz, 1.5, 0) && d > 4) { S.g.position.x = nx; S.g.position.z = nz; } else S.goal.copy(S.g.position); S.g.rotation.y = Math.atan2(dir.x, dir.z); }
      S.g.position.y = groundY(S.g.position.x, S.g.position.z); S.legs.forEach((lg, i) => { lg.rotation.x = moving ? Math.sin(t * 3 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0)) * .4 : 0; }); } }; }

// ================= LIVING NATURE: wind, meadow grass, vines and lianas, fruit trees =================
// Wind: one shared clock and a slow gust value. Every plant material bends with it: the higher a vertex is above the
// plant's base, the more it moves (stems are stiff at the root), plus a fast flutter for leaves. Gusts travel across
// the land as a wave, so you see them roll over a meadow.
const WIND = { t: { value: 0 }, gust: { value: .4 } };
function addSway(mat, amp, stiff = 0, flutter = 1) {
  const prev = mat.onBeforeCompile; mat.onBeforeCompile = (sh, r) => { if (prev) prev(sh, r); sh.uniforms.uWT = WIND.t; sh.uniforms.uWG = WIND.gust;
    sh.vertexShader = 'uniform float uWT; uniform float uWG;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
vec4 swp = modelMatrix * instanceMatrix * vec4(transformed, 1.);
#else
vec4 swp = modelMatrix * vec4(transformed, 1.);
#endif
float swh = max(0., position.y - ${stiff.toFixed(2)});
float swave = sin(uWT * 1.1 - dot(swp.xz, vec2(.045, .03)));
float sgust = uWG * (.55 + .45 * swave);
float sfl = sin(uWT * 7.3 + swp.x * 1.9 + swp.y * 2.7 + swp.z * 1.3) * ${(.12 * flutter).toFixed(3)} * (.5 + uWG);
transformed.x += (sgust * .9 + sin(uWT * 1.7 + swp.z * .2) * .12 + sfl) * swh * ${amp.toFixed(4)};
transformed.z += (sgust * .6 + sfl * .7) * swh * ${amp.toFixed(4)};`); };
  mat.customProgramCacheKey = () => 'sway' + amp + '_' + stiff; mat.needsUpdate = true; }
{
  // real foliage over each crown: leaf sprays on a flattened shell, so the crown reads as leaves with depth and light
  // coming through, not a solid blob (the dark blob inside stands for the shaded inner crown)
  if (CROWN_CARDS.length) { let sd2 = 77; const rr = () => (sd2 = (sd2 * 16807) % 2147483647) / 2147483647; const cards = [];
    for (let i = 0; i < (isTouch ? 90 : 130); i++) { const th = rr() * Math.PI * 2, ph = Math.acos(1 - rr() * 1.15), rad = .8 + rr() * .3, g2 = new THREE.PlaneGeometry(.42, .42); g2.translate(0, .21, 0);
      g2.applyQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(rr() * 6.3, rr() * 6.3, rr() * 6.3))); g2.translate(Math.sin(ph) * Math.cos(th) * rad, Math.cos(ph) * rad * .42 - .05, Math.sin(ph) * Math.sin(th) * rad); cards.push(g2); }
    const shell = mergeGeometries(cards), cm = std({ map: LEAF_MAT.map, alphaTest: .45, side: THREE.DoubleSide, roughness: .8, color: 0xffffff }); SWAY_MATS.push({ mat: cm, amp: .02, stiff: -1, fl: 1.5 });
    const im = new THREE.InstancedMesh(shell, cm, CROWN_CARDS.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color();
    CROWN_CARDS.forEach(([x, y, z, sc, i], n) => { m4.compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), n * 2.1), new THREE.Vector3(sc, sc, sc)); im.setMatrixAt(n, m4); im.setColorAt(n, col.setHex([0x6a9a40, 0x7aaa48, 0x8ab050, 0x5a8a3a][i % 4])); });
    im.castShadow = true; scene.add(im); }
}
for (const m of SWAY_MATS) addSway(m.mat, m.amp, m.stiff, m.fl);

// ================= TIME, CALENDAR, SEASONS AND WEATHER =================
// One master clock: 24 real minutes = one game day. Aging runs in three speeds (Samba's rule):
// age 3-5: 1 real minute = 1 year; 5-20: 10 real minutes = 1 year; from 20: one year per 365 game days, online or offline.
var CLIM = null;
function advanceAge(sec) {
  while (sec > 0 && L) {
    const a = L.age;
    if (a < 5) { const need = (5 - a) * 60; if (sec >= need) { L.age = 5; sec -= need; } else { L.age += sec / 60; sec = 0; } }
    else if (a < ADULT_AGE) { const need = (ADULT_AGE - a) * SEC_PER_YEAR; if (sec >= need) { L.age = ADULT_AGE; sec -= need; } else { L.age += sec / SEC_PER_YEAR; sec = 0; } }
    else { L.age += sec / (365 * SEC_PER_DAY) * (1 - (typeof buffM === 'function' ? buffM('slow') : 0)); sec = 0; }
  }
}
function dateStr(short) { const c = calendar(L.day); return short ? `${c.date} ${c.monthName.slice(0, 3)}, Y${c.year}` : `${c.date} ${c.monthName}, Year ${c.year}`; }
const fmtSpan = s => s < 3600 ? `${Math.max(1, Math.round(s / 60))} minutes` : s < 86400 * 2 ? `${(s / 3600).toFixed(1)} hours` : `${Math.round(s / 86400)} days`;
var SEASU; // made on first use: materials can compile before this line runs
function seasU() { return SEASU || (SEASU = { turn: { value: 0 }, bare: { value: 0 }, dry: { value: 0 }, snow: { value: 0 }, hot: { value: new THREE.Vector3(TERRITORY.demon.x, TERRITORY.demon.z, TERRITORY.demon.r) } }); }
// season looks are injected into existing materials: leaves turn and fall, grass dries, snow settles on upward faces
function seasonize(mat, mode) {
  if (!mat || mat.userData.seas) return; mat.userData.seas = mode;
  const prev = mat.onBeforeCompile, prevKey = mat.customProgramCacheKey && mat.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey ? mat.customProgramCacheKey.bind(mat) : null;
  mat.onBeforeCompile = (sh, r) => { if (prev) prev(sh, r);
    const SU = seasU(); for (const k in SU) sh.uniforms['uS' + k] = SU[k];
    sh.vertexShader = 'varying vec3 vSW; varying vec3 vSN;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
#ifdef USE_INSTANCING
vSW = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz; vSN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);
#else
vSW = (modelMatrix * vec4(transformed, 1.)).xyz; vSN = normalize(mat3(modelMatrix) * objectNormal);
#endif`);
    const body = {
      leaf: `float sh_ = fract(sin(dot(floor(vSW * 2.3), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
if (sh_ < uSbare) discard;
vec3 autumn = sh_ < .35 ? vec3(.78, .2, .07) : sh_ < .7 ? vec3(.9, .5, .1) : vec3(.86, .72, .2);
float lum_ = dot(diffuseColor.rgb, vec3(.3, .55, .15));
diffuseColor.rgb = mix(diffuseColor.rgb, autumn * (.55 + lum_ * 1.1), uSturn * smoothstep(.0, .25, uSturn + sh_ * .3 - .1));
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.93, .95, 1.), uSsnow * .55 * max(vSN.y, .3));`,
      grass: `float lum_ = dot(diffuseColor.rgb, vec3(.3, .55, .15));
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .66, .38) * (.45 + lum_ * 1.2), uSdry);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.9, .93, .98), uSsnow * .85);`,
      flower: `if (uSbare > .45 || uSsnow > .3) discard;`,
      ground: `float hot_ = 1. - smoothstep(uShot.z * .75, uShot.z * 1.05, distance(vSW.xz, uShot.xy));
float lum_ = dot(diffuseColor.rgb, vec3(.3, .55, .15));
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .55, .34) * (.5 + lum_ * 1.3), uSdry * .5 * (1. - hot_));
float sn_ = uSsnow * smoothstep(.55, .85, vSN.y) * (1. - hot_) * (.85 + .15 * sin(vSW.x * 1.7) * sin(vSW.z * 1.3));
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.9, .93, .98), clamp(sn_ * 1.1, 0., 1.));`,
      top: `diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.92, .94, .99), uSsnow * .8 * smoothstep(.2, .7, vSN.y));`,
    }[mode];
    sh.fragmentShader = 'varying vec3 vSW; varying vec3 vSN;\n' + Object.keys(SU).map(k => `uniform ${k === 'hot' ? 'vec3' : 'float'} uS${k};`).join('\n') + '\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + body); };
  mat.customProgramCacheKey = () => (prevKey ? prevKey() : '') + '_seas_' + mode; mat.needsUpdate = true;
}
{ // which materials get which season look
  for (const m of SWAY_MATS) seasonize(m.mat, m.mat.map && LEAF_MAT && m.mat.map === LEAF_MAT.map ? 'leaf' : 'top');
  const g = scene.getObjectByName('ground'); if (g) seasonize(g.material, 'ground');
}
// rain streaks and snowflakes in a box that travels with the camera
const PRECIP = (() => {
  const NR = isTouch ? 700 : 1400, NS = isTouch ? 900 : 1800, B = 36, H = 22;
  const rp = new Float32Array(NR * 6), rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(rp, 3));
  const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: 0xb8c8dc, transparent: true, opacity: 0, depthWrite: false }));
  const sp = new Float32Array(NS * 3), sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const snow = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: .09, transparent: true, opacity: 0, depthWrite: false }));
  rain.frustumCulled = snow.frustumCulled = false; rain.visible = snow.visible = false; scene.add(rain, snow);
  const R = [], S = []; for (let i = 0; i < NR; i++) R.push([Math.random() * B - B / 2, Math.random() * H, Math.random() * B - B / 2]);
  for (let i = 0; i < NS; i++) S.push([Math.random() * B - B / 2, Math.random() * H, Math.random() * B - B / 2, Math.random() * 6.28]);
  const wrap = v => ((v + B / 2) % B + B) % B - B / 2;
  return { tick(dt, rainK, snowK, wind, t) { const c = camera.position, base = c.y - 6;
    rain.visible = rainK > .02; snow.visible = snowK > .02;
    if (rain.visible) { const n = Math.floor(NR * Math.min(1, .25 + rainK)), wx = wind * 2.2; rain.material.opacity = .35 + .4 * rainK; rg.setDrawRange(0, n * 2);
      for (let i = 0; i < n; i++) { const d = R[i]; d[1] -= 14 * dt; d[0] += wx * dt; if (d[1] < 0) { d[1] += H; d[0] = Math.random() * B - B / 2; d[2] = Math.random() * B - B / 2; }
        const x = c.x + wrap(d[0] - c.x % B), z = c.z + wrap(d[2] - c.z % B), y = base + d[1]; rp.set([x, y, z, x - wx * .06, y + .8, z], i * 6); }
      rg.attributes.position.needsUpdate = true; }
    if (snow.visible) { const n = Math.floor(NS * Math.min(1, .2 + snowK)); snow.material.opacity = .6 + .4 * snowK; snow.material.size = .07 + .05 * snowK; sg.setDrawRange(0, n);
      for (let i = 0; i < n; i++) { const d = S[i]; d[1] -= (.9 + .5 * snowK) * dt; d[0] += (wind * 1.4 + Math.sin(t * .9 + d[3]) * .4) * dt; d[2] += Math.cos(t * .7 + d[3]) * .3 * dt; if (d[1] < 0) d[1] += H;
        sp.set([c.x + wrap(d[0] - c.x % B), base + d[1], c.z + wrap(d[2] - c.z % B)], i * 3); }
      sg.attributes.position.needsUpdate = true; } } };
})();
function climateTick(dt, sdt) {
  if (!L) return; if (L.snow === undefined) L.snow = 0;
  const cal = calendar(L.day), sun = sunInfo(cal.doy), look = seasonLook(cal.doy), outdoors = Math.abs(pos.x) <= 350;
  const demon = inLand('demon', pos.x, pos.z), steppe = inLand('beast', pos.x, pos.z);
  let kind = weatherAt(L.day * 2 + (L.hour >= 12 ? 1 : 0)); if (CLIM && CLIM.force) kind = CLIM.force; if (demon) kind = kind === 'clear' || kind === 'heatwave' ? kind : 'ash';
  const W = WEATHER[kind], night = L.hour < sun.rise || L.hour > sun.set;
  const temp = baseTemp(cal.doy) + diurnal(L.hour) * (W.swing ?? 1) * 5.5 + (W.dT || 0) + (demon ? 10 : steppe ? 2 : 0);
  let rain = W.rain || 0, snow = W.snow || 0, label = W.name;
  if (rain && temp < 1) { snow = Math.max(snow, rain * .8); rain = 0; label = 'Snow'; } else if (snow && temp > 3) { rain = Math.max(rain, snow * .6); snow = 0; label = 'Sleet'; }
  if (steppe && rain) { rain *= .6; }
  if (!CLIM) CLIM = { cloud: W.cloud || 0, rain, snow, fog: W.fog || 0, storm: W.storm || 0, wind: W.wind || .6, flash: 0, warnT: 0 };
  const k = CLIM.snap ? 1 : 1 - Math.exp(-dt / 20); CLIM.snap = false;
  CLIM.cloud += ((W.cloud || 0) - CLIM.cloud) * k; CLIM.rain += (rain - CLIM.rain) * k; CLIM.snow += (snow - CLIM.snow) * k;
  CLIM.fog += ((W.fog || 0) - CLIM.fog) * k; CLIM.storm += ((W.storm || 0) - CLIM.storm) * k; CLIM.wind += ((W.wind || .6) - CLIM.wind) * k;
  Object.assign(CLIM, { cal, sun, look, kind, temp, moon: moonLight(L.day), migrantsAway: cal.doy < 75 || cal.doy > 275,
    label: label + (night && CLIM.cloud < .6 ? ' · ' + moonName(L.day) : '') });
  // snow cover builds while it snows and melts above freezing (warmer = faster, rain melts it quickest)
  if (CLIM.snow > .15 && temp < 1.5) L.snow = Math.min(1, L.snow + CLIM.snow * sdt / 500);
  else if (temp > 1) L.snow = Math.max(0, L.snow - (temp - 1) * (1 + CLIM.rain * 3) * sdt / 6000);
  { const SU = seasU(); SU.turn.value = look.turn; SU.bare.value = look.bare; SU.dry.value = look.dry; SU.snow.value = L.snow; }
  PRECIP.tick(dt, outdoors ? CLIM.rain : 0, outdoors ? CLIM.snow : 0, CLIM.wind, performance.now() / 1000);
  // lightning: a flash, then thunder arriving later the farther away the strike was (sound travels ~340 m/s)
  CLIM.flash = Math.max(0, CLIM.flash - dt * 5);
  if (CLIM.storm > .5 && Math.random() < dt * .12 * CLIM.storm) { CLIM.flash = 1; const dist = 200 + Math.random() * 1600; if (SFX.thunder) setTimeout(() => SFX.thunder(Math.max(.15, 1 - dist / 2000) * (outdoors ? 1 : .4)), dist / 340 * 1000); }
  // the body feels the weather: deep cold and fierce heat drain energy outdoors (species resistances help)
  CLIM.warnT -= dt;
  if (outdoors && phase === 'play') {
    if (temp < 2) { L.energy = Math.max(0, L.energy - (2 - temp) * .006 * (1 - resist('cold')) * dt); if (temp < -2 && CLIM.warnT <= 0) { CLIM.warnT = 120; toast(`It is ${Math.round(temp)}°C. The cold drains your strength. Go indoors or eat to stay warm.`); } }
    else if (temp > 30) { L.energy = Math.max(0, L.energy - (temp - 30) * .008 * (1 - resist('fire') * .5) * dt); if (CLIM.warnT <= 0) { CLIM.warnT = 120; toast(`It is ${Math.round(temp)}°C. The heat tires you quickly. Find shade or water.`); } }
  }
  if (L.age >= ADULT_AGE && !L.seen20 && phase === 'play' && !$('age20')) showAge20();
}
function climateLight(day, duskK) {
  const c = CLIM.cloud, f = CLIM.fog;
  sun.intensity *= 1 - .82 * c; hemi.intensity *= 1 - .2 * c + CLIM.flash * 4;
  hemi.color.lerp(tmpC.set(0xb8c0c8), c * .6 * day);
  renderer.toneMappingExposure *= 1 - .28 * c;
  skyU.turbidity.value = 2 + 14 * c; skyU.rayleigh.value = 1.2 + 1.5 * c;
  scene.fog.color.lerp(tmpC.set(0x8c949c).multiplyScalar(.25 + .75 * day), c * .55).lerp(tmpC.set(0xdde4ff), CLIM.flash * .6);
  scene.fog.density += f * .045 + CLIM.rain * .01 + CLIM.snow * .016 + CLIM.storm * .006;
  // under a heavy sky you see the cloud deck, not blue: the sky dome gives way to the fog's grey
  const hide = Math.max((c - .55) / .35, (f - .3) / .4); if (hide > 0 && sky.visible) { if (hide >= .5) { sky.visible = false; scene.background = CLIM_BG.copy(scene.fog.color); } else renderer.toneMappingExposure *= 1 - .15 * hide; }
}
const CLIM_BG = new THREE.Color();
function offlineCatchUp() {
  if (!L || !L.savedAt) return; // the world clock runs offline for everyone; your own age only from 20
  const el = (Date.now() - L.savedAt) / 1000; if (el < 60) return; const grows = L.age >= ADULT_AGE;
  L.hour += el / SEC_PER_DAY * 24; const add = Math.floor(L.hour / 24); L.hour -= add * 24; L.day += add; if (grows) advanceAge(el);
  const doy = calendar(L.day).doy; L.snow = baseTemp(doy) < 3 && seasonLook(doy).bare > .5 ? .6 : 0; CLIM = null;
  setTimeout(() => toast(`While you were away, ${fmtSpan(el * 60)} of world time passed. It is now ${dateStr()}${grows ? `, and you are ${L.age.toFixed(1)}` : '. You are still young, so you did not age'}.`), 1800);
}
function showAge20() {
  const d = document.createElement('div'); d.id = 'age20'; d.className = 'screen show'; d.style.zIndex = 40;
  d.innerHTML = `<div class="card" style="width:min(620px,100%);max-height:86vh;display:flex;flex-direction:column">
  <h1 style="font-size:28px;text-align:center;margin:0 0 6px">You are twenty</h1><div class="sub" style="text-align:center">Read this once. It will not appear again.</div>
  <div id="a20s" style="overflow:auto;margin:12px 0;padding-right:6px;line-height:1.5;flex:1">
  <p>Until now your years passed only while you played: a minute for each year of early childhood, then ten minutes for each year of youth.</p>
  <p><b>From today, you live inside the world's own time.</b> The Azure Cradle keeps turning when you are away. 24 minutes of real life is one full day and night here, and your character grows one day older with every one of them, whether you are playing or not.</p>
  <p><b>Cultivators age slower to the eye.</b> Your years still count, but once you reach a realm your body keeps the face it had then and shows the years more slowly: half as fast in First Breath, a third in Rising Wind, a fifth in Twin Path, a tenth as a Open Sky. The old masters who look thirty may be two hundred.</p>
  <p>A year has 365 days, with the twelve months you know, January to December. Spring begins on 20 March, summer on 21 June, autumn on 22 September and winter on 21 December. Days grow long in summer and short in winter, and the moon waxes and wanes every 29 and a half days.</p>
  <p>The weather follows the seasons: spring showers, summer thunderstorms, autumn fog and falling leaves, winter snow that settles and melts. Deep cold and fierce heat sap your strength when you stay outside.</p>
  <p>When you return after time away, the world will tell you how long has passed. Villagers will have trained, travelled and grown older too.</p>
  <p>Your life is long, but it is not endless. Spend it well.</p></div>
  <button id="a20ok" class="on" disabled style="width:100%;opacity:.5">Scroll to the end to continue</button></div>`;
  document.body.appendChild(d);
  const s = d.querySelector('#a20s'), b = d.querySelector('#a20ok');
  const chk = () => { if (s.scrollTop + s.clientHeight >= s.scrollHeight - 6) { b.disabled = false; b.style.opacity = 1; b.textContent = 'I understand'; } };
  s.addEventListener('scroll', chk); setTimeout(chk, 300);
  b.onclick = () => { if (b.disabled) return; L.seen20 = true; save(true); d.remove(); };
}

const NATURE = { fruitTrees: [], vines: 0 };
{
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3(), col = new THREE.Color(), UPV = new THREE.Vector3(0, 1, 0);
  const hash = (x, z) => { const h = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return h - Math.floor(h); };
  const noise = (x, z) => { const ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz, sx = fx * fx * (3 - 2 * fx), sz = fz * fz * (3 - 2 * fz);
    const a = hash(ix, iz), b = hash(ix + 1, iz), c = hash(ix, iz + 1), d = hash(ix + 1, iz + 1); return a + (b - a) * sx + (c - a) * sz + (a - b - c + d) * sx * sz; };
  const nearAnyRoad = (x, z) => { let best = nearRoad(x, z); for (const R of ROAD_PTS) for (let i = 0; i < R.length - 1; i++) { const [ax, az] = R[i], [bx, bz] = R[i + 1], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return best; };
  const inTown = (x, z, pad = 0) => VILLAGES.some(V => Math.hypot(x - V.x, z - V.z) < V.r * .82 + pad) || Math.hypot(x - WILLOW.x, z - WILLOW.z) < 20 + pad;
  const wet = (x, z) => riverDist(x, z) < 5 || Math.hypot(x - 70, z - 60) < 22;

  // ---- 1. meadow grass that follows you everywhere: tall blades, seed heads, wildflowers; thicker in patches ----
  // grass blades: narrow, tapering, curving over; dark at the root and light at the tip; normals face the sky so a tuft is lit evenly like a real lawn
  const blade = new THREE.PlaneGeometry(.045, .55, 1, 3); blade.translate(0, .275, 0); { const bp = blade.attributes.position, cl = []; for (let i = 0; i < bp.count; i++) { const y = bp.getY(i); bp.setX(i, bp.getX(i) * (1 - y / .58)); bp.setZ(i, y * y * .45); const k = .3 + .55 * (y / .55); cl.push(k * .95, k, k * .9); } blade.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); }
  const seed = new THREE.PlaneGeometry(.04, .12); seed.translate(0, .62, .14); seed.setAttribute('color', new THREE.Float32BufferAttribute(Array(12).fill(1.1), 3));
  const tuftG = mergeGeometries([...[0, 1, 2, 3, 4, 5, 6].map(k => blade.clone().scale(1, .6 + (k % 3) * .25, 1).rotateY(k * .9).translate(Math.cos(k * 2) * .06, 0, Math.sin(k * 2) * .06))]);
  { const nn = tuftG.attributes.normal; for (let i = 0; i < nn.count; i++) nn.setXYZ(i, 0, 1, 0); }
  const grassM = std({ color: 0xffffff, roughness: .95, side: THREE.DoubleSide, vertexColors: true });
  const nearCut = m => { m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (length(vViewPosition) < 2.7) discard;'); }; }; nearCut(grassM); addSway(grassM, .22, 0, 1.4); seasonize(grassM, 'grass');
  
  const flowerG = (() => { const st = new THREE.CylinderGeometry(.008, .012, .5, 4); st.translate(0, .25, 0); st.setAttribute('color', new THREE.Float32BufferAttribute(Array(st.attributes.position.count * 3).fill(0).map((_, i) => [.25, .42, .18][i % 3] / .9), 3)); const hd = new THREE.IcosahedronGeometry(.055, 0); hd.scale(1, .5, 1); hd.translate(0, .52, 0); hd.setAttribute('color', new THREE.Float32BufferAttribute(Array(hd.attributes.position.count * 3).fill(1.15), 3)); const p = []; for (let k = 0; k < 5; k++) { const pe = new THREE.CircleGeometry(.045, 5); pe.rotateX(-Math.PI / 2 + .35); pe.translate(0, .51, .05); pe.rotateY(k * 1.2566); pe.setAttribute('color', new THREE.Float32BufferAttribute(Array(pe.attributes.position.count * 3).fill(1), 3)); p.push(pe); } return mergeGeometries([st.toNonIndexed(), hd.toNonIndexed(), ...p.map(g => g.toNonIndexed())]); })();
  const flowerM = std({ color: 0xffffff, roughness: .7, side: THREE.DoubleSide, vertexColors: true }); nearCut(flowerM); addSway(flowerM, .35, 0, 1.2); seasonize(flowerM, 'flower');
  const GN = isTouch ? 6500 : 11000, FN = isTouch ? 700 : 1200, CELL = .8, RAD = isTouch ? 30 : 40;
  const gIM = new THREE.InstancedMesh(tuftG, grassM, GN), fIM = new THREE.InstancedMesh(flowerG, flowerM, FN); gIM.receiveShadow = true; gIM.frustumCulled = fIM.frustumCulled = false; scene.add(gIM, fIM);
  const FLOWER_COLS = [0xf4e05a, 0xffffff, 0xe06080, 0x9a7ae8, 0x5aa8f0, 0xf09a3a, 0xf4b0d0];
  let gx = 1e9, gz = 1e9;
  NATURE.placeGrass = () => { gx = Math.round(pos.x / 6) * 6; gz = Math.round(pos.z / 6) * 6; let n = 0, nf = 0; const R = Math.ceil(RAD / CELL);
    for (let i = -R; i <= R && n < GN; i++) for (let j = -R; j <= R && n < GN; j++) { const cx = Math.floor(gx / CELL) + i, cz = Math.floor(gz / CELL) + j; if (i * i + j * j > R * R) continue;
      const h = hash(cx, cz), x = (cx + hash(cz, cx) ) * CELL, z = (cz + h) * CELL; const dens = noise(x * .06, z * .06), meadow = noise(x * .02 + 9, z * .02);
      const dl = inLand('demon', x, z), st = inLand('beast', x, z); if (h > .45 + dens * .55 || inTown(x, z) || wet(x, z) || nearAnyRoad(x, z) < 2.2 || (dl && h > .12)) continue;
      const y = groundY(x, z), k = (.55 + meadow * .9) * (.8 + h * .5); m4.compose(v.set(x, y - .02, z), q.setFromEuler(e.set(0, h * 40, 0)), s.set(k, k * (.8 + dens * .7), k)); gIM.setMatrixAt(n, m4);
      gIM.setColorAt(n, dl ? col.setHSL(.04, .2, .12 + h * .1) : st ? col.setHSL(.12 + meadow * .03, .45, .42 + h * .1) : col.setHSL(.21 + meadow * .08 + h * .03, .5 + dens * .2, .26 + h * .08 + (1 - meadow) * .04)); n++;
      if (nf < FN && !dl && hash(cz * 3.1, cx * 1.7) < .09 + meadow * .12) { const fx = x + .4, fz = z - .3; m4.compose(v.set(fx, groundY(fx, fz) - .02, fz), q.setFromEuler(e.set(0, h * 9, 0)), s.setScalar(.45 + h * .35)); fIM.setMatrixAt(nf, m4);
        fIM.setColorAt(nf, col.setHex(FLOWER_COLS[Math.floor(hash(cx * 7.7, cz * 5.3) * FLOWER_COLS.length)])); nf++; } }
    gIM.count = n; fIM.count = nf; gIM.instanceMatrix.needsUpdate = fIM.instanceMatrix.needsUpdate = true; if (gIM.instanceColor) gIM.instanceColor.needsUpdate = true; if (fIM.instanceColor) fIM.instanceColor.needsUpdate = true; };

  // ---- 2. vines: ivy climbing the trunks, lianas hanging in loops from tree to tree, and strands dangling from big crowns ----
  const vineM = std({ color: 0x4a5a2a, roughness: .9 }); addSway(vineM, .02, 2, .3);
  const ivyLeaf = new THREE.PlaneGeometry(.32, .32); ivyLeaf.translate(0, .16, 0);
  const ivyM = std({ map: LEAF_MAT.map, alphaTest: .45, side: THREE.DoubleSide, roughness: .8, color: 0x6a9a4a }); addSway(ivyM, .03, 1, 2);
  const vineGeos = [], leafSpots = [];
  const tube = (pts, r0, r1) => { const c = new THREE.CatmullRomCurve3(pts); const g = new THREE.TubeGeometry(c, Math.max(6, pts.length * 3), r0, 4, false); const p = g.attributes.position, n = p.count, per = 5;
    for (let i = 0; i < n; i++) { const seg = Math.floor(i / per), u = seg / (n / per - 1), cp = c.getPoint(Math.min(1, u)), k = (r0 + (r1 - r0) * u) / r0; p.setXYZ(i, cp.x + (p.getX(i) - cp.x) * k, cp.y + (p.getY(i) - cp.y) * k, cp.z + (p.getZ(i) - cp.z) * k); } vineGeos.push(g.toNonIndexed()); return c; };
  const trunks = []; // broadleaf trees from the world (x, z, scale) and the elven giants
  for (const c of TREE_COLS) { const T = c.tree; if (T.meshes[1].material === LEAF_MAT) trunks.push({ x: T.x, y: T.y, z: T.z, k: T.s.x, big: false }); }
  for (const C of CANOPY) trunks.push({ x: C.x, y: groundY(C.x, C.z), z: C.z, k: C.k, big: true });
  let sd = 4242; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (const T of trunks) { const tr = T.big ? 1.05 * T.k : .26 * T.k, top = T.big ? 13 * T.k : 3.6 * T.k;
    if (r() < (T.big ? .9 : .4)) { // ivy spiral up the trunk
      const turns = 1.5 + r() * 1.5, a0 = r() * 6.3, pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14, a = a0 + u * turns * 6.283, rr = tr * (1 - u * (T.big ? .3 : .45)) + .04; pts.push(new THREE.Vector3(T.x + Math.cos(a) * rr, T.y + u * top, T.z + Math.sin(a) * rr)); }
      const c = tube(pts, T.big ? .07 : .035, .015); for (let i = 0; i < (T.big ? 40 : 14); i++) { const u = r(), p = c.getPoint(u), out = new THREE.Vector3(p.x - T.x, 0, p.z - T.z).normalize(); leafSpots.push([p.x + out.x * .08, p.y, p.z + out.z * .08, Math.atan2(out.x, out.z), .7 + r() * .6]); } }
    if (T.big) for (let i = 0; i < 5; i++) { const a = r() * 6.3, rr = (3 + r() * 4) * T.k, x = T.x + Math.cos(a) * rr, z = T.z + Math.sin(a) * rr, y0 = T.y + 17 * T.k, len = (5 + r() * 7) * T.k; // strands hanging from the crown
      const pts = []; for (let k = 0; k <= 6; k++) pts.push(new THREE.Vector3(x + Math.sin(k * .9) * .2, y0 - len * k / 6, z + Math.cos(k * .7) * .2)); tube(pts, .04, .02); for (let k = 0; k < 4; k++) leafSpots.push([x, y0 - len * r(), z, r() * 6.3, .6]); } }
  // lianas: a woody vine sagging in a curve between two neighbouring trees, the way they hang in real rainforests
  let lianas = 0; const LMAX = isTouch ? 160 : 260;
  for (let i = 0; i < trunks.length && lianas < LMAX; i++) { const A = trunks[i]; for (let j = i + 1; j < trunks.length && lianas < LMAX; j++) { const B = trunks[j], d = Math.hypot(A.x - B.x, A.z - B.z);
    if (d < (A.big || B.big ? 7 : 4) || d > (A.big || B.big ? 26 : 11) || r() > (A.big || B.big ? .55 : .35)) continue;
    const ha = A.y + (A.big ? 11 + r() * 5 : 3.6 + r() * 1.4) * A.k, hb = B.y + (B.big ? 11 + r() * 5 : 3.6 + r() * 1.4) * B.k, sag = d * (.18 + r() * .2), pts = [];
    for (let k = 0; k <= 8; k++) { const u = k / 8; pts.push(new THREE.Vector3(A.x + (B.x - A.x) * u + Math.sin(u * 9 + i) * .15, ha + (hb - ha) * u - Math.sin(u * Math.PI) * sag, A.z + (B.z - A.z) * u)); }
    const c = tube(pts, .06, .05); lianas++; for (let k = 0; k < 7; k++) { const p = c.getPoint(r()); leafSpots.push([p.x, p.y - .1, p.z, r() * 6.3, .8]); }
    if (r() < .5) { const p = c.getPoint(.3 + r() * .4), dl = 1 + r() * 3; tube([p.clone(), p.clone().add(new THREE.Vector3(.1, -dl / 2, 0)), p.clone().add(new THREE.Vector3(0, -dl, .1))], .025, .01); } } }
  if (vineGeos.length) { const vm = new THREE.Mesh(mergeGeometries(vineGeos), vineM); vm.castShadow = true; scene.add(vm); }
  const ivy = new THREE.InstancedMesh(ivyLeaf, ivyM, leafSpots.length); leafSpots.forEach(([x, y, z, a, k], i) => { m4.compose(v.set(x, y, z), q.setFromEuler(e.set(-.4 + r() * .8, a, r() * .8 - .4)), s.setScalar(k)); ivy.setMatrixAt(i, m4); ivy.setColorAt(i, col.setHSL(.27 + r() * .06, .45, .32 + r() * .14)); }); scene.add(ivy);
  NATURE.vines = lianas;

  // ---- 3. fruit trees: orchards beside the farming villages and wild ones in the woods. They follow a season:
  // blossom (bees come to pollinate) -> small green fruit -> ripe fruit you can pick -> windfall on the ground that animals eat ----
  const FRUIT = [
    { id: 'apple', name: 'Red apple', col: 0xc8281e, green: 0x8ab040, bloom: 0xffe8f0, r: .09, T: { h: 3.8, crown: .7, spread: 1.05, leaf: [0x4f8a34, .28], tilt: 1.15 } },
    { id: 'pear', name: 'Golden pear', col: 0xd8c040, green: 0x9ab84a, bloom: 0xffffff, r: .085, T: { h: 4.6, crown: .6, spread: .85, leaf: [0x4a8030, .26], tilt: .85 } },
    { id: 'plum', name: 'Dusk plum', col: 0x5a2a6a, green: 0x7aa040, bloom: 0xf4f0ff, r: .07, T: { h: 3.4, crown: .72, spread: 1.15, leaf: [0x3f7a34, .3], tilt: 1.2 } },
    { id: 'peach', name: 'Sunpeach', col: 0xf0904a, green: 0x9ab040, bloom: 0xff9ac0, r: .09, T: { h: 3.2, crown: .75, spread: 1.2, leaf: [0x5a8a2a, .3], tilt: 1.25 } }];
  for (const F of FRUIT) ITEMS[F.id] = { name: F.name, tier: 'Common', price: 2, use: 'Eat', note: 'fresh fruit: energy and a little health', fruit: true };
  const spots = [], FRUIT_INIT = [];
  const tryTree = (x, z, f) => { if (inTown(x, z, -2) || wet(x, z) || nearAnyRoad(x, z) < 3 || blocked(x, z, 2.2, 0) || DOORS.some(D => Math.hypot(D.x - x, D.z - z) < 5) || spots.some(S => Math.hypot(S.x - x, S.z - z) < 4.5)) return; spots.push({ x, z, f }); };
  for (const V of [WILLOW, ...VILLAGES]) { if (V.race === 3) continue; const n = V.race === 1 ? 5 : 9, f0 = V.race === 1 ? 3 : V.race === 4 ? 3 : Math.floor(hash(V.x, V.z) * 3), a0 = hash(V.z, V.x) * 6.28, R0 = (V.r || 20) + 6;
    for (let i = 0; i < n; i++) { const row = Math.floor(i / 3), colI = i % 3, a = a0 + (colI - 1) * .16, rr = R0 + row * 5.5; tryTree(V.x + Math.cos(a) * rr, V.z + Math.sin(a) * rr, (f0 + (i % 5 === 4 ? 1 : 0)) % 4); } }
  for (let i = 0; i < 60; i++) { const T = trunks[Math.floor(r() * trunks.length)]; if (!T || T.big) continue; const a = r() * 6.3; tryTree(T.x + Math.cos(a) * 6, T.z + Math.sin(a) * 6, Math.floor(r() * 3)); }
  FRUIT.forEach((F, fi) => { const mine = spots.filter(S => S.f === fi); if (!mine.length) return; const G = BUILD_BROAD(F.T, 900 + fi * 31);
    const W = new THREE.InstancedMesh(G.wood, MAT.bark, mine.length), Lf = new THREE.InstancedMesh(G.leaves, LEAF_MAT, mine.length); W.castShadow = Lf.castShadow = true;
    // fruit hang under the outer leaves: pick points from the crown's leaf geometry that sit low and outside
    const lp = G.leaves.attributes.position, hangs = []; for (let t = 0; t < 3000 && hangs.length < 34; t++) { const i = Math.floor(r() * lp.count), x = lp.getX(i), y = lp.getY(i), z = lp.getZ(i); if (y > F.T.h * .45 && Math.hypot(x, z) > .8) hangs.push(new THREE.Vector3(x, y - .12, z)); }
    const fruitG = new THREE.SphereGeometry(1, 10, 8); fruitG.scale(1, fi === 1 ? 1.25 : 1, 1);
    const fruit = new THREE.InstancedMesh(fruitG, std({ color: 0xffffff, roughness: .45 }), mine.length * hangs.length), fallen = new THREE.InstancedMesh(fruitG, std({ color: 0xffffff, roughness: .7 }), mine.length * 6);
    mine.forEach((S, i) => { const y = groundY(S.x, S.z) - .05, rot = r() * 6.3, k = .85 + r() * .3; q.setFromEuler(e.set(0, rot, 0)); m4.compose(v.set(S.x, y, S.z), q, s.set(k, k, k)); W.setMatrixAt(i, m4); Lf.setMatrixAt(i, m4); Lf.setColorAt(i, col.setHex(F.T.leaf[0]).offsetHSL(r() * .03, 0, (r() - .5) * .08));
      const c = { x0: S.x - .25 * k, x1: S.x + .25 * k, z0: S.z - .25 * k, z1: S.z + .25 * k, y1: 20, tree: { x: S.x, y, z: S.z, q: q.clone(), s: s.clone(), i, meshes: [W, Lf], hp: 90 * k * k } }; colliders.push(c); TREE_COLS.push(c); treeCam.push({ x: S.x, z: S.z, r: 2.4 * k, y0: y + 1.6 * k });
      const ft = { x: S.x, z: S.z, y, k, rot, F, fi, i, fruit, fallen, hangs, id: 'fruit' + fi + '_' + i, off: r() * 6 }; NATURE.fruitTrees.push(ft); FRUIT_INIT.push(ft);
      hint(new THREE.Vector3(S.x, 0, S.z), 2.2 * k, () => { const st = fruitStage(ft); if (st !== 2) return ''; return L.nodes[ft.id] === L.day ? '' : `Pick ${F.name.toLowerCase()}s`; }, () => { L.nodes[ft.id] = L.day; const n = 2 + Math.floor(r() * 3); give(F.id, n); practice('herbalism', 1); setFruit(ft); }); });
    scene.add(W, Lf, fruit, fallen); });
  for (const ft of FRUIT_INIT) setFruit(ft);
  // season: each tree runs a 6-day cycle (offset per tree): days 0-1 blossom, 2-3 green fruit, 4-5 ripe; on the last day ripe fruit drops
  function fruitStage(ft) { const d = ((L ? L.day + (L.hour || 0) / 24 : 0) + ft.off) % 6; return d < 2 ? 0 : d < 3.5 ? 1 : 2; }
  function setFruit(ft) { const st = fruitStage(ft), picked = L && L.nodes[ft.id] === L.day, d = ((L ? L.day + (L.hour || 0) / 24 : 0) + ft.off) % 6, drop = st === 2 ? Math.max(0, (d - 4.5) / 1.5) : 0, n = ft.hangs.length;
    q.setFromEuler(e.set(0, ft.rot, 0)); const base = new THREE.Matrix4().compose(v.set(ft.x, ft.y, ft.z), q, s.setScalar(ft.k));
    for (let j = 0; j < n; j++) { const h = ft.hangs[j], keep = !(picked && j % 2 === 0) && !(drop > 0 && hash(j, ft.i) < drop) && !(CLIM && CLIM.look.bare > .3); const sz = st === 0 ? .07 : st === 1 ? ft.F.r * .55 : ft.F.r;
      m4.compose(v.copy(h), q.identity(), s.setScalar(keep ? sz / ft.k : 0)); m4.premultiply(base); ft.fruit.setMatrixAt(ft.i * n + j, m4); ft.fruit.setColorAt(ft.i * n + j, col.setHex(st === 0 ? ft.F.bloom : st === 1 ? ft.F.green : ft.F.col)); }
    for (let j = 0; j < 6; j++) { const a = j * 1.7 + ft.i, rr = .6 + (j % 3) * .7, x = ft.x + Math.cos(a) * rr, z = ft.z + Math.sin(a) * rr, on = st === 2 && hash(j + 3, ft.i) < drop + .15;
      m4.compose(v.set(x, groundY(x, z) + ft.F.r * .8, z), q.identity(), s.setScalar(on ? ft.F.r : 0)); ft.fallen.setMatrixAt(ft.i * 6 + j, m4); ft.fallen.setColorAt(ft.i * 6 + j, col.setHex(ft.F.col).offsetHSL(0, -.2, -.12)); }
    ft.fruit.instanceMatrix.needsUpdate = ft.fallen.instanceMatrix.needsUpdate = true; if (ft.fruit.instanceColor) ft.fruit.instanceColor.needsUpdate = true; if (ft.fallen.instanceColor) ft.fallen.instanceColor.needsUpdate = true; }
  NATURE.fruitStage = fruitStage; NATURE.setFruit = setFruit;
  NATURE.fruitT = 0;

  // ---- 4. things carried by the wind: leaves drifting down near trees, seeds and pollen over the meadows ----
  const PN = isTouch ? 90 : 160, pg = new THREE.BufferGeometry(), pp = new Float32Array(PN * 3), pvel = new Float32Array(PN * 3);
  pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); const leafDot = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(16, 16, 13, 6, .6, 0, 7); g.fill(); return new THREE.CanvasTexture(c); })();
  const drift = new THREE.Points(pg, new THREE.PointsMaterial({ map: leafDot, color: 0xb8a040, size: .16, transparent: true, alphaTest: .3, depthWrite: false })); drift.frustumCulled = false; scene.add(drift);
  for (let i = 0; i < PN; i++) pp[i * 3 + 1] = -999;
  NATURE.tick = (dt, t) => {
    const g = .45 + .35 * Math.sin(t * .11) + .25 * Math.sin(t * .37 + 1) + .15 * Math.sin(t * 1.3); WIND.gust.value = Math.max(.05, g) * (CLIM ? CLIM.wind : 1); WIND.t.value = t;
    const inside = Math.abs(pos.x) > 350; gIM.visible = fIM.visible = drift.visible = !inside; if (inside) return;
    if (Math.hypot(pos.x - gx, pos.z - gz) > 7) NATURE.placeGrass();
    NATURE.fruitT -= dt; if (NATURE.fruitT <= 0) { NATURE.fruitT = 4; for (const ft of NATURE.fruitTrees) if (Math.hypot(ft.x - pos.x, ft.z - pos.z) < 160) setFruit(ft); }
    const wx = WIND.gust.value * 2.2, wz = WIND.gust.value * 1.2;
    for (let i = 0; i < PN; i++) { const k = i * 3; if (pp[k + 1] < groundY(pp[k], pp[k + 2]) || Math.hypot(pp[k] - pos.x, pp[k + 2] - pos.z) > 30) {
        const a = Math.random() * 6.3, rr = 3 + Math.random() * 22, x = pos.x + Math.cos(a) * rr, z = pos.z + Math.sin(a) * rr; pp[k] = x; pp[k + 2] = z; pp[k + 1] = groundY(x, z) + 2 + Math.random() * 9; pvel[k + 1] = -.4 - Math.random() * .5; }
      pp[k] += (wx + Math.sin(t * 2 + i) * .8) * dt; pp[k + 2] += (wz + Math.cos(t * 1.7 + i) * .8) * dt; pp[k + 1] += (pvel[k + 1] + Math.sin(t * 3 + i * 1.3) * .5) * dt; }
    pg.attributes.position.needsUpdate = true; };
}

// ================= THE FOOD CHAIN IN MOTION =================
// Producers (grass, flowers, fruit) -> primary consumers (rabbits graze, deer browse and eat windfall fruit)
// -> predators (wolf packs hunt them; most chases fail, as in nature, because prey can outlast or out-turn them)
// -> scavengers (crows come to what the wolves leave) -> decomposers (the carcass rots to bones; the soil there
// grows a ring of flowers). Bees and butterflies pollinate flowers and blossom, which is what makes fruit.
// Rabbits breed fast, deer slowly, wolves not at all here: that is how prey numbers stay above predator numbers.

// ================= MERCHANT CARAVANS =================
// Merchants travel the roads between towns with a covered cart and a donkey, trade at the far gate for a while, then head back.
const CARAVANS = [];
const CARGO = [['salt and cloth', 'linen'], ['iron tools', 'grain'], ['dried fish', 'wool'], ['herbs and pills', 'leather'], ['pottery', 'honey'], ['lamp oil', 'furs'], ['spices from the south', 'timber'], ['dwarf-forged nails', 'apples'], ['silk', 'cheese']];
const CARAVAN_ROUTES = [7, 0, 1, 3, 4, 5, 11, 9, 8]; // indices into WORLD_ROADS
function cartMesh() { const g = new THREE.Group(), wood = std({ color: 0x6a4a2a, roughness: .9 }), canvas = std({ color: 0xd8ccb0, roughness: 1, side: THREE.DoubleSide });
  mesh(new THREE.BoxGeometry(1.3, .18, 2.2), wood, 0, .72, 0, g); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(.06, .35, 2.2), wood, sx * .62, .95, 0, g);
  const cov = new THREE.CylinderGeometry(.7, .7, 2, 14, 1, true, -Math.PI / 2, Math.PI); cov.rotateX(Math.PI / 2); mesh(cov, canvas, 0, 1.0, -.05, g);
  const wg = new THREE.CylinderGeometry(.45, .45, .08, 14); wg.rotateZ(Math.PI / 2); const wheels = [];
  for (const sx of [-1, 1]) for (const sz of [-.65, .65]) { const w = mesh(wg, wood, sx * .72, .45, sz, g); wheels.push(w); }
  for (const sx of [-1, 1]) { const sh = mesh(new THREE.BoxGeometry(.05, .05, 1.6), wood, sx * .35, .7, 1.85, g); }
  for (let i = 0; i < 3; i++) mesh(new THREE.BoxGeometry(.35, .3, .35), std({ color: [0x9a7a4a, 0x7a6a5a, 0xa08a6a][i], roughness: 1 }), -.3 + i * .3, .98, -.9, g);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return { g, wheels }; }
function spawnCaravans() { if (!BASE[0]) return; CARAVAN_ROUTES.forEach((ri, i) => { const road = WORLD_ROADS[ri]; if (!road) return;
  const pts = road.map(([x, z]) => new THREE.Vector3(x, 0, z)), curve = new THREE.CatmullRomCurve3(pts), len = curve.getLength();
  const { holder, rig } = makeNPC(BASE[i % 2 ? 1 : 0] || BASE[0], i % 2 ? M1(0x3a2a1a, 0x7a5a3a, 0x4a3a2a) : M0(0x2a1a10, 0x6a5a3a), 1.0); scene.add(holder);
  const cart = cartMesh(); scene.add(cart.g);
  const C = { curve, len, u: (i * .37) % 1, dir: i % 2 ? 1 : -1, wait: 0, g: holder, rig, st: { phase: 0 }, cart, cargo: CARGO[i % CARGO.length], name: ['Merchant Odo', 'Merchant Lyse', 'Trader Bram', 'Trader Wenna', 'Peddler Cobb', 'Merchant Ilsa', 'Trader Hrok', 'Merchant Pell', 'Trader Senna'][i], donkey: null, mx: null };
  const ends = [road[0], road[road.length - 1]].map(([x, z]) => { let best = null, bd = 1e9; for (const V of VILLAGES.concat([WILLOW])) { const d = Math.hypot(V.x - x, V.z - z); if (d < bd) { bd = d; best = V; } } return best; });
  C.from = ends[0]; C.to = ends[1]; CARAVANS.push(C);
  hint(holder.position, 2.4, () => holder.visible ? `Talk to ${C.name}` : '', () => { const there = C.dir > 0 ? C.to : C.from, back = C.dir > 0 ? C.from : C.to;
    toast(C.wait > 0 ? `${C.name}: "Trading day! I brought ${C.cargo[0]} to ${there.name}, and I'll carry ${C.cargo[1]} back to ${back.name}."` : `${C.name}: "On the road to ${there.name} with ${C.cargo[C.dir > 0 ? 0 : 1]}. The roads are safer in daylight, friend."`);
    if (L) { L.coins = L.coins || 0; } }); }); }
function caravanTick(dt, t) { if (!CARAVANS.length) return; const M = FAUNA.QM && FAUNA.QM.donkey;
  for (const C of CARAVANS) { const far = Math.hypot(C.g.position.x - pos.x, C.g.position.z - pos.z) > 160 || Math.abs(pos.x) > 350;
    const night = L && (L.hour < 6 || L.hour > 21);
    if (C.wait > 0) C.wait -= dt; else if (!night) { C.u += C.dir * 1.25 * dt / C.len; if (C.u >= 1 || C.u <= 0) { C.u = Math.max(0, Math.min(1, C.u)); C.dir *= -1; C.wait = 40 + Math.random() * 50; } }
    const moving = C.wait <= 0 && !night;
    C.g.visible = C.cart.g.visible = !far; if (C.donkey) C.donkey.visible = !far; if (far) continue;
    const p = C.curve.getPointAt(C.u), tg = C.curve.getTangentAt(C.u).multiplyScalar(C.dir), ang = Math.atan2(tg.x, tg.z), side = new THREE.Vector3(tg.z, 0, -tg.x);
    // order along the road: donkey in front, the cart behind it, the merchant walking beside the cart
    const cp = p.clone(); C.cart.g.position.set(cp.x, groundY(cp.x, cp.z), cp.z); C.cart.g.rotation.y = ang; if (moving) for (const w of C.cart.wheels) w.rotation.x += dt * 1.25 / .45;
    const mp = p.clone().addScaledVector(side, 1.2).addScaledVector(tg, .6); C.g.position.set(mp.x, groundY(mp.x, mp.z), mp.z);
    if (C.wait > 0 || night) { const want = Math.atan2(pos.x - mp.x, pos.z - mp.z); if (Math.hypot(pos.x - mp.x, pos.z - mp.z) < 6) C.g.rotation.y = want; else C.g.rotation.y = ang; } else C.g.rotation.y = ang;
    C.st.walk = moving ? 1 : 0; if (moving) C.st.phase += dt * 5.5; animate(C.rig, C.st, t);
    if (M && !C.donkey) { const m = SkeletonUtils.clone(M.scene); m.scale.setScalar(M.k); m.position.y = M.y0; m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } }); const g = new THREE.Group(); g.add(m); scene.add(g); C.donkey = g;
      C.mx = new THREE.AnimationMixer(m); C.act = {}; for (const c of M.anims) C.act[c.name] = C.mx.clipAction(c); }
    if (C.donkey) { const dp = p.clone().addScaledVector(tg, 2.6); C.donkey.position.set(dp.x, groundY(dp.x, dp.z), dp.z); C.donkey.rotation.y = ang;
      const a = C.act[moving ? 'Walk' : 'Idle'] || C.act.Idle; if (a && C.cur !== a) { a.reset().fadeIn(.3).play(); if (C.cur) C.cur.fadeOut(.3); C.cur = a; } C.mx.update(dt); } } }
const FAUNA = { list: [], carcasses: [], log: [], born: 0, kills: 0, fails: 0 };
// a beast form with a real animated body when we have one (wolf): the procedural body keeps its job as the size reference and hit box
function realQuad(kind) { const B = makeQuad(kind), M = kind === 'wolf' && FAUNA.QM && FAUNA.QM.wolf; if (!M) return B;
  const m = SkeletonUtils.clone(M.scene), k = M.k * (B.height * .92) / .9; m.scale.setScalar(k); m.position.y = M.y0 * k / M.k; m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
  B.g.children[0].visible = false; B.g.add(m); const mx = new THREE.AnimationMixer(m), act = {}; for (const c of M.anims) act[c.name] = mx.clipAction(c); let cur = null, bite = 0;
  const play = (n, f = .25, r = 1) => { const a = act[n] || act.Idle; a.timeScale = r; if (cur === a) return; a.reset().fadeIn(f).play(); if (cur) cur.fadeOut(f); cur = a; };
  const up = B.update; B.pounce = () => { bite = .7; act.Attack.setLoop(THREE.LoopOnce); cur = null; play('Attack', .1, 1.3); };
  B.update = (dt, speed, t) => { up(dt, speed, t); if (bite > 0) bite -= dt; else if (speed > 3) play('Gallop', .2, Math.min(1.6, speed / 8)); else if (speed > .15) play('Walk', .3, Math.max(.6, speed / 1.6)); else play(Math.sin(t * .2) > .6 ? 'Idle_2' : 'Idle', .5); mx.update(dt); };
  return B; }
for (const [k, it] of Object.entries({ meat: { name: 'Raw meat', tier: 'Common', price: 3, use: 'Eat', note: 'better cooked, but it fills you' }, hide: { name: 'Animal hide', tier: 'Common', price: 4 }, pelt: { name: 'Wolf pelt', tier: 'Fine', price: 12 } })) ITEMS[k] = it;
{
  const mat = c => std({ color: c, roughness: .95 }), UPV = new THREE.Vector3(0, 1, 0);
  const leg = (parent, x, y, z, len, r, m) => { const p = new THREE.Group(); p.position.set(x, y, z); parent.add(p); const l = new THREE.Mesh(new THREE.CylinderGeometry(r, r * .7, len, 6), m); l.position.y = -len / 2; l.castShadow = true; p.add(l); return p; };
  const blob = (parent, r, sx, sy, sz, m, x, y, z) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), m); b.scale.set(sx, sy, sz); b.position.set(x, y, z); b.castShadow = true; parent.add(b); return b; };
  const BUILD = {
    rabbit() { const g = new THREE.Group(), fur = mat(0x8a7560), pale = mat(0xe8e0d0); const body = new THREE.Group(); g.add(body);
      blob(body, .14, 1, .9, 1.35, fur, 0, .17, 0); const head = new THREE.Group(); head.position.set(0, .27, .17); body.add(head); blob(head, .085, 1, .95, 1.2, fur, 0, 0, 0);
      for (const s of [-1, 1]) { const e = blob(head, .03, .7, 2.8, .4, fur, s * .035, .1, -.02); e.rotation.z = s * .15; e.rotation.x = -.3; blob(head, .012, 1, 1, 1, mat(0x101010), s * .055, .02, .05); }
      blob(body, .05, 1, 1, 1, pale, 0, .2, -.19); return { g, body, head, legs: [leg(body, -.07, .1, .1, .1, .02, fur), leg(body, .07, .1, .1, .1, .02, fur), leg(body, -.08, .12, -.1, .13, .035, fur), leg(body, .08, .12, -.1, .13, .035, fur)] }; },
    deer() { const g = new THREE.Group(), fur = mat(0x9a6a40), pale = mat(0xeae0cc), dark = mat(0x2a1e18); const body = new THREE.Group(); g.add(body);
      blob(body, .3, 1, .95, 1.9, fur, 0, 1.0, 0); blob(body, .2, 1.1, 1, 1, pale, 0, 1.0, -.52);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(.09, .14, .6, 8), fur); neck.position.set(0, 1.28, .5); neck.rotation.x = .6; body.add(neck);
      const head = new THREE.Group(); head.position.set(0, 1.55, .68); body.add(head); blob(head, .11, .9, .9, 1.5, fur, 0, 0, .06); blob(head, .04, 1, 1, 1, dark, 0, -.02, .22);
      for (const s of [-1, 1]) { const e = blob(head, .05, .5, 1.4, .3, fur, s * .1, .12, -.04); e.rotation.z = s * .9; blob(head, .02, 1, 1, 1, dark, s * .075, .04, .1); }
      return { g, body, head, legs: [[-.13, .5], [.13, .5], [-.13, -.45], [.13, -.45]].map(([x, z]) => leg(body, x, .85, z, .85, .04, fur)) }; },
    wolf() { const g = new THREE.Group(), fur = mat(0x6e6a64), pale = mat(0xb8b2a8), dark = mat(0x1a1816); const body = new THREE.Group(); g.add(body);
      blob(body, .26, .95, .95, 1.75, fur, 0, .62, 0); blob(body, .2, 1, .9, 1, pale, 0, .55, .25);
      const head = new THREE.Group(); head.position.set(0, .82, .55); body.add(head); blob(head, .14, 1, .9, 1.1, fur, 0, 0, 0);
      const snout = new THREE.Mesh(new THREE.ConeGeometry(.07, .26, 8), pale); snout.rotation.x = Math.PI / 2; snout.position.set(0, -.03, .2); head.add(snout); blob(head, .025, 1, 1, 1, dark, 0, -.01, .33);
      for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(.045, .13, 4), fur); e.position.set(s * .07, .14, -.02); head.add(e); blob(head, .018, 1, 1, 1, mat(0xd8b040), s * .06, .03, .11); }
      const tail = new THREE.Group(); tail.position.set(0, .7, -.42); body.add(tail); const tl = blob(tail, .07, 1, 1, 4.2, fur, 0, -.1, -.22); tl.rotation.x = .7;
      return { g, body, head, tail, legs: [[-.11, .3], [.11, .3], [-.11, -.3], [.11, -.3]].map(([x, z]) => leg(body, x, .5, z, .5, .04, fur)) }; },
    crow() { const g = new THREE.Group(), m = mat(0x15151a); const body = new THREE.Group(); g.add(body); blob(body, .09, 1, .9, 1.8, m, 0, .12, 0); const head = new THREE.Group(); head.position.set(0, .2, .14); body.add(head); blob(head, .06, 1, 1, 1, m, 0, 0, 0);
      const bk = new THREE.Mesh(new THREE.ConeGeometry(.02, .09, 5), mat(0x2a2a2a)); bk.rotation.x = Math.PI / 2; bk.position.z = .08; head.add(bk);
      const wings = [-1, 1].map(s => { const w = new THREE.Group(); w.position.set(s * .06, .15, 0); body.add(w); const p = new THREE.Mesh(new THREE.PlaneGeometry(.32, .14), std({ color: 0x15151a, side: THREE.DoubleSide })); p.rotation.x = -Math.PI / 2; p.position.x = s * .16; w.add(p); return w; });
      return { g, body, head, wings, legs: [] }; } };
  const SPEC = { rabbit: { walk: 1.2, run: 7, fear: 7, herb: true, hp: 6, size: .25 }, deer: { walk: 1.4, run: 8.5, fear: 16, herb: true, hp: 30, size: 1 }, wolf: { walk: 1.6, run: 9.2, fear: 9, pred: true, hp: 45, size: .7 }, crow: { walk: .8, run: 6, fear: 5, hp: 3, size: .2, bird: true } };
  const okGround = (x, z) => Math.abs(x) < 340 && !blocked(x, z, .5, 0) && riverDist(x, z) > 5.5 && Math.hypot(x - 70, z - 60) > 22 && !VILLAGES.some(V => Math.hypot(x - V.x, z - V.z) < V.r) && Math.hypot(x, z) > 40;
  function spawn(type, x, z, home, baby) { const B = BUILD[type](); B.g.position.set(x, groundY(x, z), z); B.g.rotation.y = Math.random() * 6.3; if (baby) B.g.scale.setScalar(.55); scene.add(B.g);
    const A = { kind: 'animal', type, S: SPEC[type], ...B, home: home || new THREE.Vector3(x, 0, z), goal: null, state: 'idle', st: 0, hunger: Math.random() * .4, stam: 1, hp: SPEC[type].hp, dead: 0, ph: Math.random() * 9, baby: baby ? 120 : 0, lv: 1 };
    FAUNA.list.push(A); dress(A); return A; }
  // realistic animated bodies (Quaternius CC0 animals): skinned meshes with real gait cycles replace the blob bodies once loaded
  const QM = {}; FAUNA.QM = QM; const _bx = new THREE.Box3();
  function dress(A) { const key = A.type === 'deer' ? (A.stag ?? (A.stag = Math.random() < .4)) ? 'stag' : 'deer' : A.type; const M = QM[key]; if (!M || A.mx || A.dead) return;
    const m = SkeletonUtils.clone(M.scene); m.scale.setScalar(M.k * (A.type === 'wolf' ? .92 + Math.random() * .16 : .9 + Math.random() * .2)); m.position.y = M.y0 * m.scale.x / M.k;
    m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } }); A.body.visible = false; A.g.add(m); A.model = m;
    const mx = new THREE.AnimationMixer(m), act = {}; for (const c of M.anims) act[c.name] = mx.clipAction(c);
    A.mx = mx; A.act = act; A.cur = null; if (act.Death) { act.Death.setLoop(THREE.LoopOnce); act.Death.clampWhenFinished = true; } mx.update(Math.random() * 3); }
  function play(A, name, fade = .25, rate = 1) { const a = A.act[name] || A.act.Idle; if (!a) return; a.timeScale = rate; if (A.cur === a) return; a.reset().fadeIn(fade).play(); if (A.cur) A.cur.fadeOut(fade); A.cur = a; }
  (async () => { const AS = window.NINEFOLD_ASSETS || {}; for (const [key, file, h] of [['deer', 'q-deer', 1.55], ['stag', 'q-stag', 1.9], ['wolf', 'q-wolf', .9], ['cow', 'q-cow', 1.5], ['donkey', 'q-donkey', 1.45]]) {
    try { const g = await loader.loadAsync(AS['q_' + key] || `assets/${file}.glb`); _bx.setFromObject(g.scene); const k = h / (_bx.max.y - _bx.min.y); QM[key] = { scene: g.scene, anims: g.animations, k, y0: -_bx.min.y * k };
      for (const A of FAUNA.list) if (!A.dead && (A.type === key || (key !== 'wolf' && A.type === 'deer'))) dress(A); if (key === 'cow' || key === 'donkey') farmAnimals(key); } catch (e) { console.warn('animal model', key, e); } } })();
  // farm animals: cows and donkeys graze a pasture just outside each human village, walk between spots, chew, and keep away from you a little
  const FARM = []; FAUNA.FARM = FARM;
  function farmAnimals(key) { const M = QM[key]; for (const V of VILLAGES.concat([WILLOW])) { if (V.race !== 0 || V.mixed) continue; const n = key === 'cow' ? 3 + Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 2);
      let cx = null, cz = null; for (let t = 0; t < 30 && cx === null; t++) { const a = (V.x * 7 + V.z * 3 + t * 1.7) % 6.28, r = V.r + 9 + Math.random() * 6, x = V.x + Math.cos(a) * r, z = V.z + Math.sin(a) * r; if (okGround(x, z) || (!blocked(x, z, 1, 0) && riverDist(x, z) > 6 && Math.abs(x) < 280)) { cx = x; cz = z; } }
      if (cx === null) continue; V.pasture = V.pasture || [cx, cz]; [cx, cz] = V.pasture;
      for (let i = 0; i < n; i++) { const g = new THREE.Group(), x = cx + (Math.random() - .5) * 10, z = cz + (Math.random() - .5) * 10; g.position.set(x, groundY(x, z), z); g.rotation.y = Math.random() * 6.3; scene.add(g);
        const m = SkeletonUtils.clone(M.scene), k = M.k * (.9 + Math.random() * .2); m.scale.setScalar(k); m.position.y = M.y0 * k / M.k; m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } }); g.add(m);
        const mx = new THREE.AnimationMixer(m), act = {}; for (const c of M.anims) act[c.name] = mx.clipAction(c); mx.update(Math.random() * 4);
        FARM.push({ type: key, g, mx, act, cur: null, home: [cx, cz], goal: null, st: Math.random() * 8, state: 'eat', S: { size: 1.2 } }); } } }
  function farmTick(dt, t) { for (const F of FARM) { const dP = Math.hypot(F.g.position.x - pos.x, F.g.position.z - pos.z); F.g.visible = Math.abs(pos.x) < 350 && dP < 150; if (!F.g.visible) continue; F.st -= dt;
      let speed = 0; if (dP < 2.2) { F.goal = [F.g.position.x + (F.g.position.x - pos.x) * 2, F.g.position.z + (F.g.position.z - pos.z) * 2]; F.state = 'walk'; }
      if (F.state === 'walk' && F.goal) { speed = F.type === 'cow' ? 1.0 : 1.2; if (steer(F, F.goal[0], F.goal[1], speed, dt) < .6) { F.state = Math.random() < .65 ? 'eat' : 'idle'; F.st = 6 + Math.random() * 14; F.goal = null; } }
      else if (F.st <= 0) { F.goal = [F.home[0] + (Math.random() - .5) * 14, F.home[1] + (Math.random() - .5) * 14]; F.state = 'walk'; }
      F.g.position.y = groundY(F.g.position.x, F.g.position.z);
      if (dP < 90) { const a = F.act[speed ? 'Walk' : F.state === 'eat' ? 'Eating' : 'Idle']; a.timeScale = speed ? .9 : 1; if (F.cur !== a) { a.reset().fadeIn(.4).play(); if (F.cur) F.cur.fadeOut(.4); F.cur = a; } F.mx.update(dt); } } }
  // populations by habitat: rabbits on meadows and forest edges, deer in open woods, two wolf packs in the deep forests
  const place = (n, type, cx, cz, R, pack) => { for (let i = 0, t = 0; i < n && t < n * 40; t++) { const a = Math.random() * 6.3, r = Math.sqrt(Math.random()) * R, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r; if (!okGround(x, z)) continue; const A = spawn(type, x, z, new THREE.Vector3(cx, 0, cz)); A.R = R; if (pack) A.pack = pack; i++; } };
  place(14, 'rabbit', 10, 75, 45); place(10, 'rabbit', -70, 10, 40); place(10, 'rabbit', 110, 30, 50); place(8, 'rabbit', -40, -160, 60); place(8, 'rabbit', 60, -250, 60);
  place(6, 'deer', 100, 120, 55); place(5, 'deer', -90, 80, 45); place(6, 'deer', -150, -420, 80); place(5, 'deer', 120, -350, 70);
  place(3, 'wolf', 140, 140, 70, 'east'); place(3, 'wolf', -120, -480, 90, 'south');
  const herbCount = t => FAUNA.list.filter(A => A.type === t && !A.dead).length;
  const note = s => { FAUNA.log.unshift(`Day ${L ? L.day : 1}, ${L ? String(Math.floor(L.hour)).padStart(2, '0') + ':' + String(Math.floor((L.hour % 1) * 60)).padStart(2, '0') : ''} · ${s}`); FAUNA.log.length = Math.min(FAUNA.log.length, 14); };
  FAUNA.huntable = () => FAUNA.list.filter(A => !A.dead && A.g.visible && A.type !== 'crow');
  FAUNA.hit = (A, dmg) => { A.hp -= dmg; A.flee = 8; A.state = 'flee'; A.threat = pos.clone(); if (A.type === 'wolf') { A.state = 'flee'; }
    if (A.hp <= 0) { die(A, 'you'); L.hunted = (L.hunted || 0) + 1; ecoTake(A.type, A.g.position.x, A.g.position.z); if (A.type === 'deer') { L.deerKills = (L.deerKills || []).filter(d => d > L.day - 60); L.deerKills.push(L.day); } const meat = A.type === 'rabbit' ? 1 : 3; give('meat', meat, true); give(A.type === 'wolf' ? 'pelt' : 'hide', 1, true); practice('hunting', 3); gainXp(A.type === 'deer' ? 14 : A.type === 'wolf' ? 22 : 5, `hunting a ${A.type}`); toast(`You bring down the ${A.type}. +${meat} raw meat, +1 ${A.type === 'wolf' ? 'wolf pelt' : 'hide'}.`); } };
  const boneM = mat(0xe8e0cc), rotM = mat(0x4a2a22);
  function die(A, by) { A.dead = 1; A.state = 'dead'; FAUNA.kills += by === 'wolf' ? 1 : 0; const c = { x: A.g.position.x, z: A.g.position.z, type: A.type, meat: A.type === 'rabbit' ? 1 : 3, age: 0, g: A.g, crows: [] };
    if (A.mx) { play(A, 'Death', .15); c.model = true; } else { A.g.rotation.z = Math.PI / 2 * (Math.random() < .5 ? 1 : -1); A.g.position.y = groundY(c.x, c.z) + A.S.size * .3; A.body.traverse(o => { if (o.material) o.material = rotM; }); } A.g.visible = true; FAUNA.carcasses.push(c); return c; }
  // flowers that grow where a carcass has returned to the soil
  const ringG = new THREE.IcosahedronGeometry(.08, 0), ringIM = new THREE.InstancedMesh(ringG, std({ color: 0xffffff, roughness: .6 }), 40 * 14); ringIM.count = 0; scene.add(ringIM); let rings = 0;
  function bloom(x, z) { const m4 = new THREE.Matrix4(), col = new THREE.Color(), base = (rings % 40) * 14; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28 + Math.random() * .3, r = .4 + Math.random() * .9, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
      m4.compose(new THREE.Vector3(px, groundY(px, pz) + .25 + Math.random() * .15, pz), new THREE.Quaternion(), new THREE.Vector3(1, .6, 1)); ringIM.setMatrixAt(base + i, m4); ringIM.setColorAt(base + i, col.setHSL([.0, .12, .75, .9][i % 4] + Math.random() * .04, .75, .62)); }
    rings++; ringIM.count = Math.min(40, rings) * 14; ringIM.instanceMatrix.needsUpdate = true; if (ringIM.instanceColor) ringIM.instanceColor.needsUpdate = true; }
  // butterflies and bees: little pollinators near you, busiest around blossom and flowers by day
  const BF = []; { const wG = new THREE.PlaneGeometry(.09, .07); wG.translate(.045, 0, 0); for (let i = 0; i < (isTouch ? 14 : 24); i++) { const g = new THREE.Group(), m = std({ color: [0xf4c030, 0xffffff, 0x7ab0ff, 0xf08040, 0xd070e0][i % 5], side: THREE.DoubleSide, roughness: .6 });
      const w1 = new THREE.Mesh(wG, m), w2 = new THREE.Mesh(wG, m); w2.rotation.y = Math.PI; g.add(w1, w2); g.position.set(0, -999, 0); scene.add(g); BF.push({ g, w1, w2, ph: Math.random() * 9, tgt: new THREE.Vector3(), t: 0 }); } }
  const beeG = new THREE.BufferGeometry(), BN = 60, beeP = new Float32Array(BN * 3); beeG.setAttribute('position', new THREE.BufferAttribute(beeP, 3)); const bees = new THREE.Points(beeG, new THREE.PointsMaterial({ color: 0x2a2208, size: .05 })); bees.frustumCulled = false; scene.add(bees);
  const _d = new THREE.Vector3();
  function steer(A, gx, gz, speed, dt) { _d.set(gx - A.g.position.x, 0, gz - A.g.position.z); const d = _d.length(); if (d < .2) return d; _d.multiplyScalar(1 / d);
    let want = Math.atan2(_d.x, _d.z), cur = A.g.rotation.y, df = Math.atan2(Math.sin(want - cur), Math.cos(want - cur)); A.g.rotation.y = cur + df * Math.min(1, dt * (speed > 3 ? 6 : 3));
    const nx = A.g.position.x + Math.sin(A.g.rotation.y) * speed * dt, nz = A.g.position.z + Math.cos(A.g.rotation.y) * speed * dt;
    if (!blocked(nx, nz, A.S.size * .4, 0) && riverDist(nx, nz) > 4.8 && Math.abs(nx) < 345) { A.g.position.x = nx; A.g.position.z = nz; } else { A.g.rotation.y += 1.5 + Math.random(); A.goal = null; } return d; }
  function animate(A, moving, speed, t, dt) { if (A.mx) { // pick the gait from real speed so the feet don't slide: walk below ~3 m/s, gallop above
      if (A.state === 'dead') {} else if (moving && speed > 3) play(A, 'Gallop', .2, speed / (A.type === 'wolf' ? 8 : 8.5)); else if (moving) play(A, 'Walk', .3, speed / (A.type === 'wolf' ? 1.6 : 1.4));
      else if (A.state === 'graze' || A.state === 'eat') play(A, 'Eating', .4); else if (A.state === 'alert') play(A, A.type === 'wolf' ? 'Idle' : 'Idle_2', .3); else play(A, A.state === 'rest' && A.act.Idle_Headlow ? 'Idle_Headlow' : 'Idle', .4);
      A.mx.update(dt); return; }
    const ph = (A.ph += (moving ? speed * 2.2 : 0) * .016 + .001);
    if (A.type === 'rabbit') { A.body.position.y = moving ? Math.abs(Math.sin(ph * 2.2)) * (speed > 3 ? .22 : .08) : 0; A.legs.forEach((l, i) => l.rotation.x = moving ? Math.sin(ph * 2.2 + (i > 1 ? Math.PI : 0)) * .9 : 0); }
    else if (A.legs.length) A.legs.forEach((l, i) => l.rotation.x = moving ? Math.sin(ph * (speed > 3 ? 1.6 : 1) + [0, Math.PI, Math.PI * .5, Math.PI * 1.5][i]) * (speed > 3 ? .8 : .45) : 0);
    if (A.head) A.head.rotation.x = A.state === 'graze' ? 1.0 + Math.sin(t * 3 + A.ph) * .1 : A.state === 'alert' ? -.25 : 0;
    if (A.tail) A.tail.rotation.x = A.state === 'hunt' ? -.3 : .2 + Math.sin(t * 2) * .1; }
  let bfT = 0, logT = 0;
  FAUNA.tick = (dt, t) => { farmTick(dt, t); const inside = Math.abs(pos.x) > 350, night = L && (L.hour < 5.5 || L.hour > 21);
    for (const A of FAUNA.list) { const dP = Math.hypot(A.g.position.x - pos.x, A.g.position.z - pos.z); A.g.visible = !inside && dP < 170 && (!A.dead || A.dead === 1); if (A.dead && A.mx && dP < 120 && (A.dT = (A.dT || 0) + dt) < 4) A.mx.update(dt); if (A.dead || dP > 240 || A.type === 'crow') continue;
      const S = A.S; A.st -= dt; A.hunger = Math.min(1, A.hunger + dt * (S.pred ? .004 : .006)); if (A.baby > 0) { A.baby -= dt; A.g.scale.setScalar(.55 + .45 * (1 - A.baby / 120)); }
      let speed = 0, gx, gz;
      // fear: of predators (for prey) and of you
      let threat = null, td = 1e9; if (S.herb) { for (const W of FAUNA.list) { if (W.type !== 'wolf' || W.dead) continue; const d = W.g.position.distanceTo(A.g.position); if (d < S.fear * 1.6 && d < td) { td = d; threat = W.g.position; } } }
      const youFast = ((keys.ShiftLeft || touchRun) ? 1.6 : 1) * animalWary(); if (dP < S.fear * (S.pred ? 1.2 : 1) * youFast && dP < td && !(S.pred && A.hunger > .95)) { threat = pos; td = dP; }
      if (threat && A.state !== 'eat') { A.state = 'flee'; A.flee = S.herb ? 5 : 4; A.threat = threat.clone(); }
      if (A.state === 'flee') { A.flee -= dt; A.stam = Math.max(0, A.stam - dt * .06); if (A.flee <= 0 && !threat) { A.state = 'alert'; A.st = 3; } else { const away = A.g.position.clone().sub(A.threat || pos).setY(0).normalize(); const zig = A.type === 'rabbit' ? Math.sin(t * 5 + A.ph) * .9 : 0; gx = A.g.position.x + (away.x + away.z * zig) * 6; gz = A.g.position.z + (away.z - away.x * zig) * 6; speed = S.run * (.55 + .45 * A.stam); } }
      else if (S.pred && A.hunger > .55) { // the hunt: stalk slowly, then a short all-out chase that tires both animals
        if (!A.prey || A.prey.dead) { let best = null, bd = 70; for (const P of FAUNA.list) { if (!P.S.herb || P.dead) continue; const d = P.g.position.distanceTo(A.g.position); if (d < bd) { bd = d; best = P; } } A.prey = best; A.chase = 0; if (best) { for (const W of FAUNA.list) if (W.pack === A.pack && !W.dead && !W.prey) W.prey = best; } }
        if (A.prey) { A.state = 'hunt'; const d = A.prey.g.position.distanceTo(A.g.position); gx = A.prey.g.position.x; gz = A.prey.g.position.z;
          if (d > 18 && !A.chase) speed = S.walk * 1.1; else { A.chase = (A.chase || 0) + dt; speed = S.run * (.6 + .4 * A.stam); A.stam = Math.max(0, A.stam - dt * .07);
            if (d < (A.prey.type === 'rabbit' ? .7 : 1.3)) { const c = die(A.prey, 'wolf'); A.state = 'eat'; A.st = 25; A.carcass = c; A.hunger = .1; for (const W of FAUNA.list) if (W.pack === A.pack) { W.prey = null; W.chase = 0; if (!W.dead && W !== A) { W.state = 'eat'; W.st = 25; W.carcass = c; W.hunger = .15; } }
              note(`A wolf pack brought down a ${c.type} near ${zoneName(c.x, c.z)}.`); if (dP < 60) toast(`The wolves bring down a ${c.type}. Predators keep the herds healthy.`); }
            else if (A.chase > 14 || A.stam < .1) { FAUNA.fails++; if (dP < 60 && Math.random() < .5) toast(`The ${A.prey.type} outruns the wolves. Most hunts fail.`); note(`A ${A.prey.type} escaped the wolves.`); A.prey = null; A.chase = 0; A.state = 'rest'; A.st = 30; A.hunger = Math.min(A.hunger, .45); } } } }
      if (A.state === 'eat') { if (A.carcass) { gx = A.carcass.x + Math.sin(A.ph) * .9; gz = A.carcass.z + Math.cos(A.ph) * .9; speed = Math.hypot(gx - A.g.position.x, gz - A.g.position.z) > .5 ? S.walk : 0; } if (A.st <= 0) { A.state = 'rest'; A.st = 40; A.carcass = null; } }
      if (['idle', 'graze', 'alert', 'rest', 'walk'].includes(A.state) && !speed) {
        if (A.state === 'walk' && A.goal) { gx = A.goal.x; gz = A.goal.z; speed = S.walk; if (Math.hypot(gx - A.g.position.x, gz - A.g.position.z) < .5) { A.state = S.herb ? 'graze' : 'idle'; A.st = 4 + Math.random() * 10; } }
        else if (A.st <= 0) { if (S.herb && A.hunger > .3 && Math.random() < .6) { A.state = 'graze'; A.st = 5 + Math.random() * 8; }
          else { // wander inside the home range; deer drift to fruit trees to eat windfall
            let tx = A.home.x + (Math.random() - .5) * 2 * (A.R || 40), tz = A.home.z + (Math.random() - .5) * 2 * (A.R || 40);
            if (A.type === 'deer' && Math.random() < .3) { const ft = NATURE.fruitTrees.find(f => Math.hypot(f.x - A.g.position.x, f.z - A.g.position.z) < 60); if (ft) { tx = ft.x + 1.5; tz = ft.z + 1.5; } }
            A.goal = new THREE.Vector3(tx, 0, tz); A.state = 'walk'; } }
        if (A.state === 'graze') A.hunger = Math.max(0, A.hunger - dt * .03); A.stam = Math.min(1, A.stam + dt * .05); }
      let moving = false; if (gx !== undefined && speed > 0) { steer(A, gx, gz, speed, dt); moving = true; }
      if (dP < 120) animate(A, moving, speed, t, dt); A.g.position.y = groundY(A.g.position.x, A.g.position.z) + (A.type === 'rabbit' ? 0 : 0); }
    // carcasses: crows arrive once the wolves have eaten, then it rots to bones, then flowers grow there
    for (let i = FAUNA.carcasses.length - 1; i >= 0; i--) { const c = FAUNA.carcasses[i]; c.age += dt * (timeSpeed || 1); const dP = Math.hypot(c.x - pos.x, c.z - pos.z);
      const wolvesOn = FAUNA.list.some(W => W.carcass === c && W.state === 'eat');
      if (!wolvesOn && c.age > 20 && c.crows.length < (c.type === 'rabbit' ? 1 : 3) && dP < 150) { const a = Math.random() * 6.3; const C = spawn('crow', c.x + Math.cos(a) * 30, c.z + Math.sin(a) * 30); C.active = true; C.fly = 1; C.g.position.y += 20; C.carc = c; c.crows.push(C); if (dP < 40 && c.crows.length === 1) toast('Crows drop out of the sky to feed on what the wolves left.'); }
      if (c.age > 160 && !c.bones) { c.bones = true; c.g.scale.multiplyScalar(.5); c.g.traverse(o => { if (o.material) o.material = boneM; }); }
      if (c.age > 320) { c.g.parent && c.g.parent.remove(c.g); for (const C of c.crows) { C.dead = 2; C.g.parent && C.g.parent.remove(C.g); } FAUNA.list = FAUNA.list.filter(A => A.g !== c.g && !c.crows.includes(A)); bloom(c.x, c.z); note(`What was left near ${zoneName(c.x, c.z)} has gone back to the soil. Flowers are growing there.`); FAUNA.carcasses.splice(i, 1); } }
    for (const C of FAUNA.list) { if (C.type !== 'crow' || C.dead || !C.carc) continue; const c = C.carc, gy = groundY(C.g.position.x, C.g.position.z), dx = c.x - C.g.position.x, dz = c.z - C.g.position.z, d = Math.hypot(dx, dz);
      if (C.fly) { C.g.position.x += dx / (d || 1) * Math.min(d, 9 * dt); C.g.position.z += dz / (d || 1) * Math.min(d, 9 * dt); C.g.position.y = Math.max(gy, C.g.position.y - dt * (d < 4 ? 6 : .8)); C.g.rotation.y = Math.atan2(dx, dz); const f = Math.sin(t * 18) * .8; C.wings[0].rotation.z = f; C.wings[1].rotation.z = -f; if (d < 1.4 && C.g.position.y - gy < .1) C.fly = 0; }
      else { C.wings[0].rotation.z = .1; C.wings[1].rotation.z = -.1; C.head.rotation.x = Math.max(0, Math.sin(t * 6 + C.ph)) * .9; if (Math.random() < dt * .3) { C.g.rotation.y += (Math.random() - .5) * 2; } if (Math.hypot(pos.x - C.g.position.x, pos.z - C.g.position.z) < 5) { C.fly = 1; C.g.position.y += .5; C.carc = { x: c.x + 40, z: c.z + 40 }; } } }
    // births: rabbits breed when they are many and fed, deer once in a long while; caps keep it balanced
    logT -= dt; if (logT <= 0) { logT = 30; const rb = herbCount('rabbit'), dr = herbCount('deer');
      if (rb < 70 && L && L.hour > 6 && L.hour < 20) { const mom = FAUNA.list.find(A => A.type === 'rabbit' && !A.dead && A.hunger < .4 && Math.random() < .3 * Math.min(1.6, ecoX('rabbit', habitatAt(A.g.position.x, A.g.position.z) || 'forest'))); if (mom) { const k = spawn('rabbit', mom.g.position.x + 1, mom.g.position.z + 1, mom.home, true); k.R = mom.R; FAUNA.born++; note(`A rabbit kit was born near ${zoneName(k.g.position.x, k.g.position.z)}.`); } }
      if (dr < 30 && Math.random() < .12 * Math.min(1.6, ecoX('deer', 'forest'))) { const mom = FAUNA.list.find(A => A.type === 'deer' && !A.dead && A.hunger < .5); if (mom) { const k = spawn('deer', mom.g.position.x + 1.5, mom.g.position.z, mom.home, true); k.R = mom.R; FAUNA.born++; note(`A fawn was born near ${zoneName(k.g.position.x, k.g.position.z)}.`); } } }
    // pollinators
    const day = L && L.hour > 7 && L.hour < 19 && !inside; bfT -= dt;
    for (const B of BF) { if (!day) { B.g.visible = false; continue; } B.g.visible = true; B.t -= dt; if (B.t <= 0 || B.g.position.y < -100 || B.g.position.distanceTo(pos) > 30) { const a = Math.random() * 6.3, r = 3 + Math.random() * 18; B.tgt.set(pos.x + Math.cos(a) * r, 0, pos.z + Math.sin(a) * r); B.tgt.y = groundY(B.tgt.x, B.tgt.z) + .4 + Math.random() * 1.2; if (B.g.position.y < -100 || B.g.position.distanceTo(pos) > 30) B.g.position.copy(B.tgt); B.t = 2 + Math.random() * 4; }
      _d.subVectors(B.tgt, B.g.position); const d = _d.length(); if (d > .05) B.g.position.addScaledVector(_d.normalize(), Math.min(d, dt * 1.6)); B.g.position.y += Math.sin(t * 9 + B.ph) * .01 + WIND.gust.value * .003; B.g.position.x += WIND.gust.value * dt * .3;
      B.g.rotation.y = Math.atan2(_d.x, _d.z) - Math.PI / 2; const f = Math.sin(t * 22 + B.ph) * 1.1; B.w1.rotation.x = 0; B.w1.rotation.z = f; B.w2.rotation.z = -f; }
    bees.visible = day; if (day) { const ft = NATURE.fruitTrees.find(f => Math.hypot(f.x - pos.x, f.z - pos.z) < 25 && NATURE.fruitStage(f) === 0); const cx = ft ? ft.x : pos.x + 3, cz = ft ? ft.z : pos.z + 2, cy = ft ? ft.y + 2.6 : groundY(cx, cz) + .5;
      for (let i = 0; i < BN; i++) { const a = t * (1.5 + (i % 7) * .3) + i * 2.1, r = (ft ? 1.5 : .8) + Math.sin(t * 2 + i) * .6; beeP[i * 3] = cx + Math.cos(a) * r; beeP[i * 3 + 1] = cy + Math.sin(a * 1.7 + i) * (ft ? 1.2 : .3); beeP[i * 3 + 2] = cz + Math.sin(a) * r; } beeG.attributes.position.needsUpdate = true; bees.visible = !!ft; } };
  function zoneName(x, z) { const V = [WILLOW, ...VILLAGES].reduce((b, v) => Math.hypot(v.x - x, v.z - z) < Math.hypot(b.x - x, b.z - z) ? v : b); return V.name; }
  FAUNA.count = herbCount;
}

// ---- the world's own lore: how the heavens, gods and peoples of the Ninefold Sky work (original to this game) ----
function worldLore() { openPanel('World lore · the Ninefold Sky', () => { const P = (t, b) => `<div class="small" style="margin-top:6px"><b>${t}.</b> ${b}</div>`;
  const head = P('The nine skies', 'The world is nine heavens stacked like the rings of a tree. Azure Cradle is the first and lowest sky, where every life begins. Each sky above is thinner in matter and richer in qi. A soul climbs by cultivating: each realm (the first five are Forged Body, First Breath, Rising Wind, Twin Path and Open Sky) lets you touch a little more of the sky above.')
   + P('The gods', 'Gods are not makers of the world. They are cultivators who reached the ninth sky long ago. They live on the qi that rises from the lower skies, so they need the living worlds below. They cannot rule directly; they act through omens, blessings at meditation stones, and the champions they favour.')
   + P('Power must be earned', 'Qi gathers in you as you live, fight and learn, but a realm\'s wall only opens after a real trial: a worthy victory. Grinding weak foes cannot do it. Rarely, defeating a king-class foe lets a cultivator break through twice at once.')
   + P('The five peoples', 'Humans grow fastest and learn every skill quickly, but their lives are short. Elves were the first people of the forests: slow to grow, long-lived, pure against curses and venom; they eat little meat and hold to the truth. Beastkin carry the blood of great beasts, ranked from rabbit to dragon; the strongest bloodlines climb highest, and at the Rising Wind realm they learn to change shape. Dwarves were shaped in the mountain\'s heat: iron stomachs, fire-hard skin, the finest smiths, and an oath to a dwarf is as binding as law. Spiritborn are souls that fell from a higher sky into a body: they need little food and resist dark arts.')
   + P('Beasts, monsters and people', 'Life sits on a ladder of mind. Animals (rabbits, deer, wolves) are mindless and never change shape. Monster peoples (goblins, orcs, trolls, ogres, minotaurs) think and organise in camps under chiefs and kings; left alone, a monster grows stronger with the years. Demons are a thinking, hostile people of the Ember Wastes. Beastkin are people whose bloodline lets them take beast shape.')
   + P('Lands and peoples', 'Each people keeps its own land: humans in the Kingdom of Varendell, elves in the Silverleaf forests, beastkin on the Ashmane Steppe under Aurelion the Dragon King, dwarves in Ironhold Deeps, demons in the Ember Wastes. Only Accord, the free city, lets every people live as equals.')
   + P('Diet', 'Beastkin thrive on meat. Elves eat fruit and leaves and seldom touch flesh. Dwarves can stomach anything. Spiritborn barely need to eat. Humans eat everything but can sicken on raw meat.');
  return { head, rows: [] }; }); }
function natureJournal() { openPanel('Nature journal · how Azure Cradle lives', () => { const c = FAUNA.count;
  const head = `<div>Everything here feeds something else. Watch it happen around you:</div>
<div class="small" style="margin-top:6px"><b>The food chain.</b> Sun and rain grow grass, flowers and fruit (producers). Rabbits graze the meadows and deer browse the woods and eat fallen fruit (plant-eaters). Wolf packs stalk them, then sprint; most chases fail because prey can outlast them (predators). What the wolves leave, crows pick clean (scavengers). The remains rot to bones and feed the soil, and a ring of flowers grows there (decomposers). Bees and butterflies carry pollen between blossoms, and only pollinated blossom becomes fruit.</div>
<div class="small" style="margin-top:6px"><b>The seasons of a fruit tree.</b> Blossom (bees visit) → small green fruit → ripe fruit you can pick → windfall on the ground that deer come to eat.</div>
<div class="small" style="margin-top:6px"><b>Why the numbers stay balanced.</b> Rabbits breed fast, deer slowly, and there are far fewer wolves than prey. If wolves were many, the prey would vanish and then the wolves would starve.</div>
<div class="small" style="margin-top:6px"><b>What people make from it.</b> Farmers grow wheat → Ferncross mill grinds flour → bakers bake bread. Miners dig ore → smiths forge tools and weapons. Hunters take meat and hides → tanners and tailors make leather and clothes. Herbalists gather leaves and roots → alchemists brew pills.</div>
<div style="margin-top:8px;color:var(--gold)">Alive now: ${c('rabbit')} rabbits · ${c('deer')} deer · ${c('wolf')} wolves · ${FAUNA.born} born · ${FAUNA.kills} kills by wolves · ${FAUNA.fails} failed hunts · ${NATURE.fruitTrees.length} fruit trees · ${NATURE.vines} lianas</div>`;
  return { head, rows: FAUNA.log.length ? FAUNA.log.map(l => ({ label: l })) : [{ label: 'Nothing seen yet. Walk out into the meadows and woods.' }] }; }); }
