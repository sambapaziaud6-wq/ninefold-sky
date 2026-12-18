// Beast forms of the beastfolk bloodlines, and the transformation effect.
// Four-legged forms (tiger, lion, wolf, bear, fox, cat) are built from body masses the way real
// quadrupeds are proportioned (deep chest, narrow waist, hips; legs with a knee in front and a hock behind),
// and walk with the real footfall order (left hind, left fore, right hind, right fore), switching to a
// gallop when fast. Serpent forms (snake, and the long Eastern dragon of the Dragon bloodline) are a
// body that follows the path its head travelled, so it slithers and swims through the air like the real thing.
import * as THREE from 'three';
import { makeDragon, updateDragon, breathe } from './dragon.js';

const M = new Map();
const mat = (color, o = {}) => { const k = color + JSON.stringify(o); if (!M.has(k)) M.set(k, new THREE.MeshStandardMaterial({ color, roughness: .95, ...o })); return M.get(k); };
function canvasTex(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.colorSpace = THREE.SRGBColorSpace; return t; }
const hex = c => '#' + c.toString(16).padStart(6, '0');

// fur coat, painted the way real fur is coloured: a darker saddle along the spine fading through the flank colour to a pale
// belly (countershading), fine hair streaks, and for tigers real stripe shapes: narrow double-pointed bars that taper at both
// ends, run down from the spine, fork or break now and then, and vary in width (S.wide: pseudo-melanistic, merged; S.thin: golden/snow).
function coatTex(S) { return canvasTex(512, 256, (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, hex(S.dark || S.col)); g.addColorStop(.3, hex(S.col)); g.addColorStop(.68, hex(S.col)); g.addColorStop(.86, hex(S.belly)); g.addColorStop(1, hex(S.belly)); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(${Math.random() < .5 ? '0,0,0' : '255,255,255'},${Math.random() * .07})`; c.fillRect(Math.random() * w, Math.random() * h, 1, 4 + Math.random() * 7); } // hair streaks
  if (S.guard) for (let i = 0; i < 900; i++) { c.fillStyle = hex(S.guard) + '30'; c.fillRect(Math.random() * w, Math.random() * h * .6, 1, 3 + Math.random() * 4); } // silver-tipped guard hairs
  if (S.stripe) { c.fillStyle = hex(S.stripe); const n = S.wide ? 18 : 26, wk = S.wide ? 2.2 : S.thin ? .55 : (S.stripeW || 1);
    const bar = (x, y0, y1, wd, bend) => { c.beginPath(); c.moveTo(x, y0); for (let y = y0; y <= y1; y += 4) { const u = (y - y0) / (y1 - y0), t = Math.sin(u * Math.PI) * wd; c.lineTo(x + Math.sin(u * 3 + bend) * 5 + bend * u * 10 - t, y); }
      for (let y = y1; y >= y0; y -= 4) { const u = (y - y0) / (y1 - y0), t = Math.sin(u * Math.PI) * wd; c.lineTo(x + Math.sin(u * 3 + bend) * 5 + bend * u * 10 + t, y); } c.fill(); };
    for (let i = 0; i < n; i++) { const x = (i + .5) / n * w + (Math.random() - .5) * 8, wd = (2.5 + Math.random() * 3.5) * wk, bend = (Math.random() - .5) * 1.4, end = h * (.55 + Math.random() * .25);
      if (Math.random() < .25) { bar(x, 0, end * .45, wd, bend); bar(x + 3, end * .55, end, wd * .8, bend); } else bar(x, 0, end, wd, bend); // broken bar
      if (Math.random() < .3) bar(x + 9 + bend * 6, end * .35, end * .8, wd * .6, bend + .5); } // a fork
    if (S.wide) { c.globalAlpha = .55; c.fillRect(0, 0, w, h * .14); c.globalAlpha = 1; } } // the dark merged saddle of a "black" tiger
}, [1, 1]); }

export const QUADS = {
  tiger: { sh: 1.05, len: 1.9, girth: .34, col: 0xd9782a, dark: 0xb85a1a, belly: 0xf4ece0, stripe: 0x1a1210, ear: [.07, .08, 'round'], earIn: 0xf0e8e0, snout: .2, muzzle: 0xf4f0e8, nose: 0x8a5050, tail: { n: 9, len: .11, r: .05, stripes: true, tip: 0x1a1210 }, spd: 2.1, roar: 1 },
  lion: { sh: 1.1, len: 1.85, girth: .34, col: 0xc49a5a, belly: 0xe8d4b0, mane: 0x6a3a18, ear: [.06, .06, 'round'], earIn: 0x8a6a4a, snout: .2, tail: { n: 9, len: .1, r: .035, tuft: 0x3a2210 }, spd: 1.9, roar: 1 },
  wolf: { sh: .85, len: 1.35, girth: .24, col: 0x7c7872, dark: 0x4a4642, belly: 0xd8d4cc, ear: [.055, .12, 'point'], earIn: 0xd8c8b8, snout: .26, tail: { n: 6, len: .09, r: .06, bush: true, tip: 0x2a2622 }, spd: 2.0 },
  bear: { sh: 1.25, len: 1.85, girth: .45, col: 0x5a3e2a, dark: 0x3a2818, belly: 0x6a4a32, ear: [.06, .05, 'round'], earIn: 0x3a2818, snout: .2, hump: true, tail: { n: 1, len: .08, r: .06 }, spd: 1.5, roar: 1 },
  fox: { sh: .62, len: 1.0, girth: .17, col: 0xc8642a, belly: 0xf4efe6, dark: 0xa04a1a, ear: [.05, .12, 'point'], earIn: 0x2a1a12, snout: .22, legCol: 0x2a1a12, tail: { n: 7, len: .1, r: .08, bush: true, tip: 0xf4efe6 }, spd: 1.8 },
  rabbit: { sh: .55, len: .8, girth: .2, col: 0xd8ccb8, belly: 0xf4f0ea, ear: [.05, .3, 'point'], earIn: 0xf0b8b8, snout: .05, hop: true, tail: { n: 1, len: .06, r: .08, bush: true, tip: 0xffffff }, spd: 2.1 },
  cat: { sh: .6, len: 1.0, girth: .17, col: 0xa8814f, belly: 0xece0cc, stripe: 0x6a4a28, ear: [.045, .08, 'point'], earIn: 0xe8b0a6, snout: .1, tail: { n: 9, len: .085, r: .03 }, spd: 1.9 },
};

function legMesh(len, r0, r1, m) { const g = new THREE.CylinderGeometry(r1, r0, len, 10); g.translate(0, -len / 2, 0); const o = new THREE.Mesh(g, m); o.castShadow = true; return o; }

export function makeQuad(kind, over) {
  const S = over ? { ...QUADS[kind], ...over, tail: { ...QUADS[kind].tail, ...(over.tail || {}) } } : QUADS[kind], g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const coat = new THREE.MeshStandardMaterial({ map: coatTex(S), roughness: 1 }), legM = S.legCol ? mat(S.legCol) : coat, dark = mat(0x1a1410, { roughness: .4 });
  const bh = S.sh * .74, L2 = S.len / 2, G = S.girth;
  const blob = (r, sx, sy, sz, x, y, z, m = coat) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 22, 14), m); o.scale.set(sx, sy, sz); o.position.set(x, y, z); o.castShadow = true; body.add(o); return o; };
  blob(G, .95, 1, L2 / G * .78, 0, bh, 0); // barrel
  const SH = S.shoulder || 1, HK = S.hindK || 1, drop = (1 - HK) * S.sh * .78; // shoulder mass; HK < 1 = hind legs shorter, back slopes down to the hips (saber-tooth)
  blob(G * 1.12 * SH, 1, 1.12, 1.05, 0, bh + G * .1 * SH, L2 * .5); // chest and shoulders
  blob(G * (HK < 1 ? .9 : 1.0), 1, 1, 1.05, 0, bh + .02 - drop, -L2 * .52); // hips
  if (S.hump) blob(G * .7, 1, .8, 1.1, 0, bh + G * .75, L2 * .45);
  // neck and head
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(G * .55, G * .8, S.len * .32, 14), coat); neck.position.set(0, bh + G * .55, L2 * .82); neck.rotation.x = .9; body.add(neck);
  const head = new THREE.Group(); head.position.set(0, bh + G * 1.05, L2 * 1.02); body.add(head);
  const hs = G * .7 * (S.headK || 1); const skull = new THREE.Mesh(new THREE.SphereGeometry(hs, 20, 14), coat); skull.scale.set(1, .9, 1.05); head.add(skull);
  const sn = new THREE.Mesh(new THREE.CapsuleGeometry(hs * .45, S.snout, 6, 12), coat); sn.rotation.x = Math.PI / 2; sn.position.set(0, -hs * .25, hs * .7 + S.snout * .3); sn.scale.set(1.15, 1, .9); head.add(sn); if (S.muzzle) { const mz = new THREE.Mesh(new THREE.SphereGeometry(hs * .36, 12, 10), mat(S.muzzle)); mz.scale.set(1.25, .8, 1); mz.position.set(0, -hs * .32, hs * .78 + S.snout * .45); head.add(mz); }
  const nose = new THREE.Mesh(new THREE.SphereGeometry(hs * .18, 10, 8), S.nose ? mat(S.nose, { roughness: .4 }) : dark); nose.position.set(0, -hs * .1, hs * .75 + S.snout * .8); head.add(nose);
  const jaw = new THREE.Group(); jaw.position.set(0, -hs * .45, hs * .3); head.add(jaw); const jm = new THREE.Mesh(new THREE.CapsuleGeometry(hs * .3, S.snout * .8, 4, 10), mat(S.belly)); jm.rotation.x = Math.PI / 2; jm.position.z = S.snout * .45 + hs * .2; jaw.add(jm);
  for (let k = 0; k < 2; k++) { const fang = new THREE.Mesh(new THREE.ConeGeometry(hs * (S.saber ? .07 : .05), hs * .22 * (S.saber || 1), 6), mat(0xf4f0e4, { roughness: .3 })); fang.rotation.x = Math.PI; fang.position.set((k ? 1 : -1) * hs * .2, -hs * .35 - (S.saber ? hs * .22 * (S.saber - 1) / 2 : 0), hs * .7 + S.snout * .62); head.add(fang); }
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(hs * .14, 12, 8), mat(S.eye || 0xd8a020, { roughness: .2, emissive: new THREE.Color(S.eye || 0xd8a020).multiplyScalar(.15).getHex() })); e.position.set(s * hs * .45, hs * .2, hs * .72); head.add(e); const p = new THREE.Mesh(new THREE.SphereGeometry(hs * .07, 8, 6), dark); p.scale.set(.5, 1, .5); p.position.set(s * hs * .48, hs * .2, hs * .82); head.add(p);
    const [er, eh, shape] = S.ear, ear = new THREE.Group(); ear.position.set(s * hs * .6, hs * .7, -hs * .1); ear.rotation.z = -s * .35; head.add(ear);
    const eo = shape === 'round' ? new THREE.Mesh(new THREE.SphereGeometry(er, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), coat) : new THREE.Mesh(new THREE.ConeGeometry(er, eh, 10), coat); eo.scale.z = .4; if (shape !== 'round') eo.position.y = eh / 2; else eo.scale.y = eh / er * 1.4; ear.add(eo);
    const ei = eo.clone(); ei.material = mat(S.earIn); ei.scale.multiplyScalar(.7); ei.scale.z = .2; ei.position.z += er * .15; ear.add(ei); }
  if (S.mane) { const mm = mat(S.mane); for (let k = 0; k < 46; k++) { const a = k / 46 * Math.PI * 2, rr = hs * (1.25 + Math.random() * .3); const c = new THREE.Mesh(new THREE.ConeGeometry(hs * .32, hs * 1.2, 6), mm); c.position.set(Math.cos(a) * rr * .9, Math.sin(a) * rr * .9 - hs * .1, -hs * .35 - Math.random() * hs * .4); c.rotation.set(-Math.PI / 2 + .4, 0, 0); c.lookAt(head.localToWorld(new THREE.Vector3(Math.cos(a) * rr * 3, Math.sin(a) * rr * 3, -hs * 1.6))); head.add(c); }
    const ms = new THREE.Mesh(new THREE.SphereGeometry(hs * 1.35, 16, 12), mm); ms.scale.set(1.05, 1.1, .9); ms.position.set(0, -hs * .15, -hs * .45); head.add(ms); }
  // legs: shoulder/hip, knee (front) or hock (hind), paw
  const legs = [];
  for (const [fx, fz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const hip = new THREE.Group(); hip.position.set(fx * G * .62, bh - G * .1 - (fz < 0 ? drop : 0), fz * L2 * .55); body.add(hip);
    const lk = fz < 0 ? HK : 1, ul = S.sh * .4 * lk, ll = S.sh * .38 * lk, PK = S.paw || 1, up = legMesh(ul, G * .42, G * .3, fz > 0 ? coat : coat); hip.add(up);
    const knee = new THREE.Group(); knee.position.y = -ul; hip.add(knee); knee.add(legMesh(ll, G * .24, G * .18, legM));
    const paw = new THREE.Mesh(new THREE.SphereGeometry(G * .26 * PK, 10, 8), legM); paw.scale.set(1, .55, 1.3); paw.position.set(0, -ll, G * .1); knee.add(paw);
    for (let c = -1; c <= 1; c++) { const cl = new THREE.Mesh(new THREE.ConeGeometry(G * .045, G * .16, 5), mat(0x2a2420, { roughness: .4 })); cl.rotation.x = Math.PI / 2 + .5; cl.position.set(c * G * .1, -ll - G * .06, G * .38); knee.add(cl); }
    legs.push({ hip, knee, front: fz > 0, side: fx }); }
  // tail
  const T = S.tail, tail = new THREE.Group(); tail.position.set(0, bh + G * .3, -L2 * 1.0); body.add(tail); const segs = []; let par = tail;
  for (let k = 0; k < T.n; k++) { const s = new THREE.Group(); s.position.z = k ? -T.len : 0; par.add(s); segs.push(s); const u = k / Math.max(1, T.n - 1);
    const rr = T.bush ? T.r * (.6 + Math.sin(u * Math.PI) * .7) : T.r * (1 - u * .4); const col = T.tip && k >= T.n - 2 ? mat(T.tip) : T.stripes && k % 2 ? mat(S.stripe || 0x1a1210) : coat;
    const m = new THREE.Mesh(new THREE.SphereGeometry(rr, 10, 8), col); m.scale.z = T.len / rr * .8; m.position.z = -T.len / 2; s.add(m); par = s; }
  if (T.tuft) { const tf = new THREE.Mesh(new THREE.SphereGeometry(T.r * 2.4, 10, 8), mat(T.tuft)); tf.scale.z = 1.6; tf.position.z = -T.len; par.add(tf); }
  const state = { ph: 0, bite: 0, t: 0 };
  return {
    g, kind, height: S.sh * 1.25, reach: S.len * .9 + .6, spd: S.spd, quad: true, roar: !!S.roar,
    parts: { body, head, jaw, tail, segs, legs, coat, hs, bh, L2, G, S },
    pounce() { state.bite = .45; },
    update(dt, speed, t) { // speed in m/s along the ground
      const run = Math.min(1, Math.max(0, (speed - S.sh * 1.6) / (S.sh * 2))), moving = speed > .1;
      const stride = S.sh * (1.1 + 1.6 * run); state.ph += speed * dt / stride * Math.PI * 2;
      const offs = S.hop ? [.15, .18, 0, .02] : run > .5 ? [0, .12, .55, .67] : [.25, .75, 0, .5]; // footfall order (fore L, fore R, hind L, hind R)
      const amp = moving ? (.42 + .28 * run) * Math.min(1, speed / (S.sh * .8)) : 0;
      legs.forEach((L, i) => { const p = state.ph + offs[i] * Math.PI * 2, sw = Math.sin(p), lift = Math.max(0, Math.cos(p));
        L.hip.rotation.x = -sw * amp; L.knee.rotation.x = (L.front ? -1 : 1) * (lift * amp * 1.5 + .08); });
      const bob = moving ? Math.abs(Math.sin(state.ph * (run > .5 ? 1 : 2))) * (.02 + .06 * run) * S.sh : Math.sin(t * 1.5) * .006;
      body.position.y = bob; body.rotation.x = moving ? Math.sin(state.ph) * .05 * run : 0;
      head.rotation.x = moving ? -Math.sin(state.ph * 2) * .04 : Math.sin(t * .6) * .05; head.rotation.y = moving ? 0 : Math.sin(t * .35) * .3;
      // tail: hangs and sways when calm, streams out behind for balance when running
      segs.forEach((s, k) => { s.rotation.x = k === 0 ? (-.9 + run * .75) : .1 - run * .08; s.rotation.y = Math.sin(t * (moving ? 3 : 1.4) - k * .6) * (.08 + (moving ? .05 : .1)); });
      if (state.bite > 0) { state.bite -= dt; const k = Math.sin((1 - state.bite / .45) * Math.PI); jaw.rotation.x = k * .6; body.rotation.x -= k * .18; body.position.z = k * .25 * S.sh; } else { jaw.rotation.x = moving ? 0 : Math.max(0, Math.sin(t * .4)) * .05; body.position.z = 0; }
    },
  };
}

// ---------------- serpent bodies: snake and the long Eastern dragon ----------------
function scaleTex(col, belly, sheen) { return canvasTex(256, 256, (c, w, h) => {
  c.fillStyle = hex(col); c.fillRect(0, 0, w, h); const rows = 12, cols = 10, cw = w / cols, rh = h / rows;
  for (let r = -1; r <= rows; r++) for (let k = -1; k <= cols; k++) { const x = (k + (r % 2) * .5) * cw, y = r * rh; const gr = c.createRadialGradient(x + cw / 2, y, 1, x + cw / 2, y + rh * .3, cw * .7); gr.addColorStop(0, hex(sheen)); gr.addColorStop(.75, hex(col)); gr.addColorStop(1, 'rgba(0,0,0,.45)'); c.fillStyle = gr; c.beginPath(); c.ellipse(x + cw / 2, y + rh * .2, cw * .52, rh * .95, 0, 0, Math.PI); c.fill(); }
  // belly plates along one edge of the texture (the underside of the tube)
  c.fillStyle = hex(belly); c.fillRect(0, h * .78, w, h * .22); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2; for (let x = 0; x < w; x += 12) { c.beginPath(); c.moveTo(x, h * .78); c.lineTo(x, h); c.stroke(); }
}, [24, 1]); }

export const SERPENTS = {
  dragon: { len: 16, r: .5, col: 0xc8d4e0, belly: 0xe8e0c8, sheen: 0xffffff, mane: 0xe8f0ff, horn: 0xe8dcc0, legs: true, fly: true, whisk: true, spd: 4.5, metal: .55 },
  snake: { len: 7, r: .26, col: 0x3a6a3a, belly: 0xd8d0a0, sheen: 0x8ac07a, spd: 1.6, metal: .15 },
};

export function makeSerpent(kind, sc = 1) {
  const S = { ...SERPENTS[kind] }; S.len *= sc; S.r *= sc; const NR = 70, NA = 14, g = new THREE.Group();
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(NR * (NA + 1) * 3), uv = new Float32Array(NR * (NA + 1) * 2), idx = [];
  for (let i = 0; i < NR; i++) for (let a = 0; a <= NA; a++) { const k = i * (NA + 1) + a; uv[k * 2] = i / (NR - 1) * S.len / 2; uv[k * 2 + 1] = a / NA; if (i < NR - 1 && a < NA) { const b = k + NA + 1; idx.push(k, b, k + 1, k + 1, b, b + 1); } }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
  const tex = scaleTex(S.col, S.belly, S.sheen); tex.repeat.set(1, 1);
  const skin = new THREE.MeshStandardMaterial({ map: tex, roughness: .42, metalness: S.metal, emissive: kind === 'dragon' ? 0x182030 : 0, side: THREE.DoubleSide });
  const body = new THREE.Mesh(geo, skin); body.castShadow = true; body.frustumCulled = false; g.add(body);
  const rad = u => S.r * (kind === 'dragon' ? (u < .08 ? .55 + u / .08 * .35 : u < .3 ? .9 + (u - .08) / .22 * .1 : Math.max(.06, 1 - (u - .3) / .7 * .94)) : (u < .06 ? .6 + u / .06 * .4 : Math.max(.05, 1 - (u - .06) / .94 * .95)));
  // head
  const head = new THREE.Group(); g.add(head); const hr = S.r * (kind === 'dragon' ? 1.05 : .9);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(hr, 20, 14), skin); skull.scale.set(1, .8, 1.2); head.add(skull);
  const snout = new THREE.Mesh(new THREE.CapsuleGeometry(hr * .55, hr * (kind === 'dragon' ? 1.3 : .6), 6, 12), skin); snout.rotation.x = Math.PI / 2; snout.position.set(0, -hr * .1, hr * (kind === 'dragon' ? 1.2 : .8)); snout.scale.set(1.2, .8, 1); head.add(snout);
  const jaw = new THREE.Group(); jaw.position.set(0, -hr * .35, hr * .3); head.add(jaw); const jm = new THREE.Mesh(new THREE.CapsuleGeometry(hr * .4, hr * (kind === 'dragon' ? 1.2 : .5), 4, 10), mat(S.belly)); jm.rotation.x = Math.PI / 2; jm.position.z = hr * .8; jaw.add(jm);
  const eyeM = mat(kind === 'dragon' ? 0x40c0ff : 0xe0c020, { emissive: kind === 'dragon' ? 0x2080ff : 0x302000, emissiveIntensity: 1.2, roughness: .1 });
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(hr * .16, 10, 8), eyeM); e.position.set(s * hr * .55, hr * .25, hr * .7); head.add(e); const sl = new THREE.Mesh(new THREE.SphereGeometry(hr * .06, 6, 6), mat(0x050505)); sl.scale.set(.35, 1.2, .4); sl.position.set(s * hr * .62, hr * .25, hr * .78); head.add(sl);
    if (kind === 'dragon') { const tine = (from, to, r) => { const c = new THREE.CatmullRomCurve3([from, from.clone().lerp(to, .5).add(new THREE.Vector3(0, r * 4, 0)), to]); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 10, r, 6), mat(S.horn, { roughness: .5 })); head.add(m); };
      const b0 = new THREE.Vector3(s * hr * .45, hr * .55, -hr * .1), b1 = new THREE.Vector3(s * hr * 1.0, hr * 1.6, -hr * 1.4), b2 = new THREE.Vector3(s * hr * 1.3, hr * 2.0, -hr * 2.6);
      tine(b0, b1, hr * .09); tine(b1, b2, hr * .06); tine(b1, b1.clone().add(new THREE.Vector3(s * hr * .2, hr * .9, hr * .1)), hr * .045); tine(b0.clone().lerp(b1, .4), b0.clone().lerp(b1, .4).add(new THREE.Vector3(s * hr * .3, hr * .6, hr * .3)), hr * .04);
      const br = new THREE.Mesh(new THREE.ConeGeometry(hr * .2, hr * .7, 6), skin); br.position.set(s * hr * .5, hr * .45, hr * .55); br.rotation.set(-1.2, 0, -s * .4); head.add(br); } }
  const whisk = []; if (S.whisk) for (const s of [-1, 1]) { const segs = []; let par = new THREE.Group(); par.position.set(s * hr * .5, -hr * .1, hr * 1.9); head.add(par);
    for (let k = 0; k < 8; k++) { const sg = new THREE.Group(); sg.position.z = k ? -hr * .4 : 0; par.add(sg); const m = new THREE.Mesh(new THREE.CylinderGeometry(hr * .025 * (1 - k / 9), hr * .03 * (1 - k / 9), hr * .42, 5), mat(S.mane)); m.rotation.x = Math.PI / 2; m.position.z = -hr * .2; sg.add(m); segs.push(sg); par = sg; }
    segs[0].rotation.y = s * 2.2; whisk.push({ segs, s }); }
  let mane = null; if (kind === 'dragon') { const mg = new THREE.ConeGeometry(S.r * .22, S.r * .9, 5); mane = new THREE.InstancedMesh(mg, mat(S.mane, { roughness: .7 }), 60); mane.frustumCulled = false; g.add(mane);
    const hm = mat(S.mane, { roughness: .8 }); for (let k = 0; k < 22; k++) { const c = new THREE.Mesh(new THREE.ConeGeometry(hr * .16, hr * 1.4, 5), hm); const a = (k / 22 - .5) * 2.6; c.position.set(Math.sin(a) * hr * .9, Math.cos(a) * hr * .7, -hr * .5 - (k % 3) * hr * .2); c.rotation.set(-2.0 + Math.cos(a) * .3, 0, -Math.sin(a) * .8); head.add(c); } }
  let tongue = null; if (kind === 'snake') { tongue = new THREE.Group(); tongue.position.set(0, -hr * .2, hr * 1.2); head.add(tongue); for (const s of [-1, 1]) { const tm = new THREE.Mesh(new THREE.CylinderGeometry(hr * .03, hr * .04, hr * .7, 4), mat(0xa01830)); tm.rotation.set(Math.PI / 2, 0, s * .25); tm.position.set(s * hr * .05, 0, hr * .35); tongue.add(tm); } }
  // four short legs with talons, on the dragon
  const legs = []; if (S.legs) for (const [u, s] of [[.16, -1], [.16, 1], [.5, -1], [.5, 1]]) { const lg = new THREE.Group(); g.add(lg); const up = legMesh(S.r * 1.3, S.r * .3, S.r * .22, skin); lg.add(up); const kn = new THREE.Group(); kn.position.y = -S.r * 1.3; lg.add(kn); kn.add(legMesh(S.r * 1.1, S.r * .2, S.r * .15, skin));
    for (let c = 0; c < 4; c++) { const cl = new THREE.Mesh(new THREE.ConeGeometry(S.r * .07, S.r * .45, 5), mat(S.horn, { roughness: .4 })); cl.position.set((c - 1.5) * S.r * .12, -S.r * 1.15, S.r * .15); cl.rotation.x = Math.PI / 2 + .9; kn.add(cl); } legs.push({ g: lg, kn, u, s }); }
  // the path the head travelled; the body is laid along it
  const trail = [], P = [], up = new THREE.Vector3(0, 1, 0), T = new THREE.Vector3(), Sd = new THREE.Vector3(), N = new THREE.Vector3(), q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), tmp = new THREE.Vector3();
  for (let i = 0; i < NR; i++) P.push(new THREE.Vector3());
  let tt = 0, travelled = 0;
  const api = {
    g, kind, serpent: true, fly: !!S.fly, height: S.r * 2.2, reach: S.r * 6 + 1, spd: S.spd, roar: kind === 'dragon',
    pounce() { api.bite = .5; }, bite: 0,
    reset(p, dir) { trail.length = 0; for (let i = 0; i <= 60; i++) trail.push(p.clone().addScaledVector(dir, -i * S.len / 60)); },
    update(dt, headPos, headDir, t, speed) {
      tt += dt; if (!trail.length) api.reset(headPos, headDir);
      // weave: the head swings side to side as it moves, like a swimming eel or a gliding long-dragon
      travelled += speed * dt; const side = new THREE.Vector3(headDir.z, 0, -headDir.x).normalize();
      const wv = Math.sin(travelled * (kind === 'dragon' ? .45 : 1.1)) * S.r * (kind === 'dragon' ? 2.2 : 1.6) * Math.min(1, speed / 2), bobv = S.fly ? Math.sin(travelled * .3 + tt * .6) * S.r * 1.4 : 0;
      const hp = headPos.clone().addScaledVector(side, wv); hp.y += bobv;
      if (hp.distanceTo(trail[0]) > S.len / 120) trail.unshift(hp); else trail[0].copy(hp);
      // sample the trail at equal arc lengths
      let ti = 0, acc = 0; const step = S.len / (NR - 1);
      P[0].copy(trail[0]);
      for (let i = 1; i < NR; i++) { let need = step; while (ti < trail.length - 1) { const d = trail[ti].distanceTo(trail[ti + 1]) - acc; if (d >= need) { acc += need; break; } need -= d; acc = 0; ti++; }
        if (ti >= trail.length - 1) { P[i].copy(P[i - 1]).addScaledVector(tmp.subVectors(P[i - 1], P[Math.max(0, i - 2)]).normalize().negate().multiplyScalar(-1), -step); if (!isFinite(P[i].x)) P[i].copy(P[i - 1]).addScaledVector(headDir, -step); }
        else { const a = trail[ti], b = trail[ti + 1]; P[i].copy(a).lerp(b, acc / Math.max(1e-6, a.distanceTo(b))); } }
      if (trail.length > ti + 4) trail.length = ti + 4;
      // idle: a slow breathing ripple runs down the body
      const pa = geo.attributes.position.array;
      for (let i = 0; i < NR; i++) { const u = i / (NR - 1); T.subVectors(P[Math.max(0, i - 1)], P[Math.min(NR - 1, i + 1)]); if (T.lengthSq() < 1e-8) T.copy(headDir); T.normalize();
        Sd.crossVectors(T, up); if (Sd.lengthSq() < 1e-6) Sd.set(1, 0, 0); Sd.normalize(); N.crossVectors(Sd, T).normalize();
        const r = rad(u) * (1 + Math.sin(tt * 1.8 - u * 6) * .02);
        for (let a = 0; a <= NA; a++) { const an = a / NA * Math.PI * 2 + Math.PI / 2, k = (i * (NA + 1) + a) * 3, cs = Math.cos(an), sn = Math.sin(an) * (sn0(an) ? .82 : 1);
          pa[k] = P[i].x + (Sd.x * cs + N.x * sn) * r; pa[k + 1] = P[i].y + (Sd.y * cs + N.y * sn) * r; pa[k + 2] = P[i].z + (Sd.z * cs + N.z * sn) * r; }
        if (mane && i < 60) { const o = tmp.copy(P[i]).addScaledVector(N, r * .95); q.setFromUnitVectors(up, N.clone().multiplyScalar(.5).addScaledVector(T, -.85).normalize()); const sc = i < 50 ? (1 - i / 60) * (1 + Math.sin(tt * 3 - i * .5) * .15) : .01; m4.compose(o, q, new THREE.Vector3(sc, sc * (1.2 + .5 * Math.sin(i)), sc)); mane.setMatrixAt(i, m4); } }
      geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere(); if (mane) mane.instanceMatrix.needsUpdate = true;
      // head sits at the front of the body, looking along it
      T.subVectors(P[0], P[2]).normalize(); head.position.copy(P[0]).addScaledVector(T, S.r * .3); head.quaternion.setFromRotationMatrix(m4.lookAt(new THREE.Vector3(), T.clone().negate(), up)); head.rotateY(Math.PI);
      if (api.bite > 0) { api.bite -= dt; jaw.rotation.x = Math.sin((1 - api.bite / .5) * Math.PI) * .7; } else jaw.rotation.x = Math.max(0, Math.sin(tt * .5)) * .06;
      for (const W of whisk) W.segs.forEach((sg, k) => { if (k) { sg.rotation.y = Math.sin(tt * 2.2 - k * .6) * .25 * W.s - .12 * W.s; sg.rotation.x = Math.sin(tt * 1.7 - k * .5) * .15 + .05; } });
      if (tongue) { const f = (tt % 2.4) < .35; tongue.scale.setScalar(f ? 1 : .01); }
      for (const L of legs) { const i = Math.round(L.u * (NR - 1)); T.subVectors(P[i - 1], P[i + 1]).normalize(); Sd.crossVectors(T, up).normalize(); N.crossVectors(Sd, T).normalize();
        L.g.position.copy(P[i]).addScaledVector(Sd, L.s * rad(L.u) * .85).addScaledVector(N, -rad(L.u) * .35); L.g.quaternion.setFromRotationMatrix(m4.makeBasis(Sd.clone().multiplyScalar(L.s), N, T)); L.g.rotateX(-.4 + Math.sin(tt * 3 + L.u * 8 + L.s) * .35); L.kn.rotation.x = .5 + Math.sin(tt * 3 + L.u * 8 + L.s + 1) * .3; }
    },
  };
  return api;
}
const sn0 = an => Math.sin(an) < 0; // flatter belly

// ---------------- transformation: energy gathers, a flash, a shock wave ----------------
const PT = (() => { let t = null; return () => t || (t = canvasTex(64, 64, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); })); })();
export function transformFX(scene, at, color = 0xcfe8ff, big = 1) {
  const g = new THREE.Group(); g.position.copy(at); scene.add(g); const n = 160;
  const pg = new THREE.BufferGeometry(), pp = new Float32Array(n * 3), seed = []; for (let i = 0; i < n; i++) seed.push({ a: Math.random() * 6.28, r: 2 + Math.random() * 4 * big, y: Math.random() * 3 * big, s: .6 + Math.random() * .8 });
  pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const pm = new THREE.PointsMaterial({ size: .16 * big, map: PT(), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); const pts = new THREE.Points(pg, pm); pts.frustumCulled = false; g.add(pts);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(.6 * big, 1.1 * big, 30, 24, 1, true), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); col.position.y = 15; g.add(col);
  const flash = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); flash.position.y = 1; g.add(flash);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.8, 1, 64), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = .08; g.add(ring);
  const dg = new THREE.BufferGeometry(), dp = new Float32Array(90 * 3), dv = []; for (let i = 0; i < 90; i++) { const a = Math.random() * 6.28, s = 4 + Math.random() * 8 * big; dv.push(new THREE.Vector3(Math.cos(a) * s, 2 + Math.random() * 5, Math.sin(a) * s)); }
  dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); const dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: .25 * big, map: PT(), color: 0xd8ccb0, transparent: true, opacity: 0, depthWrite: false })); dust.frustumCulled = false; g.add(dust);
  const light = new THREE.PointLight(color, 0, 40 * big, 1.5); light.position.y = 2; g.add(light);
  let t = 0; const SW = .95, END = 2.4;
  return { swapAt: SW, get t() { return t; }, shake: 0,
    update(dt) { t += dt; const a = pg.attributes.position.array;
      for (let i = 0; i < n; i++) { const s = seed[i], k = Math.min(1, t / SW), r = t < SW ? s.r * (1 - k * k) + .2 : (t - SW) * 10 * s.s + .3, an = s.a + t * 4 * s.s; a[i * 3] = Math.cos(an) * r; a[i * 3 + 1] = t < SW ? s.y * (1 - k) + k * 1.2 : 1 + (t - SW) * 3 * s.s; a[i * 3 + 2] = Math.sin(an) * r; }
      pg.attributes.position.needsUpdate = true; pm.opacity = t < SW ? Math.min(1, t * 3) : Math.max(0, 1 - (t - SW) / 1.2);
      col.material.opacity = t < SW ? (t / SW) * .35 : Math.max(0, .45 - (t - SW) * .5); col.scale.set(t < SW ? .4 + t / SW * .6 : 1 + (t - SW) * 2, 1, t < SW ? .4 + t / SW * .6 : 1 + (t - SW) * 2);
      const f = t > SW ? (t - SW) : -1; flash.material.opacity = f >= 0 ? Math.max(0, .95 - f * 1.6) : (t / SW) * .25; flash.scale.setScalar(f >= 0 ? (1.5 + f * 9) * big : .3 + t);
      ring.material.opacity = f >= 0 ? Math.max(0, .9 - f * .9) : 0; ring.scale.setScalar(f >= 0 ? 1 + f * 16 * big : .01);
      const d = dg.attributes.position.array; dust.material.opacity = f >= 0 ? Math.max(0, .8 - f * .5) : 0; for (let i = 0; i < 90; i++) { const v = dv[i], tf = Math.max(0, f); d[i * 3] = v.x * tf; d[i * 3 + 1] = Math.max(0, v.y * tf - 4.9 * tf * tf); d[i * 3 + 2] = v.z * tf; }
      dg.attributes.position.needsUpdate = true;
      light.intensity = f >= 0 ? Math.max(0, 60 * big * (1 - f * 1.4)) : t / SW * 8; this.shake = f >= 0 ? Math.max(0, .4 * (1 - f * 2)) * big : t / SW * .04;
      if (t > END) { scene.remove(g); return true; } return false; } };
}

// The three kinds of dragon blood, each shaped by its magic (as dragons are drawn across myth and fantasy):
// storm dragons are the long, wingless Eastern dragons of sky and water (antlers, whiskers, a mane, four short legs);
// fire dragons are heavy, horned and winged, with ember-red scales and fire breath;
// frost dragons are lean and pale, with ice-blue wings, crystal-white spines and a freezing breath.
export const DRAGON_KINDS = {
  storm: { title: 'Cloud dragon', breath: 'lightning', col: 0xdcefff },
  fire: { title: 'Fire dragon', breath: 'fire', col: 0xff9a50, opt: { top: 0x7a1410, belly: 0xd09050, wing: 0x9a2418, eye: 0xffc030, horn: 0x2a2020 } },
  frost: { title: 'Frost dragon', breath: 'ice', col: 0xc8ecff, opt: { top: 0xe4ecf4, belly: 0xb0c8dc, wing: 0x9ccbec, eye: 0x60d8ff, horn: 0xe8f8ff, breath: 'ice' } },
};
export function makeWyvernForm(kind, sc = 1) {
  const K = DRAGON_KINDS[kind], D = makeDragon({ ...K.opt, scale: 1.1 * sc }); D.g.rotation.order = 'YXZ'; let yawP = null;
  return { g: D.g, kind, fly: true, wyvern: true, height: 2.6 * sc, reach: 6 * sc, spd: 4.2, roar: true, D,
    pounce() { breathe(D); },
    update(dt, speed, t, yaw) { if (yawP === null) yawP = yaw; let dy = Math.atan2(Math.sin(yaw - yawP), Math.cos(yaw - yawP)); yawP = yaw;
      D.bank += (THREE.MathUtils.clamp(-dy / Math.max(dt, .001) * .35, -.7, .7) - D.bank) * Math.min(1, dt * 2); D.mode = speed > 1 ? D.mode : 'flap'; updateDragon(D, t, dt); } };
}

// A giant eagle: the Eagle bloodline's form. Long broad wings with fingered primaries, a fanned tail,
// slow deep wingbeats with long glides, as big raptors soar.
export function makeEagleForm(sc = 1) {
  const g = new THREE.Group(), k = 1.6 * sc, brown = mat(0x5a3e22), gold = mat(0xb08848), white = mat(0xf0ece0), beakM = mat(0xe0b020, { roughness: .4 });
  const body = new THREE.Group(); body.scale.setScalar(k); g.add(body);
  const b = new THREE.Mesh(new THREE.SphereGeometry(.22, 18, 12), brown); b.scale.set(1, .9, 1.9); body.add(b);
  const chest = new THREE.Mesh(new THREE.SphereGeometry(.2, 16, 12), gold); chest.position.set(0, -.02, .2); body.add(chest);
  const head = new THREE.Group(); head.position.set(0, .12, .48); body.add(head); head.add(new THREE.Mesh(new THREE.SphereGeometry(.12, 14, 10), gold));
  const beak = new THREE.Mesh(new THREE.ConeGeometry(.05, .16, 8), beakM); beak.rotation.x = Math.PI / 2 + .5; beak.position.set(0, -.03, .14); head.add(beak);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.022, 8, 6), mat(0xd09020, { roughness: .1 })); e.position.set(s * .07, .03, .08); head.add(e); }
  const fan = new THREE.Shape(); fan.moveTo(0, 0); for (let i = 0; i <= 8; i++) { const a = (i / 8 - .5) * 1.1; fan.lineTo(Math.sin(a) * .45, -Math.cos(a) * .45); } fan.lineTo(0, 0);
  const tail = new THREE.Mesh(new THREE.ShapeGeometry(fan), mat(0x4a3018, { side: THREE.DoubleSide })); tail.rotation.x = -Math.PI / 2; tail.position.set(0, .02, -.32); body.add(tail);
  for (const s of [-1, 1]) for (const z of [.05]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(.025, .02, .2, 6), beakM); t.position.set(s * .08, -.25, z); body.add(t); }
  const wings = []; for (const s of [-1, 1]) { const sh = new THREE.Group(); sh.position.set(s * .15, .08, .1); body.add(sh);
    const wsh = new THREE.Shape(); wsh.moveTo(0, .12); wsh.lineTo(.75, .1); wsh.lineTo(.75, -.3); wsh.lineTo(0, -.32); wsh.lineTo(0, .12);
    const arm = new THREE.Mesh(new THREE.ShapeGeometry(wsh), mat(0x5a3e22, { side: THREE.DoubleSide })); arm.rotation.x = -Math.PI / 2; arm.scale.x = s; sh.add(arm);
    const hand = new THREE.Group(); hand.position.x = s * .75; sh.add(hand); const hs = new THREE.Shape(); hs.moveTo(0, .1); hs.lineTo(.4, .05);
    for (let f = 0; f < 6; f++) { const y = .05 - f * .075; hs.lineTo(.62 - f * .03, y); hs.lineTo(.42 - f * .04, y - .03); } hs.lineTo(0, -.3); hs.lineTo(0, .1);
    const hm = new THREE.Mesh(new THREE.ShapeGeometry(hs), mat(0x3a2812, { side: THREE.DoubleSide })); hm.rotation.x = -Math.PI / 2; hm.scale.x = s; hand.add(hm); wings.push({ sh, hand, s }); }
  let ph = 0, glide = 0, mode = 'flap', modeT = 2;
  return { g, fly: true, wyvern: true, bird: true, height: 1.1 * sc, reach: 3 * sc, spd: 3.8, roar: false,
    pounce() { this.dive = .5; }, dive: 0,
    update(dt, speed, t, yaw) { modeT -= dt; if (modeT < 0) { mode = mode === 'flap' ? 'glide' : 'flap'; modeT = mode === 'flap' ? 1.5 + Math.random() * 2 : 2 + Math.random() * 4; }
      glide += ((mode === 'glide' ? 1 : 0) - glide) * Math.min(1, dt * 2); ph += dt * 5.5;
      for (const W of wings) { const f = Math.sin(ph) * (1 - glide); W.sh.rotation.z = W.s * (f * .7 + glide * .05); W.hand.rotation.z = W.s * (Math.sin(ph - .8) * .5 * (1 - glide) - glide * .05); }
      body.position.y = -Math.sin(ph) * .05 * (1 - glide); head.rotation.y = Math.sin(t * .7) * .3;
      if (this.dive > 0) { this.dive -= dt; body.rotation.x = Math.sin((1 - this.dive / .5) * Math.PI) * .5; } else body.rotation.x = 0; } };
}
