// Monster peoples of isekai and cultivation stories, each built from its own body plan and grown through
// tiers up to a king or lord (see the shared design doc). Goblins are small, hunched and big-eared; orcs are
// heavy, green-grey and tusked; ogres are huge, pot-bellied and horned; trolls are tall with long arms and
// long noses; kobolds are small dog-headed miners; lizardfolk have a reptile head and a tail; slimes are
// living jelly; skeletons are bare bone; imps and demons are red-skinned, horned, winged and tailed;
// minotaurs are bull-headed giants.
import * as THREE from 'three';

const MC = new Map();
const mat = (color, o = {}) => { const k = color + JSON.stringify(o); if (!MC.has(k)) MC.set(k, new THREE.MeshStandardMaterial({ color, roughness: .85, ...o })); return MC.get(k); };
const shade = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();

export const MONSTER_KINDS = {
  goblin: { tiers: ['Goblin', 'Hobgoblin', 'Goblin chief', 'Goblin king'], h: 1.05, w: .8, skin: 0x6a8a3a, cloth: 0x5a4a30, head: 'goblin', hunch: .35, arm: 1.15, weapon: 'club', lv: [2, 5], xp: 18, coins: 3 },
  kobold: { tiers: ['Kobold', 'Kobold digger', 'Kobold digger chief', 'Kobold king'], h: 1.0, w: .8, skin: 0x8a5a3a, cloth: 0x4a4038, head: 'kobold', tail: 0x8a5a3a, hunch: .2, arm: 1, weapon: 'pick', lv: [3, 6], xp: 22, coins: 4 },
  slime: { tiers: ['Slime', 'Great slime', 'Slime elder', 'Slime sovereign'], h: .7, skin: 0x4ac0e0, slime: true, lv: [1, 4], xp: 12, coins: 1 },
  skeleton: { tiers: ['Skeleton', 'Skeleton knight', 'Death knight', 'Lich'], h: 1.8, w: .7, skin: 0xe8e0cc, head: 'skull', bones: true, hunch: .05, arm: 1, weapon: 'sword', lv: [8, 14], xp: 40, coins: 8 },
  lizard: { tiers: ['Lizardfolk warrior', 'Lizardfolk veteran', 'Lizardfolk shaman', 'Lizard king'], h: 1.85, w: .95, skin: 0x3a6a4a, cloth: 0x6a4a2a, head: 'lizard', tail: 0x3a6a4a, hunch: .15, arm: 1, weapon: 'spear', lv: [10, 16], xp: 55, coins: 10 },
  orc: { tiers: ['Orc', 'Orc warrior', 'High orc', 'Orc warlord'], h: 2.0, w: 1.3, skin: 0x5a6a48, cloth: 0x3a2a1a, head: 'orc', tusks: true, hunch: .15, arm: 1.1, weapon: 'axe', lv: [12, 20], xp: 70, coins: 14 },
  troll: { tiers: ['Forest troll', 'Troll brute', 'Stone troll', 'Troll king'], h: 2.6, w: 1.1, skin: 0x5a6a5a, cloth: 0x4a3a2a, head: 'troll', hunch: .45, arm: 1.45, weapon: 'club', lv: [18, 26], xp: 110, coins: 18 },
  ogre: { tiers: ['Ogre', 'Ogre brute', 'Ogre chief', 'Ogre sage'], h: 2.9, w: 1.6, skin: 0xb08a6a, cloth: 0x5a3a22, head: 'ogre', horns: 0xe8dcc0, belly: true, hunch: .1, arm: 1.2, weapon: 'club', lv: [22, 30], xp: 150, coins: 25 },
  minotaur: { tiers: ['Minotaur', 'Minotaur champion', 'Minotaur warlord', 'Minotaur king'], h: 3.0, w: 1.4, skin: 0x4a3020, cloth: 0x2a2018, head: 'bull', horns: 0xe8e0c8, hooves: true, hunch: .1, arm: 1.1, weapon: 'axe', lv: [30, 38], xp: 220, coins: 40 },
  demon: { tiers: ['Demon soldier', 'Demon knight', 'Demon general', 'Demon prince'], h: 2.3, w: 1.05, skin: 0x5a1820, cloth: 0x14100e, head: 'orc', horns: 0x1a1210, tail: 0x5a1820, hunch: .04, arm: 1.05, weapon: 'sword', grow: [1, 1.1, 1.25, 1.4], lv: [40, 50], xp: 380, coins: 60, fire: true },
  imp: { tiers: ['Imp', 'Lesser demon', 'Greater demon', 'Demon lord'], h: 1.1, w: .75, skin: 0x9a2a1e, cloth: 0x1a1010, head: 'imp', horns: 0x1a1210, tail: 0x9a2a1e, wings: 0x5a1410, hunch: .1, arm: 1, weapon: 'none', grow: [1, 1.7, 2.3, 2.8], lv: [35, 45], xp: 300, coins: 50, fire: true },
};

function limb(len, r0, r1, m) { const g = new THREE.CylinderGeometry(r1, r0, len, 9); g.translate(0, -len / 2, 0); const o = new THREE.Mesh(g, m); o.castShadow = true; return o; }

export function makeMonster(kind, tier = 0) {
  const S = MONSTER_KINDS[kind], g = new THREE.Group(), rig = new THREE.Group(); g.add(rig);
  const grow = S.grow ? S.grow[tier] : 1 + tier * .16; rig.scale.setScalar(grow);
  const skin = mat(shade(S.skin, 1 - tier * .1), S.slime ? { transparent: true, opacity: .72, roughness: .15, metalness: .1, emissive: S.skin, emissiveIntensity: .15 } : S.bones ? { roughness: .6 } : {});
  const cloth = mat(S.cloth || 0x3a3028), metal = mat(0x8a8e94, { metalness: .8, roughness: .35 }), dark = mat(0x111111, { roughness: .3 });
  const eyeM = mat(S.fire ? 0xffa020 : kind === 'skeleton' ? 0x60c0ff : 0xffd040, { emissive: S.fire ? 0xff6000 : kind === 'skeleton' ? 0x3090ff : 0x604000, emissiveIntensity: 1.5 });
  const api = { g, kind, tier, name: S.tiers[tier], height: S.h * grow, reach: (S.h * .55 + .6) * grow, ph: Math.random() * 6, atk: 0, hurt: 0 };
  if (S.slime) { // a dome of jelly with a glowing core and whatever it swallowed floating inside
    const b = new THREE.Mesh(new THREE.SphereGeometry(.5, 24, 16, 0, Math.PI * 2, 0, Math.PI * .62), skin); b.scale.set(1, 1.1, 1); b.position.y = .05; rig.add(b);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(.11, 1), mat(0xffffff, { emissive: shade(S.skin, 1.2), emissiveIntensity: 1.5 })); core.position.y = .3; rig.add(core);
    for (let k = 0; k < 3; k++) { const j = new THREE.Mesh(new THREE.DodecahedronGeometry(.05), mat([0x8a7a6a, 0xd8d0c0, 0x6a4a2a][k])); j.position.set((k - 1) * .16, .18 + k * .05, .1 - k * .08); rig.add(j); }
    for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.05, 10, 8), dark); e.position.set(s * .14, .38, .38); rig.add(e); }
    if (tier >= 2) { const cr = new THREE.Mesh(new THREE.CylinderGeometry(.16, .2, .14, 8, 1, true), mat(0xe0b030, { metalness: .9, roughness: .3, side: THREE.DoubleSide })); cr.position.y = .62; rig.add(cr); }
    api.update = (dt, sp, t) => { api.ph += dt * (2 + sp * 2); const sq = Math.sin(api.ph * 2) * (sp > .1 ? .12 : .04); b.scale.set(1 + sq, 1.1 - sq * 1.4, 1 + sq); core.position.y = .3 - sq * .2; if (api.atk > 0) { api.atk -= dt; const k = Math.sin((1 - api.atk / .5) * Math.PI); b.scale.y = 1.1 + k * .5; rig.position.z = k * .4; } else rig.position.z = 0; };
    api.swing = () => { api.atk = .5; }; return api;
  }
  const H = S.h, legL = H * (kind === 'goblin' || kind === 'kobold' ? .38 : .45), torsoL = H * .3, W = S.w * H * .14;
  const pelvis = new THREE.Group(); pelvis.position.y = legL; rig.add(pelvis);
  const spine = new THREE.Group(); pelvis.add(spine); spine.rotation.x = S.hunch;
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(W, torsoL * .7, 6, 14), S.bones ? cloth : skin); torso.position.y = torsoL * .5; torso.scale.set(1.25, 1, .8); spine.add(torso);
  if (S.bones) { torso.visible = false; for (let k = 0; k < 5; k++) { const rib = new THREE.Mesh(new THREE.TorusGeometry(W * (1.05 - Math.abs(k - 2) * .1), W * .07, 6, 18, Math.PI * 1.6), skin); rib.rotation.set(Math.PI / 2, 0, Math.PI * .7); rib.position.y = torsoL * (.35 + k * .12); spine.add(rib); }
    { const sp = limb(torsoL * 1.1, W * .12, W * .12, skin); sp.position.set(0, torsoL * 1.05, -W * .6); spine.add(sp); } const pel = new THREE.Mesh(new THREE.TorusGeometry(W * .7, W * .14, 6, 14), skin); pel.rotation.x = Math.PI / 2; spine.add(pel); }
  if (S.belly) { const bl = new THREE.Mesh(new THREE.SphereGeometry(W * 1.25, 16, 12), skin); bl.position.set(0, torsoL * .35, W * .35); spine.add(bl); }
  // clothes: a loincloth and belt for most, rusty armour plates as they rise in tier
  if (!S.bones) { const lc = new THREE.Mesh(new THREE.CylinderGeometry(W * 1.15, W * 1.35, legL * .45, 12, 1, true), mat(S.cloth, { side: THREE.DoubleSide })); lc.position.y = -legL * .18; lc.scale.z = .8; pelvis.add(lc); }
  if (tier >= 1 && !S.slime) { const pl = new THREE.Mesh(new THREE.CapsuleGeometry(W * 1.05, torsoL * .4, 4, 12), S.bones ? metal : mat(0x6a5a4a, { metalness: .5, roughness: .5 })); pl.scale.set(1.3, 1, .85); pl.position.y = torsoL * .62; spine.add(pl);
    for (const s of [-1, 1]) { const pa = new THREE.Mesh(new THREE.SphereGeometry(W * .55, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), metal); pa.position.set(s * W * 1.35, torsoL * 1.0, 0); spine.add(pa); } }
  // head
  const neck = new THREE.Group(); neck.position.y = torsoL * 1.12; spine.add(neck); const head = new THREE.Group(); head.position.y = H * .06; neck.add(head); neck.rotation.x = -S.hunch * .8;
  const hr = H * (kind === 'goblin' || kind === 'kobold' || kind === 'imp' ? .11 : .075) * (kind === 'ogre' ? .9 : 1);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(hr, 18, 14), skin); skull.scale.set(1, 1.05, 1.05); head.add(skull);
  const eye = (x, y, z, r = hr * .16) => { const e = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), eyeM); e.position.set(x, y, z); head.add(e); };
  if (S.head === 'skull') { eye(-hr * .35, hr * .1, hr * .85, hr * .13); eye(hr * .35, hr * .1, hr * .85, hr * .13); const jw = new THREE.Mesh(new THREE.BoxGeometry(hr * 1.2, hr * .35, hr * .8), skin); jw.position.set(0, -hr * .75, hr * .35); head.add(jw); }
  else if (S.head === 'kobold' || S.head === 'lizard' || S.head === 'bull') { const sl = S.head === 'bull' ? 1.1 : S.head === 'lizard' ? 1.5 : 1.2;
    const sn = new THREE.Mesh(new THREE.CapsuleGeometry(hr * .55, hr * sl, 6, 12), skin); sn.rotation.x = Math.PI / 2; sn.position.set(0, -hr * .2, hr * (.6 + sl * .5)); sn.scale.set(S.head === 'bull' ? 1.5 : 1, S.head === 'lizard' ? .6 : .9, 1); head.add(sn);
    const ns = new THREE.Mesh(new THREE.SphereGeometry(hr * .22, 8, 6), dark); ns.position.set(0, -hr * .1, hr * (.7 + sl)); head.add(ns); eye(-hr * .55, hr * .25, hr * .6); eye(hr * .55, hr * .25, hr * .6);
    if (S.head === 'kobold') for (const s of [-1, 1]) { const ea = new THREE.Mesh(new THREE.ConeGeometry(hr * .3, hr * 1.0, 6), skin); ea.position.set(s * hr * .6, hr * .9, -hr * .1); ea.rotation.z = -s * .3; head.add(ea); }
    if (S.head === 'lizard') { const fr = new THREE.Mesh(new THREE.ConeGeometry(hr * .7, hr * 1.4, 4, 1, true), mat(0xc04020, { side: THREE.DoubleSide })); fr.rotation.x = -Math.PI / 2 - .5; fr.position.set(0, hr * .6, -hr * .5); fr.scale.x = .3; head.add(fr); }
    if (S.head === 'bull') { const ring = new THREE.Mesh(new THREE.TorusGeometry(hr * .25, hr * .05, 6, 14), mat(0xd0b040, { metalness: .9, roughness: .3 })); ring.position.set(0, -hr * .45, hr * 2.05); head.add(ring); } }
  else { eye(-hr * .38, hr * .15, hr * .85); eye(hr * .38, hr * .15, hr * .85);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(hr * (S.head === 'troll' ? .25 : .18), hr * (S.head === 'troll' ? 1.3 : S.head === 'goblin' ? .9 : .4), 8), skin); nose.rotation.x = Math.PI / 2 + (S.head === 'troll' ? .5 : .2); nose.position.set(0, -hr * .05, hr * 1.05); head.add(nose);
    const jw = new THREE.Mesh(new THREE.SphereGeometry(hr * .75, 14, 10), skin); jw.scale.set(S.head === 'orc' || S.head === 'ogre' ? 1.3 : 1, .7, 1); jw.position.set(0, -hr * .55, hr * .25); head.add(jw);
    if (S.head === 'goblin' || S.head === 'imp') for (const s of [-1, 1]) { const ea = new THREE.Mesh(new THREE.ConeGeometry(hr * .32, hr * 1.6, 6), skin); ea.scale.z = .35; ea.position.set(s * hr * 1.1, hr * .2, -hr * .1); ea.rotation.set(0, 0, -s * 1.25); head.add(ea); }
    if (S.tusks) for (const s of [-1, 1]) { const tk = new THREE.Mesh(new THREE.ConeGeometry(hr * .1, hr * .5, 6), mat(0xf0e8d0, { roughness: .4 })); tk.position.set(s * hr * .4, -hr * .5, hr * .85); tk.rotation.set(-.2, 0, s * .2); head.add(tk); }
    const brow = new THREE.Mesh(new THREE.BoxGeometry(hr * 1.4, hr * .2, hr * .35), skin); brow.position.set(0, hr * .38, hr * .75); brow.rotation.x = .3; head.add(brow); }
  if (S.horns) for (const s of [-1, 1]) { const big = S.head === 'bull' ? 1.6 : 1, c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(s * hr * .6 * big, hr * .3, 0), new THREE.Vector3(s * hr * 1.0 * big, hr * .9, hr * .2 * big), new THREE.Vector3(s * hr * .9 * big, hr * 1.4 * big, hr * .5)]);
    const hn = new THREE.Mesh(new THREE.TubeGeometry(c, 10, hr * .12 * big, 6), mat(S.horns, { roughness: .5 })); hn.position.set(s * hr * .5, hr * .55, 0); head.add(hn); }
  if (tier === 3 || (tier === 2 && kind !== 'skeleton')) { const cr = new THREE.Mesh(new THREE.CylinderGeometry(hr * .7, hr * .85, hr * .45, 8, 1, true), mat(tier === 3 ? 0xe0b030 : 0x8a7a60, { metalness: .9, roughness: .3, side: THREE.DoubleSide })); cr.position.y = hr * .95; head.add(cr);
    for (let k = 0; k < 8; k++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(hr * .1, hr * .35, 4), cr.material); const a = k / 8 * Math.PI * 2; sp.position.set(Math.sin(a) * hr * .75, hr * 1.3, Math.cos(a) * hr * .75); head.add(sp); } }
  if (tier === 3 && kind === 'skeleton') { const hood = new THREE.Mesh(new THREE.SphereGeometry(hr * 1.4, 14, 10, 0, Math.PI * 2, 0, Math.PI * .6), mat(0x2a1a3a, { side: THREE.DoubleSide })); hood.position.y = hr * .1; hood.rotation.x = -.3; head.add(hood); }
  // arms
  const arms = []; const aL = H * .32 * S.arm, aR = W * (S.bones ? .25 : .42);
  for (const s of [-1, 1]) { const sh = new THREE.Group(); sh.position.set(s * W * 1.45, torsoL * 1.0, 0); spine.add(sh); sh.add(limb(aL * .5, aR, aR * .85, skin)); const el = new THREE.Group(); el.position.y = -aL * .5; sh.add(el); el.add(limb(aL * .5, aR * .85, aR * .7, skin));
    const hand = new THREE.Mesh(new THREE.SphereGeometry(aR * 1.15, 10, 8), skin); hand.position.y = -aL * .52; el.add(hand); sh.rotation.z = s * .12; arms.push({ sh, el, s, hand: hand.position.clone() });
    if (s === 1 && S.weapon !== 'none') { const wg = new THREE.Group(); wg.position.y = -aL * .52; el.add(wg); const wl = H * (S.weapon === 'spear' ? .85 : .42);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(H * .012, H * .014, wl, 6), mat(0x5a3a22)); shaft.rotation.x = Math.PI / 2; shaft.position.z = wl * .3; wg.add(shaft);
      const tip = S.weapon === 'club' ? new THREE.Mesh(new THREE.DodecahedronGeometry(H * .06), mat(0x4a3018)) : S.weapon === 'axe' ? new THREE.Mesh(new THREE.BoxGeometry(H * .015, H * .12, H * .1), metal) : S.weapon === 'pick' ? new THREE.Mesh(new THREE.ConeGeometry(H * .02, H * .2, 5), metal) : S.weapon === 'sword' ? new THREE.Mesh(new THREE.BoxGeometry(H * .012, H * .035, H * .45), metal) : new THREE.Mesh(new THREE.ConeGeometry(H * .025, H * .12, 5), metal);
      tip.position.z = S.weapon === 'sword' ? wl * .3 + H * .28 : wl * .78; if (S.weapon === 'spear' || S.weapon === 'pick') tip.rotation.x = Math.PI / 2; if (S.weapon === 'axe') tip.position.y = H * .04; wg.add(tip); wg.rotation.x = .5; } }
  if (S.wings) for (const s of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(H * .55, H * .35); sh.lineTo(H * .5, H * .05); sh.lineTo(H * .62, -H * .05); sh.lineTo(H * .4, -H * .12); sh.lineTo(H * .3, -H * .25); sh.lineTo(0, -H * .05);
    const wm = new THREE.Mesh(new THREE.ShapeGeometry(sh), mat(S.wings, { side: THREE.DoubleSide, roughness: .7 })); wm.scale.x = s; const wgp = new THREE.Group(); wgp.position.set(s * W * .5, torsoL * .9, -W * .7); wgp.rotation.y = -s * .5; wgp.add(wm); spine.add(wgp); arms.push({ wing: wgp, s }); }
  // legs: hooves for minotaurs, digitigrade-looking for kobolds and imps
  const legs = []; for (const s of [-1, 1]) { const hp = new THREE.Group(); hp.position.set(s * W * .62, 0, 0); pelvis.add(hp); hp.add(limb(legL * .52, W * (S.bones ? .2 : .55), W * (S.bones ? .18 : .42), skin));
    const kn = new THREE.Group(); kn.position.y = -legL * .52; hp.add(kn); kn.add(limb(legL * .48, W * (S.bones ? .17 : .4), W * (S.bones ? .15 : .3), skin));
    const ft = new THREE.Mesh(S.hooves ? new THREE.CylinderGeometry(W * .35, W * .42, W * .45, 10) : new THREE.BoxGeometry(W * .6, W * .3, W * 1.3), S.hooves ? dark : skin); ft.position.set(0, -legL * .48 + W * .12, S.hooves ? 0 : W * .35); kn.add(ft); legs.push({ hp, kn, s }); }
  let tail = null; if (S.tail) { tail = new THREE.Group(); tail.position.set(0, -legL * .05, -W * .8); pelvis.add(tail); let par = tail; for (let k = 0; k < 6; k++) { const sg = new THREE.Group(); sg.position.z = k ? -H * .09 : 0; par.add(sg); const m = new THREE.Mesh(new THREE.SphereGeometry(W * (.45 - k * .06), 8, 6), mat(S.tail)); m.scale.z = 2; m.position.z = -H * .045; sg.add(m); sg.rotation.x = k ? .15 : -.9; par = sg; }
    if (S.head === 'imp') { const sp = new THREE.Mesh(new THREE.ConeGeometry(W * .3, W * .7, 4), mat(0x1a1010)); sp.rotation.x = -Math.PI / 2; sp.position.z = -H * .09; par.add(sp); } }
  if (tier === 3) { const cape = new THREE.Mesh(new THREE.PlaneGeometry(W * 3, H * .55, 4, 6), mat(kind === 'imp' ? 0x1a0a10 : 0x6a1010, { side: THREE.DoubleSide })); cape.position.set(0, torsoL * .55 - H * .2, -W * 1.05); spine.add(cape); api.cape = cape; }
  api.update = (dt, sp, t) => { const moving = sp > .15, run = Math.min(1, sp / 3.5); api.ph += dt * (moving ? sp / (legL * 1.1) * 2.2 : 0);
    const a = moving ? (.45 + .25 * run) : 0;
    for (const L of legs) { const p = api.ph + (L.s > 0 ? Math.PI : 0); L.hp.rotation.x = -Math.sin(p) * a; L.kn.rotation.x = Math.max(0, Math.cos(p)) * a * 1.4; }
    pelvis.position.y = legL + (moving ? Math.abs(Math.cos(api.ph)) * .04 * H : Math.sin(t * 1.5) * .006 * H);
    spine.rotation.y = moving ? Math.sin(api.ph) * .12 : 0; spine.rotation.x = S.hunch + (moving ? .08 * run : Math.sin(t * 1.5) * .02);
    for (const A of arms) { if (A.wing) { A.wing.rotation.y = -A.s * (.5 + Math.sin(t * (moving ? 9 : 2.5)) * (moving ? .5 : .15)); continue; }
      A.sh.rotation.x = moving ? Math.sin(api.ph + (A.s > 0 ? 0 : Math.PI)) * a * .8 : Math.sin(t * 1.2 + A.s) * .04; A.el.rotation.x = -.25 - (moving ? .2 : 0); }
    if (tail) tail.rotation.y = Math.sin(t * 2.2) * .35;
    if (api.atk > 0) { api.atk -= dt; const k = 1 - api.atk / .6, R = arms.find(A => A.s === 1 && !A.wing); const up = k < .45 ? k / .45 : 1 - (k - .45) / .55; if (R) { R.sh.rotation.x = -2.6 * up + (k > .45 ? .9 * (1 - up) : 0); R.el.rotation.x = -.6 * up; } spine.rotation.x += (k > .45 ? .25 : -.1) * Math.sin(k * Math.PI); }
    if (api.hurt > 0) { api.hurt -= dt; rig.rotation.x = -api.hurt * .6; } else rig.rotation.x = 0; };
  api.swing = () => { api.atk = .6; };
  return api;
}
