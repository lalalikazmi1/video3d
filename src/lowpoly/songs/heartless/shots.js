// "Heartless" story Short: loss, silence, and the 808.
import * as THREE from 'three';
import { setFace, KANYE_CAST as KC } from '../../characters.js';
import { B, put, mesh, lights, spot, stage, rain, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3, label } from '../../kit.js';

export const DURATION = 74.3;
const K808 = { ...KC.KANYE_2010, beard: false, topColor: '#8a8a90', inner: '#e8e8ea', chain: undefined, pants: '#5a5a60', shoes: '#e8e8ea' };
const TEEN = (topColor, skin) => ({ skin, hair: 'fade', top: 'hoodie', topColor, pants: '#2a2c36', shoes: '#f2f2f2', height: 0.85 });

function room(s, col = '#1a1420', floor = '#2a2026') { put(s, B(30, 0.1, 30, floor), 0, 0, 0); put(s, B(30, 12, 0.2, col), 0, 6, -4); }
function heart(col = '#e02a3a') { const g = new THREE.Group(); const m = { emissive: col, emissiveIntensity: 0.5 }; const parts = [];
  for (const x of [-0.18, 0.18]) parts.push(put(g, mesh(new THREE.IcosahedronGeometry(0.26, 0), col, m), x, 0.1, 0));
  const v = mesh(new THREE.ConeGeometry(0.4, 0.55, 4), col, m); v.rotation.z = Math.PI; parts.push(put(g, v, 0, -0.25, 0));
  g.userData.parts = parts; g.userData.tint = (c, e) => parts.forEach((p) => { p.material.color.set(c); p.material.emissive.set(c); p.material.emissiveIntensity = e; }); return g; }
function tr808() { const g = new THREE.Group(); put(g, B(3.2, 0.25, 1.4, '#2a2a2e'));
  put(g, B(3.2, 0.02, 0.5, '#8a8a90'), 0, 0.13, -0.3);
  const cols = ['#e04a2a', '#e04a2a', '#e04a2a', '#e04a2a', '#f08a2a', '#f08a2a', '#f08a2a', '#f08a2a', '#f0d02a', '#f0d02a', '#f0d02a', '#f0d02a', '#f2f2f0', '#f2f2f0', '#f2f2f0', '#f2f2f0'];
  const pads = cols.map((c, i) => { const p = B(0.15, 0.06, 0.22, c, { emissive: c, emissiveIntensity: 0 }); put(g, p, -1.4 + i * 0.187, 0.15, 0.4); return p; });
  for (let i = 0; i < 12; i++) put(g, mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 8), '#e8e8ea'), -1.35 + i * 0.25, 0.16, -0.25);
  const lab = label('808', { w: 0.7, h: 0.25, bg: '#2a2a2e', fg: '#f08a2a', glow: 1 }); lab.rotation.x = -Math.PI / 2; put(g, lab, 1.1, 0.14, 0.05);
  g.userData.pads = pads; return g; }
function candle() { const g = new THREE.Group(); put(g, mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.5, 8), '#f4ecd8'), 0, 0.25, 0); const f = mesh(new THREE.ConeGeometry(0.05, 0.16, 6), '#ffb030', { emissive: '#ffb030', emissiveIntensity: 2 }); put(g, f, 0, 0.6, 0); const l = new THREE.PointLight('#ffb050', 4, 4, 1.5); l.position.set(0, 0.7, 0.1); g.add(l); g.userData.f = f; g.userData.l = l; return g; }
function grey(s) { s.traverse((o) => { if (o.material && o.material.color) { const c = o.material.color; const v = c.r * 0.3 + c.g * 0.59 + c.b * 0.11; o.material = o.material.clone(); o.material.color.setRGB(v, v, v); } }); }

export const SHOTS = [
  // 1. "By the end of 2007, Kanye had everything": on stage in a storm of confetti.
  [0, 4.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06050a'); lights(s, { hemi: 0.3, keyI: 0.3 }); stage(s);
    const k = char(s, KC.KANYE_2007, 0, 0, 0, 'smile'); k.position.y = 0.8; spot(s, '#fff1d0', 160, [0, 12, 3], [0, 0.8, 0], 0.3);
    const conf = []; for (let i = 0; i < 80; i++) { const c = B(0.08, 0.02, 0.05, ['#ffd36a', '#c89aff', '#ff6aa0', '#9fd0ee'][i % 4]); s.add(c); conf.push(c); }
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      pose(k, 'cheer'); conf.forEach((p, i) => { p.position.set((rnd(i) - 0.5) * 9, 9 - ((t * 1.6 + rnd(i + 3) * 9) % 9), (rnd(i + 7) - 0.5) * 5); p.rotation.set(t * 4 + i, t * 3, i); });
      look(c, lerp3([0, 2, 11], [0, 2.8, 8.6], ease(t / 4.3)), [0, 2.4, 0]);
    } };
  }],
  // 2. "Three hit albums. Sold-out arenas. Grammys.": a stack of records, a SOLD OUT sign, a golden gramophone pop in.
  [4.3, 8.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1028'); lights(s, { hemi: 0.9, keyI: 1.1 });
    const recs = new THREE.Group(); put(s, recs, 0, 2.6, 0); for (let i = 0; i < 3; i++) { const d = mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.06, 16), '#1e1a26'); put(recs, d, 0, i * 0.1, 0).rotation.x = 1.2; const l = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 10), ['#f2a0b8', '#c8282a', '#7a2a8a'][i]); put(recs, l, 0, i * 0.1, 0).rotation.x = 1.2; }
    const so = label('SOLD OUT', { w: 1.6, h: 0.45, bg: '#c8282a', fg: '#ffffff', glow: 1 }); put(s, so, 0, 1.3, 0);
    const gr = new THREE.Group(); put(s, gr, 0, -0.2, 0); put(gr, B(0.5, 0.2, 0.5, '#d6a03a', { metalness: 0.7, roughness: 0.3 })); put(gr, B(0.06, 0.6, 0.06, '#d6a03a', { metalness: 0.7 }), 0, 0.4, 0); const horn = mesh(new THREE.ConeGeometry(0.35, 0.6, 8, 1, true), '#d6a03a', { metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide }); horn.rotation.z = -0.8; put(gr, horn, 0.25, 0.85, 0);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { recs.scale.setScalar(ease((t - 0.2) / 0.25)); recs.rotation.y = t; so.scale.setScalar(ease((t - 1.3) / 0.25)); gr.scale.setScalar(ease((t - 2.7) / 0.25)); gr.rotation.y = t; look(c, [0, 1.2, 7.4], [0, 1.2, 0], 1); } };
  }],
  // 3. "Then, in November... his mother, Donda, died": she smiles in warm light — then fades, leaving her scarf on an empty chair.
  [8.4, 13.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a1a10'); lights(s, { hemi: 0.8, keyI: 1.0, key: '#ffd9a0' }); room(s, '#3a2a1e', '#4a3424');
    const ch = new THREE.Group(); put(s, ch, 0, 0, -0.6); put(ch, B(0.9, 0.1, 0.9, '#6a3a22'), 0, 0.9, 0); put(ch, B(0.9, 1.1, 0.1, '#6a3a22'), 0, 1.5, -0.4); for (const [x, z] of [[-0.38, -0.38], [0.38, -0.38], [-0.38, 0.38], [0.38, 0.38]]) put(ch, B(0.08, 0.9, 0.08, '#6a3a22'), x, 0.45, z);
    const scarf = put(s, B(0.7, 0.08, 0.3, '#f2ece0'), 0, 1.0, -0.5); scarf.rotation.y = 0.3;
    const d = char(s, KC.DONDA, 0, -0.6, 0, 'smile'); pose(d, 'sit'); d.position.y = 0.95;
    d.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; } });
    const amb = s.children.find((o) => o.isHemisphereLight);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      const k = ease((t - 2.2) / 1.4); d.traverse((o) => { if (o.material) o.material.opacity = 1 - k; }); d.visible = k < 1; scarf.visible = k > 0.3; amb.intensity = 1.76 - k * 0.9;
      look(c, lerp3([0, 2.2, 5.6], [0, 2.0, 4.4], ease(t / 4.6)), [0, 1.6, -0.6], 1);
    } };
  }],
  // 4. "Complications after a surgery": a single candle beside her photo, dates 1949-2007.
  [13.0, 15.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0a0a'); lights(s, { hemi: 0.15, keyI: 0.1 }); put(s, B(6, 0.1, 4, '#2a1e16'), 0, -0.05, 0);
    const fr = new THREE.Group(); put(s, fr, -0.35, 0, -0.2); put(fr, B(0.8, 1.0, 0.06, '#d6a03a', { metalness: 0.5 }), 0, 0.5, 0); put(fr, B(0.66, 0.86, 0.07, '#c8a050', { emissive: '#7a5a20', emissiveIntensity: 0.3 }), 0, 0.5, 0.01); fr.rotation.x = -0.15;
    const dates = label('1949 – 2007', { w: 0.8, h: 0.18, bg: '#0c0a0a', fg: '#f2ece0', glow: 0.8 }); put(s, dates, -0.35, 1.15, -0.15);
    const cd = candle(); put(s, cd, 0.4, 0, 0.1);
    const c = cam(30);
    return { scene: s, camera: c, update(t) { cd.userData.f.scale.y = 1 + Math.sin(t * 13) * 0.15; cd.userData.l.intensity = 4 + Math.sin(t * 11) * 0.6; look(c, lerp3([0, 1.0, 5.8], [0, 0.9, 5.0], ease(t / 2.5)), [0, 0.65, 0], 1); } };
  }],
  // 5. "She was his best friend. The first person who believed in him.": sepia flashback — young Kanye raps into a hairbrush, Donda claps.
  [15.5, 20.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#c8a070'); lights(s, { hemi: 1.1, keyI: 1.2, key: '#ffd9a0', sky: '#ffe0b0' }); room(s, '#b08a60', '#8a6a48');
    const k = char(s, KC.YOUNG_KANYE, 0.5, 0.2, -0.5, 'smile'); const d = char(s, KC.DONDA, -0.6, -0.2, 0.6, 'smile');
    const brush = new THREE.Group(); k.userData.parts.armR.add(brush); brush.position.set(0, -0.9, 0.1); put(brush, B(0.06, 0.3, 0.06, '#5a3a22')); put(brush, B(0.14, 0.18, 0.1, '#3a2a1a'), 0, 0.22, 0);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      k.userData.parts.armR.rotation.set(-0.3, 0, -2.6); k.position.y = Math.abs(Math.sin(t * 6)) * 0.08;
      const clap = Math.abs(Math.sin(t * 8)); d.userData.parts.armL.rotation.set(-1.2, 0, 0.3 + clap * 0.25); d.userData.parts.armR.rotation.set(-1.2, 0, -0.3 - clap * 0.25);
      look(c, lerp3([0, 1.6, 6], [0, 1.6, 5], ease(t / 4.6)), [0, 1.1, 0], 1);
    } };
  }],
  // 6. "A few months later... his engagement ended too": a ring box snaps shut.
  [20.1, 23.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#14101a'); lights(s, { hemi: 0.6, keyI: 1.0 }); put(s, B(6, 0.1, 4, '#3a2a30'), 0, -0.05, 0);
    const box = new THREE.Group(); s.add(box); put(box, B(0.6, 0.3, 0.6, '#5a1a2a'), 0, 0.15, 0); put(box, B(0.4, 0.05, 0.4, '#f2ece0'), 0, 0.31, 0);
    const ring = new THREE.Group(); put(box, ring, 0, 0.42, 0); put(ring, mesh(new THREE.TorusGeometry(0.11, 0.025, 4, 12), '#d6a03a', { metalness: 0.8, roughness: 0.2 })); put(ring, mesh(new THREE.OctahedronGeometry(0.06, 0), '#e8f4ff', { emissive: '#ffffff', emissiveIntensity: 0.8 }), 0, 0.14, 0);
    const lid = new THREE.Group(); put(box, lid, 0, 0.3, -0.3); put(lid, B(0.6, 0.12, 0.6, '#5a1a2a'), 0, 0.06, 0.3);
    spot(s, '#fff1d0', 40, [0, 4, 1], [0, 0, 0], 0.35);
    const c = cam(30);
    return { scene: s, camera: c, update(t) { ring.rotation.y = t * 1.5; ring.visible = t < 1.9; lid.rotation.x = -1.7 * (1 - ease((t - 1.6) / 0.25)); look(c, [0, 1.3, 2.6 - t * 0.15], [0, 0.3, 0], 1); } };
  }],
  // 7. "He had lost the two women he loved most": two spotlights on either side of him go out, one after the other.
  [23.7, 28.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06050a'); lights(s, { hemi: 0.15, keyI: 0.1 }); room(s, '#0c0a10', '#141018');
    const k = char(s, K808, 0, 0, 0, 'sad');
    const sL = spot(s, '#ffd9a0', 60, [-1.6, 6, 1], [-1.6, 0, 0], 0.25); const sR = spot(s, '#ffc0d0', 60, [1.6, 6, 1], [1.6, 0, 0], 0.25); spot(s, '#c8c8d0', 35, [0, 6, 1], [0, 0, 0], 0.25);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { sL.intensity = t < 1.4 ? 60 : 0; sR.intensity = t < 2.8 ? 60 : 0; look(c, lerp3([0, 2.2, 8.4], [0, 2.2, 7.2], ease(t / 4.9)), [0, 1.6, 0], 1); } };
  }],
  // 8. "And he went quiet": close on him as the colour drains out of the world.
  [28.6, 30.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a2430'); lights(s, { hemi: 0.7, keyI: 0.8 }); room(s, '#3a3040', '#2a2430');
    const k = char(s, K808, 0, 0, 0, 'sad');
    const c = cam(28);
    let done = false;
    return { scene: s, camera: c, update(t) { if (t > 0.6 && !done) { grey(s); s.background = new THREE.Color('#2a2a2c'); done = true; } look(c, [0, 2.5, 3.6 - t * 0.2], [0, 2.4, 0], 1); } };
  }],
  // 9. "He flew to Hawaii": a plane crosses the ocean toward a little island with palm trees.
  [30.4, 32.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#7ab8e0'); lights(s, { hemi: 1.2, keyI: 1.4 });
    put(s, B(80, 0.1, 80, '#2a7aaa', { metalness: 0.3, roughness: 0.4 }), 0, 0, 0); put(s, mesh(new THREE.CylinderGeometry(3, 3.6, 0.6, 9), '#e0d0a0'), 0, 0.2, -6); put(s, mesh(new THREE.ConeGeometry(2, 2.4, 6), '#3a8a4a'), -0.6, 1.4, -6.6);
    for (const x of [1.2, 2]) { put(s, B(0.12, 1.6, 0.12, '#7a5a3a'), x, 1.3, -5); for (let i = 0; i < 5; i++) { const f = B(0.9, 0.04, 0.2, '#3a8a3a'); f.rotation.set(0, i * 1.25, -0.4); put(s, f, x + Math.cos(i * 1.25) * 0.35, 2.1, -5 + Math.sin(i * 1.25) * 0.35); } }
    const pl = new THREE.Group(); s.add(pl); put(pl, B(1.6, 0.25, 0.25, '#f2f2f2')); put(pl, B(0.4, 0.05, 1.6, '#f2f2f2'), 0.1, 0, 0); put(pl, B(0.25, 0.4, 0.05, '#c8282a'), -0.7, 0.25, 0);
    const c = cam(38);
    return { scene: s, camera: c, update(t) { pl.position.set(-3 + t * 2.4, 3.4 - t * 0.3, -2); pl.rotation.z = -0.08; look(c, [0, 3.4, 6], [0, 2.4, -3], 1); } };
  }],
  // 10. "...and locked himself in a studio for three weeks": the door shuts; a counter runs to 21 days.
  [32.5, 34.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a1c'); lights(s, { hemi: 0.5, keyI: 0.5 }); room(s, '#2a2a2c', '#222224');
    const door = put(s, B(1.3, 2.4, 0.12, '#5a5a5e'), 0, 1.2, -3.85); const st = label('STUDIO', { w: 1.0, h: 0.3, bg: '#1a1a1c', fg: '#ff6a6a', glow: 1.2 }); put(s, st, 0, 2.8, -3.8);
    const ct = []; for (let d = 1; d <= 21; d++) { const l = label('DAY ' + d, { w: 1.2, h: 0.45, bg: '#1a1a1c', fg: '#e8e8ea', glow: 1 }); put(s, l, 0, 3.6, -3.8); l.visible = false; ct.push(l); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) { const i = Math.min(20, Math.floor(clamp((t - 0.3) / 1.6) * 20.99)); ct.forEach((l, j) => { l.visible = j === i && t > 0.3; }); look(c, [0, 2.4, 2.6], [0, 2.4, -3.8], 1); } };
  }],
  // 11. "When he came out... he wasn't rapping anymore": the door swings open, he steps out into grey light.
  [34.6, 37.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a1c'); lights(s, { hemi: 0.5, keyI: 0.5 }); room(s, '#2a2a2c', '#222224');
    const door = new THREE.Group(); put(s, door, -0.65, 0, -3.8); put(door, B(1.3, 2.4, 0.12, '#5a5a5e'), 0.65, 1.2, 0);
    const glow = new THREE.PointLight('#e8e8f0', 0, 8, 1.2); glow.position.set(0, 1.6, -4.4); s.add(glow);
    const k = char(s, K808, 0, -4.6, 0, 'neutral');
    const c = cam(34);
    return { scene: s, camera: c, update(t) { door.rotation.y = 1.5 * ease(t / 0.5); glow.intensity = 20 * ease(t / 0.5); k.position.z = -4.6 + clamp((t - 0.5) / 2.2) * 3; pose(k, t > 0.5 && t < 2.7 ? 'walk' : 'none', t); look(c, [0.4, 2.2, 3.6], [0, 1.8, -2.6], 1); } };
  }],
  // 12. "He was singing. Through Auto-Tune.": at the mic, his voice comes out as a stepped, robotic waveform.
  [37.7, 40.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#121216'); lights(s, { hemi: 0.4, keyI: 0.4 }); room(s, '#1a1a20', '#1e1e24');
    const k = char(s, K808, -0.7, 0, 0.4, 'sad'); const mic = new THREE.Group(); put(s, mic, -0.35, 0, 0.6); put(mic, B(0.05, 2.1, 0.05, '#444'), 0, 1.05, 0); put(mic, mesh(new THREE.IcosahedronGeometry(0.12, 0), '#999', { metalness: 0.6 }), 0, 2.2, 0);
    const bars = []; for (let i = 0; i < 14; i++) { const b = B(0.13, 0.13, 0.13, '#3affe0', { emissive: '#3affe0', emissiveIntensity: 1.2 }); s.add(b); bars.push(b); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) { bars.forEach((b, i) => { const step = Math.round(Math.sin(t * 4 + i * 0.6) * 3) / 3; b.position.set(0.1 + i * 0.16, 2.4 + step * 0.5, 0.6); }); look(c, lerp3([0.2, 2.3, 7.4], [0.3, 2.3, 6.4], ease(t / 2.9)), [0.1, 2.0, 0.3], 1); } };
  }],
  // 13. "Over the cold, empty thump of an old drum machine... the 808": pads light in sequence, each beat thumps the camera.
  [40.6, 45.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0c0e'); lights(s, { hemi: 0.5, keyI: 0.8 }); put(s, B(10, 0.1, 6, '#1a1a1c'), 0, -0.1, 0);
    const m = tr808(); s.add(m);
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      const step = Math.floor(t * 4) % 16; m.userData.pads.forEach((p, i) => { p.material.emissiveIntensity = i === step ? 1.6 : 0.05; });
      const beat = (t * 4) % 4 < 0.4 ? 0.04 : 0;
      look(c, lerp3([-1.6, 2.6, 5.4], [1.2, 2.2, 4.8], ease(t / 4.7)), [0, 0.1, 0], 1); c.position.y += beat;
    } };
  }],
  // 14. "One song asked the question he couldn't stop asking": a red heart slowly freezes to ice.
  [45.3, 49.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0c14'); lights(s, { hemi: 0.6, keyI: 0.8 });
    const h = heart(); h.scale.setScalar(2.2); s.add(h);
    const frost = []; for (let i = 0; i < 30; i++) { const f = mesh(new THREE.OctahedronGeometry(0.04, 0), '#d8f4ff', { emissive: '#bfefff', emissiveIntensity: 1 }); s.add(f); frost.push(f); }
    const c = cam(30); const cA = new THREE.Color('#e02a3a'), cB = new THREE.Color('#9fd8f0'), tmp = new THREE.Color();
    return { scene: s, camera: c, update(t) {
      const k = ease((t - 0.6) / 2.6); tmp.copy(cA).lerp(cB, k); h.userData.tint(tmp, 0.5 - k * 0.2); h.rotation.y = Math.sin(t * 0.8) * 0.4; h.scale.setScalar(2.2 * (1 + 0.06 * Math.sin(t * 6) * (1 - k)));
      frost.forEach((f, i) => { const a = i * 2.4 + t * 0.4; const r = 1.2 + rnd(i) * 0.4; f.position.set(Math.cos(a) * r, (rnd(i + 3) - 0.5) * 2, Math.sin(a) * r * 0.5); f.visible = rnd(i + 9) < k; });
      look(c, [0, 0, 5.6], [0, 0, 0], 1);
    } };
  }],
  // 15. QUOTE (the song's question, its title): "How could you be so heartless?"
  [49.3, 51.8, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0e1018'); lights(s, { hemi: 0.9, keyI: 1.0, sky: '#9fd8f0' });
    const F = 'italic bold 120px Georgia, serif';
    const qs = [['"How could you', '#ffffff'], ['be so', '#ffffff'], ['heartless?"', '#9fd8f0']].map(([tx, col], i) => { const q = label(tx, { w: 2.2, h: i === 2 ? 0.6 : 0.45, bg: '#0e1018', fg: col, glow: 1.1, font: F }); put(s, q, 0, 1.3 - i * 0.56, 0); return q; });
    const who = label('— KANYE WEST, HEARTLESS', { w: 1.8, h: 0.2, bg: '#0e1018', fg: '#c8c8d0', glow: 0.9 }); put(s, who, 0, -0.5, 0);
    const h = heart('#9fd8f0'); h.scale.setScalar(0.7); put(s, h, 0, 2.3, 0);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { [0, 0.5, 0.9].forEach((at, i) => qs[i].scale.setScalar(ease((t - at) / 0.2))); who.scale.setScalar(ease((t - 1.4) / 0.25)); h.rotation.y = t; look(c, [0, 1.0, 7.8], [0, 1.0, 0], 1); } };
  }],
  // 16. "Some critics didn't get it. Kanye... singing?": review cards flip up with question marks and thumbs down.
  [51.8, 56.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a1c'); lights(s, { hemi: 0.8, keyI: 1.0 });
    const cards = [['SINGING?!', '#f4ecd8'], ['★★☆☆☆', '#f4ecd8'], ['WHAT HAPPENED?', '#f4ecd8'], ['???', '#f4ecd8']].map(([tx, bg], i) => { const l = label(tx, { w: 1.4, h: 0.8, bg, fg: '#1d1d22', glow: 0.4 }); put(s, l, (i % 2 ? 0.75 : -0.75), 2.4 - Math.floor(i / 2) * 1.1, 0); return l; });
    const k = char(s, K808, 0, -1.6, 0, 'neutral'); k.scale.setScalar(0.6);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { cards.forEach((l, i) => { const k2 = ease((t - 0.2 - i * 0.45) / 0.25); l.rotation.x = (1 - k2) * -1.5; l.visible = k2 > 0; l.rotation.z = (i % 2 ? -1 : 1) * 0.08; }); look(c, [0, 1.6, 9.4], [0, 1.6, 0], 1); } };
  }],
  // 17. "But a whole generation was listening": three kids in headphones, heads nodding.
  [56.0, 58.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1428'); lights(s, { hemi: 0.8, keyI: 1.0, sky: '#c89aff' }); room(s, '#2a2038', '#3a2a48');
    const ks = [TEEN('#3a8fd6', '#6e4228'), TEEN('#c84a3a', '#c89070'), TEEN('#3a9e5a', '#8a5634')].map((sp, i) => { const ch = char(s, sp, (i - 1) * 1.1, 0, 0, 'smile'); const h = ch.userData.parts.head; put(h, B(0.9, 0.08, 0.12, '#1d1d22'), 0, 0.42, 0); for (const x of [-0.44, 0.44]) put(h, B(0.12, 0.26, 0.24, '#1d1d22'), x, 0.05, 0); return ch; });
    const c = cam(34);
    return { scene: s, camera: c, update(t) { ks.forEach((ch, i) => { ch.userData.parts.head.rotation.x = Math.max(0, Math.sin(t * 7 + i)) * 0.25; }); look(c, [0, 1.8, 8.8], [0, 1.4, 0], 1); } };
  }],
  // 18. "Artists like Drake. Travis Scott.": two silhouettes on two stages, names in lights.
  [58.5, 61.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06050a'); lights(s, { hemi: 0.2, keyI: 0.15 }); room(s, '#0c0a10', '#141018');
    const sil = { skin: '#0a0a0c', hair: 'fade', hairColor: '#0a0a0c', top: 'jacket', topColor: '#0a0a0c', inner: '#0a0a0c', pants: '#0a0a0c', shoes: '#0a0a0c' };
    const a = char(s, sil, -0.9, 0, 0.2); const b = char(s, { ...sil, hair: 'braids' }, 0.9, 0, -0.2);
    spot(s, '#c89aff', 80, [-0.9, 7, -2], [-0.9, 1.5, 0], 0.3); spot(s, '#ff9a5a', 80, [0.9, 7, -2], [0.9, 1.5, 0], 0.3);
    const na = label('DRAKE', { w: 1.2, h: 0.35, bg: '#06050a', fg: '#c89aff', glow: 1.4 }); put(s, na, -0.9, 3.4, -0.5);
    const nb = label('TRAVIS SCOTT', { w: 1.4, h: 0.35, bg: '#06050a', fg: '#ff9a5a', glow: 1.4 }); put(s, nb, 0.9, 3.4, -0.5);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { na.scale.setScalar(ease((t - 0.1) / 0.2)); nb.scale.setScalar(ease((t - 1.0) / 0.2)); pose(a, t > 0.3 ? 'cheer' : 'none'); pose(b, t > 1.2 ? 'cheer' : 'none'); look(c, [0, 2.2, 9.6], [0, 2.0, 0], 1); } };
  }],
  // 19. "The album people called a mistake... became the blueprint for the next ten years": a blueprint draws itself; years tick 2008 -> 2018.
  [61.3, 67.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#123a7a'); lights(s, { hemi: 1.0, keyI: 0.6, sky: '#c8e0ff' });
    put(s, B(8, 12, 0.05, '#1a4a9a'), 0, 0, -0.1); for (let i = -10; i <= 10; i++) { put(s, B(8, 0.01, 0.01, '#5a8ad8'), 0, i * 0.5, 0); put(s, B(0.01, 12, 0.01, '#5a8ad8'), i * 0.4, 0, 0); }
    const lines = []; const seg = [[-1, 0.6, 1, 0.6], [1, 0.6, 1, -0.4], [1, -0.4, -1, -0.4], [-1, -0.4, -1, 0.6], [-0.6, 0.2, 0.6, 0.2], [-0.6, 0, 0.6, 0], [0, 0.6, 0, 1.4]]; seg.forEach(([x1, y1, x2, y2]) => { const len = Math.hypot(x2 - x1, y2 - y1); const l = B(len, 0.03, 0.02, '#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.8 }); l.position.set((x1 + x2) / 2, (y1 + y2) / 2, 0.05); l.rotation.z = Math.atan2(y2 - y1, x2 - x1); s.add(l); lines.push(l); });
    const hd = label('BLUEPRINT', { w: 1.6, h: 0.35, bg: '#123a7a', fg: '#ffffff', glow: 0.9 }); put(s, hd, 0, 1.9, 0.05);
    const yrs = []; for (let y = 2008; y <= 2018; y++) { const l = label(String(y), { w: 1.2, h: 0.4, bg: '#123a7a', fg: y === 2018 ? '#ffd36a' : '#ffffff', glow: 1 }); put(s, l, 0, -1.2, 0.05); l.visible = false; yrs.push(l); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) { lines.forEach((l, i) => { l.scale.x = Math.max(0.001, ease((t - 0.3 - i * 0.3) / 0.3)); }); hd.scale.setScalar(ease((t - 0.2) / 0.3)); const i = Math.min(10, Math.floor(clamp((t - 2.4) / 2.6) * 10.99)); yrs.forEach((l, j) => { l.visible = j === i && t > 2.4; }); look(c, [0, 0.3, 6.4 - t * 0.15], [0, 0.3, 0], 1); } };
  }],
  // 20. "He turned his heartbreak... into a brand new sound": the frozen heart cracks, thaws red, and beats out rings of sound.
  [67.1, 71.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0c14'); lights(s, { hemi: 0.6, keyI: 0.8 });
    const h = heart('#9fd8f0'); h.scale.setScalar(2.0); s.add(h);
    const rings = []; for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 4, 32), new THREE.MeshBasicMaterial({ color: '#ff6a7a', transparent: true })); s.add(r); rings.push(r); }
    const c = cam(30); const cA = new THREE.Color('#9fd8f0'), cB = new THREE.Color('#e02a3a'), tmp = new THREE.Color();
    return { scene: s, camera: c, update(t) {
      const k = ease((t - 0.5) / 1.0); tmp.copy(cA).lerp(cB, k); h.userData.tint(tmp, 0.3 + k * 0.5); h.scale.setScalar(2.0 * (1 + 0.1 * Math.max(0, Math.sin(t * 7)) * k));
      rings.forEach((r, i) => { const p = ((t - 1.4) * 0.6 + i / 4) % 1; r.visible = t > 1.4; r.scale.setScalar(0.8 + p * 2.6); r.material.opacity = 1 - p; });
      look(c, [0, 0, 6], [0, 0, 0], 1);
    } };
  }],
  // 21. Outro: Kanye stands in warm light; a glowing Donda beside him.
  [71.1, DURATION, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a1e16'); lights(s, { hemi: 0.9, keyI: 1.4, sky: '#ffe9c8', ground: '#2a1a10' }); room(s, '#3a2a1e', '#5a3e28');
    const k = char(s, K808, 0.5, 0, -0.2, 'smile');
    const d = char(s, KC.DONDA, -0.6, 0, 0.3, 'smile'); d.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.75; o.material.emissive = new THREE.Color('#ffd890'); o.material.emissiveIntensity = 0.35; } });
    const c = cam(34);
    return { scene: s, camera: c, update(t) { look(c, lerp3([0, 2.2, 7.4], [0, 2.0, 6.2], ease(t / 3.2)), [0, 1.5, 0], 1); } };
  }],
];
