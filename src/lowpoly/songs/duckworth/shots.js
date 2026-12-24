// "DUCKWORTH" story Short: Anthony, Ducky and the chicken counter.
import * as THREE from 'three';
import { setFace, CAST } from '../../characters.js';
import { B, put, mesh, lights, spot, street, car, stage, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3 } from '../../kit.js';

export const DURATION = 48.4;

const DUCKY = { skin: '#6e4228', hair: 'fade', hairColor: '#1a120c', beard: true, top: 'tee', topColor: '#c8282a', pants: '#2a2c36', shoes: '#1d1d22' };
const ANTHONY = { skin: '#5e3a24', hair: 'fade', top: 'hoodie', topColor: '#4a4a52', pants: '#22242c', shoes: '#e8e2d4' };
const ANTHONY_OLD = { ...ANTHONY, beard: true, top: 'jacket', topColor: '#121216', inner: '#d6a03a', hairColor: '#3a3430' };
const CREW1 = { ...CAST.HOMIE, top: 'hoodie', topColor: '#22242c' };
const CREW2 = { ...CAST.HOMIE, skin: '#7a4a2e', top: 'hoodie', topColor: '#3a2a22' };
const YOUNG_K = { ...CAST.KENDRICK, hair: 'fade', beard: false, height: 0.92 };
const KID_K = { ...CAST.KENDRICK, hair: 'fade', beard: false, topColor: '#3a8fd6', height: 0.58 };

function label(text, { w = 4, h = 1, bg = '#c8282a', fg = '#fff4d0', font = 'bold 150px Arial Black, Arial', glow = 1.2 } = {}) {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = Math.round(1024 * h / w);
  const g = cv.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, cv.width, cv.height);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = font;
  let fs = parseInt(font.match(/(\d+)px/)[1]); while (g.measureText(text).width > cv.width * 0.9 && fs > 20) { fs -= 6; g.font = font.replace(/\d+px/, fs + 'px'); }
  g.fillText(text, cv.width / 2, cv.height / 2 + 6);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: glow, flatShading: true }));
  return m;
}

function chickenBox() {
  const g = new THREE.Group();
  put(g, B(0.5, 0.45, 0.4, '#c8282a'), 0, 0.22, 0);
  put(g, B(0.52, 0.06, 0.42, '#f4ecd8'), 0, 0.3, 0);
  for (let i = 0; i < 4; i++) put(g, mesh(new THREE.IcosahedronGeometry(0.11, 0), '#c88a3a'), -0.15 + i * 0.1, 0.5, (rnd(i) - 0.5) * 0.15);
  return g;
}
function biscuit() { return mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.1, 7), '#e0b070'); }

// Restaurant interior: counter, menu board, tiles, warm lights.
function restaurant(s) {
  s.background = new THREE.Color('#3a2018');
  lights(s, { hemi: 0.8, keyI: 1.2, key: '#fff0d0', sky: '#ffe9c8', ground: '#3a2a20' });
  put(s, B(20, 0.1, 16, '#d8cfc0'), 0, 0, 0);
  for (let i = 0; i < 10; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) put(s, B(1, 0.02, 1, '#b02a2a'), -5 + i + 0.5, 0.06, -4 + j + 0.5);
  put(s, B(20, 8, 0.2, '#f2e6d0'), 0, 4, -3.5);
  put(s, B(20, 1.2, 0.22, '#c8282a'), 0, 0.6, -3.4);
  put(s, B(6, 1.1, 1, '#c8282a'), 0, 0.55, -1.2);
  put(s, B(6.2, 0.1, 1.1, '#e8e2d4'), 0, 1.12, -1.2);
  const menu = label('CHICKEN • BISCUITS • SIDES', { w: 5, h: 0.9, bg: '#1d1d22', fg: '#ffd36a', glow: 0.9 }); put(s, menu, 0, 3.4, -3.35);
  put(s, B(0.6, 0.7, 0.4, '#555'), -2.2, 1.5, -1.3); // register
  for (const x of [-3, 0, 3]) { const p = new THREE.PointLight('#ffd9a0', 6, 7, 1.5); p.position.set(x, 4, 0); s.add(p); put(s, B(0.6, 0.1, 0.6, '#fff4d0', { emissive: '#ffe0a0', emissiveIntensity: 1.5 }), x, 5, 0); }
}

function exterior(s, { night = true } = {}) {
  s.background = new THREE.Color(night ? '#0b0d18' : '#7aa0d8');
  lights(s, { hemi: night ? 0.45 : 1.1, keyI: night ? 0.5 : 1.6, fog: [night ? '#0b0d18' : '#9ab8e0', 12, 40] });
  street(s, { seed: 77, len: 50, night });
  const shop = new THREE.Group(); put(s, shop, 0, 0, -2.6); s.add(shop);
  put(shop, B(6, 3.6, 0.6, '#e8e2d4'), 0, 1.8, 0);
  put(shop, B(6.2, 0.5, 1.2, '#c8282a'), 0, 3.0, 0.5);
  put(shop, B(2.2, 1.6, 0.05, '#ffe7a0', { emissive: '#ffcf70', emissiveIntensity: 1.2 }), -1.6, 1.4, 0.32);
  put(shop, B(1.1, 2.2, 0.05, '#ffe7a0', { emissive: '#ffcf70', emissiveIntensity: 0.9 }), 1.4, 1.1, 0.32);
  const sign = label('FRIED CHICKEN', { w: 4.4, h: 0.9 }); put(shop, sign, 0, 4.1, 0.3);
  const bucket = new THREE.Group(); put(shop, bucket, 3.6, 5.2, 0.2);
  put(bucket, mesh(new THREE.CylinderGeometry(0.75, 0.55, 1.3, 8), '#c8282a', { emissive: '#c8282a', emissiveIntensity: 0.5 }), 0, 0, 0);
  put(bucket, mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.15, 8), '#fff4d0', { emissive: '#fff4d0', emissiveIntensity: 0.6 }), 0, 0.7, 0);
  put(s, B(0.2, 4.6, 0.2, '#333'), 3.6, 2.3, -2.4);
  const pl = new THREE.PointLight('#ffcf80', 10, 9, 1.4); pl.position.set(0, 2.5, -1); s.add(pl);
  return { shop, sign, bucket };
}

export const SHOTS = [
  // 1. A record with "DUCKWORTH" on its label spins up out of the dark.
  [0, 4.2, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a0e24');
    lights(s, { hemi: 0.6, keyI: 1.0, sky: '#c8a8ff' });
    const rec = new THREE.Group(); s.add(rec);
    const disc = mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.1, 24), '#1e1a26', { roughness: 0.25, metalness: 0.3 }); rec.add(disc);
    for (const rr of [2.1, 1.75, 1.45]) { const g = mesh(new THREE.TorusGeometry(rr, 0.02, 3, 24), '#4a4058'); g.rotation.x = Math.PI / 2; g.position.y = 0.06; rec.add(g); }
    const lab = label('DUCKWORTH', { w: 2, h: 2, bg: '#d6a03a', fg: '#1d1d22', glow: 0.5 }); lab.scale.set(-1, 1, 1.5); lab.rotation.x = -Math.PI / 2; lab.position.y = 0.08; rec.add(lab);
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      rec.rotation.y = -t * 2.2; rec.position.y = -2 + ease(t / 0.8) * 2;
      look(c, lerp3([0, 7, 4], [0, 5.2, 2.2], ease(t / 4.2)), [0, 0, 0], 1.25);
    } };
  }],
  // 2. "But it's real": the restaurant at night, sign flickers on.
  [4.2, 5.6, () => {
    const s = new THREE.Scene(); const e = exterior(s);
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      const on = t > 0.25 || (t > 0.1 && t < 0.15); e.sign.material.emissiveIntensity = on ? 1.2 : 0.05;
      look(c, lerp3([0, 2, 10], [0, 2.4, 8.5], ease(t / 1.4)), [0, 2.6, -2.6]);
    } };
  }],
  // 3. Anthony walks the block, hood up.
  [5.6, 9.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b0d18');
    lights(s, { hemi: 0.5, keyI: 0.5, fog: ['#0b0d18', 10, 30] });
    street(s, { seed: 12, len: 60 });
    const a = char(s, ANTHONY, -4, 1, Math.PI / 2, 'angry');
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      const x = -4 + t * 2.0; a.position.x = x; pose(a, 'walk', t);
      a.userData.parts.armL.rotation.x = a.userData.parts.armR.rotation.x = -0.2; // hands in pocket
      look(c, [x + 3.2 - t * 0.3, 2.0, 5.5], [x, 1.5, 1]);
    } };
  }],
  // 4. "His next target?" He stops, looks across: push in on the glowing sign.
  [9.7, 13.0, () => {
    const s = new THREE.Scene(); const e = exterior(s);
    const a = char(s, ANTHONY, -2.6, 4.2, Math.PI, 'angry');
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      e.bucket.rotation.y = t * 1.5;
      if (t < 1.3) look(c, [-3.8, 2.8, 7.5], [-2.6, 2.4, 4.2], 1.2);
      else look(c, lerp3([-2.6, 2.6, 8], [0, 3.4, 5.5], ease((t - 1.3) / 1.6)), [0, 3.4, -2.4], 1.3);
    } };
  }],
  // 5. Ducky behind the counter, wiping and smiling.
  [13.0, 15.7, () => {
    const s = new THREE.Scene(); restaurant(s);
    const d = char(s, DUCKY, 0, -2.1, 0, 'smile');
    const rag = put(s, B(0.35, 0.05, 0.25, '#f4ecd8'), 0.5, 1.2, -1.0);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      rag.position.x = 0.5 + Math.sin(t * 6) * 0.4; d.userData.parts.armR.rotation.x = -1.0 + Math.sin(t * 6) * 0.15;
      look(c, lerp3([2.5, 2.3, 6], [0.8, 2.2, 4], ease(t / 2.7)), [0, 1.9, -1.8]);
    } };
  }],
  // 6. "Kendrick's dad": a tiny Kendrick pops up next to him.
  [15.7, 17.1, () => {
    const s = new THREE.Scene(); restaurant(s);
    const d = char(s, DUCKY, -0.4, -2.1, 0.2, 'smile');
    const k = char(s, KID_K, 0.7, -0.4, -0.2, 'smile');
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      k.position.y = -1.2 + ease(t / 0.35) * 1.2 + Math.abs(Math.sin(t * 7)) * 0.12 * (t > 0.35);
      pose(k, t > 0.5 ? 'cheer' : 'none');
      d.userData.parts.armR.rotation.z = -0.6 * ease((t - 0.4) / 0.4);
      look(c, [0.3, 1.8, 4.6], [0.2, 1.5, -1]);
    } };
  }],
  // 7. Anthony comes in; Ducky waves him over.
  [17.1, 20.6, () => {
    const s = new THREE.Scene(); restaurant(s);
    const d = char(s, DUCKY, 0, -2.1, 0, 'smile');
    const a = char(s, ANTHONY, 4, 3, -2.3, 'neutral');
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      const k = clamp(t / 2.4); a.position.set(4 - 3.6 * k, 0, 3 - 3.2 * k); a.rotation.y = -2.3 - 0.8 * k; pose(a, k < 1 ? 'walk' : 'none', t);
      d.userData.parts.armR.rotation.z = -2.6 + Math.sin(t * 8) * 0.3 * (t > 0.6 && t < 2.2);
      look(c, lerp3([-3, 2.4, 6], [-2, 2.2, 4.8], ease(t / 3.5)), [0.5, 1.6, 0]);
    } };
  }],
  // 8. Free chicken and extra biscuits slide across the counter.
  [20.6, 23.7, () => {
    const s = new THREE.Scene(); restaurant(s);
    const d = char(s, DUCKY, 0, -2.1, 0, 'smile'); pose(d, 'hold');
    const box = chickenBox(); put(s, box, 0, 1.17, -1.5);
    const bs = []; for (let i = 0; i < 5; i++) { const b = biscuit(); put(s, b, -0.6 + i * 0.3, 3, -0.9); bs.push(b); }
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      box.position.z = -1.5 + ease(t / 0.6) * 0.7;
      bs.forEach((b, i) => { const st = 1.0 + i * 0.22; const k = clamp((t - st) / 0.3); b.position.y = 3 - (3 - 1.23) * k * k; b.scale.setScalar(k > 0.98 ? 1 + 0.25 * Math.max(0, 1 - (t - st - 0.3) * 6) : 1); });
      look(c, lerp3([0, 2.8, 3.4], [0.6, 2.4, 2.8], ease(t / 3.1)), [0, 1.8, -1.2], 1.6);
    } };
  }],
  // 9. "The day of the robbery": a car pulls up at night, red tail lights.
  [23.7, 26.0, () => {
    const s = new THREE.Scene(); exterior(s);
    const cr = car('#1d1d22'); put(s, cr, -12, 0, 2.6);
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      cr.position.x = -12 + ease(t / 1.6) * 11;
      look(c, lerp3([5, 1.2, 9], [4, 1.4, 7.5], ease(t / 2.3)), [cr.position.x * 0.5, 1.4, 1]);
    } };
  }],
  // 10. Anthony and his crew walk in, low angle, in step.
  [26.0, 28.0, () => {
    const s = new THREE.Scene(); restaurant(s); s.background = new THREE.Color('#1a0c0a');
    const ms = [char(s, ANTHONY, 0, 3, Math.PI, 'angry'), char(s, CREW1, -1.3, 3.6, Math.PI, 'angry'), char(s, CREW2, 1.3, 3.6, Math.PI, 'angry')];
    const red = new THREE.PointLight('#ff3a2a', 8, 12, 1.2); red.position.set(0, 3, 6); s.add(red);
    const c = cam(40);
    return { scene: s, camera: c, update(t) {
      ms.forEach((m, i) => { m.position.z = (i ? 6.4 : 5.8) - t * 1.2; pose(m, 'walk', t + i * 0.2); });
      look(c, [0.5, 0.7, 0.1], [0, 1.8, 5.8 - t * 1.2], 1);
    } };
  }],
  // 11. He sees Ducky holding out the biscuits... lowers his arm, turns and leaves.
  [28.0, 30.3, () => {
    const s = new THREE.Scene(); restaurant(s);
    const d = char(s, DUCKY, 0.3, -2.1, -0.2, 'shocked'); pose(d, 'hold');
    const bx = chickenBox(); d.add(bx); bx.position.set(0, 1.05, 0.7);
    const a = char(s, ANTHONY, -0.6, 0.7, 0.4 + Math.PI * 0, 'angry'); a.rotation.y = Math.PI - 0.3;
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      const arm = a.userData.parts.armR; arm.rotation.x = t < 0.9 ? -1.4 : -1.4 + ease((t - 0.9) / 0.4) * 1.4;
      if (t > 0.9) setFace(a, 'neutral'); if (t > 1.2) setFace(d, 'smile');
      a.rotation.y = Math.PI - 0.3 + (t > 1.5 ? ease((t - 1.5) / 0.4) * Math.PI : 0);
      look(c, lerp3([-3.4, 2.3, 3.6], [-2.8, 2.2, 3.0], ease(t / 2.3)), [-0.2, 1.6, -0.5], 1.35);
    } };
  }],
  // 12. "Twenty years later": pages of a calendar whip past, landing in a studio full of gold records.
  [30.3, 33.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141018');
    lights(s, { hemi: 0.7, keyI: 1.1, key: '#ffe2b0' });
    put(s, B(20, 0.1, 16, '#3a2a22'), 0, 0, 0); put(s, B(20, 8, 0.2, '#22181e'), 0, 4, -3);
    for (let i = 0; i < 5; i++) { const g = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.05, 16), '#d6a03a', { metalness: 0.7, roughness: 0.3, emissive: '#7a5a10', emissiveIntensity: 0.5 }); g.rotation.x = Math.PI / 2; put(s, g, -3 + i * 1.5, 3.4, -2.85); put(s, B(1.1, 1.1, 0.05, '#0e0c12'), -3 + i * 1.5, 3.4, -2.88); }
    put(s, B(3.6, 0.9, 1.3, '#1d1d22'), 1.2, 0.45, -1); // mixing desk
    for (let i = 0; i < 12; i++) put(s, B(0.12, 0.05, 0.12, ['#c84a3a', '#3a9e5a', '#ffd36a'][i % 3], { emissive: ['#c84a3a', '#3a9e5a', '#ffd36a'][i % 3], emissiveIntensity: 1 }), -0.2 + (i % 6) * 0.5, 0.93, -1.3 + Math.floor(i / 6) * 0.5);
    const a = char(s, ANTHONY_OLD, -1.5, 0.4, 0.5, 'smile');
    const pages = []; for (let i = 0; i < 6; i++) { const p = label(String(1990 + i * 4 + (i === 5 ? 1 : 0)), { w: 1.6, h: 1.6, bg: '#f4ecd8', fg: '#c8282a', glow: 0.4 }); s.add(p); pages.push(p); }
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      pages.forEach((p, i) => { const k = (t * 4 - i * 0.6); p.visible = t < 1.4 && k > 0 && k < 1.6; p.position.set(-1.5 + k * 4, 2.6 + Math.sin(k * 3) * 0.4, 1.8); p.rotation.set(0.2, -0.5 + k, k * 0.8); });
      look(c, lerp3([0, 2.4, 7], [-0.6, 2.1, 5.4], ease(t / 3.1)), [-0.5, 1.8, -0.5]);
    } };
  }],
  // 13. "Top Dawg": the neon sign snaps on above Anthony.
  [33.4, 35.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0e0a12');
    lights(s, { hemi: 0.5, keyI: 0.6 });
    put(s, B(20, 0.1, 16, '#2a2026'), 0, 0, 0); put(s, B(20, 8, 0.2, '#1a1218'), 0, 4, -3);
    const sign = label('TOP DAWG', { w: 4, h: 1.1, bg: '#120e18', fg: '#ff3a5a', glow: 1.6 }); put(s, sign, 0, 3.6, -2.85);
    const a = char(s, ANTHONY_OLD, 0, 0, 0, 'smile'); pose(a, 'none');
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      const on = t > 0.35 || (t > 0.15 && t < 0.22); sign.material.emissiveIntensity = on ? 1.6 : 0.03;
      a.userData.parts.armL.rotation.z = 0.6; a.userData.parts.armR.rotation.z = -0.6;
      look(c, lerp3([0, 2.2, 7], [0, 2.6, 6], ease(t / 1.6)), [0, 2.4, -0.5]);
    } };
  }],
  // 14. "The kid he signs": young Kendrick signs a contract; Anthony shakes his hand.
  [35.0, 37.2, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141018');
    lights(s, { hemi: 0.75, keyI: 1.1 });
    put(s, B(20, 0.1, 16, '#3a2a22'), 0, 0, 0); put(s, B(20, 8, 0.2, '#22181e'), 0, 4, -3);
    put(s, B(2.4, 0.1, 1.2, '#5a3e28'), 0, 1.0, 0); put(s, B(0.1, 1, 0.1, '#3a2a1e'), -1.1, 0.5, 0); put(s, B(0.1, 1, 0.1, '#3a2a1e'), 1.1, 0.5, 0);
    const paper = put(s, B(0.6, 0.01, 0.8, '#f4ecd8'), 0, 1.06, 0.1);
    const ink = put(s, B(0.01, 0.012, 0.03, '#1d1d22'), -0.2, 1.07, 0.35);
    const k = char(s, YOUNG_K, 0, 1.0, Math.PI, 'smile'); pose(k, 'hold');
    const a = char(s, ANTHONY_OLD, 0.4, -1.0, 0, 'smile');
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      const w = clamp(t / 1.0); ink.scale.x = 1 + w * 36; ink.position.x = -0.2 + w * 0.18;
      k.userData.parts.armR.rotation.z = Math.sin(t * 18) * 0.1 * (t < 1);
      if (t > 1.2) { a.userData.parts.armR.rotation.x = -1.3 * ease((t - 1.2) / 0.3); k.userData.parts.armR.rotation.x = -1.3; }
      look(c, lerp3([3.4, 3.0, 2.6], [2.8, 2.6, 2.2], ease(t / 2.2)), [0.2, 1.4, 0], 1.7);
      paper;
    } };
  }],
  // 15. "Kendrick Lamar": he steps into a spotlight, crowd erupts.
  [37.2, 39.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06050a');
    lights(s, { hemi: 0.25, keyI: 0.2 }); stage(s);
    const k = char(s, CAST.KENDRICK, 0, 0, 0, 'smile'); k.position.y = 0.8;
    const sp = spot(s, '#fff1d0', 160, [0, 12, 3], [0, 0.8, 0], 0.3);
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      pose(k, t > 0.5 ? 'cheer' : 'hold'); sp.intensity = t < 0.15 ? 0 : 170;
      look(c, lerp3([0, 2, 9], [0, 2.6, 7], ease(t / 1.8)), [0, 2.2, 0]);
    } };
  }],
  // 16. "One act of kindness": the biscuit box alone on the counter under a spotlight, camera orbits.
  [39.0, 41.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0e0a0a');
    lights(s, { hemi: 0.25, keyI: 0.2 });
    put(s, B(6, 1.1, 1.4, '#c8282a'), 0, 0.55, 0); put(s, B(6.2, 0.1, 1.5, '#e8e2d4'), 0, 1.12, 0);
    const bx = chickenBox(); put(s, bx, 0, 1.17, 0);
    for (let i = 0; i < 3; i++) put(s, biscuit(), 0.5 + i * 0.28, 1.23, 0.2);
    spot(s, '#ffe7b0', 90, [0, 6, 1], [0, 1.2, 0], 0.3);
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      const a = -0.8 + t * 0.6; look(c, [Math.sin(a) * 2.6, 2.1, Math.cos(a) * 2.6], [0, 1.45, 0], 1.2);
    } };
  }],
  // 17. "Almost never happened": the stage lights go out one by one until Kendrick is a silhouette... then back on.
  [41.3, 45.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06050a');
    lights(s, { hemi: 0.2, keyI: 0.15 }); stage(s);
    const k = char(s, CAST.KENDRICK, 0, 0, 0, 'neutral'); k.position.y = 0.8; pose(k, 'hold');
    const sps = [-5, -2.5, 0, 2.5, 5].map((x, i) => spot(s, ['#8a5ad6', '#d6a03a', '#fff1d0', '#3a8fd6', '#c84a3a'][i], 120, [x, 11, 3], [x * 0.2, 0.8, 0], 0.28));
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      const order = [0, 4, 1, 3, 2];
      order.forEach((idx, j) => { sps[idx].intensity = t < 0.6 + j * 0.45 ? 120 : 4; });
      if (t > 3.5) { sps.forEach((sp) => { sp.intensity = 140; }); pose(k, 'cheer'); }
      look(c, lerp3([0, 2.4, 10], [0, 2.4, 8], ease(t / 4.1)), [0, 2.2, 0]);
    } };
  }],
  // 18. Outro: Ducky, Anthony and Kendrick together in the restaurant.
  [45.4, DURATION, () => {
    const s = new THREE.Scene(); restaurant(s);
    const cs = [char(s, DUCKY, -1.3, 0.4, 0.25, 'smile'), char(s, CAST.KENDRICK, 0, 0.7, 0, 'smile'), char(s, ANTHONY_OLD, 1.3, 0.4, -0.25, 'smile')];
    const bx = chickenBox(); put(s, bx, 0, 1.17, -1.2);
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      cs.forEach((ch, i) => { ch.position.y = Math.max(0, Math.sin(t * 5 - i * 0.7)) * 0.15 * (t < 1.5); });
      pose(cs[1], t > 0.4 ? 'cheer' : 'none');
      look(c, lerp3([0, 2.4, 7.5], [0, 2.1, 6.2], ease(t / 3)), [0, 1.6, 0], 1.5);
    } };
  }],
];
