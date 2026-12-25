// "Runaway" story Short: cold open (silly sung hook) -> the 2009 moment -> Hawaii -> the warning -> back on stage.
import * as THREE from 'three';
import { setFace, KANYE_CAST as KC } from '../../characters.js';
import { B, put, mesh, lights, spot, stage, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3, label } from '../../kit.js';

export const DURATION = 81.2;
const K10 = KC.KANYE_2010, K07 = KC.KANYE_2007;
const SINGER = { skin: '#f0d0b8', hair: 'long', hairColor: '#e8d08a', dress: true, topColor: '#d8d8e8', shoes: '#d8d8e8', height: 0.97 };
const BALLERINA = { skin: '#c89070', hair: 'bun', hairColor: '#1a120c', dress: true, topColor: '#f4f4f6', shoes: '#f4f4f6', height: 0.92 };

function room(s, col = '#1a1420', floor = '#2a2026') { put(s, B(30, 0.1, 30, floor), 0, 0, 0); put(s, B(30, 12, 0.2, col), 0, 6, -4); }
function mic() { const g = new THREE.Group(); put(g, B(0.05, 1.6, 0.05, '#333'), 0, 0.8, 0); put(g, mesh(new THREE.IcosahedronGeometry(0.12, 0), '#999', { metalness: 0.6 }), 0, 1.7, 0); put(g, B(0.5, 0.04, 0.5, '#333'), 0, 0.02, 0); return g; }
function handMic(c) { const m = new THREE.Group(); put(m, B(0.06, 0.28, 0.06, '#222')); put(m, mesh(new THREE.IcosahedronGeometry(0.08, 0), '#aaa', { metalness: 0.6 }), 0, 0.18, 0); c.userData.parts.armR.add(m); m.position.set(0, -0.95, 0.12); m.rotation.x = Math.PI; return m; }
function trophy() { const g = new THREE.Group(); put(g, B(0.3, 0.12, 0.3, '#3a2a1a')); put(g, B(0.06, 0.35, 0.06, '#e0b13a', { metalness: 0.7 }), 0, 0.24, 0); put(g, mesh(new THREE.IcosahedronGeometry(0.16, 0), '#e0b13a', { metalness: 0.7, emissive: '#7a5a10', emissiveIntensity: 0.5 }), 0, 0.5, 0); return g; }
function awards(s, yr = 2009) { s.background = new THREE.Color('#0a0814'); lights(s, { hemi: 0.6, keyI: 0.5 }); stage(s);
  const ban = label('AWARDS ' + yr, { w: 3.2, h: 0.7, bg: '#14102a', fg: '#c8d8ff', glow: 1.3 }); put(s, ban, 0, 5.4, -4.3);
  for (const x of [-5, 5]) { const cm = new THREE.Group(); put(s, cm, x, 0, 2.6); put(cm, B(0.08, 1.6, 0.08, '#333'), 0, 0.8, 0); put(cm, B(0.5, 0.35, 0.7, '#222'), 0, 1.75, 0); put(cm, B(0.06, 0.06, 0.06, '#ff2a2a', { emissive: '#ff2a2a', emissiveIntensity: 2 }), 0.2, 1.95, -0.3); cm.rotation.y = x > 0 ? -0.5 : 0.5; } }
function frame(col = '#c8282a') { const g = new THREE.Group(); put(g, B(2.6, 2.6, 0.06, '#d6a03a', { metalness: 0.6, roughness: 0.35 })); put(g, B(2.2, 2.2, 0.08, col)); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; put(g, mesh(new THREE.IcosahedronGeometry(0.08, 0), '#e0b13a', { metalness: 0.7 }), Math.cos(a) * 1.25, Math.sin(a) * 1.25, 0.05); } return g; }

// karaoke words for the sung cold open (start, end in seconds)
const KARAOKE = [['RUUUN', 0.24, 0.8], ['AWAAAY...', 0.88, 2.3], ['AS FAST AS', 2.48, 3.45], ['YOUUUU', 3.6, 4.25], ['CANNNN!', 4.32, 5.84]];

export const SHOTS = [
  // 1. COLD OPEN: Kanye belts the line on stage, arms flung wide, karaoke words lighting up; at the end the frame freezes and drains grey.
  [0, 5.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0a0610'); lights(s, { hemi: 0.4, keyI: 0.3 }); stage(s, { crowd: false });
    const k = char(s, K10, 0, 0, 0, 'smile'); k.position.y = 0.8; handMic(k);
    const sps = [-4, -2, 2, 4].map((x, i) => spot(s, ['#ff3a8a', '#ffd36a', '#3ad0ff', '#a86aff'][i], 90, [x, 11, 3], [x * 0.15, 0.8, 0], 0.3)); spot(s, '#fff1d0', 140, [0, 12, 3], [0, 0.8, 0], 0.25);
    const notes = []; for (let i = 0; i < 12; i++) { const n = new THREE.Group(); put(n, mesh(new THREE.IcosahedronGeometry(0.09, 0), '#ffd36a', { emissive: '#ffb020', emissiveIntensity: 1.2 })); put(n, B(0.03, 0.3, 0.03, '#ffd36a', { emissive: '#ffb020', emissiveIntensity: 1.2 }), 0.07, 0.15, 0); s.add(n); notes.push(n); }
    const words = KARAOKE.map(([w], i) => { const l = label(w, { w: 1.7, h: 0.45, bg: '#ff2a8a', fg: '#ffffff', glow: 1.0 }); put(s, l, 0, 1.05, 1.8); l.visible = false; return l; });
    const c = cam(36);
    let froze = -1;
    return { scene: s, camera: c, update(t) {
      const tt = Math.min(t, 5.45); // freeze frame from 5.45 s
      const belt = Math.sin(tt * 3);
      k.userData.parts.armL.rotation.set(0, 0, 1.6 + belt * 0.5); k.userData.parts.armR.rotation.set(-0.4, 0, -2.4 + Math.sin(tt * 2) * 0.2);
      k.userData.parts.head.rotation.set(-0.25 + Math.sin(tt * 4) * 0.08, 0, Math.sin(tt * 2.5) * 0.2); k.rotation.y = Math.sin(tt * 1.6) * 0.35; k.position.y = 0.8 + Math.abs(Math.sin(tt * 5)) * 0.12;
      k.userData.parts.mouth.scale.set(1.4, 2.5 + Math.abs(Math.sin(tt * 9)) * 2.0, 1); k.userData.parts.eyes.forEach((e) => e.scale.set(1, 0.35, 1));
      sps.forEach((sp, i) => { sp.target.position.x = Math.sin(tt * 1.5 + i) * 2.5; });
      notes.forEach((n, i) => { const q = (tt * 0.7 + i / 12) % 1; n.position.set(Math.sin(i * 2.3) * (0.6 + q * 2.4), 3 + q * 2.6, 0.3); n.rotation.z = tt * 2 + i; n.scale.setScalar(Math.sin(q * Math.PI)); });
      const wi = KARAOKE.findIndex(([, a, b]) => tt >= a && tt < b + 0.12); words.forEach((l, i) => { l.visible = i === wi; if (i === wi) l.scale.setScalar(1 + 0.12 * Math.max(0, 1 - (tt - KARAOKE[i][1]) * 6)); });
      look(c, [Math.sin(tt * 1.3) * 0.8, 2.3 + Math.sin(tt * 2) * 0.12, 7.4 - tt * 0.35], [0, 2.0, 0.8], 1); c.rotation.z += Math.sin(tt * 2.2) * 0.05;
      if (t >= 5.45 && froze < 0) { froze = t; s.traverse((o) => { if (o.material && o.material.color) { const cc = o.material.color; const v = cc.r * 0.3 + cc.g * 0.59 + cc.b * 0.11; o.material = o.material.clone(); o.material.color.setRGB(v, v, v); if (o.material.emissive) o.material.emissive.setRGB(0, 0, 0); } }); s.background = new THREE.Color('#1a1a1c'); }
    } };
  }],
  // 2. "Okay... let's talk about why Kanye wrote that line.": the frozen frame shrinks onto a TV with a PAUSE icon, then rewinds.
  [5.9, 10.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141016'); lights(s, { hemi: 0.6, keyI: 0.7 }); room(s, '#1e1820', '#2a2228');
    const tv = new THREE.Group(); put(s, tv, 0, 2.2, -1); put(tv, B(2.4, 1.6, 0.25, '#111')); const scr = B(2.2, 1.4, 0.02, '#5a5a60', { emissive: '#3a3a40', emissiveIntensity: 0.6 }); put(tv, scr, 0, 0, 0.13);
    const mini = char(s, { ...K10, topColor: '#7a7a7a', inner: '#3a3a3a', skin: '#6a6a6a', pants: '#2a2a2a', shoes: '#2a2a2a' }, 0, -0.85, 0, 'neutral'); mini.scale.setScalar(0.3); mini.position.set(0, 1.55, -0.85); mini.userData.parts.armL.rotation.z = 2; mini.userData.parts.armR.rotation.z = -2.4;
    const pz = label('❚❚ PAUSE', { w: 1.2, h: 0.3, bg: '#111', fg: '#ffffff', glow: 1 }); put(s, pz, -0.4, 2.75, -0.82);
    const rw = label('◀◀ 2009', { w: 1.3, h: 0.34, bg: '#111', fg: '#ffd36a', glow: 1.2 }); put(s, rw, 0, 1.75, -0.82); rw.visible = false;
    const lines = []; for (let i = 0; i < 6; i++) { const l = B(2.2, 0.03, 0.01, '#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.8 }); put(s, l, 0, 2.2, -0.85); l.visible = false; lines.push(l); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      const back = ease(t / 0.8); look(c, [0, 2.2, -0.2 + back * 4.6], [0, 2.2, -1], 1);
      const rew = t > 2.6; rw.visible = rew; pz.visible = !rew; lines.forEach((l, i) => { l.visible = rew; l.position.y = 1.55 + ((t * 3 + i / 6) % 1) * 1.3; });
      mini.rotation.y = rew ? -t * 8 : 0;
    } };
  }],
  // 3. "In 2009, Kanye did something that turned the whole world against him": Kanye alone, a ring of silhouettes pointing at him.
  [10.0, 15.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a1416'); lights(s, { hemi: 0.9, keyI: 0.9 }); room(s, '#3a1a1e', '#4a2428');
    const k = char(s, K07, 0, 0, 0, 'sad'); spot(s, '#fff1d0', 70, [0, 7, 1], [0, 1, 0], 0.25);
    const sil = { skin: '#100808', hair: 'fade', hairColor: '#100808', top: 'jacket', topColor: '#100808', inner: '#100808', pants: '#100808', shoes: '#100808' };
    const ring = []; for (let i = 0; i < 9; i++) { const a = -1.2 + i * 0.3; const px = Math.sin(a) * 2.8, pz = -Math.cos(a) * 2.2; const p = char(s, sil, px, pz, Math.atan2(-px, -pz)); p.userData.parts.armR.rotation.x = -1.5; ring.push(p); }
    const yr = label('2009', { w: 1.2, h: 0.5, bg: '#1a0c0c', fg: '#ff5a5a', glow: 1.3 }); put(s, yr, 0, 3.8, -1);
    const c = cam(38);
    return { scene: s, camera: c, update(t) { ring.forEach((p, i) => { p.scale.setScalar(Math.max(0.001, ease((t - 0.8 - i * 0.12) / 0.25))); }); yr.scale.setScalar(ease((t - 0.1) / 0.2)); look(c, lerp3([0, 3.6, 9.4], [0, 3.2, 8.4], ease(t / 5.1)), [0, 1.6, 0], 1); } };
  }],
  // 4. "On live TV, at the MTV awards... he walked on stage": cameras, banner, Kanye strides on.
  [15.1, 18.8, () => {
    const s = new THREE.Scene(); awards(s);
    const sg = char(s, SINGER, 0.5, 0, 0.1, 'smile'); sg.position.y = 0.8; const tr = trophy(); sg.userData.parts.armL.add(tr); tr.position.set(0, -0.95, 0.15); sg.userData.parts.armL.rotation.x = -1.2;
    put(s, mic(), 0.5, 0.8, 0.55);
    const k = char(s, K07, -6, 0.6, Math.PI / 2, 'neutral'); k.position.y = 0.8;
    spot(s, '#fff1d0', 140, [0.5, 12, 3], [0.5, 0.8, 0], 0.28);
    const c = cam(36);
    return { scene: s, camera: c, update(t) { const kk = clamp((t - 0.6) / 2.6); k.position.x = -6 + kk * 5.6; pose(k, kk < 1 ? 'walk' : 'none', t); k.position.y = 0.8; look(c, lerp3([-1, 2.4, 11], [-0.4, 2.6, 9.4], ease(t / 3.7)), [-0.6, 2.2, 0], 1); } };
  }],
  // 5. "...and took the microphone from TAYLOR SWIFF (slip), in the middle of her speech": he grabs her mic; she freezes, holding her trophy.
  [18.8, 23.3, () => {
    const s = new THREE.Scene(); awards(s);
    const sg = char(s, SINGER, 0.6, 0, -0.3, 'smile'); sg.position.y = 0.8; const tr = trophy(); sg.userData.parts.armL.add(tr); tr.position.set(0, -0.95, 0.15); sg.userData.parts.armL.rotation.x = -1.2;
    const k = char(s, K07, -0.5, 0.2, 0.4, 'angry'); k.position.y = 0.8; const hm = handMic(k); hm.visible = false;
    const st = new THREE.Group(); put(s, st, 0.62, 0.8, 0.5); put(st, B(0.05, 1.6, 0.05, '#333'), 0, 0.8, 0); const head = put(st, mesh(new THREE.IcosahedronGeometry(0.12, 0), '#999', { metalness: 0.6 }), 0, 1.7, 0);
    const nm = label('TAYLOR SWIFF', { w: 1.9, h: 0.42, bg: '#0a0814', fg: '#e8d8ff', glow: 1.3 }); put(s, nm, 0.1, 3.9, -0.3);
    spot(s, '#fff1d0', 150, [0, 12, 3], [0, 0.8, 0], 0.3);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      nm.scale.setScalar(ease((t - 0.2) / 0.2));
      const grab = t > 1.6; head.visible = !grab; hm.visible = grab; k.userData.parts.armR.rotation.set(grab ? -0.3 : -1.3 * ease((t - 0.9) / 0.6), 0, grab ? -2.4 : 0);
      if (grab) { setFace(sg, 'shocked'); } k.rotation.y = grab ? 0.0 : 0.4;
      look(c, lerp3([0.4, 2.6, 7.2], [0.2, 2.6, 6.0], ease(t / 4.5)), [0, 2.3, 0], 1);
    } };
  }],
  // 6. "The crowd booed.": rows of red thumbs-down.
  [23.3, 25.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a0a0c'); lights(s, { hemi: 0.6, keyI: 0.7, key: '#ff8a8a' });
    const th = []; for (let i = 0; i < 18; i++) { const g = new THREE.Group(); put(g, B(0.3, 0.36, 0.22, '#e02a2a', { emissive: '#e02a2a', emissiveIntensity: 0.5 })); put(g, B(0.1, 0.24, 0.12, '#e02a2a', { emissive: '#e02a2a', emissiveIntensity: 0.5 }), 0, -0.28, 0); put(s, g, -1.6 + (i % 6) * 0.64, 1.6 - Math.floor(i / 6) * 0.9, 0); th.push(g); }
    const c = cam(32);
    return { scene: s, camera: c, update(t) { th.forEach((g, i) => { g.scale.setScalar(ease((t - rnd(i) * 0.6) / 0.15)); g.position.y = 1.6 - Math.floor(i / 6) * 0.9 + Math.sin(t * 10 + i) * 0.05; }); look(c, [0, 0.7, 6.4], [0, 0.7, 0], 1); } };
  }],
  // 7. "The headlines were brutal.": newspapers spin in and stack up.
  [25.0, 26.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a1c'); lights(s, { hemi: 0.9, keyI: 1.0 });
    const hs = ['KANYE?!', 'SHAME', 'OUTRAGE', 'BOOED'].map((h, i) => { const l = label(h, { w: 1.9, h: 1.2, bg: '#f2ece0', fg: '#1d1d22', glow: 0.35, font: 'bold 150px Georgia, serif' }); s.add(l); return l; });
    const c = cam(32);
    return { scene: s, camera: c, update(t) { hs.forEach((l, i) => { const k = ease((t - i * 0.35) / 0.3); l.position.set((i % 2 ? 0.3 : -0.3) * k, 0.6 - i * 0.15, i * 0.05); l.rotation.set(0, 0, (1 - k) * 6 + (i % 2 ? -0.12 : 0.12)); l.scale.setScalar(Math.max(0.001, k)); }); look(c, [0, 0.3, 5.6], [0, 0.3, 0], 1); } };
  }],
  // 8. "Even the President criticised him.": a press podium with flags; camera flashes.
  [26.9, 28.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#14182a'); lights(s, { hemi: 0.7, keyI: 0.9 }); room(s, '#1e2a4a', '#2a2a34');
    put(s, B(1.2, 1.3, 0.6, '#5a3a22'), 0, 0.65, 0.4); const seal = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 16), '#d6a03a', { metalness: 0.6 }); seal.rotation.x = Math.PI / 2; put(s, seal, 0, 0.9, 0.72);
    for (const x of [-1.6, 1.6]) { put(s, B(0.05, 2.6, 0.05, '#d6a03a'), x, 1.3, -1); const f = new THREE.Group(); put(s, f, x + 0.45, 2.3, -1); for (let i = 0; i < 5; i++) put(f, B(0.9, 0.1, 0.02, i % 2 ? '#f2f2f2' : '#c8282a'), 0, -i * 0.1, 0); put(f, B(0.36, 0.3, 0.03, '#2a3a8a'), -0.27, -0.1, 0.01); }
    const fl = []; for (let i = 0; i < 4; i++) { const l = new THREE.PointLight('#ffffff', 0, 7, 1.2); l.position.set(-2 + i * 1.3, 2, 4); s.add(l); fl.push(l); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) { fl.forEach((l, i) => { l.intensity = ((t * 4 + i * 0.31) % 1) < 0.12 ? 40 : 0; }); look(c, [0, 1.8, 6.2 - t * 0.3], [0, 1.6, 0], 1); } };
  }],
  // 9. "So Kanye disappeared.": he dissolves into specks; the spotlight is left empty.
  [28.4, 31.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#08070a'); lights(s, { hemi: 0.2, keyI: 0.15 }); room(s, '#0e0c10', '#141016');
    const k = char(s, K07, 0, 0, 0, 'sad'); k.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; } });
    spot(s, '#e8e8ff', 70, [0, 7, 1], [0, 1, 0], 0.25);
    const bits = []; for (let i = 0; i < 50; i++) { const b = mesh(new THREE.OctahedronGeometry(0.04, 0), '#e8e8ff', { emissive: '#ffffff', emissiveIntensity: 1 }); b.visible = false; s.add(b); bits.push(b); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) { const k2 = ease((t - 0.4) / 1.4); k.traverse((o) => { if (o.material) o.material.opacity = 1 - k2; }); bits.forEach((b, i) => { b.visible = t > 0.4 && t < 2.4; b.position.set((rnd(i) - 0.5) * 0.8 + (rnd(i + 3) - 0.5) * k2 * 2, 0.4 + rnd(i + 5) * 2.4 + k2 * 2, (rnd(i + 7) - 0.5) * 0.5); }); look(c, [0, 2.0, 6.6], [0, 1.6, 0], 1); } };
  }],
  // 10. "He locked himself away in a studio in Hawaii... for months": a tiny studio on an island at night, one window glowing; moons cycle.
  [31.0, 34.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b1030'); lights(s, { hemi: 0.5, keyI: 0.4, key: '#9fb8ff' });
    put(s, B(80, 0.1, 80, '#14306a', { metalness: 0.3, roughness: 0.4 }), 0, 0, 0); put(s, mesh(new THREE.CylinderGeometry(3, 3.6, 0.6, 9), '#c8b890'), 0, 0.2, -3); put(s, mesh(new THREE.ConeGeometry(1.8, 2.4, 6), '#2a5a3a'), -1.2, 1.4, -3.8);
    put(s, B(1.4, 1.0, 1.0, '#e8e2d4'), 0.8, 1.0, -2.6); const win = put(s, B(0.5, 0.35, 0.02, '#ffd27a', { emissive: '#ffb347', emissiveIntensity: 1.5 }), 0.8, 1.05, -2.09);
    for (const x of [-0.3, 2]) { put(s, B(0.1, 1.6, 0.1, '#5a4030'), x, 1.3, -2.2); for (let i = 0; i < 5; i++) { const f = B(0.8, 0.04, 0.18, '#2a6a3a'); f.rotation.set(0, i * 1.25, -0.4); put(s, f, x + Math.cos(i * 1.25) * 0.3, 2.1, -2.2 + Math.sin(i * 1.25) * 0.3); } }
    const moon = mesh(new THREE.IcosahedronGeometry(0.45, 1), '#f4f0e0', { emissive: '#f4f0e0', emissiveIntensity: 0.8 }); s.add(moon);
    const days = label('MONTHS', { w: 1.6, h: 0.42, bg: '#0b1030', fg: '#9fd0ee', glow: 1.2 }); put(s, days, 0, 4.4, -3);
    const c = cam(36);
    return { scene: s, camera: c, update(t) { const a = t * 2.4; moon.position.set(Math.cos(a) * 4, 2.6 + Math.sin(a) * 2, -7); win.material.emissiveIntensity = 1.2 + Math.sin(t * 9) * 0.3; days.scale.setScalar(ease((t - 0.8) / 0.25)); look(c, [0, 2.4, 6.4], [0, 1.6, -2.8], 1); } };
  }],
  // 11. "...the album of his life. My Beautiful Dark Twisted Fantasy.": an ornate gold-framed red painting with the title.
  [34.6, 39.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a0a0c'); lights(s, { hemi: 0.8, keyI: 1.1, key: '#ffd9a0' }); room(s, '#2a1418', '#3a2024');
    const fr = frame(); put(s, fr, 0, 2.6, -3.8);
    const ts = ['MY BEAUTIFUL', 'DARK TWISTED', 'FANTASY'].map((tx, i) => { const l = label(tx, { w: 1.8, h: 0.32, bg: '#c8282a', fg: '#ffe7b0', glow: 0.9 }); put(s, l, 0, 3.2 - i * 0.5, -3.72); return l; });
    spot(s, '#ffe7b0', 90, [0, 7, 0], [0, 2.6, -3.8], 0.35);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { ts.forEach((l, i) => l.scale.setScalar(ease((t - 0.8 - i * 0.4) / 0.25))); look(c, lerp3([0, 2.6, 4.2], [0, 2.6, 2.6], ease(t / 5.3)), [0, 2.6, -3.8], 1); } };
  }],
  // 12. "...a song that starts with one single piano note.": a single key presses; a ripple ring spreads on every hit.
  [39.9, 44.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0a10'); lights(s, { hemi: 0.5, keyI: 0.9, key: '#ffe7c0' });
    put(s, B(4, 0.4, 1.4, '#111114', { roughness: 0.3 }), 0, 0.6, -0.6);
    const keys = []; for (let i = 0; i < 9; i++) { const k = B(0.36, 0.12, 1.1, i === 4 ? '#ffffff' : '#e8e6e0', i === 4 ? { emissive: '#ffe7c0', emissiveIntensity: 0 } : {}); put(s, k, -1.6 + i * 0.4, 0.86, 0.2); keys.push(k); }
    const rings = []; for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.02, 4, 32), new THREE.MeshBasicMaterial({ color: '#ffe7c0', transparent: true })); r.rotation.x = Math.PI / 2; s.add(r); rings.push(r); }
    spot(s, '#ffe7c0', 60, [0, 5, 2], [0, 0.8, 0.2], 0.35);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { const beat = 0.55; const ph = (t % beat) / beat; keys[4].position.y = 0.86 - (ph < 0.25 ? 0.06 : 0); keys[4].material.emissiveIntensity = ph < 0.25 ? 0.9 : 0.1; rings.forEach((r, i) => { const p = ((t / beat) - i * 1) % 4 / 4; r.position.set(0, 0.95, 0.2); r.scale.setScalar(0.2 + p * 3); r.material.opacity = 1 - p; }); look(c, lerp3([0, 2.2, 3.2], [0, 1.8, 2.4], ease(t / 4.2)), [0, 0.9, 0.2], 1); } };
  }],
  // 13. "Over... and over... and over.": pull back — dancers in white spin around the piano in a dark hall.
  [44.1, 47.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0a10'); lights(s, { hemi: 0.5, keyI: 0.6 }); room(s, '#14101a', '#1e1a24');
    put(s, B(2.2, 0.9, 1.2, '#111114', { roughness: 0.3 }), 0, 0.45, 0);
    const bs = []; for (let i = 0; i < 6; i++) { const b = char(s, BALLERINA, 0, 0, 0, 'neutral'); b.userData.parts.armL.rotation.z = 2.6; b.userData.parts.armR.rotation.z = -2.6; bs.push(b); }
    spot(s, '#ffffff', 110, [0, 9, 2], [0, 0.5, 0], 0.45);
    const c = cam(38);
    return { scene: s, camera: c, update(t) { bs.forEach((b, i) => { const a = i / 6 * Math.PI * 2 + t * 0.6; b.position.set(Math.cos(a) * 2.6, Math.abs(Math.sin(t * 3 + i)) * 0.1, Math.sin(a) * 2.6); b.rotation.y = t * 5 + i; }); look(c, lerp3([0, 3.0, 6], [0, 4.4, 9], ease(t / 3)), [0, 1.0, 0], 1); } };
  }],
  // 14. "Runaway.": the title in tall white letters, a single key still pulsing.
  [47.1, 48.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0a0810'); lights(s, { hemi: 0.4, keyI: 0.4 });
    const tl = label('RUNAWAY', { w: 2.0, h: 0.6, bg: '#0a0810', fg: '#ffffff', glow: 1.5, font: 'bold 180px Georgia, serif' }); s.add(tl);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { tl.scale.setScalar(ease(t / 0.2)); tl.material.emissiveIntensity = 1.2 + 0.4 * Math.max(0, Math.sin(t * 11)); look(c, [0, 0, 6.0 - t * 0.3], [0, 0, 0], 1); } };
  }],
  // 15. "It isn't an apology to the world. It's a warning to the people who love him.": a globe turns away, then a red warning sign flips up.
  [48.4, 53.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0a14'); lights(s, { hemi: 0.7, keyI: 0.8 });
    const gl = new THREE.Group(); s.add(gl); put(gl, mesh(new THREE.IcosahedronGeometry(1.1, 1), '#2a6aaa')); for (let i = 0; i < 7; i++) put(gl, mesh(new THREE.IcosahedronGeometry(0.35, 0), '#3a9a4a'), Math.cos(i * 2.1) * 0.9, Math.sin(i * 1.3) * 0.7, Math.sin(i * 2.1) * 0.7);
    const sorry = label('SORRY?', { w: 1.4, h: 0.4, bg: '#0c0a14', fg: '#9fb8ff', glow: 1.1 }); put(s, sorry, 0, 1.8, 0);
    const tri = mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.1, 3), '#ffd02a', { emissive: '#ffb020', emissiveIntensity: 0.6 }); tri.rotation.x = Math.PI / 2; s.add(tri); tri.visible = false;
    const ex = label('!', { w: 0.5, h: 0.8, bg: '#ffd02a', fg: '#1d1d22', glow: 0.5, font: 'bold 700px Arial Black' }); put(tri, ex, 0, 0.08, -0.1); ex.rotation.x = -Math.PI / 2;
    const red = new THREE.PointLight('#ff2a2a', 0, 8, 1.2); red.position.set(0, 0, 2.5); s.add(red);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { const sw = t > 2.3; gl.visible = !sw; sorry.visible = !sw; gl.rotation.y = t * 1.2; sorry.scale.setScalar(ease((t - 0.3) / 0.2)); tri.visible = sw; tri.rotation.z = 0; tri.scale.setScalar(ease((t - 2.3) / 0.2)); red.intensity = sw && Math.floor(t * 3) % 2 === 0 ? 20 : 0; look(c, [0, 0.2, 6.2], [0, 0.2, 0], 1); } };
  }],
  // 16. "He admits he's selfish... he hurts the people closest to him.": warm figures around him step back into the dark, one by one.
  [53.0, 56.8, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0808'); lights(s, { hemi: 0.3, keyI: 0.3 }); room(s, '#140c0c', '#1c1212');
    const k = char(s, { ...K10, topColor: '#9a1a1e' }, 0, 0, 0, 'sad'); spot(s, '#ff4a4a', 70, [0, 7, 1], [0, 1, 0], 0.22);
    const ppl = [[KC.DONDA, -1.4], [{ ...BALLERINA, topColor: '#c89aff' }, 1.4], [KC.YOUNG_KANYE, -0.8], [{ ...SINGER, hairColor: '#1a120c', skin: '#8a5634', topColor: '#d6a03a' }, 0.9]].map(([sp, x], i) => char(s, sp, x, 1.0 - (i % 2) * 0.3, x > 0 ? -0.6 : 0.6, 'smile'));
    const warm = ppl.map((p) => { const l = new THREE.PointLight('#ffd9a0', 4, 3, 1.5); s.add(l); return l; });
    const c = cam(36);
    return { scene: s, camera: c, update(t) { ppl.forEach((p, i) => { const k2 = ease((t - 0.5 - i * 0.6) / 0.7); p.position.z = (1.0 - (i % 2) * 0.3) + k2 * 2.6; p.rotation.y = (p.position.x > 0 ? -0.6 : 0.6) + k2 * Math.PI; if (k2 > 0) setFace(p, 'sad'); warm[i].position.set(p.position.x, 2.4, p.position.z + 0.6); warm[i].intensity = 4 * (1 - k2); }); look(c, lerp3([0, 3.0, 8.6], [0, 2.8, 7.4], ease(t / 3.8)), [0, 1.6, 0.6], 1); } };
  }],
  // 17. QUOTE (the warning, sung at the start): "Run away... as fast as you can."
  [56.8, 61.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0e0a12'); lights(s, { hemi: 0.9, keyI: 1.0 });
    const F = 'italic bold 120px Georgia, serif';
    const qs = [['"Run away...', '#ffffff'], ['as fast', '#ff8a8a'], ['as you can."', '#ff8a8a']].map(([tx, col], i) => { const q = label(tx, { w: 2.2, h: 0.5, bg: '#0e0a12', fg: col, glow: 1.1, font: F }); put(s, q, 0, 1.0 - i * 0.58, 0); return q; });
    const who = label('— KANYE WEST, RUNAWAY', { w: 1.8, h: 0.2, bg: '#0e0a12', fg: '#c8a0c8', glow: 0.9 }); put(s, who, 0, -0.75, 0);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { [0.1, 1.3, 1.9].forEach((at, i) => qs[i].scale.setScalar(ease((t - at) / 0.2))); who.scale.setScalar(ease((t - 2.6) / 0.25)); look(c, [0, 0.4, 7.4], [0, 0.4, 0], 1); } };
  }],
  // 18. "Then... one year after the moment that ruined everything...": the calendar flips 2009 -> 2010 over the same awards stage.
  [61.0, 64.6, () => {
    const s = new THREE.Scene(); awards(s, 2010);
    const y1 = label('2009', { w: 1.6, h: 0.7, bg: '#f4ecd8', fg: '#c8282a', glow: 0.6 }); put(s, y1, 0, 3.0, 1); const y2 = label('2010', { w: 1.6, h: 0.7, bg: '#f4ecd8', fg: '#1d1d22', glow: 0.6 }); put(s, y2, 0, 3.0, 0.98);
    const c = cam(36);
    return { scene: s, camera: c, update(t) { const k = ease((t - 1.2) / 0.5); y1.rotation.x = -k * 1.6; y1.position.y = 3.0 + k * 0.3; y1.visible = k < 0.99; look(c, lerp3([0, 3.2, 10], [0, 3.0, 8.6], ease(t / 3.6)), [0, 2.6, 0], 1); } };
  }],
  // 19. "...Kanye walked back onto the very same awards stage. And performed Runaway.": raised white platform, drum pad, dancers.
  [64.6, 69.7, () => {
    const s = new THREE.Scene(); awards(s, 2010); s.children.forEach((o) => { if (o.material && o.material.map) o.visible = false; });
    put(s, B(2.4, 1.2, 2.4, '#f4f4f6', { emissive: '#ffffff', emissiveIntensity: 0.25 }), 0, 1.4, -0.5);
    const k = char(s, { ...K10, topColor: '#9a1a1e' }, 0, -0.5, 0, 'neutral'); k.position.y = 2.0;
    const pad = new THREE.Group(); put(s, pad, 0, 3.0, 0.2); put(pad, B(0.7, 0.08, 0.5, '#2a2a2e')); const pads = []; for (let i = 0; i < 4; i++) { const p = B(0.13, 0.04, 0.13, '#e04a2a', { emissive: '#e04a2a', emissiveIntensity: 0 }); put(pad, p, -0.24 + i * 0.16, 0.06, 0); pads.push(p); }
    const bs = []; for (let i = 0; i < 6; i++) { const b = char(s, BALLERINA, -3.5 + i * 1.4, 1.2, 0, 'neutral'); b.position.y = 0.8; b.userData.parts.armL.rotation.z = 2.6; b.userData.parts.armR.rotation.z = -2.6; bs.push(b); }
    spot(s, '#fff1d0', 170, [0, 13, 3], [0, 2, -0.5], 0.22);
    const c = cam(38);
    return { scene: s, camera: c, update(t) { const beat = 0.55; const hit = (t % beat) < 0.12; pads[1].material.emissiveIntensity = hit ? 1.8 : 0.1; k.userData.parts.armR.rotation.x = hit ? -1.0 : -0.8; k.userData.parts.armL.rotation.x = -0.8; bs.forEach((b, i) => { b.rotation.y = t * 4 + i; b.position.y = 0.8 + Math.abs(Math.sin(t * 3 + i)) * 0.08; }); look(c, lerp3([0, 2.4, 13], [0, 3.4, 10.6], ease(t / 5.1)), [0, 2.4, 0], 1); } };
  }],
  // 20. "This time, he wasn't taking anyone's moment. He was owning his own.": a sea of phone lights rises in front of him.
  [69.7, 74.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06050a'); lights(s, { hemi: 0.25, keyI: 0.2 }); stage(s);
    const k = char(s, { ...K10, topColor: '#9a1a1e' }, 0, 0, 0, 'smile'); k.position.y = 0.8; spot(s, '#fff1d0', 160, [0, 12, 3], [0, 0.8, 0], 0.25);
    const ph = []; for (let i = 0; i < 70; i++) { const p = B(0.06, 0.1, 0.02, '#ffffff', { emissive: '#ffffff', emissiveIntensity: 1.6 }); p.position.set((rnd(i) - 0.5) * 14, 2.0 + rnd(i + 3) * 0.6, 4 + rnd(i + 5) * 4); p.visible = false; s.add(p); ph.push(p); }
    const c = cam(38);
    return { scene: s, camera: c, update(t) { ph.forEach((p, i) => { p.visible = t > 0.4 + rnd(i + 9) * 2.4; p.position.y = 2.1 + rnd(i + 3) * 0.6 + Math.sin(t * 2 + i) * 0.05; }); pose(k, t > 2.5 ? 'cheer' : 'hold'); look(c, lerp3([0, 2.2, 14], [0, 2.8, 11.6], ease(t / 4.7)), [0, 2.2, 0], 1); } };
  }],
  // 21. "Today, many fans call that album his masterpiece.": the gold frame again, five stars clicking on beneath it.
  [74.4, 78.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a0a0c'); lights(s, { hemi: 0.8, keyI: 1.1, key: '#ffd9a0' }); room(s, '#2a1418', '#3a2024');
    const fr = frame(); put(s, fr, 0, 2.8, -3.8);
    const stars = []; for (let i = 0; i < 5; i++) { const st = label('★', { w: 0.42, h: 0.42, bg: '#2a1418', fg: '#ffd36a', glow: 1.4, font: 'bold 300px Arial' }); put(s, st, -0.9 + i * 0.45, 1.1, -3.72); stars.push(st); }
    const m = label('MASTERPIECE', { w: 2.0, h: 0.4, bg: '#2a1418', fg: '#ffe7b0', glow: 1.2 }); put(s, m, 0, 0.55, -3.72);
    spot(s, '#ffe7b0', 90, [0, 7, 0], [0, 2.4, -3.8], 0.4);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { stars.forEach((st, i) => st.scale.setScalar(ease((t - 0.3 - i * 0.22) / 0.15))); m.scale.setScalar(ease((t - 1.6) / 0.25)); look(c, lerp3([0, 2.0, 4.6], [0, 2.0, 3.6], ease(t / 3.6)), [0, 2.0, -3.8], 1); } };
  }],
  // 22. Outro: Kanye in his red jacket with the dancers, bowing.
  [78.0, DURATION, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06050a'); lights(s, { hemi: 0.35, keyI: 0.3 }); stage(s, { crowd: false });
    const k = char(s, { ...K10, topColor: '#9a1a1e' }, 0, 0, 0, 'smile'); k.position.y = 0.8;
    const bs = [-2.4, -1.2, 1.2, 2.4].map((x) => { const b = char(s, BALLERINA, x, -0.3, 0, 'smile'); b.position.y = 0.8; return b; });
    spot(s, '#fff1d0', 160, [0, 12, 3], [0, 0.8, 0], 0.4);
    const c = cam(38);
    return { scene: s, camera: c, update(t) { const bow = ease((t - 0.6) / 0.5) * (1 - ease((t - 2.2) / 0.5)); [k, ...bs].forEach((ch) => { ch.userData.parts.body.rotation.x = bow * 0.5; }); look(c, lerp3([0, 2.6, 11], [0, 2.4, 9.6], ease(t / 3.2)), [0, 2.0, 0], 1); } };
  }],
];

export const flash = (t) => (t >= 5.45 && t < 5.9 ? 0.6 * (1 - (t - 5.45) / 0.45) : 0);
