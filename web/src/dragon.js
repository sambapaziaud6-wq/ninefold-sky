// A flying dragon built like a real animal would have to be (wyvern plan, as in bats and pterosaurs):
// the wings ARE the front limbs. Upper arm + forearm to a wrist with a thumb claw, then four long finger
// bones that hold the membrane open. The membrane runs from the fingers back to the flank and the hind leg,
// and its trailing edge sags (scallops) between the finger tips. Flight follows bird/bat mechanics: a strong
// downstroke with the wing fully open, an upstroke with the wrist folded in, glides with the wings held in a
// shallow V, and banking into every turn. The body is one smooth skin over a spine that bends: an S-curved
// neck, a heavy chest, and a long tail that swings in a travelling wave and steers.
import * as THREE from 'three';

const R = Math.random;
function scaleTex(base, belly) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 17; row++) for (let k = 0; k < 17; k++) {
    const x = k * 16 + (row % 2) * 8, y = row * 16; const l = 70 + R() * 30;
    const gr = g.createRadialGradient(x, y - 4, 1, x, y, 11); gr.addColorStop(0, `hsl(0,0%,${l + 15}%)`); gr.addColorStop(.75, `hsl(0,0%,${l}%)`); gr.addColorStop(1, `hsl(0,0%,${l - 35}%)`);
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, 10, 0, Math.PI); g.lineTo(x - 10, y - 8); g.lineTo(x + 10, y - 8); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function veinTex() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(40,10,10,.35)';
  for (let i = 0; i < 40; i++) { g.lineWidth = .5 + R() * 2; g.beginPath(); let x = R() * 256, y = 0; g.moveTo(x, y); while (y < 256) { x += (R() - .5) * 18; y += 8 + R() * 10; g.lineTo(x, y); } g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
let SCALE_T = null, VEIN_T = null;

// spine: s=0 is the back of the head, s=1 the tail tip. Lengths in metres (before the group scale).
const NECK = 5.2, BODY = 5.4, TAIL = 8.5, LEN = NECK + BODY + TAIL, NR = 56, NA = 14;
function radius(s) { const d = s * LEN;
  if (d < NECK) return .5 + (d / NECK) ** 1.4 * .5;                       // neck thickens toward the chest
  if (d < NECK + BODY) { const u = (d - NECK) / BODY; return .97 + Math.sin(u * Math.PI) * .45 - u * .1; } // chest and belly
  const u = (d - NECK - BODY) / TAIL; return Math.max(.04, .85 * Math.max(0, 1 - u) ** 1.35); } // tail tapers to a point

export function makeDragon(opt) {
  SCALE_T ||= scaleTex(); VEIN_T ||= veinTex();
  const top = new THREE.Color(opt.top), belly = new THREE.Color(opt.belly);
  const skin = new THREE.MeshStandardMaterial({ map: SCALE_T, bumpMap: SCALE_T, bumpScale: 2, vertexColors: true, roughness: .55, metalness: .15 });
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  // ---- the skin over the spine ----
  const geo = new THREE.BufferGeometry(), P = new Float32Array(NR * (NA + 1) * 3), C = new Float32Array(NR * (NA + 1) * 3), UV = new Float32Array(NR * (NA + 1) * 2), idx = [];
  for (let i = 0; i < NR; i++) for (let j = 0; j <= NA; j++) { const k = i * (NA + 1) + j, a = j / NA * Math.PI * 2, down = Math.max(0, -Math.cos(a));
    const col = top.clone().lerp(belly, Math.min(1, down * 1.6)); C.set([col.r, col.g, col.b], k * 3); UV.set([i / NR * 14, j / NA * 3], k * 2);
    if (i < NR - 1 && j < NA) { const n = k + NA + 1; idx.push(k, n, k + 1, k + 1, n, n + 1); } }
  geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.BufferAttribute(C, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(UV, 2)); geo.setIndex(idx);
  const skinMesh = new THREE.Mesh(geo, skin); skinMesh.frustumCulled = false; skinMesh.castShadow = true; body.add(skinMesh);
  // ---- head: long skull, separate lower jaw, brow ridges, swept horns, teeth, glowing eyes ----
  const head = new THREE.Group(); head.scale.setScalar(1.25); body.add(head); const hm = new THREE.MeshStandardMaterial({ map: SCALE_T, bumpMap: SCALE_T, bumpScale: 2, color: top, roughness: .5, metalness: .15 }), bm = new THREE.MeshStandardMaterial({ color: belly, roughness: .6 });
  const bone = new THREE.MeshStandardMaterial({ color: opt.horn || 0xe8dcc0, roughness: .45 });
  const skull = new THREE.Mesh(new THREE.SphereGeometry(.55, 18, 12), hm); skull.scale.set(1, .78, 1.15); head.add(skull);
  const snout = new THREE.Mesh(new THREE.CylinderGeometry(.26, .46, 1.6, 12), hm); snout.rotation.x = Math.PI / 2; snout.position.set(0, -.02, 1.15); snout.scale.x = 1.1; head.add(snout);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), hm); nose.scale.set(1.05, .75, 1); nose.position.set(0, .0, 1.95); head.add(nose);
  const jaw = new THREE.Group(); jaw.position.set(0, -.22, .1); head.add(jaw);
  const jm = new THREE.Mesh(new THREE.CylinderGeometry(.16, .3, 1.85, 10), hm); jm.rotation.x = Math.PI / 2; jm.position.set(0, -.08, 1.0); jm.scale.x = 1.15; jaw.add(jm);
  const tooth = new THREE.ConeGeometry(.035, .16, 5);
  for (const sx of [-1, 1]) {
    for (let k = 0; k < 7; k++) { const t = new THREE.Mesh(tooth, bone); t.position.set(sx * (.3 - k * .025), -.14, .6 + k * .2); t.rotation.x = Math.PI; head.add(t); const t2 = new THREE.Mesh(tooth, bone); t2.position.set(sx * (.24 - k * .02), .03, .55 + k * .2); jaw.add(t2); }
    const brow = new THREE.Mesh(new THREE.ConeGeometry(.16, .8, 6), hm); brow.position.set(sx * .3, .32, .35); brow.rotation.set(-1.7, 0, sx * .3); head.add(brow);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(.085, 10, 8), new THREE.MeshBasicMaterial({ color: opt.eye || 0xffc030 })); eye.position.set(sx * .36, .18, .55); head.add(eye);
    // swept-back horns that curve like a ram's: a tapered tube along a curve
    const hc = new THREE.CatmullRomCurve3([new THREE.Vector3(sx * .28, .3, -.15), new THREE.Vector3(sx * .45, .55, -.7), new THREE.Vector3(sx * .55, .6, -1.4), new THREE.Vector3(sx * .5, .35, -2.0)]);
    const hg = new THREE.TubeGeometry(hc, 16, .13, 8); const hp = hg.attributes.position; // taper toward the tip
    for (let i = 0; i < hp.count; i++) { const seg = Math.floor(i / 9) / 16, c = hc.getPoint(seg), k = 1 - seg * .9; hp.setXYZ(i, c.x + (hp.getX(i) - c.x) * k, c.y + (hp.getY(i) - c.y) * k, c.z + (hp.getZ(i) - c.z) * k); }
    hg.computeVertexNormals(); head.add(new THREE.Mesh(hg, bone));
    const h2 = new THREE.Mesh(new THREE.ConeGeometry(.07, .7, 6), bone); h2.position.set(sx * .45, .05, -.35); h2.rotation.set(-1.9, 0, sx * .6); head.add(h2);
  }
  // ---- spikes along the back and a fin at the tail tip ----
  const spikes = []; const spG = new THREE.ConeGeometry(.12, .5, 5); spG.translate(0, .25, 0);
  for (let i = 2; i < NR - 4; i += 2) { const sp = new THREE.Mesh(spG, bone); body.add(sp); spikes.push([i, sp]); }
  const finSh = new THREE.Shape(); finSh.moveTo(0, 0); finSh.quadraticCurveTo(.9, .5, 1.3, 1.1); finSh.quadraticCurveTo(.4, .6, -.2, .9); finSh.lineTo(0, 0);
  const fin = new THREE.Mesh(new THREE.ShapeGeometry(finSh), new THREE.MeshStandardMaterial({ color: opt.wing, side: THREE.DoubleSide, roughness: .7 })); body.add(fin);
  // ---- hind legs, tucked back in flight like a bird's ----
  const legs = []; for (const sx of [-1, 1]) { const hip = new THREE.Group(); body.add(hip);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(.32, 1.1, 4, 10), hm); thigh.position.y = -.6; hip.add(thigh);
    const knee = new THREE.Group(); knee.position.y = -1.2; hip.add(knee); const shin = new THREE.Mesh(new THREE.CapsuleGeometry(.18, 1.0, 4, 8), hm); shin.position.y = -.55; knee.add(shin);
    const foot = new THREE.Group(); foot.position.y = -1.15; knee.add(foot); for (let k = -1; k <= 1; k++) { const cl = new THREE.Mesh(new THREE.ConeGeometry(.05, .45, 5), bone); cl.position.set(k * .12, -.1, .15); cl.rotation.x = 1.9; foot.add(cl); }
    legs.push({ sx, hip, knee }); }
  // ---- wings: bones + a membrane that is rebuilt from the bones every frame ----
  const wingM = new THREE.MeshStandardMaterial({ color: opt.wing, map: VEIN_T, side: THREE.DoubleSide, roughness: .75, transparent: true, opacity: .96 });
  const wings = []; for (const sx of [-1, 1]) {
    const SEG = 8, NE = 1 + 4 * SEG, verts = 3 + NE; // 0 wrist, 1 shoulder, 2 elbow, then the trailing edge: finger 1 tip ... finger 4 tip, hip
    const wg = new THREE.BufferGeometry(); const wp = new Float32Array(verts * 3), wuv = new Float32Array(verts * 2); const wi = [];
    wg.setAttribute('position', new THREE.BufferAttribute(wp, 3)); wg.setAttribute('uv', new THREE.BufferAttribute(wuv, 2));
    for (let k = 0; k < NE - 1; k++) wi.push(0, 3 + k, 4 + k);
    wi.push(0, 3 + NE - 1, 1); wi.push(1, 2, 0);
    wg.setIndex(wi); const wmsh = new THREE.Mesh(wg, wingM); wmsh.frustumCulled = false; wmsh.castShadow = true; body.add(wmsh);
    const bones = []; for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(k < 2 ? .16 : .07, k < 2 ? .2 : .1, 1, 6), hm); body.add(b); bones.push(b); }
    const thumb = new THREE.Mesh(new THREE.ConeGeometry(.08, .5, 5), bone); body.add(thumb);
    wings.push({ sx, wg, wp, wuv, SEG, NE, bones, thumb }); }
  g.scale.setScalar(opt.scale || 1.5);
  const D = { g, body, geo, P, head, jaw, spikes, fin, legs, wings, ph: opt.ph || 0, flap: 0, glide: 0, mode: 'flap', modeT: 4, bank: 0, open: 0, roar: 0, fire: null };
  // fire breath: additive particles from the mouth
  const fg = new THREE.BufferGeometry(), FN = 70; fg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(FN * 3), 3));
  const fc = document.createElement('canvas'); fc.width = fc.height = 64; const fx = fc.getContext('2d'); const gr = fx.createRadialGradient(32, 32, 0, 32, 32, 32); if (opt.breath === 'ice') { gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.3, 'rgba(170,225,255,.9)'); gr.addColorStop(.7, 'rgba(90,160,255,.4)'); } else { gr.addColorStop(0, 'rgba(255,220,120,1)'); gr.addColorStop(.3, 'rgba(255,120,20,.9)'); gr.addColorStop(.7, 'rgba(200,40,0,.4)'); } gr.addColorStop(1, 'rgba(80,20,0,0)'); fx.fillStyle = gr; fx.fillRect(0, 0, 64, 64);
  const fpts = new THREE.Points(fg, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(fc), color: 0xffffff, size: 2.6, transparent: true, opacity: .95, depthWrite: false }));
  fpts.frustumCulled = false; fpts.visible = false; body.add(fpts); D.fire = { pts: fpts, life: new Float32Array(FN), vel: new Float32Array(FN * 3), t: 0 };
  return D;
}

const _v = new THREE.Vector3(), _t = new THREE.Vector3(), _n = new THREE.Vector3(), _b = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
function spinePoint(D, s, t, out) { // local: +z forward, head at front
  const d = s * LEN; let z = NECK + 1.2 - d, y = 0, x = 0;
  if (d < NECK) { const u = 1 - d / NECK; y = Math.sin(u * Math.PI * .9) * 1.0 + u * u * 1.2; z += u * .3; x = Math.sin(t * .7) * u * u * .6; } // S-curved neck, head held up
  else if (d > NECK + BODY) { const u = (d - NECK - BODY) / TAIL; x = Math.sin(t * 1.6 - u * 5) * u * u * 2.2 - D.bank * u * 3; y = -u * .6 + Math.sin(t * 1.1 - u * 4) * u * .5; } // the tail swings and steers
  return out.set(x, y, z); }

export function updateDragon(D, t, dt) {
  // flight mode: bursts of flapping, then long glides
  D.modeT -= dt; if (D.modeT <= 0) { D.mode = D.mode === 'flap' ? 'glide' : 'flap'; D.modeT = D.mode === 'flap' ? 3 + R() * 4 : 4 + R() * 6; }
  D.glide += ((D.mode === 'glide' ? 1 : 0) - D.glide) * Math.min(1, dt * 1.5);
  D.flap += dt * (2.6 + D.roar * .8);
  // skin over the spine
  const P = D.P, pts = []; for (let i = 0; i < NR; i++) pts.push(spinePoint(D, i / (NR - 1), t, new THREE.Vector3()));
  for (let i = 0; i < NR; i++) { const c = pts[i], a = pts[Math.max(0, i - 1)], b = pts[Math.min(NR - 1, i + 1)]; _t.subVectors(a, b).normalize(); _b.crossVectors(UP, _t).normalize(); _n.crossVectors(_t, _b).normalize();
    const r = radius(i / (NR - 1)); for (let j = 0; j <= 14; j++) { const ang = j / 14 * Math.PI * 2, ca = Math.cos(ang), sa = Math.sin(ang); const ridge = ca > .9 ? (ca - .9) * 1.5 * r : 0;
      const w = r * 1.08, h = r * .92 + ridge; _v.copy(c).addScaledVector(_b, sa * w).addScaledVector(_n, ca * h); P.set([_v.x, _v.y, _v.z], (i * 15 + j) * 3); } }
  D.geo.attributes.position.needsUpdate = true; D.geo.computeVertexNormals();
  // head follows the neck
  const h0 = pts[0], h1 = pts[2]; D.head.position.copy(h0).add(_t.subVectors(h0, h1).normalize().multiplyScalar(.25));
  D.head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), _t.subVectors(h0, h1).normalize()); D.head.rotateX(.25);
  D.jaw.rotation.x = .06 + D.roar * .38 + Math.max(0, Math.sin(t * .9)) * .05;
  for (const [i, sp] of D.spikes) { const c = pts[i], r = radius(i / (NR - 1)); sp.position.set(c.x, c.y + r * 1.0, c.z); sp.scale.setScalar(Math.max(.25, r * 1.1)); sp.rotation.x = -.5; }
  const tl = pts[NR - 1], tp = pts[NR - 3]; D.fin.position.copy(tl); D.fin.rotation.set(0, Math.atan2(tl.x - tp.x, tl.z - tp.z) + Math.PI / 2, 0);
  // hind legs tucked back
  const hipP = pts[Math.round((NECK + BODY * .85) / LEN * (NR - 1))]; for (const L of D.legs) { L.hip.position.set(hipP.x + L.sx * .75, hipP.y - .3, hipP.z); L.hip.rotation.x = 1.15 + Math.sin(t * 1.3) * .05; L.knee.rotation.x = -.9; }
  // wings
  const sh = pts[Math.round((NECK + .6) / LEN * (NR - 1))], hip = hipP;
  const ph = D.flap, down = Math.sin(ph), glideA = .18; // + = wings up
  for (const W of D.wings) { const sx = W.sx, wp = W.wp;
    const lift = (1 - D.glide) * down * .85 + D.glide * glideA, fold = (1 - D.glide) * Math.max(0, Math.cos(ph)) * .55; // the wrist folds in on the upstroke
    const lag = (1 - D.glide) * Math.sin(ph - .7) * .9 + D.glide * glideA * 1.4; // outer wing trails behind the arm
    const S = _v.set(sh.x + sx * .8, sh.y + .45, sh.z - .2).clone();
    const rot = (x, z, a) => [x * Math.cos(a), x * Math.sin(a)]; // roll a span distance x by angle a: returns [lateral, up]
    const [ex, ey] = rot(3.8 * (1 - fold * .35), 0, lift); const E = new THREE.Vector3(S.x + sx * ex, S.y + ey, S.z - .9 - fold * .4);
    const [wx, wy] = rot(4.4 * (1 - fold * .5), 0, (lift + lag) / 2); const Wr = new THREE.Vector3(E.x + sx * wx, E.y + wy, E.z + .9 + fold * .5);
    const fingers = [[9.4, .16], [8.6, .52], [7.4, .92], [6.0, 1.32]], tips = [];
    for (const [len, ang] of fingers) { const l = len * (1 - fold * .55), a = ang + fold * .5; const [fx, fy] = rot(Math.cos(a) * l, 0, lag); tips.push(new THREE.Vector3(Wr.x + sx * fx, Wr.y + fy, Wr.z - Math.sin(a) * l)); }
    const H = new THREE.Vector3(hip.x + sx * .55, hip.y + .1, hip.z - .6);
    // membrane: wrist(0), shoulder(1), elbow(2), then the trailing edge from finger 1 tip -> ... -> hip, sagging between tips
    wp.set([Wr.x, Wr.y, Wr.z], 0); wp.set([S.x, S.y, S.z], 3); wp.set([E.x, E.y, E.z], 6); W.wuv.set([0, 0, .1, 1, .1, .5], 0);
    const edge = [...tips, H]; let k = 3; wp.set([tips[0].x, tips[0].y, tips[0].z], k * 3); W.wuv.set([1, 0], k * 2); k++;
    for (let p = 0; p < 4; p++) { const A = edge[p], B = edge[p + 1]; _n.lerpVectors(A, B, .5).sub(Wr).normalize(); const sagD = A.distanceTo(B) * (p === 3 ? .12 : .2);
      for (let q = 1; q <= W.SEG; q++) { const u = q / W.SEG; _v.lerpVectors(A, B, u).addScaledVector(_n, -Math.sin(u * Math.PI) * sagD); wp.set([_v.x, _v.y, _v.z], k * 3); W.wuv.set([1 - (p + u) / 4 * .6, (p + u) / 4], k * 2); k++; } }
    W.wg.attributes.position.needsUpdate = true; W.wg.attributes.uv.needsUpdate = true; W.wg.computeVertexNormals();
    // bones: humerus, forearm, four fingers
    const segs = [[S, E], [E, Wr], ...tips.map(T => [Wr, T])];
    segs.forEach(([a, b], i) => { const bn = W.bones[i]; bn.position.lerpVectors(a, b, .5); bn.scale.set(1, a.distanceTo(b), 1); bn.quaternion.setFromUnitVectors(UP, _t.subVectors(b, a).normalize()); });
    W.thumb.position.copy(Wr); W.thumb.quaternion.setFromUnitVectors(UP, _t.set(0, .3, 1).normalize()); }
  // body roll from banking, pitch with the wingbeat
  D.body.rotation.z = D.bank * .9; D.body.position.y = -Math.sin(ph) * (1 - D.glide) * .35;
  // fire breath
  const F = D.fire, fp = F.pts.geometry.attributes.position.array; F.t -= dt; F.pts.visible = F.t > -2;
  if (F.pts.visible) { const mouth = D.head.position.clone().add(_t.set(0, -.2, 2.2).applyQuaternion(D.head.quaternion)), dir = _n.set(0, -.25, 1).applyQuaternion(D.head.quaternion).normalize();
    for (let i = 0; i < F.life.length; i++) { F.life[i] -= dt; if (F.life[i] <= 0 && F.t > 0) { F.life[i] = .6 + R() * .5; fp[i * 3] = mouth.x; fp[i * 3 + 1] = mouth.y; fp[i * 3 + 2] = mouth.z; F.vel[i * 3] = dir.x * 18 + (R() - .5) * 4; F.vel[i * 3 + 1] = dir.y * 18 + (R() - .5) * 4; F.vel[i * 3 + 2] = dir.z * 18 + (R() - .5) * 4; }
      if (F.life[i] > 0) { fp[i * 3] += F.vel[i * 3] * dt; fp[i * 3 + 1] += F.vel[i * 3 + 1] * dt + dt * 2; fp[i * 3 + 2] += F.vel[i * 3 + 2] * dt; } else fp[i * 3 + 1] = -1e4; }
    F.pts.geometry.attributes.position.needsUpdate = true; }
  D.roar = Math.max(0, D.roar - dt * .4);
}
export function breathe(D) { D.fire.t = 2.2; D.roar = 1; }
