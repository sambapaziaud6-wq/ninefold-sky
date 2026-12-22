// What makes each people look like itself, on top of the shared base body.
// Beastkin: ears and tail of their beast line (wolf, fox, cat, bear, lion), a fur mantle, hide wraps, a claw necklace.
// Elves: slimmer frame, long leaf-shaped ears swept back, a long flowing tunic, a cape and a silver circlet.
// Dwarves: broad and stocky, a full beard with braid rings, a leather smithing apron, a heavy belt and a wool cap or iron helm.
// Elders of every people go grey and a little shorter.
// Everything is built in a frame that matches the character holder (front = +z, up = +y) and then
// re-expressed in the bone it hangs from, so it follows the head or hips while walking.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const MATS = new Map();
const mat = (color, rough = .95, extra = {}) => { const k = color + ':' + rough + JSON.stringify(extra); if (!MATS.has(k)) MATS.set(k, new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra })); return MATS.get(k); };
const DS = { side: THREE.DoubleSide };

export const BEAST_LINES = {
  wolf: { name: 'wolf', fur: 0x7c7872, tip: 0x4a4642, inner: 0xd9b6a6, ear: [.044, .12, 'point'], tail: { n: 6, len: .085, r: .05, bush: 1.25, base: -.95, curl: .06, tip: 0xd8d4cc } },
  fox: { name: 'fox', fur: 0xc2612a, tip: 0x1e1612, inner: 0xf2ebe2, ear: [.05, .135, 'point'], tail: { n: 7, len: .085, r: .06, bush: 1.45, base: -.8, curl: .1, tip: 0xf4efe6 } },
  cat: { name: 'cat', fur: 0xa8814f, tip: 0x5a3e22, inner: 0xe8b0a6, ear: [.04, .09, 'point'], tail: { n: 8, len: .075, r: .03, bush: .7, base: -.75, curl: .3 } },
  bear: { name: 'bear', fur: 0x5a3e2a, tip: 0x3a2818, inner: 0x8a6a5a, ear: [.042, .05, 'round'], tail: { n: 1, len: .06, r: .05, bush: 1, base: -.4, curl: 0 } },
  lion: { name: 'lion', fur: 0xc09a5a, tip: 0x5a3a1e, inner: 0xe0c0a0, ear: [.036, .055, 'round'], tail: { n: 8, len: .085, r: .02, bush: .6, base: -1.05, curl: .14, tuft: 0x4a2e16 } },
};
BEAST_LINES.dragon = { name: 'dragon', fur: 0xc8d4e0, tip: 0xc8d4e0, inner: 0xe8e0c8, ear: null, horns: 0xe8dcc0, scales: 0xb8c8dc, tail: { n: 9, len: .1, r: .055, bush: .8, base: -1.1, curl: .12, scaly: true, spine: 0xe8f0ff } };
BEAST_LINES.tiger = { name: 'tiger', fur: 0xd9782a, tip: 0x1a1210, inner: 0xf4ece0, ear: [.045, .06, 'round'], stripes: 0x1a1210, claws: true, tail: { n: 9, len: .085, r: .03, bush: .7, base: -.9, curl: .14, stripes: 0x1a1210, tip: 0x1a1210 } };
BEAST_LINES.eagle = { name: 'eagle', fur: 0x6a4a2a, tip: 0xf0ece0, inner: 0xe8d8b0, ear: null, crest: 0x5a3a1e, crestTip: 0xf0ece0, claws: true, tail: null };
BEAST_LINES.rabbit = { name: 'rabbit', fur: 0xd8ccb8, tip: 0xd8ccb8, inner: 0xf0c0c0, ear: [.032, .2, 'point'], tail: { n: 1, len: .05, r: .06, bush: 1, base: -.2, curl: 0, tip: 0xffffff } };
BEAST_LINES.snake = { name: 'snake', fur: 0x3a6a3a, tip: 0x3a6a3a, inner: 0xd8d0a0, ear: null, scales: 0x4a7a4a, tail: { n: 10, len: .09, r: .04, bush: .7, base: -1.25, curl: .06, scaly: true } };
for (const k of ['wolf', 'bear', 'lion', 'cat']) BEAST_LINES[k].claws = true;
// The bloodlines, strongest first. Rank decides raw power (strength and spirit) and how rare the blood is.
// The Dragon bloodline rules the beastfolk: their king is a dragon.
export const BLOODLINES = {
  dragon: { rank: 1, title: 'Dragon', mult: 1.5, w: 2, form: 'dragon' },
  tiger: { rank: 2, title: 'Tiger', mult: 1.3, w: 6, form: 'tiger' },
  snake: { rank: 2, title: 'Serpent', mult: 1.3, w: 7, form: 'snake' },
  wolf: { rank: 3, title: 'Wolf', mult: 1.15, w: 13, form: 'wolf' },
  bear: { rank: 3, title: 'Bear', mult: 1.15, w: 9, form: 'bear' },
  eagle: { rank: 3, title: 'Eagle', mult: 1.15, w: 7, form: 'eagle' },
  lion: { rank: 3, title: 'Lion', mult: 1.15, w: 0, form: 'lion' }, // the old Ashmane chieftain's line; not born any more
  fox: { rank: 4, title: 'Fox', mult: 1.05, w: 14, form: 'fox' },
  cat: { rank: 4, title: 'Cat', mult: 1.05, w: 20, form: 'cat' },
  rabbit: { rank: 5, title: 'Rabbit', mult: 1, w: 22, form: 'rabbit' },
};
for (const B of Object.values(BLOODLINES)) B.formLv = 20; // beast form (or human shape, for the beast-born) comes at Flowing Core, level 20
export function rollBloodline(r) { const tot = Object.values(BLOODLINES).reduce((a, b) => a + b.w, 0); let x = r * tot; for (const [k, B] of Object.entries(BLOODLINES)) { if (x < B.w) return k; x -= B.w; } return 'cat'; }
export const BEAST_KEYS = Object.keys(BEAST_LINES);

// what each people wears day to day (multiplied into the base clothes)
export const RACE_CLOTH = {
  0: [0x8a5a3a, 0x3a5a8a, 0x6a7a3a, 0xa07040, 0x7a3a3a, 0x5a4a6a, 0xb09a70, 0x3a6a6a],
  1: [0x6f9a78, 0xb8c4b4, 0x4a6e5c, 0xc8c09a, 0x5c7c8c, 0x8aa070],
  2: [0x6a4a30, 0x5a3a20, 0x7a5a3a, 0x4a3a2a, 0x8a6a4a, 0x6a2a1a],
  3: [0x6a2a1e, 0x3c3c44, 0x5a4024, 0x4a2a2a, 0x2c3c4c, 0x7a5a2a],
  4: [0xe0e0f0, 0xb0c8e8, 0xd8c8f0, 0xf0e8d0, 0xa0d0d0],
};
export const BODY_W = { 0: 1, 1: .88, 2: 1.08, 3: 1.2, 4: .95 }; // width of the frame (x and z); elves slim, dwarves broad

const TAILS = [];
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _s2 = new THREE.Vector3();

// hang obj (built in ref's frame, at ref-space point p) on bone, keeping its look when the bone is at rest
function hang(bone, ref, obj, p) {
  bone.updateWorldMatrix(true, false); ref.updateWorldMatrix(true, false);
  bone.getWorldQuaternion(_q); ref.getWorldQuaternion(_q2); obj.quaternion.copy(_q.invert().multiply(_q2).multiply(obj.quaternion));
  bone.getWorldScale(_s); ref.getWorldScale(_s2); obj.scale.multiply(_s2).divide(_s);
  obj.position.copy(bone.worldToLocal(ref.localToWorld(_v.copy(p))));
  bone.add(obj); return obj;
}
function bonePos(bone, ref) { bone.updateWorldMatrix(true, false); ref.updateWorldMatrix(true, false); return ref.worldToLocal(bone.getWorldPosition(new THREE.Vector3())); }

// one ear: a flattened cone (pointed) or a half disc (round), with a paler inner face and, for some lines, a dark tip
function ear(B, side) {
  const [r, h, shape] = B.ear, g = new THREE.Group();
  if (shape === 'point') {
    const o = new THREE.Mesh(new THREE.ConeGeometry(r, h, 14, 1), mat(B.fur)); o.scale.z = .38; o.position.y = h / 2; g.add(o);
    const i = new THREE.Mesh(new THREE.ConeGeometry(r * .62, h * .72, 12, 1), mat(B.inner)); i.scale.z = .2; i.position.set(0, h * .4, r * .16); g.add(i);
    if (B.tip !== B.fur) { const t = new THREE.Mesh(new THREE.ConeGeometry(r * .36, h * .32, 10), mat(B.tip)); t.scale.z = .4; t.position.y = h * .86; g.add(t); }
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(r * .5, h * .5, 6), mat(0xf4ece0)); tuft.scale.z = .3; tuft.position.set(0, h * .2, r * .22); tuft.rotation.x = .25; g.add(tuft);
  } else {
    const o = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(B.fur)); o.scale.set(1, h / r * 1.3, .42); o.position.y = 0; g.add(o);
    const i = new THREE.Mesh(new THREE.SphereGeometry(r * .62, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(B.inner)); i.scale.set(1, h / r * 1.15, .3); i.position.set(0, 0, r * .14); g.add(i);
  }
  g.rotation.z = -side * (shape === 'round' ? .55 : .32); g.rotation.x = -.12; g.traverse(m => { if (m.isMesh) m.userData.fur = true; }); return g;
}

function tail(B, seed) {
  const T = B.tail, root = new THREE.Group(), segs = []; let parent = root;
  for (let k = 0; k < T.n; k++) {
    const s = new THREE.Group(); s.position.z = k ? -T.len : 0; parent.add(s); segs.push(s);
    const u = k / Math.max(1, T.n - 1), rr = T.r * (T.bush > 1 ? (.7 + Math.sin(u * Math.PI) * .55 * T.bush) : (1 - u * .35));
    const tipCol = T.tip && k >= T.n - 2 ? T.tip : T.stripes && k % 2 ? T.stripes : B.fur;
    const m = new THREE.Mesh(new THREE.SphereGeometry(rr, 10, 8), T.scaly ? mat(tipCol, .35, { metalness: .45 }) : mat(tipCol));
    if (T.spine) { const sp = new THREE.Mesh(new THREE.ConeGeometry(rr * .35, rr * 1.3, 4), mat(T.spine, .6)); sp.position.set(0, rr * .9, -T.len / 2); sp.rotation.x = -.5; s.add(sp); } m.scale.z = T.len / rr * .85; m.position.z = -T.len / 2; s.add(m);
    if (T.bush > 1 && !T.scaly) for (let j = 0; j < 3; j++) { const f = new THREE.Mesh(new THREE.ConeGeometry(rr * .5, rr * 1.4, 5), mat(tipCol)); f.position.set(Math.cos(j * 2.1 + k) * rr * .7, Math.sin(j * 2.1 + k) * rr * .7, -T.len * .5); f.rotation.x = -1.9; s.add(f); }
    parent = s;
  }
  if (T.tuft) { const t = new THREE.Mesh(new THREE.SphereGeometry(T.r * 2.2, 10, 8), mat(T.tuft)); t.scale.z = 1.6; t.position.z = -T.len * 1.05; parent.add(t); }
  segs[0].rotation.x = T.base; for (let k = 1; k < segs.length; k++) segs[k].rotation.x = T.curl;
  root.traverse(m => { if (m.isMesh) m.userData.fur = true; });
  TAILS.push({ root, segs, base: segs.map(s => s.rotation.x), ph: seed * 40, amp: T.n > 2 ? .22 : .1, sp: 1.4 + seed });
  return root;
}

// Secondary motion, the way games drive tails and ears with spring bones: the tail sways on its own,
// lags behind when the body turns (follow-through), streams out level when running, and settles with a spring.
// Animal ears twitch now and then, one at a time, like a real wolf or cat listening.
const EARS = [];
const _w = new THREE.Vector3(), _d = new THREE.Vector3();
export function tickTails(t, dt) {
  dt = Math.min(dt || .016, .1);
  for (let i = TAILS.length - 1; i >= 0; i--) { const T = TAILS[i]; if (!T.root.parent) { TAILS.splice(i, 1); continue; } if (T.spin) { T.root.rotation.y = t * .5; T.root.position.y = Math.sin(t * 1.3) * .03; continue; }
    let vis = true; for (let o = T.root; o; o = o.parent) if (o.visible === false) { vis = false; break; } if (!vis) continue;
    T.root.getWorldPosition(_w); _d.set(0, 0, -1).applyQuaternion(T.root.getWorldQuaternion(_q)); const yawW = Math.atan2(_d.x, _d.z);
    if (T.pw) { const sp = Math.hypot(_w.x - T.pw.x, _w.z - T.pw.z) / dt; let dy = yawW - T.py; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      T.spd += (Math.min(sp, 8) - T.spd) * Math.min(1, dt * 4);
      // spring: the turn kicks the tail the other way, then it springs back
      T.lv += (-dy / dt * .06 - T.lag) * dt * 30 - T.lv * dt * 6; T.lag += T.lv * dt; T.lag = Math.max(-.8, Math.min(.8, T.lag)); }
    else { T.pw = new THREE.Vector3(); T.spd = 0; T.lag = 0; T.lv = 0; }
    T.pw.copy(_w); T.py = yawW;
    const run = Math.min(1, T.spd / 5), n = T.segs.length, wag = T.amp * (1 + run * .6);
    for (let k = 0; k < n; k++) { const s = T.segs[k], f = (k + 1) / n; s.rotation.y = Math.sin(t * T.sp * (1 + run) + T.ph - k * .7) * wag * (.4 + f) + T.lag * (k ? .5 : .8);
      s.rotation.x = T.base[k] * (k === 0 ? 1 - run * .65 : 1 - run * .5) + Math.sin(t * T.sp * .7 + T.ph + k) * .04; } }
  for (const E of EARS) { if (!E.g.parent) continue; E.next -= dt; if (E.next <= 0) { E.next = 2 + Math.random() * 6; E.tw = .35; }
    if (E.tw > 0) { E.tw -= dt; const k = Math.sin((1 - E.tw / .35) * Math.PI); E.g.rotation.x = E.rx - k * .35; E.g.rotation.y = E.ry + k * .3 * E.side; } else { E.g.rotation.x = E.rx; E.g.rotation.y = E.ry; } }
  for (let i = EARS.length - 1; i >= 0; i--) if (!EARS[i].g.parent && EARS[i].added) EARS.splice(i, 1);
}

// merge many little garment pieces of one material into one mesh, so 200 villagers stay cheap to draw
function merged(parts, m) { const gs = parts.map(p => { p.updateMatrix(); const g = p.geometry.index ? p.geometry.toNonIndexed() : p.geometry.clone(); g.applyMatrix4(p.matrix); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g; });
  const mm = new THREE.Mesh(mergeGeometries(gs), m); mm.castShadow = true; return mm; }
const P = (geo, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(geo); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(sx, sy, sz); return m; };
function flare(top, bot, rTop, rBot, seg = 24, wave = 0) { const pts = []; for (let i = 0; i <= 10; i++) { const k = i / 10; pts.push(new THREE.Vector2(rBot + (rTop - rBot) * Math.pow(k, .8), bot + (top - bot) * k)); } const g = new THREE.LatheGeometry(pts, seg);
  if (wave) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i), a = Math.atan2(x, z), k = 1 + Math.sin(a * 9) * wave * (top - y) / (top - bot); p.setX(i, x * k); p.setZ(i, z * k); } g.computeVertexNormals(); }
  return g; }

/**
 * Give a character their people's look.
 * o: { root (the model scene), rig (bones in rig.b), race (0 human, 1 elf, 2 beastkin, 3 dwarf, 4 spiritborn), seed 0..1,
 *      beast (a BEAST_LINES key, beastkin only), hair (hex), guard (bool), clothes (bool, add the people's garments), female (bool) }
 * returns { parts: [objects to remove on rebuild], beast }
 */
export function raceLook(o) {
  const { root, rig, race, seed = .5 } = o, parts = [];
  // the reference frame: same as the holder (front +z) but inside the model, so it gets the body width
  const ref = new THREE.Group(); ref.rotation.y = -root.rotation.y; root.add(ref); parts.push(ref);
  const w = BODY_W[race] || 1; root.scale.set(w, root.scale.y, w); // ref inherits the width, so garments built in model units fit the slimmed/broadened body
  const head = rig.b.head, hips = rig.b.hips; if (!head || !hips) return { parts };
  const hp = bonePos(head, ref), hip = bonePos(hips, ref);
  const ch = rig.b.upperChest || rig.b.chest || rig.b.spine, chest = ch ? bonePos(ch, ref) : hip.clone().setY(hip.y + .25);
  const neck = rig.b.neck ? bonePos(rig.b.neck, ref) : chest.clone().setY(chest.y + .12);
  const knee = rig.b.leftLowerLeg ? bonePos(rig.b.leftLowerLeg, ref) : hip.clone().setY(hip.y * .5), ul = rig.b.leftUpperLeg ? bonePos(rig.b.leftUpperLeg, ref) : hip;
  const la = rig.b.leftUpperArm ? bonePos(rig.b.leftUpperArm, ref) : chest, ra = rig.b.rightUpperArm ? bonePos(rig.b.rightUpperArm, ref) : chest;
  const sw = Math.abs(la.x - ra.x) / 2, hw = Math.max(sw * .8, Math.abs(ul.x - hip.x) * 2); // body half widths
  const X = v => v;
  const add = (bone, obj, p) => { hang(bone, ref, obj, p); parts.push(obj); return obj; };
  let beast = null; const cloth = [];

  if (race === 2) { // ---------- Beastkin ----------
    beast = o.beast && BEAST_LINES[o.beast] ? o.beast : rollBloodline((seed * 7.31) % 1); const B = BEAST_LINES[beast];
    if (B.ear) for (const s of [-1, 1]) { const e = ear(B, s), w2 = new THREE.Group(); w2.scale.setScalar(1.3); w2.add(e); add(head, w2, new THREE.Vector3(hp.x + s * .068, hp.y + .19, hp.z + .015)); EARS.push({ g: e, rx: e.rotation.x, ry: e.rotation.y, side: s, next: 1 + Math.random() * 5, tw: 0, added: true }); }
    if (B.tail) add(hips, tail(B, seed), new THREE.Vector3(hip.x, hip.y - .04, hip.z - X(.1)));
    if (B.crest) { const cr = []; for (let k = 0; k < 9; k++) { const a = (k - 4) * .13; cr.push(P(new THREE.ConeGeometry(.012, .09 + (4 - Math.abs(k - 4)) * .012, 4), Math.sin(a) * .05, .1 + Math.cos(a) * .02, -.06 - Math.abs(k - 4) * .006, -2.1 + Math.abs(a) * .3, 0, -a * 1.5, 1, 1, .35)); }
      add(head, merged(cr, mat(B.crest, .8)), new THREE.Vector3(hp.x, hp.y + .02, hp.z));
      for (const bn of ['leftLowerArm', 'rightLowerArm']) { const hb = rig.b[bn]; if (!hb) continue; const fp = [], sg = bn[0] === 'l' ? 1 : -1; for (let k = 0; k < 6; k++) fp.push(P(new THREE.PlaneGeometry(.03, .1), sg * (.03 + k * .035), -.035, -.02, -.4, 0, 0)); add(hb, merged(fp, mat(B.crest, .8, DS)), bonePos(hb, ref)); } }
    if (B.horns) for (const s of [-1, 1]) { // dragon horns: swept back from the temples, ridged like antler, ivory
      const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(s * .03, .05, -.05), new THREE.Vector3(s * .05, .08, -.13), new THREE.Vector3(s * .06, .13, -.2)]);
      const hm = new THREE.Mesh(new THREE.TubeGeometry(c, 12, .014, 7), mat(B.horns, .5)); const pa = hm.geometry.attributes.position; for (let i = 0; i < pa.count; i++) { const k = Math.floor(i / 8) / 12; const cx = c.getPoint(k); pa.setXYZ(i, cx.x + (pa.getX(i) - cx.x) * (1 - k * .8), cx.y + (pa.getY(i) - cx.y) * (1 - k * .8), cx.z + (pa.getZ(i) - cx.z) * (1 - k * .8)); } hm.geometry.computeVertexNormals();
      const hg = new THREE.Group(); hg.add(hm); const t2 = new THREE.Mesh(new THREE.ConeGeometry(.008, .05, 5), mat(B.horns, .5)); t2.position.set(s * .045, .085, -.1); t2.rotation.set(-.3, 0, -s * .6); hg.add(t2);
      add(head, hg, new THREE.Vector3(hp.x + s * .055, hp.y + .13, hp.z + .02)); }
    if (B.scales) for (const s of [-1, 1]) { // a few scales at the temples and cheekbones
      const sc = []; for (let k = 0; k < 7; k++) sc.push(P(new THREE.CircleGeometry(.007, 6), s * (.073 + (k % 2) * .003), .03 + k * .009 - (k % 2) * .004, .02 - (k % 3) * .008, 0, s * Math.PI / 2, 0, 1, 1.4, 1));
      const m = merged(sc, mat(B.scales, .3, { metalness: .5, side: THREE.DoubleSide })); add(head, m, new THREE.Vector3(hp.x, hp.y, hp.z)); }
    if (B.claws) for (const [bn, s] of [['leftHand', 1], ['rightHand', -1]]) { const hb = rig.b[bn]; if (!hb) continue; const hpz = bonePos(hb, ref), cl = [];
      for (let k = 0; k < 4; k++) cl.push(P(new THREE.ConeGeometry(.006, .03, 5), s * .085, -.012, (k - 1.5) * .016, 0, 0, -s * Math.PI / 2 - s * .4));
      add(hb, merged(cl, mat(0x2a2420, .35)), hpz); }
    if (o.clothes !== false) { const b0 = parts.length;
      const fur = mat(B.fur === 0x7c7872 ? 0x8a6a4a : 0x6a5038), hide = mat(0x8a6a48, 1, DS), bone = mat(0xece4d0, .6);
      // fur mantle over the shoulders, with tufts
      const mantle = []; const nY = neck.y - .05, mr = Math.min(.13, sw * .5); mantle.push(P(new THREE.TorusGeometry(mr, .045, 8, 22), 0, nY, 0, Math.PI / 2, 0, 0, 1.15, .8, .75));
      for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; mantle.push(P(new THREE.ConeGeometry(.03, .09, 5), Math.sin(a) * mr * 1.2, nY - .05, Math.cos(a) * mr * .85, Math.PI + Math.cos(a) * .3, 0, -Math.sin(a) * .35)); }
      parts.push(...[merged(mantle, fur)].map(m => (ref.add(m), m)));
      // hide loincloth flaps front and back with a rope belt, and a necklace of claws
      const flaps = [P(new THREE.PlaneGeometry(X(hw * 1.1), hip.y - knee.y + .02, 1, 4), 0, (hip.y + knee.y) / 2 + .04, X(hw * .62)), P(new THREE.PlaneGeometry(X(hw * 1.3), hip.y - knee.y + .06, 1, 4), 0, (hip.y + knee.y) / 2 + .02, -X(hw * .62))];
      for (let k = 0; k < 7; k++) flaps.push(P(new THREE.PlaneGeometry(.018, .07), (k - 3) * X(hw * .15), knee.y + .015, X(hw * .63)));
      const fl = merged(flaps, hide); ref.add(fl); parts.push(fl);
      const belt = merged([P(new THREE.TorusGeometry(X(hw * .8), .014, 6, 24), 0, hip.y + .07, 0, Math.PI / 2, 0, 0, 1, .7, 1)], mat(0x5a4028)); ref.add(belt); parts.push(belt);
      const claws = []; for (let k = 0; k < 9; k++) { const a = (k - 4) * .22; claws.push(P(new THREE.ConeGeometry(.009, .04, 5), Math.sin(a) * X(sw * .4), neck.y - .1 - Math.cos(a * 2) * .025, Math.cos(a) * X(sw * .32) + .02, Math.PI, 0, 0)); }
      const cl = merged(claws, bone); ref.add(cl); parts.push(cl); cloth.push(...parts.slice(b0));
    }
  } else if (race === 1) { // ---------- Elves ----------
    const skin = mat(0xf5d9c6, .65);
    for (const s of [-1, 1]) { const e = new THREE.Group(), m = new THREE.Mesh(new THREE.ConeGeometry(.032, .13, 12), skin); m.scale.z = .42; m.position.y = .06; e.add(m);
      const lobe = new THREE.Mesh(new THREE.SphereGeometry(.022, 10, 8), skin); lobe.scale.set(1, 1.3, .45); e.add(lobe);
      e.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(s * 1, .5, -.55).normalize()); add(head, e, new THREE.Vector3(hp.x + s * .068, hp.y + .065, hp.z - .01)); }
    // silver circlet with a leaf at the brow
    const cir = new THREE.Group(); const ring = new THREE.Mesh(new THREE.TorusGeometry(.098, .005, 6, 40), mat(0xd8dde4, .25, { metalness: .9 })); ring.rotation.x = Math.PI / 2 - .12; cir.add(ring);
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(.014, .05, 4), mat(0x9fe0b0, .3, { metalness: .6, emissive: 0x2a6a40, emissiveIntensity: .6 })); leaf.scale.z = .3; leaf.position.set(0, .025, .095); cir.add(leaf);
    add(head, cir, new THREE.Vector3(hp.x, hp.y + .1, hp.z + .005));
    if (o.clothes !== false) { const b0 = parts.length;
      const c1 = o.robe || 0x5f8a6a, c2 = o.cape || 0x2e4a3a;
      const tunic = new THREE.Mesh(flare(hip.y + .06, knee.y - .2, X(hw * .86), X(hw * 1.22), 28, .05), mat(c1, .85, DS)); tunic.scale.z = .72; tunic.castShadow = true; ref.add(tunic); parts.push(tunic);
      const sash = new THREE.Mesh(new THREE.TorusGeometry(X(hw * .86), .012, 6, 28), mat(0xd8c890, .5)); sash.rotation.x = Math.PI / 2; sash.scale.y = .74; sash.position.y = hip.y + .06; ref.add(sash); parts.push(sash);
      // cape: a curved sheet from the shoulders to the calves, hanging at the back
      const cg = new THREE.PlaneGeometry(X(sw * 2.1), neck.y - (knee.y - .35), 8, 8), cp = cg.attributes.position; for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), y = cp.getY(i), k = .5 - y / (neck.y - knee.y + .35); cp.setZ(i, -Math.cos(x / X(sw * 2.1) * Math.PI) * .05 - k * .1); cp.setX(i, x * (1 + k * .35)); } cg.computeVertexNormals();
      const cape = new THREE.Mesh(cg, mat(c2, .9, DS)); cape.position.set(0, (neck.y + knee.y - .35) / 2 - .02, -X(sw * .5)); cape.castShadow = true; ref.add(cape); parts.push(cape);
      const clasp = []; for (const s of [-1, 1]) clasp.push(P(new THREE.SphereGeometry(.018, 10, 8), s * X(sw * .55), neck.y - .05, X(sw * .3)));
      const cm = merged(clasp, mat(0xd8dde4, .25, { metalness: .9 })); ref.add(cm); parts.push(cm); cloth.push(...parts.slice(b0));
    }
  } else if (race === 3) { // ---------- Dwarves ----------
    const hair = mat(o.hair || 0x8a4a22, 1), brass = mat(0xc8a040, .35, { metalness: .85 });
    const beard = new THREE.Group();
    const main = new THREE.Mesh(new THREE.ConeGeometry(.09, .3, 16, 3), hair); main.rotation.x = Math.PI; main.scale.z = .5; main.position.set(0, -.12, 0); beard.add(main);
    for (const s of [-1, 1]) { const ch2 = new THREE.Mesh(new THREE.SphereGeometry(.045, 10, 8), hair); ch2.position.set(s * .058, .0, -.03); ch2.scale.set(.8, 1.2, .7); beard.add(ch2);
      const mus = new THREE.Mesh(new THREE.CapsuleGeometry(.014, .07, 4, 8), hair); mus.rotation.z = s * 1.1; mus.position.set(s * .03, .05, .022); beard.add(mus); }
    for (const y of [-.2, -.25]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.02, .006, 6, 14), brass); r.rotation.x = Math.PI / 2; r.position.set(0, y, .005); beard.add(r); }
    beard.traverse(m => { if (m.isMesh && m.material === hair) m.userData.fur = true; });
    if (o.beard !== false) add(head, beard, new THREE.Vector3(hp.x, hp.y - .045, hp.z + .068));
    // headwear: an iron helm with a nasal for guards, a knitted cap for the rest
    const hat = new THREE.Group();
    if (o.guard) { const h = new THREE.Mesh(new THREE.SphereGeometry(.14, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x6a6e74, .4, { metalness: .8 })); hat.add(h); const rim = new THREE.Mesh(new THREE.TorusGeometry(.14, .014, 6, 30), brass); rim.rotation.x = Math.PI / 2; hat.add(rim); const n2 = new THREE.Mesh(new THREE.BoxGeometry(.018, .08, .012), mat(0x6a6e74, .4, { metalness: .8 })); n2.position.set(0, -.04, .14); hat.add(n2); }
    else { const h = new THREE.Mesh(new THREE.SphereGeometry(.14, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(o.cap || 0x7a2a1e, 1)); h.scale.y = 1.15; hat.add(h); const rim = new THREE.Mesh(new THREE.TorusGeometry(.14, .02, 6, 28), mat(0x5a4a3a, 1)); rim.rotation.x = Math.PI / 2; hat.add(rim); }
    add(head, hat, new THREE.Vector3(hp.x, hp.y + .115, hp.z - .01));
    if (o.clothes !== false) { const b0 = parts.length;
      const leather = mat(0x5a3a22, .8, DS);
      const ag = new THREE.PlaneGeometry(X(hw * 1.5), chest.y - knee.y + .02, 4, 6), ap = ag.attributes.position; for (let i = 0; i < ap.count; i++) { const x = ap.getX(i); ap.setZ(i, -Math.pow(x / X(hw), 2) * .06); } ag.computeVertexNormals();
      const apron = new THREE.Mesh(ag, leather); apron.position.set(0, (chest.y + knee.y) / 2 - .02, X(hw * .78) + .03); apron.castShadow = true; ref.add(apron); parts.push(apron);
      const studs = []; for (let k = 0; k < 6; k++) studs.push(P(new THREE.SphereGeometry(.009, 6, 4), (k % 2 ? 1 : -1) * X(hw * .55), chest.y - .05 - Math.floor(k / 2) * .18, X(hw * .8) + .04));
      const belt = [P(new THREE.TorusGeometry(X(hw * .82), .022, 6, 26), 0, hip.y + .08, 0, Math.PI / 2, 0, 0, 1, .7, 1.5)];
      const bm = merged(belt, mat(0x2a1e14, .7)); ref.add(bm); parts.push(bm);
      studs.push(P(new THREE.BoxGeometry(.08, .065, .02), 0, hip.y + .08, X(hw * .78) + .07)); const sm = merged(studs, brass); ref.add(sm); parts.push(sm); cloth.push(...parts.slice(b0));
    }
  } else if (race === 4) { // ---------- Spiritborn: drifting motes of light ----------
    const motes = []; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; motes.push(P(new THREE.OctahedronGeometry(.012), Math.sin(a) * X(sw * 1.1), chest.y + Math.sin(k * 2.3) * .2, Math.cos(a) * X(sw * .9))); }
    const mm = merged(motes, new THREE.MeshBasicMaterial({ color: o.elem || 0xaad8ff })); ref.add(mm); parts.push(mm); TAILS.push({ root: mm, segs: [], base: [], spin: true });
  }
  return { parts, beast, cloth };
}

// elders go grey, and stoop and shrink a little
// ageing look. k: 0 (young) to 1 (white haired). Hair greys and whitens, fur and beards too; skin weathers a little.
// old = true is kept for older callers (k .85).
export function ageLook(root, old, skinK = 0) {
  const k = old === true ? .85 : old === false ? 0 : Math.max(0, Math.min(1, old || 0));
  const grey = new THREE.Color(k > .75 ? 0xe8e6e0 : 0xc4c4be), greyS = new THREE.Color(0xa8a8a4), weather = new THREE.Color(0xa88e7a);
  root.traverse(m => { if (!m.isMesh) return; const arr = Array.isArray(m.material) ? m.material : [m.material]; let changed = false;
    const out = arr.map(mt => { const isHair = /hair/i.test(mt.name || '') || m.userData.fur, isSkin = /skin/i.test(mt.name || '');
      if (!isHair && !isSkin) return mt; let c = mt;
      if (!c.userData.ownAge) { if (k <= 0 && skinK <= 0) return mt; c = mt.clone(); c.userData = { ownAge: true, c0: mt.color ? mt.color.clone() : null, s0: mt.shadeColorFactor ? mt.shadeColorFactor.clone() : null }; changed = true; }
      const u = c.userData, f = isHair ? k * (m.userData.fur ? .8 : 1) : skinK * .16;
      // a hair texture is already coloured (dark strands), and a tint can only darken it, so greying hair loses its dye texture
      // and takes a flat grey that whitens with age (the shading still gives it volume)
      if (isHair && u.map0 === undefined) { u.map0 = c.map || null; u.sm0 = c.shadeMultiplyTexture || null; }
      if (isHair && u.map0) { const flat = f > .22; if (!!c.map === flat) { c.map = flat ? null : u.map0; if ('shadeMultiplyTexture' in c) c.shadeMultiplyTexture = flat ? null : u.sm0; c.needsUpdate = true; } }
      const base = isHair && u.map0 && !c.map ? new THREE.Color(0x4a3a30) : null;
      if (u.c0) c.color.copy(base || u.c0).lerp(isHair ? grey : weather, f); if (u.s0) c.shadeColorFactor.copy(base ? base.clone().multiplyScalar(.6) : u.s0).lerp(isHair ? greyS : weather, f * .8); return c; });
    if (changed) m.material = Array.isArray(m.material) ? out : out[0]; });
}

// an elder's wool shawl over the shoulders: a soft roll around the neck, a point hanging down the back and two ends in front
export function ageShawl(root, rig, color = 0x8a7a68) {
  const ch = rig.b.upperChest || rig.b.chest, nk = rig.b.neck; if (!ch || !nk) return null;
  const ref = new THREE.Group(); ref.rotation.y = -root.rotation.y; root.add(ref);
  const neck = bonePos(nk, ref), la = rig.b.leftUpperArm ? bonePos(rig.b.leftUpperArm, ref) : neck, ra = rig.b.rightUpperArm ? bonePos(rig.b.rightUpperArm, ref) : neck;
  const sw = Math.max(.1, Math.abs(la.x - ra.x) / 2), m = mat(color, 1, DS), m2 = mat(new THREE.Color(color).multiplyScalar(.8).getHex(), 1, DS), g = new THREE.Group();
  const roll = new THREE.Mesh(new THREE.TorusGeometry(sw * .7, .04, 8, 26), m); roll.rotation.x = Math.PI / 2; roll.scale.set(1.2, .85, 1); roll.castShadow = true; g.add(roll);
  const back = new THREE.Mesh(new THREE.ConeGeometry(sw * 1.05, sw * 1.7, 3, 4), m); back.rotation.set(Math.PI, Math.PI / 6, 0); back.scale.z = .14; back.position.set(0, -sw * .85, -sw * .5); back.castShadow = true; g.add(back);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CapsuleGeometry(.028, sw * 1.2, 4, 8), m2); e.scale.z = .45; e.position.set(s * sw * .32, -sw * .6, sw * .42); e.rotation.z = s * .12; g.add(e);
    const fr = new THREE.Mesh(new THREE.CylinderGeometry(.03, .022, .04, 8, 1, true), m2); fr.position.set(s * sw * .32, -sw * 1.25, sw * .42); g.add(fr); }
  hang(ch, ref, g, new THREE.Vector3(neck.x, neck.y - .055, neck.z - .005)); root.remove(ref); return g;
}
