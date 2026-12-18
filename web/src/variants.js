// Beast variants: a real animal, then the same animal changed by spirit energy. Samba's rule (from the genre): keep the animal
// about 70% recognisable and change the other 30%, and make each step up look DIFFERENT, not just bigger.
// Shared names with the PC build (project memory /beast-variants.md):
//   tiers   Common · Elder · Awakened · Ascended · Sovereign · Beast Monarch, plus Blighted (the corrupted branch)
//   elements Ember · Frost · Storm · Shade · Dawn · Stone · Gale · Tide · Venom
// What each tier adds (the five mutation kinds: body shape, surface, face, energy, behaviour):
//   Common    the real animal.
//   Elder     1.4× size, heavier and darker, longer fangs. No magic yet.
//   Awakened  1.7×, glowing eyes, a faint aura, spirit veins on the flanks, one element trait (embers, frost, sparks...).
//   Ascended  2.3×, coat turns to a real colour morph picked by the element (white, golden, black, slate...), horns or crystal spines, a core glowing in the chest, elemental attacks.
//   Sovereign 3.1×, a new body plan: two heads, a fan of tails, wings or plated armour. Full elemental manifestation.
//   Beast Monarch  3.4×, gold-marked, crowned with horns, speaks; rules a territory.
//   Blighted  1.7×, corrupted: near-black coat, red eyes (and a second pair), black mist, glowing red cracks,
//             bone spurs growing on one side only. Always hostile.
import * as THREE from 'three';
import { makeQuad } from './beastforms.js';

export const TIERS = ['Common', 'Elder', 'Awakened', 'Ascended', 'Sovereign', 'Beast Monarch', 'Blighted'];
export const TIER_SIZE = [1, 1.4, 1.7, 2.3, 3.1, 3.4, 1.7];
export const TIER_HP = [1, 2.5, 5, 10, 20, 40, 12];
export const TIER_LV = [3, 8, 14, 22, 32, 45, 26];
export const ELEMENTS = {
  Ember: { col: 0xff5a1a, coat: 0xff8a6a, glow: 0x6a1800 }, Frost: { col: 0x9fe0ff, coat: 0xf4faff, glow: 0x5a7a90, pale: 1 },
  Storm: { col: 0xffe04a, coat: 0x6a6a74, glow: 0x2a2400 }, Shade: { col: 0x9a5aff, coat: 0x2a2234, glow: 0x14081e },
  Dawn: { col: 0xffd890, coat: 0xfff0c8, glow: 0x6a5020, pale: 1 }, Stone: { col: 0xc8e8ff, coat: 0x9a8a72, glow: 0x101418 },
  Gale: { col: 0xb8ffd8, coat: 0xd8ece0, glow: 0x2a4a3a, pale: 1 }, Tide: { col: 0x3aa0ff, coat: 0x6a9ac8, glow: 0x0a2a4a },
  Venom: { col: 0x7aff3a, coat: 0x5a7a3a, glow: 0x1a3a08 } };
// Real coat colours. Spirit energy changes a beast's colour the way real genetics do, so every coat is one a real animal
// can have (white tigers, golden tabbies, "black" tigers, the slate "blue" tiger of old reports, arctic and black wolves,
// white lions, polar, black, cinnamon and Kermode bears) rather than a paint tint. Elements pick the coat.
const MORPHS = {
  // tigers differ in BODY as well as coat (Samba's spec): the white is heavier with a broad head and ice-blue eyes; the snow tiger
  // is long, short-eared and big-pawed with yellow eyes; the black is lean and long-legged; the golden is round and soft-striped;
  // the saber-tooth has a short back, huge forequarters, sloping hips, a stub tail and long upper fangs; the dire is a heavier,
  // darker, thick-striped tiger. All colours are ones real (or once-real) cats have.
  tiger: { white: { col: 0xe2dccf, dark: 0xc8c0b2, belly: 0xf2efe8, stripe: 0x1a1614, stripeW: .8, eye: 0x9cc8e0, nose: 0xd89a9a, girth: .37, headK: 1.08, shoulder: 1.12, tail: { tip: 0x2b2522, n: 8, r: .06 } },
    snow: { col: 0xe6e4e0, dark: 0xcccac6, belly: 0xf4f4f2, stripe: 0xb8b4b0, thin: 1, eye: 0xe0cc6a, nose: 0x1a1414, len: 2.05, sh: .98, ear: [.055, .055, 'round'], paw: 1.3, guard: 0xffffff, tail: { tip: 0xb8b4b0, n: 12 } },
    frost: { col: 0xe2e6ea, dark: 0xc2cad2, belly: 0xf6f8fa, stripe: 0x3a4656, eye: 0xa8d0e8, nose: 0x3a3a40, girth: .36, shoulder: 1.1, ear: [.055, .06, 'round'], paw: 1.25, guard: 0xffffff, tail: { tip: 0x3a4656, n: 11 } },
    golden: { col: 0xe8c07c, dark: 0xd9a65a, belly: 0xf8f1e2, stripe: 0xa86a34, stripeW: 1.4, nose: 0xd89a9a, girth: .38, headK: 1.06, tail: { tip: 0xa86a34 } },
    black: { col: 0x251d18, dark: 0x141010, belly: 0x3a302a, stripe: 0x45403c, stripeW: .8, eye: 0xe0b020, nose: 0x141010, muzzle: 0x3a322c, girth: .3, sh: 1.12, headK: .92, tail: { tip: 0x0e0c0a, n: 11 } },
    blue: { col: 0x8a8d94, dark: 0x5e6168, belly: 0xdcdcd8, stripe: 0x1c1c20, nose: 0x3a3a40, tail: { tip: 0x1c1c20 } },
    red: { col: 0xc4501a, dark: 0x8a3210, belly: 0xf0dcc6, stripe: 0x140a06, stripeW: 1.3 },
    saber: { col: 0xa86a3a, dark: 0x7a4a24, belly: 0xe0cfb4, stripe: 0x3a2414, stripeW: .9, len: 1.6, sh: 1.25, girth: .37, shoulder: 1.28, hindK: .8, headK: 1.12, saber: 3.4, muzzle: 0xd8c8b0, nose: 0x2a1a14, tail: { n: 4, r: .065, stripes: false, tip: 0x3a2414 } },
    dire: { col: 0xb4561c, dark: 0x6e300e, belly: 0xe8d8c4, stripe: 0x0c0806, stripeW: 1.6, girth: .38, shoulder: 1.15, headK: 1.08, muzzle: 0xd0c4b4, tail: { r: .06 } },
    sable: { col: 0x9a6a34, dark: 0x5e3e1e, belly: 0xd8c8a8, stripe: 0x140e08 },
    dusk: { col: 0x6e6274, dark: 0x4a4050, belly: 0xc8c0cc, stripe: 0x1e1822, eye: 0xc8d060, nose: 0x2a2230, girth: .32, len: 2.0, tail: { tip: 0x1e1822, n: 10 } } }, // a muted plum-grey coat (Samba: purple is fine if it looks natural)
  wolf: { white: { col: 0xe6e1d6, dark: 0xcdc5b6, belly: 0xf6f3ec, tail: { tip: 0xd8d0c2 } }, snow: { col: 0xf2f0ea, dark: 0xdcd6cc, belly: 0xffffff, tail: { tip: 0xe6e0d6 } },
    golden: { col: 0xc8a678, dark: 0x86684a, belly: 0xece0c8 }, black: { col: 0x2a2826, dark: 0x181716, belly: 0x4a4642, tail: { tip: 0x121110 } },
    blue: { col: 0x9a9ca2, dark: 0x5a5c62, belly: 0xe6e6e6, guard: 0xffffff }, red: { col: 0xa8663a, dark: 0x5a3e2c, belly: 0xe2d2ba }, sable: { col: 0x6a5a48, dark: 0x3e3428, belly: 0xc8bca8 } },
  lion: { white: { col: 0xe8dcc6, belly: 0xfaf4e8, mane: 0xd6c4a2, tail: { tuft: 0xb8a684 } }, snow: { col: 0xf0e8d8, belly: 0xfffaf0, mane: 0xe4d6bc, tail: { tuft: 0xc8b898 } },
    golden: { col: 0xd8ae6a, belly: 0xf0e0c0, mane: 0xa6682a }, black: { col: 0xb08a52, belly: 0xe0cca8, mane: 0x1e140e, tail: { tuft: 0x140e0a } },
    blue: { col: 0xb4a68e, belly: 0xe4dac8, mane: 0x4a3e34 }, red: { col: 0xb87442, belly: 0xe8d0b0, mane: 0x5a2210 }, sable: { col: 0xa48452, belly: 0xdcc8a4, mane: 0x3a2414 } },
  bear: { white: { col: 0xece5d4, dark: 0xdad0ba, belly: 0xf2ecdc }, snow: { col: 0xf4f0e6, dark: 0xe2dccc, belly: 0xfaf6ec },
    golden: { col: 0xdccaa0, dark: 0xc4ae84, belly: 0xe6d8b8 }, black: { col: 0x1e1a18, dark: 0x121010, belly: 0x2c2622 },
    blue: { col: 0x6a4a30, dark: 0x40281a, belly: 0x7a5a3c, guard: 0xe8dcc8 }, red: { col: 0x8a4c24, dark: 0x5a3014, belly: 0x9c6038 }, sable: { col: 0x4a3424, dark: 0x2e2016, belly: 0x5a4030 } } };
const EL_MORPH = { Frost: 'white', Gale: 'white', Dawn: 'golden', Shade: 'black', Storm: 'blue', Stone: 'blue', Tide: 'blue', Ember: 'red', Venom: 'sable' };
const TIGER_MORPH = { Frost: 'frost', Gale: 'white', Dawn: 'golden', Shade: 'black', Storm: 'blue', Stone: 'saber', Tide: 'snow', Ember: 'red', Venom: 'dusk' };
const shade = (c, k) => { const C = new THREE.Color(c); C.multiplyScalar(k); return C.getHex(); };
function coatFor(kind, tier, el) { const M = MORPHS[kind] || {}, Q = {};
  if (tier === 6) return { col: 0x2e2228, dark: 0x1a1216, belly: 0x4a3a3e, stripe: kind === 'tiger' ? 0x0a0608 : undefined, mane: 0x120a0c, guard: 0x5a1a1a, tail: { tip: 0x0a0608, tuft: 0x0a0608 } };
  if (tier === 5) return M.golden ? { ...M.golden, guard: 0xfff0c0 } : null;
  if (tier === 1) return M.dire || null; // Elder: the natural coat (a tiger turns into the heavier, darker dire tiger)
  if (tier >= 2) { let k = kind === 'tiger' ? TIGER_MORPH[el] : EL_MORPH[el]; if (k === 'white' && tier >= 4 && kind !== 'tiger') k = 'snow'; return M[k] || null; }
  return null; }
export const SHAPES = ['twin', 'tails', 'wings', 'armour'];
const SHAPE_NAME = { twin: 'Twin-headed', tails: 'Nine-tailed', wings: 'Winged', armour: 'Armoured' };
const BASE = { wolf: 'Wolf', tiger: 'Tiger', lion: 'Lion', bear: 'Bear' };
export function variantName(kind, tier, el, shape) { const b = BASE[kind] || kind;
  if (tier === 0) return b; if (tier === 1) return `Elder ${b}`; if (tier === 6) return `Blighted ${b}`;
  if (tier === 5) return `${el} ${b} Monarch`; if (tier === 4) return `${SHAPE_NAME[shape]} ${el} ${b}`; return `${el} ${b}`; }

const em = (col, op = 1) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.2, roughness: .3, transparent: op < 1, opacity: op });
const bone = () => new THREE.MeshStandardMaterial({ color: 0xe8e0cc, roughness: .5 });
var DOT = null; function dotTex() { if (DOT) return DOT; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.4, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); DOT = new THREE.CanvasTexture(c); return DOT; }
function particles(n, col, R, H, size) { const g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), sp = [];
  for (let i = 0; i < n; i++) { a.set([(Math.random() - .5) * R * 2, Math.random() * H, (Math.random() - .5) * R * 2.6], i * 3); sp.push(.2 + Math.random() * .6); }
  g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color: col, size: size * 1.8, map: dotTex(), transparent: true, opacity: col === 0x050308 ? .55 : .9, depthWrite: false, blending: col === 0x050308 ? THREE.NormalBlending : THREE.AdditiveBlending }));
  p.userData = { sp, H }; p.frustumCulled = false; return p; }
function tickParticles(p, dt) { const a = p.geometry.attributes.position, { sp, H } = p.userData; for (let i = 0; i < sp.length; i++) { let y = a.getY(i) + sp[i] * dt; if (y > H) y = 0; a.setY(i, y); } a.needsUpdate = true; }
const groupChain = root => { const out = []; let c = root.children.find(o => o.isGroup); while (c) { out.push(c); c = c.children.find(o => o.isGroup); } return out; };

// kind: wolf | tiger | lion | bear;  tier 0..6;  el: element name;  shape: for Sovereigns
export function makeVariant(kind, tier, el = 'Ember', shape = 'tails') {
  const M = makeQuad(kind, coatFor(kind, tier, el)), P = M.parts, { body, head, tail, segs, coat, hs, bh, L2, G, S } = P, E = ELEMENTS[el] || ELEMENTS.Ember;
  const fx = [], extraHeads = [], extraTails = [], wings = [];
  const blighted = tier === 6, col = blighted ? 0xff2a1a : tier === 5 ? 0xffd860 : E.col;
  const add = (o, parent = body) => { o.castShadow = true; parent.add(o); return o; };
  const fang = (len) => { for (const s of [-1, 1]) { const f = add(new THREE.Mesh(new THREE.ConeGeometry(hs * .07, len, 6), bone()), head); f.rotation.x = Math.PI; f.position.set(s * hs * .22, -hs * .45 - len * .35, hs * .85); } };
  // ---- surface: coat colour ----
  // (the colour itself is in the fur texture, from coatFor; only the Monarch's gold gets a sheen, and corruption a faint red bleed)
  if (tier === 5) { coat.emissive = new THREE.Color(0x3a2408); coat.metalness = .25; coat.roughness = .6; }
  if (blighted) coat.emissive = new THREE.Color(0x140004);
  // ---- face ----
  if (tier >= 1) fang(hs * (tier === 1 ? .45 : .6));
  if (tier >= 2) for (const s of [-1, 1]) { const e = add(new THREE.Mesh(new THREE.SphereGeometry(hs * .17, 10, 8), em(col)), head); e.position.set(s * hs * .45, hs * .2, hs * .76); const hl = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex(), color: col, transparent: true, opacity: .45, depthWrite: false, blending: THREE.AdditiveBlending })); hl.scale.setScalar(hs * .7); e.add(hl); }
  if (blighted) for (const s of [-1, 1]) { const e = add(new THREE.Mesh(new THREE.SphereGeometry(hs * .09, 8, 6), em(0xff2a1a)), head); e.position.set(s * hs * .25, hs * .55, hs * .62); }
  // ---- energy: veins, core, aura ----
  if (tier >= 2 && !blighted) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const v = add(new THREE.Mesh(new THREE.CapsuleGeometry(G * .018, L2 * (.5 + i * .15), 3, 6), em(col, .4))); v.rotation.x = Math.PI / 2 + (i - 1) * .25; v.position.set(s * G * .93, bh + (i - 1) * G * .3, L2 * .05); }
  if (tier >= 3 && !blighted) { const c = add(new THREE.Mesh(new THREE.SphereGeometry(G * .28, 14, 10), em(col, .9))); c.position.set(0, bh + G * .1, L2 * .75); }
  if (tier >= 2) { const p = particles(tier >= 4 ? 90 : 40, blighted ? 0x050308 : col, G * 1.6, S.sh * 1.8, blighted ? .22 : .07); p.position.y = 0; body.add(p); fx.push(p); }
  // ---- one element trait (Awakened and up) ----
  if (tier >= 2 && tier <= 5) {
    if (el === 'Ember' || el === 'Dawn') { const n = tier >= 3 ? 26 : 10; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, f = add(new THREE.Mesh(new THREE.ConeGeometry(hs * .22, hs * (1 + Math.random() * .8), 5), em(k % 3 ? col : 0xffc040, .85)), head); f.position.set(Math.cos(a) * hs * 1.1, Math.sin(a) * hs * 1.1 - hs * .1, -hs * .5); f.rotation.set(-.6, 0, a - Math.PI / 2); } }
    if (el === 'Frost' || el === 'Stone') { const n = tier >= 3 ? 9 : 4; for (let k = 0; k < n; k++) { const c = add(new THREE.Mesh(new THREE.OctahedronGeometry(G * (.25 + Math.random() * .2), 0), em(col, .75))); c.scale.y = 2.2; c.position.set((Math.random() - .5) * G * .6, bh + G * .95, L2 * (.7 - k / n * 1.4)); c.rotation.z = (Math.random() - .5) * .6; } }
    if (el === 'Storm') { for (let k = 0; k < 7; k++) { const b = add(new THREE.Mesh(new THREE.BoxGeometry(G * .04, G * .5, G * .04), em(col))); b.position.set(0, bh + G * 1.05, L2 * (.7 - k * .22)); b.rotation.z = k % 2 ? .7 : -.7; fx.push({ flick: b }); } }
    if (el === 'Shade') { const p = particles(50, 0x6a3aaa, G * .5, S.sh * 1.2, .18); p.position.set(0, bh, -L2 * 1.2); body.add(p); fx.push(p); }
    if (el === 'Gale') { for (let k = 0; k < 3; k++) { const r = add(new THREE.Mesh(new THREE.TorusGeometry(G * (1.3 + k * .25), G * .03, 6, 30, Math.PI * 1.3), em(col, .6))); r.position.set(0, bh, L2 * (.4 - k * .4)); fx.push({ spin: r, k }); } }
    if (el === 'Tide') { for (let k = 0; k < 8; k++) { const d = add(new THREE.Mesh(new THREE.SphereGeometry(G * .09, 8, 6), em(col, .7))); fx.push({ orbit: d, k }); } }
    if (el === 'Venom') { for (let k = 0; k < 4; k++) { const d = add(new THREE.Mesh(new THREE.SphereGeometry(hs * .07, 6, 5), em(col)), head); d.scale.y = 2; d.position.set((k - 1.5) * hs * .12, -hs * .8, hs * .9); fx.push({ drip: d, k, y0: d.position.y }); } } }
  // ---- body plan: horns and spines (Ascended and up) ----
  if (tier >= 3 && tier <= 5) { const hornM = tier === 5 ? em(0xffd860) : el === 'Frost' || el === 'Stone' ? em(col, .8) : new THREE.MeshStandardMaterial({ color: 0x2a2420, roughness: .4 });
    const n = tier === 5 ? 3 : 1; for (const s of [-1, 1]) for (let k = 0; k < n; k++) { const h = add(new THREE.Mesh(new THREE.ConeGeometry(hs * .14, hs * (1.5 - k * .35), 7), hornM), head); h.position.set(s * hs * (.35 + k * .22), hs * .8, -hs * (.1 + k * .15)); h.rotation.set(-.7, 0, -s * (.25 + k * .2)); } }
  if (tier === 4 || tier === 5) {
    if (shape === 'twin') { const h2 = head.clone(true); head.position.x -= hs * 1.05; h2.position.x += hs * 1.05; body.add(h2); extraHeads.push(h2);
      const nk = body.children.find(o => o.geometry && o.geometry.type === 'CylinderGeometry'); if (nk) { const n2 = nk.clone(); nk.position.x -= hs * .9; n2.position.x += hs * .9; body.add(n2); } }
    if (shape === 'tails' || tier === 5) { const n = tier === 5 ? 6 : 8; tail.rotation.y = 0; for (let k = 0; k < n; k++) { const t2 = tail.clone(true); t2.rotation.y = (k - (n - 1) / 2) * .17; t2.rotation.z = (k % 2 ? .1 : -.1); body.add(t2); extraTails.push(groupChain(t2)); } }
    if (shape === 'wings') { const wm = new THREE.MeshStandardMaterial({ color: E.coat, emissive: new THREE.Color(col).multiplyScalar(.25), side: THREE.DoubleSide, roughness: .8 });
      const span = S.len * 1.5, sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(span * .35, span * .12); sh.lineTo(span, span * .05); sh.lineTo(span * .82, -span * .12); sh.lineTo(span * .62, -span * .2); sh.lineTo(span * .42, -span * .3); sh.lineTo(span * .2, -span * .34); sh.lineTo(0, -span * .28); sh.lineTo(0, 0);
      const wg = new THREE.ShapeGeometry(sh), boneM = new THREE.MeshStandardMaterial({ color: 0x3a3028, roughness: .6 });
      for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(s * G * .55, bh + G * .85, L2 * .5); body.add(w); const m = new THREE.Mesh(wg, wm); m.rotation.x = Math.PI / 2; m.scale.x = s; m.castShadow = true; w.add(m);
        for (const [fx, fz] of [[1, .05], [.82, -.12], [.62, -.2], [.42, -.3]]) { const len = Math.hypot(fx, fz) * span, f = new THREE.Mesh(new THREE.CylinderGeometry(G * .03, G * .05, len, 5), boneM); f.rotation.order = 'YZX'; f.rotation.z = Math.PI / 2; f.rotation.y = -s * Math.atan2(fz, fx); f.position.set(s * fx * span / 2, .01, fz * span / 2); w.add(f); }
        wings.push({ w, s }); } }
    if (shape === 'armour' || tier === 5) { const am = new THREE.MeshStandardMaterial({ color: tier === 5 ? 0xd8b040 : 0x5a5a62, metalness: .7, roughness: .35 });
      for (let k = 0; k < 5; k++) { const pl = add(new THREE.Mesh(new THREE.SphereGeometry(G * .7, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), am)); pl.scale.set(1.25, .45, .7); pl.position.set(0, bh + G * .78, L2 * (.7 - k * .33)); }
      const cap = add(new THREE.Mesh(new THREE.SphereGeometry(hs * 1.02, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), am), head); cap.position.y = hs * .1; } }
  // ---- Blighted: cracks, bone spurs on one side, a swollen shoulder ----
  if (blighted) { for (let k = 0; k < 10; k++) { const s = k % 2 ? 1 : -1, c = add(new THREE.Mesh(new THREE.BoxGeometry(G * .03, G * (.4 + Math.random() * .4), G * .03), em(0xff2a1a))); c.position.set(s * G * .96, bh + (Math.random() - .5) * G * .8, L2 * (Math.random() * 1.6 - .8)); c.rotation.set(Math.random(), 0, Math.random() - .5); }
    for (let k = 0; k < 6; k++) { const b = add(new THREE.Mesh(new THREE.ConeGeometry(G * .09, G * (.5 + Math.random() * .5), 6), bone())); b.position.set(G * .8, bh + G * (.3 + Math.random() * .6), L2 * (.6 - k * .25)); b.rotation.z = -1.1 + Math.random() * .4; }
    const lump = add(new THREE.Mesh(new THREE.SphereGeometry(G * .7, 12, 10), coat)); lump.position.set(G * .55, bh + G * .5, L2 * .5); }
  if (tier === 5) { const light = new THREE.PointLight(0xffd070, 3, S.sh * 8, 2); light.position.set(0, S.sh * 1.6, 0); body.add(light); }
  const k = TIER_SIZE[tier]; M.g.scale.setScalar(k);
  const baseUpdate = M.update;
  M.update = (dt, speed, t) => { baseUpdate(dt, speed, t);
    for (const h2 of extraHeads) { h2.rotation.copy(head.rotation); h2.rotation.y = -head.rotation.y + .15; }
    extraTails.forEach((ch, j) => ch.forEach((s, i) => { const o = segs[i]; if (o) { s.rotation.x = o.rotation.x; s.rotation.y = o.rotation.y + Math.sin(t * 2 + j) * .08; } }));
    for (const { w, s } of wings) w.rotation.z = s * (Math.sin(t * (speed > 1 ? 6 : 1.4)) * (speed > 1 ? .6 : .15) + .2);
    for (const f of fx) { if (f.isPoints) tickParticles(f, dt); else if (f.flick) f.flick.visible = Math.random() < .6; else if (f.spin) f.spin.rotation.z = t * (1.5 + f.k * .5); else if (f.orbit) { const a = t * 1.5 + f.k * .785; f.orbit.position.set(Math.cos(a) * G * 1.4, bh + Math.sin(t * 2 + f.k) * G * .4, Math.sin(a) * G * 1.4); } else if (f.drip) { f.drip.position.y = f.y0 - ((t * .8 + f.k * .25) % 1) * hs * .8; } } };
  return Object.assign(M, { tier, el, shape, size: k, name: variantName(kind, tier, el, shape), col }); }
