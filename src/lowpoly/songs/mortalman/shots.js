// "Mortal Man" story Short: the poem, the interview, the twist.
import * as THREE from 'three';
import { setFace, CAST } from '../../characters.js';
import { B, put, mesh, lights, spot, street, stage, rain, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3, label } from '../../kit.js';

export const DURATION = 79.8;
const K = CAST.KENDRICK;
const PAC = { skin: '#7a4a2e', hair: 'fade', hairColor: '#1a120c', top: 'tee', topColor: '#f2f2f2', pants: '#3b4a7a', shoes: '#1d1d22' };

// ---------- props ----------
function butterfly(col = '#8a5ad6') {
  const g = new THREE.Group();
  put(g, B(0.06, 0.06, 0.5, '#1d1d22'));
  const wing = (sg) => { const w = new THREE.Group(); g.add(w);
    const a = mesh(new THREE.CircleGeometry(0.38, 5), col, { emissive: col, emissiveIntensity: 0.5, side: THREE.DoubleSide }); a.rotation.x = -Math.PI / 2; a.position.set(sg * 0.34, 0, -0.08); w.add(a);
    const b = mesh(new THREE.CircleGeometry(0.24, 5), '#d6a03a', { emissive: '#d6a03a', emissiveIntensity: 0.5, side: THREE.DoubleSide }); b.rotation.x = -Math.PI / 2; b.position.set(sg * 0.24, 0.01, 0.22); w.add(b);
    return w; };
  g.userData.wl = wing(-1); g.userData.wr = wing(1);
  g.userData.flap = (t) => { const a = Math.sin(t * 16) * 0.9; g.userData.wl.rotation.z = a; g.userData.wr.rotation.z = -a; };
  return g;
}
function caterpillar() {
  const g = new THREE.Group(); g.userData.seg = [];
  for (let i = 0; i < 7; i++) { const s = mesh(new THREE.IcosahedronGeometry(0.16 - i * 0.008, 0), i === 0 ? '#3a8a3a' : '#5ab04a'); s.position.x = -i * 0.22; g.add(s); g.userData.seg.push(s); }
  for (const z of [-0.07, 0.07]) put(g.userData.seg[0], mesh(new THREE.IcosahedronGeometry(0.035, 0), '#111'), 0.12, 0.06, z);
  return g;
}
function chair(col = '#5a3e28') {
  const g = new THREE.Group();
  put(g, B(0.8, 0.1, 0.8, col), 0, 0.9, 0); put(g, B(0.8, 1.0, 0.1, col), 0, 1.45, -0.35);
  for (const [x, z] of [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]]) put(g, B(0.08, 0.9, 0.08, col), x, 0.45, z);
  return g;
}
function mic() { const g = new THREE.Group(); put(g, B(0.05, 1.6, 0.05, '#333'), 0, 0.8, 0); put(g, mesh(new THREE.IcosahedronGeometry(0.12, 0), '#888', { metalness: 0.6 }), 0, 1.7, 0); put(g, B(0.5, 0.04, 0.5, '#333'), 0, 0.02, 0); return g; }
function bandana(c, col = '#2a4ac8') { const h = c.userData.parts.head; put(h, B(0.78, 0.16, 0.78, col), 0, 0.22, 0); put(h, B(0.12, 0.25, 0.06, col), -0.1, 0.05, -0.4); }
function room(s, col = '#1a1420', floor = '#2a2026') { put(s, B(30, 0.1, 30, floor), 0, 0, 0); put(s, B(30, 12, 0.2, col), 0, 6, -4); }

export const SHOTS = [
  // 1. A record sleeve flips up; a butterfly is printed on it. "In 2015..."
  [0, 3.2, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.8, keyI: 1.2 });
    const sl = new THREE.Group(); s.add(sl);
    put(sl, B(2.6, 2.6, 0.06, '#e8e2d4'));
    const bf = butterfly(); bf.rotation.x = Math.PI / 2; bf.scale.setScalar(2.2); put(sl, bf, 0, 0, 0.06);
    const yr = label('2015', { w: 1, h: 0.4, bg: '#1d1d22', fg: '#ffd36a', glow: 1 }); put(sl, yr, 0.75, -1.0, 0.07);
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      sl.rotation.x = -1.4 * (1 - ease(t / 0.7)); sl.rotation.y = Math.sin(t * 0.8) * 0.2; bf.userData.flap(t * 0.15);
      look(c, lerp3([0, 0, 8], [0, 0, 6.6], ease(t / 3.2)), [0, 0, 0], 1);
    } };
  }],
  // 2. "To Pimp a Butterfly": the butterfly lifts off the sleeve and flies through the frame.
  [3.2, 6.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1028'); lights(s, { hemi: 0.9, keyI: 1.2, sky: '#c8a8ff' });
    const bf = butterfly(); s.add(bf);
    for (let i = 0; i < 40; i++) put(s, mesh(new THREE.OctahedronGeometry(0.03 + rnd(i) * 0.04, 0), '#ffd36a', { emissive: '#ffb020', emissiveIntensity: 1 }), (rnd(i + 1) - 0.5) * 8, (rnd(i + 2) - 0.5) * 12, -2 - rnd(i) * 3);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      bf.userData.flap(t); bf.position.set(Math.sin(t * 1.6) * 0.8, -2.5 + t * 1.8, 0); bf.rotation.set(0.9, Math.sin(t) * 0.5, Math.sin(t * 1.6) * -0.3);
      look(c, [0, bf.position.y * 0.6, 6], [0, bf.position.y * 0.8, 0], 1);
    } };
  }],
  // 3. "The very last song... hides a strange moment": a tracklist scrolls to the final row, which glows.
  [6.1, 10.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0e0c14'); lights(s, { hemi: 0.8, keyI: 1 });
    const L = new THREE.Group(); s.add(L);
    const rows = []; for (let i = 0; i < 16; i++) { const last = i === 15; const r = label(last ? '16   ? ? ?' : `${i + 1}   ●●●●●● ●●●`, { w: 2.6, h: 0.42, bg: last ? '#8a5ad6' : '#1e1a2a', fg: last ? '#fff4d0' : '#5a5070', glow: last ? 1 : 0.5 }); put(L, r, 0, -i * 0.52, 0); rows.push(r); }
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      L.position.y = ease((t - 0.3) / 2.6) * 7.8;
      const pulse = t > 3 ? 1 + 0.08 * Math.abs(Math.sin((t - 3) * 6)) : 1; rows[15].scale.setScalar(pulse);
      look(c, [0.5, 0, 8.6], [0, 0, 0], 1);
    } };
  }],
  // 4. "It's called Mortal Man": neon title snaps on.
  [10.4, 12.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0a0810'); lights(s, { hemi: 0.4, keyI: 0.4 }); room(s, '#120e18');
    const t1 = label('MORTAL', { w: 2.8, h: 0.9, bg: '#0a0810', fg: '#c89aff', glow: 1.6 }); put(s, t1, 0, 2.9, -3.8);
    const t2 = label('MAN', { w: 2.8, h: 0.9, bg: '#0a0810', fg: '#ffd36a', glow: 1.6 }); put(s, t2, 0, 1.9, -3.8);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      t1.material.emissiveIntensity = t > 0.15 ? 1.6 : 0.02; t2.material.emissiveIntensity = t > 0.45 || (t > 0.3 && t < 0.36) ? 1.6 : 0.02;
      look(c, lerp3([0, 2.4, 3.6], [0, 2.4, 2.8], ease(t / 2)), [0, 2.4, -3.8], 1);
    } };
  }],
  // 5. Kendrick on stage, speaking to the crowd: one question.
  [12.4, 16.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06050a'); lights(s, { hemi: 0.3, keyI: 0.3 }); stage(s);
    const k = char(s, K, 0, 0, 0, 'neutral'); k.position.y = 0.8; const m = mic(); put(s, m, 0.05, 0.8, 0.55);
    spot(s, '#fff1d0', 150, [0, 12, 3], [0, 0.8, 0], 0.3);
    const q = label('?', { w: 0.7, h: 0.7, bg: '#8a5ad6', fg: '#fff', glow: 1 }); s.add(q);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      k.userData.parts.armR.rotation.set(-0.9, 0, -0.3 * Math.sin(t * 2));
      q.position.set(0.9, 3.6 + Math.sin(t * 3) * 0.06, 0); q.scale.setScalar(ease((t - 2.2) / 0.25));
      look(c, lerp3([-2.2, 1.4, 9.5], [-1.2, 2.0, 7.2], ease(t / 3.9)), [0, 2.4, 0]);
    } };
  }],
  // 6. "When everything goes wrong, will you stand by me?": the crowd melts away; he's alone in the rain.
  [16.3, 20.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06070c'); lights(s, { hemi: 0.3, keyI: 0.3, key: '#9fb8ff' }); stage(s, { crowd: false });
    const k = char(s, K, 0, 0, 0, 'sad'); k.position.y = 0.8;
    spot(s, '#c8d8ff', 120, [0, 12, 3], [0, 0.8, 0], 0.28);
    const crowd = []; for (let i = 0; i < 30; i++) { const g = new THREE.Group(); put(g, mesh(new THREE.IcosahedronGeometry(0.32, 0), '#0a0810'), 0, 1.6, 0); put(g, B(0.7, 1.2, 0.5, '#0a0810'), 0, 0.7, 0); put(s, g, -7 + (i % 15) * 1.0 + rnd(i) * 0.3, 0, 4 + Math.floor(i / 15) * 1.1); crowd.push(g); }
    const r = rain(s, { center: [0, 0, 2] });
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      r.userData.update(t);
      crowd.forEach((g, i) => { const k2 = clamp((t - 0.6 - rnd(i + 9) * 2) / 0.6); g.position.y = -2.5 * k2; g.visible = k2 < 1; });
      look(c, lerp3([0, 3, 12], [0, 3.6, 10], ease(t / 3.8)), [0, 1.8, 1]);
    } };
  }],
  // 7. Mandela: a prison window, a figure sitting alone, light through the bars. "27 years".
  [20.1, 22.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#14141a'); lights(s, { hemi: 0.4, keyI: 0.3 }); room(s, '#3a3a40', '#4a4a50');
    for (let i = 0; i < 6; i++) put(s, B(0.08, 1.6, 0.08, '#222'), -0.55 + i * 0.22, 3.2, -3.85);
    put(s, B(1.4, 1.8, 0.05, '#fff4d0', { emissive: '#fff0c0', emissiveIntensity: 1.2 }), 0, 3.2, -3.9);
    const fig = char(s, { ...CAST.ELDER, dress: false, glasses: false, top: 'tee', topColor: '#7a7a6a', pants: '#7a7a6a', hairColor: '#d8d4cc', hair: 'fade' }, 0, -1.5, 0, 'sad'); pose(fig, 'sit'); fig.position.y = 0.45;
    put(s, B(1.6, 0.4, 0.8, '#5a5a60'), 0, 0.2, -1.6);
    spot(s, '#fff4d0', 60, [0, 4, -4], [0, 0.5, -1], 0.45);
    const tag = label('27 YEARS', { w: 1.8, h: 0.5, bg: '#14141a', fg: '#ffd36a', glow: 0.9 }); put(s, tag, 0, 4.6, -3.8);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { look(c, lerp3([0, 2.2, 5.5], [0, 2.3, 4.4], ease(t / 2.5)), [0, 2.2, -2.5], 1); } };
  }],
  // 8. Michael Jackson: a single sparkling white glove spins under a spotlight.
  [22.6, 24.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06050a'); lights(s, { hemi: 0.2, keyI: 0.2 });
    const gl = new THREE.Group(); s.add(gl);
    put(gl, B(0.7, 0.8, 0.22, '#f4f4f4', { emissive: '#ffffff', emissiveIntensity: 0.2, metalness: 0.5, roughness: 0.2 }), 0, 0, 0);
    for (let i = 0; i < 4; i++) put(gl, B(0.14, 0.55, 0.16, '#f4f4f4', { metalness: 0.5, roughness: 0.2 }), -0.25 + i * 0.17, 0.66, 0);
    put(gl, B(0.16, 0.4, 0.16, '#f4f4f4'), 0.45, 0.1, 0).rotation.z = -0.7;
    for (let i = 0; i < 20; i++) put(gl, mesh(new THREE.OctahedronGeometry(0.035, 0), '#ffffff', { emissive: '#ffffff', emissiveIntensity: 1.5 }), (rnd(i) - 0.5) * 0.65, (rnd(i + 3) - 0.5) * 0.75, 0.12);
    spot(s, '#ffffff', 80, [0, 5, 2], [0, 0, 0], 0.25);
    const c = cam(30);
    return { scene: s, camera: c, update(t) { gl.rotation.y = Math.sin(t * 1.8) * 0.6; gl.position.y = Math.sin(t * 2) * 0.08; look(c, [0, 0.3, 4.6], [0, 0.3, 0], 1); } };
  }],
  // 9. "Heroes the world turned its back on": a row of people turn around, one by one.
  [24.3, 26.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1418'); lights(s, { hemi: 0.7, keyI: 1 }); room(s, '#2a2026', '#3a2e30');
    const ks = ['HOMIE', 'KEISHAS_SISTER', 'ELDER', 'DAVE', 'KEISHA', 'HOMIE'];
    const ps = ks.map((key, i) => char(s, CAST[key], (i - 2.5) * 0.95, 0, 0, 'neutral'));
    const c = cam(36);
    return { scene: s, camera: c, update(t) { ps.forEach((p, i) => { p.rotation.y = Math.PI * ease((t - 0.15 - i * 0.14) / 0.3); }); look(c, [0, 2, 8.5], [0, 1.4, 0], 1); } };
  }],
  // 10. "The music fades away": equalizer bars sink, stage lights dim.
  [26.0, 28.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#08060c'); lights(s, { hemi: 0.4, keyI: 0.3 });
    const bars = []; for (let i = 0; i < 11; i++) { const b = B(0.3, 1, 0.3, '#8a5ad6', { emissive: '#8a5ad6', emissiveIntensity: 0.8 }); put(s, b, (i - 5) * 0.42, 0, 0); bars.push(b); }
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      const fade = 1 - ease(t / 2.2);
      bars.forEach((b, i) => { const h = (0.4 + Math.abs(Math.sin(t * 7 + i * 1.3)) * 2.2) * fade + 0.05; b.scale.y = h; b.position.y = h / 2; b.material.emissiveIntensity = 0.8 * fade + 0.05; });
      look(c, [0, 1.2, 6], [0, 1.0, 0], 1);
    } };
  }],
  // 11. Kendrick alone on a stool under one lamp, reading a sheet of paper: the poem.
  [28.4, 31.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0a10'); lights(s, { hemi: 0.25, keyI: 0.2 }); room(s);
    const k = char(s, K, 0, 0, 0, 'neutral'); pose(k, 'sit'); k.position.y = 0.9; put(s, B(0.6, 0.85, 0.6, '#3a2a22'), 0, 0.43, -0.1);
    k.userData.parts.armL.rotation.x = k.userData.parts.armR.rotation.x = -1.2; k.userData.parts.head.rotation.x = 0.35;
    const paper = put(s, B(0.5, 0.65, 0.01, '#f4ecd8', { emissive: '#fff4d0', emissiveIntensity: 0.3 }), 0, 1.95, 0.65); paper.rotation.x = -0.5;
    spot(s, '#ffe7b0', 70, [0, 6, 1], [0, 1, 0], 0.35);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { look(c, lerp3([3.0, 2.6, 7], [2.2, 2.4, 5.6], ease(t / 2.6)), [0, 1.7, 0.2], 1); } };
  }],
  // 12. "A caterpillar, trapped in the streets": it inches along a curb at night.
  [31.0, 33.8, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b0d18'); lights(s, { hemi: 0.5, keyI: 0.6, fog: ['#0b0d18', 6, 24] }); street(s, { seed: 5 });
    const cp = caterpillar(); put(s, cp, -0.8, 0.32, -0.4);
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      cp.position.x = -0.8 + t * 0.35; cp.userData.seg.forEach((sg, i) => { sg.position.y = Math.max(0, Math.sin(t * 6 - i * 0.9)) * 0.08; });
      look(c, [cp.position.x + 0.9, 1.0, 2.4], [cp.position.x - 0.5, 0.35, -0.4], 1);
    } };
  }],
  // 13. "...that turns into a butterfly": a cocoon cracks and a butterfly bursts out in a flash of light.
  [33.8, 36.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#120c1a'); lights(s, { hemi: 0.6, keyI: 0.8 });
    put(s, B(3, 0.12, 0.12, '#5a3e28'), 0, 2.6, 0);
    const co = mesh(new THREE.IcosahedronGeometry(0.4, 0), '#8a7a5a'); co.scale.set(0.8, 1.4, 0.8); put(s, co, 0, 1.95, 0);
    const bf = butterfly(); s.add(bf); bf.visible = false;
    const glow = new THREE.PointLight('#ffd36a', 0, 6, 1.2); glow.position.set(0, 2, 1); s.add(glow);
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      co.rotation.z = t < 1 ? Math.sin(t * 30) * 0.08 * t : 0; co.visible = t < 1.1; glow.intensity = t > 1.0 ? 20 * Math.max(0, 1 - (t - 1) * 1.2) : 0;
      bf.visible = t >= 1.05; const k = t - 1.05; bf.userData.flap(t); bf.position.set(Math.sin(k * 2) * 0.5, 1.95 + k * 0.9, 0.3); bf.rotation.set(1.0, 0, Math.sin(k * 2) * -0.3);
      look(c, [0, 2.4 + Math.max(0, k) * 0.4, 6.4], [0, 2.3 + Math.max(0, k) * 0.5, 0], 1);
    } };
  }],
  // 14. "A few lines at a time, all through the album": pages fly off a spinning record.
  [36.5, 40.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a0e24'); lights(s, { hemi: 0.8, keyI: 1.0, sky: '#c8a8ff' });
    const disc = mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.08, 24), '#1e1a26', { roughness: 0.25, metalness: 0.3 }); s.add(disc);
    const lab = mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.1, 16), '#8a5ad6', { emissive: '#6a2ad0', emissiveIntensity: 0.4 }); s.add(lab);
    const pages = []; for (let i = 0; i < 8; i++) { const p = new THREE.Group(); put(p, B(0.55, 0.72, 0.01, '#f4ecd8')); for (let j = 0; j < 4; j++) put(p, B(0.38, 0.03, 0.012, '#7a6a8a'), 0, 0.22 - j * 0.13, 0.006); s.add(p); pages.push(p); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      disc.rotation.y = lab.rotation.y = -t * 2;
      pages.forEach((p, i) => { const k = t * 0.9 - i * 0.35; p.visible = k > 0 && k < 1.6; const a = i * 0.8 + k; p.position.set(Math.cos(a) * (0.5 + k * 1.6), 0.3 + k * 2.2, Math.sin(a) * (0.5 + k * 1.6)); p.rotation.set(k * 2, a, k); });
      look(c, [0, 4.5, 4.8], [0, 1.2, 0], 1);
    } };
  }],
  // 15. "But now, he's reading it to someone": camera swings around to an empty chair across from him...
  [40.0, 42.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0a10'); lights(s, { hemi: 0.3, keyI: 0.25 }); room(s);
    const k = char(s, K, -1.0, 0, Math.PI / 2, 'neutral'); pose(k, 'sit'); k.position.y = 0.9; put(s, B(0.6, 0.85, 0.6, '#3a2a22'), -1.1, 0.43, 0);
    k.userData.parts.armL.rotation.x = k.userData.parts.armR.rotation.x = -1.2;
    const ch = chair(); ch.rotation.y = -Math.PI / 2; put(s, ch, 1.1, 0, 0);
    spot(s, '#ffe7b0', 60, [-1, 6, 1], [-1, 1, 0], 0.35); const sp2 = spot(s, '#ffe7b0', 0, [1.1, 6, 1], [1.1, 1, 0], 0.35);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      sp2.intensity = t > 1.6 ? 60 : 0;
      const a = -0.9 + ease(t / 2.4) * 1.4; look(c, [Math.sin(a) * 6, 2.4, Math.cos(a) * 6], [0, 1.4, 0], 1);
    } };
  }],
  // 16. "Tupac Shakur": a figure in a white tee and blue bandana appears in the chair, glowing faintly.
  [42.9, 45.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0a10'); lights(s, { hemi: 0.3, keyI: 0.25 }); room(s);
    const ch = chair(); ch.rotation.y = -Math.PI / 2; put(s, ch, 0, 0, 0);
    const p = char(s, PAC, 0, 0, -Math.PI / 2 + 0.5, 'neutral'); pose(p, 'sit'); p.position.y = 0.95; bandana(p);
    p.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.emissive = new THREE.Color('#ffd890'); o.material.emissiveIntensity = 0.15; } });
    spot(s, '#ffe7b0', 70, [0, 6, 1.5], [0, 1, 0], 0.35);
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      const k = ease(t / 0.8); p.traverse((o) => { if (o.material) o.material.opacity = k; });
      look(c, lerp3([2.0, 2.6, 8.2], [1.4, 2.5, 7.0], ease(t / 2.7)), [0, 2.1, 0], 1);
    } };
  }],
  // 17. They talk: two chairs, one mic between them, speech bubbles alternate.
  [45.6, 48.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0a10'); lights(s, { hemi: 0.35, keyI: 0.3 }); room(s);
    const k = char(s, K, -1.0, 0, Math.PI / 2 - 0.3, 'neutral'); pose(k, 'sit'); k.position.y = 0.9; put(s, B(0.6, 0.85, 0.6, '#3a2a22'), -1.1, 0.43, 0);
    const ch = chair(); ch.rotation.y = -Math.PI / 2; put(s, ch, 1.1, 0, 0);
    const p = char(s, PAC, 1.1, 0, -Math.PI / 2 + 0.3, 'smile'); pose(p, 'sit'); p.position.y = 0.95; bandana(p);
    put(s, mic(), 0, 0, 0.3);
    const b1 = label('…', { w: 0.8, h: 0.5, bg: '#8a5ad6', fg: '#fff', glow: 1 }); const b2 = label('…', { w: 0.8, h: 0.5, bg: '#d6a03a', fg: '#1d1d22', glow: 1 }); s.add(b1); s.add(b2);
    spot(s, '#ffe7b0', 90, [0, 7, 2], [0, 1, 0], 0.45);
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      const ph = Math.floor(t / 0.75) % 2; b1.position.set(-1.0, 3.1, 0.3); b2.position.set(1.1, 3.1, 0.3);
      b1.scale.setScalar(ph === 0 ? 1 : 0.001); b2.scale.setScalar(ph === 1 ? 1 : 0.001);
      look(c, lerp3([0, 2.3, 7.5], [0, 2.2, 6.4], ease(t / 3)), [0, 1.7, 0], 1);
    } };
  }],
  // 18. "About fame, the future, their people": a star, a sunrise, a crowd pop up one after another.
  [48.6, 52.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141020'); lights(s, { hemi: 0.9, keyI: 1.1 });
    const star = mesh(new THREE.OctahedronGeometry(0.5, 0), '#ffd36a', { emissive: '#ffb020', emissiveIntensity: 0.9 }); put(s, star, 0, 3.4, 0);
    const sun = new THREE.Group(); put(s, sun, 0, 1.6, 0); put(sun, mesh(new THREE.CircleGeometry(0.55, 8), '#ff8a3a', { emissive: '#ff6a1a', emissiveIntensity: 0.8 })); put(sun, B(1.8, 0.06, 0.05, '#ffd36a'), 0, -0.2, 0.02);
    const crowd = new THREE.Group(); put(s, crowd, 0, -0.6, 0); for (let i = 0; i < 7; i++) { put(crowd, mesh(new THREE.IcosahedronGeometry(0.16, 0), '#c89aff'), (i - 3) * 0.32, 0.5 + (i % 2) * 0.1, 0); put(crowd, B(0.24, 0.42, 0.15, '#c89aff'), (i - 3) * 0.32, 0.18 + (i % 2) * 0.1, 0); }
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      star.rotation.y = t * 2; star.scale.setScalar(ease((t - 0.3) / 0.2));
      sun.scale.setScalar(ease((t - 1.5) / 0.2)); sun.position.y = 1.4 + ease((t - 1.5) / 1) * 0.3;
      crowd.scale.setScalar(ease((t - 2.6) / 0.2));
      look(c, [0, 1.5, 7.5], [0, 1.4, 0], 1);
    } };
  }],
  // 19. "There's just one problem.": everything freezes and drains of colour; slow push on Pac.
  [52.7, 55.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#101012'); lights(s, { hemi: 0.4, keyI: 0.3, key: '#c8c8d0', sky: '#9a9aa0' }); room(s, '#18181a', '#222224');
    const ch = chair('#3a3a3c'); ch.rotation.y = -Math.PI / 2; put(s, ch, 0, 0, 0);
    const p = char(s, { ...PAC, skin: '#6a6a6a', topColor: '#bcbcbc', pants: '#4a4a4a', shoes: '#222' }, 0, 0, -Math.PI / 2 + 0.5, 'neutral'); pose(p, 'sit'); p.position.y = 0.95; bandana(p, '#5a5a5a');
    spot(s, '#dcdce0', 50, [0, 6, 1.5], [0, 1, 0], 0.35);
    const c = cam(30);
    return { scene: s, camera: c, update(t) { look(c, lerp3([1.2, 2.6, 8.4], [0.8, 2.6, 6.6], ease(t / 2.8)), [0, 2.2, 0], 1); } };
  }],
  // 20. "Tupac had been dead for nearly twenty years": the chair is empty, dust falls; years tick 1996 -> 2015.
  [55.5, 59.8, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0c0e'); lights(s, { hemi: 0.3, keyI: 0.2 }); room(s, '#141416', '#1c1c1e');
    const ch = chair('#3a3a3c'); ch.rotation.y = -Math.PI / 2; put(s, ch, 0, 0, 0);
    spot(s, '#dcdce0', 50, [0, 6, 1.5], [0, 1, 0], 0.35);
    const dust = []; for (let i = 0; i < 40; i++) { const d = mesh(new THREE.OctahedronGeometry(0.02, 0), '#dcdce0', { emissive: '#ffffff', emissiveIntensity: 0.6 }); s.add(d); dust.push(d); }
    const yrs = []; for (let y = 1996; y <= 2015; y++) { const l = label(String(y), { w: 1.4, h: 0.55, bg: '#0c0c0e', fg: y === 2015 ? '#ffd36a' : '#9a9aa0', glow: 1 }); put(s, l, 0, 3.4, -0.6); l.visible = false; yrs.push(l); }
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      const idx = Math.min(yrs.length - 1, Math.floor(clamp((t - 0.8) / 2.4) * (yrs.length - 1))); yrs.forEach((l, i) => { l.visible = i === idx && t > 0.8; });
      dust.forEach((d, i) => { d.position.set((rnd(i) - 0.5) * 2.4, 4 - ((t * 0.3 + rnd(i + 5) * 4) % 4), (rnd(i + 9) - 0.5) * 2); });
      look(c, lerp3([0, 2.3, 6.4], [0, 2.4, 5.4], ease(t / 4.3)), [0, 2.0, 0], 1);
    } };
  }],
  // 21. "A lost radio interview from 1994": a cassette on a desk, reels spinning, label 1994.
  [59.8, 63.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1210'); lights(s, { hemi: 0.7, keyI: 1.1, key: '#ffd9a0' });
    put(s, B(10, 0.2, 6, '#5a3e28'), 0, -0.1, 0);
    const cas = new THREE.Group(); s.add(cas); put(cas, B(2.4, 1.5, 0.25, '#1d1d22'), 0, 0.75, 0); put(cas, B(2.0, 0.55, 0.02, '#f4ecd8'), 0, 1.15, 0.13);
    const tl = label('RADIO INTERVIEW • 1994', { w: 1.9, h: 0.3, bg: '#f4ecd8', fg: '#c8282a', glow: 0.3 }); put(cas, tl, 0, 1.2, 0.15);
    const reels = [-0.55, 0.55].map((x) => { const r = new THREE.Group(); put(cas, r, x, 0.6, 0.14); put(r, mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 6), '#e8e2d4')).rotation.x = Math.PI / 2; for (let i = 0; i < 3; i++) put(r, B(0.05, 0.3, 0.05, '#1d1d22'), 0, 0, 0.03).rotation.z = i * Math.PI / 3; return r; });
    cas.rotation.x = -1.2;
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      reels.forEach((r) => { r.rotation.z = -t * 4; }); cas.rotation.x = -1.2 + ease(t / 0.8) * 1.0;
      look(c, lerp3([0.8, 2.4, 4.2], [0.4, 1.9, 3.2], ease(t / 3.8)), [0, 0.8, 0], 1);
    } };
  }],
  // 22. "...and placed his own voice inside it": two waveforms, purple and gold, slide together and interlock.
  [63.6, 67.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0e0a14'); lights(s, { hemi: 0.6, keyI: 0.6 });
    const A = [], G = []; for (let i = 0; i < 18; i++) { const a = B(0.14, 1, 0.14, '#8a5ad6', { emissive: '#8a5ad6', emissiveIntensity: 0.9 }); const g = B(0.14, 1, 0.14, '#d6a03a', { emissive: '#d6a03a', emissiveIntensity: 0.9 }); s.add(a); s.add(g); A.push(a); G.push(g); }
    const ka = label('KENDRICK', { w: 1.5, h: 0.35, bg: '#0e0a14', fg: '#c89aff', glow: 1 }); const kg = label('TUPAC', { w: 1.5, h: 0.35, bg: '#0e0a14', fg: '#ffd36a', glow: 1 }); s.add(ka); s.add(kg);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      const m = ease((t - 0.5) / 1.6);
      A.forEach((b, i) => { const h = 0.3 + Math.abs(Math.sin(t * 6 + i * 0.7)) * 1.3; b.scale.y = h; b.position.set(-2.6 + i * 0.3 + 0.15 * m, 1.8 * (1 - m) + 0, 0); });
      G.forEach((b, i) => { const h = 0.3 + Math.abs(Math.cos(t * 5 + i * 0.9)) * 1.3; b.scale.y = h; b.position.set(-2.6 + i * 0.3, -1.8 * (1 - m), 0); });
      ka.position.set(0, 2.9 * (1 - m) + 1.4 * m, 0); kg.position.set(0, -2.9 * (1 - m) - 1.4 * m, 0);
      look(c, [0, 0, 8], [0, 0, 0], 1);
    } };
  }],
  // 23. "At the very end, he asks one last question": Kendrick at the mic in the dark.
  [67.0, 71.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#060508'); lights(s, { hemi: 0.15, keyI: 0.1 }); room(s, '#0c0a10', '#141018');
    const k = char(s, K, 0, 0, 0, 'neutral'); put(s, mic(), 0.05, 0, 0.6);
    spot(s, '#ffe7b0', 80, [0, 7, 1.5], [0, 1, 0], 0.28);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { k.userData.parts.head.rotation.x = 0.1 * Math.sin(t * 0.6); look(c, lerp3([0, 2.0, 7.5], [0, 2.3, 4.6], ease(t / 4.6)), [0, 2.2, 0], 1); } };
  }],
  // 24. "Pac?": tight on his face.
  [71.6, 72.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#060508'); lights(s, { hemi: 0.15, keyI: 0.1 }); room(s, '#0c0a10', '#141018');
    const k = char(s, K, 0, 0, 0, 'sad'); spot(s, '#ffe7b0', 80, [0, 7, 1.5], [0, 1, 0], 0.28);
    const c = cam(28);
    return { scene: s, camera: c, update(t) { look(c, [0, 2.5, 5.2 - t * 0.3], [0, 2.35, 0], 1); } };
  }],
  // 25. "...Pac?": wide on the empty chair in its spotlight.
  [72.6, 74.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#060508'); lights(s, { hemi: 0.12, keyI: 0.08 }); room(s, '#0c0a10', '#141018');
    const ch = chair(); ch.rotation.y = -Math.PI / 2 + 0.3; put(s, ch, 0, 0, 0);
    spot(s, '#ffe7b0', 70, [0, 7, 1.5], [0, 1, 0], 0.3);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { look(c, lerp3([0, 2.4, 9], [0, 2.3, 8.2], ease(t / 2.3)), [0, 1.3, 0], 1); } };
  }],
  // 26. "No one answers.": the chair's light clicks off; black. Then a butterfly flutters up into warm light (outro).
  [74.9, DURATION, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#060508'); lights(s, { hemi: 0.12, keyI: 0.08 }); room(s, '#0c0a10', '#141018');
    const ch = chair(); ch.rotation.y = -Math.PI / 2 + 0.3; put(s, ch, 0, 0, 0);
    const sp = spot(s, '#ffe7b0', 70, [0, 7, 1.5], [0, 1, 0], 0.3);
    const bf = butterfly(); s.add(bf); bf.visible = false;
    const warm = new THREE.PointLight('#ffb070', 0, 14, 1); warm.position.set(0, 4, 3); s.add(warm);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      sp.intensity = t < 0.5 ? 70 : 0;
      const k = t - 1.3; bf.visible = k > 0; bf.userData.flap(t); bf.position.set(Math.sin(k * 1.8) * 0.6, 1.1 + k * 0.7, 0.6); bf.rotation.set(1.0, 0, Math.sin(k * 1.8) * -0.3);
      warm.intensity = 30 * ease((t - 1.3) / 1.2);
      look(c, [0, 2.3 + Math.max(0, k) * 0.25, 8.2], [0, 1.6 + Math.max(0, k) * 0.4, 0], 1);
    } };
  }],
];
