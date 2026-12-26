// Custom 16:9 scenes for "808s & Heartbreak — The Full Story". Each returns { scene, camera, update(t, dur) }.
import * as THREE from 'three';
import { setFace, KANYE_CAST as KC } from '../../characters.js';
import { B, put, mesh, lights, spot, stage, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3, label } from '../../kit.js';

export const GREY = '#8a8a90', PINK = '#e8a8b8', INK = '#16141a', ICE = '#bfe0ff', GOLD = '#e0b13a';
const FONT = 'bold 150px Arial Black, Arial';
export const KAN08 = { ...KC.KANYE_2007, shades: null, chain: null, topColor: '#2a2a30', inner: '#e8e8ea', beard: false };
export const KAN07 = KC.KANYE_2007;
export const DONDA = KC.DONDA;
export const CUDI = { skin: '#5e3a24', hair: 'fade', hairColor: '#1a120c', beard: true, top: 'hoodie', topColor: '#3a5a8a', pants: '#2a2a30', shoes: '#e8e2d4' };
export const ALEXIS = { skin: '#7a4a2e', hair: 'long', hairColor: '#1a120c', dress: true, topColor: '#c8b8d8', shoes: '#c8b8d8', height: 0.96 };
const SIL = { skin: '#0c0a0e', hair: 'fade', hairColor: '#0c0a0e', top: 'jacket', topColor: '#0c0a0e', inner: '#0c0a0e', pants: '#0c0a0e', shoes: '#0c0a0e' };
const txt = (s, o = {}) => label(s, { w: o.w || 5, h: o.h || 0.7, bg: o.bg || INK, fg: o.fg || '#ffffff', glow: o.glow ?? 1.0, font: o.font || FONT });
const pop = (t, at, d = 0.2) => ease((t - at) / d);
const base = (c, t, dur, from, to, tgt) => look(c, lerp3(from, to, ease(t / Math.max(dur, 0.01))), tgt, 1);
function room(s, col = '#1c1820', floor = '#2a242c') { put(s, B(60, 0.1, 40, floor), 0, 0, 0); put(s, B(60, 20, 0.2, col), 0, 10, -4); }
function caps(s, list) { return list.map(([tx, x, y, at, o = {}]) => { const l = txt(tx, o); put(s, l, x, y, o.z ?? 0.2); l.userData.at = at; return l; }); }
const capUpd = (ls, t) => ls.forEach((l) => l.scale.setScalar(pop(t, l.userData.at)));

// deflated heart balloon (album cover motif)
export function heart(col = PINK, deflate = 0.35) {
  const sh = new THREE.Shape(); sh.moveTo(0, -1); sh.bezierCurveTo(-1.4, 0, -1.2, 1.2, 0, 0.6); sh.bezierCurveTo(1.2, 1.2, 1.4, 0, 0, -1);
  const g = new THREE.ExtrudeGeometry(sh, { depth: 0.35, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 2, curveSegments: 8 });
  g.translate(0, 0, -0.17); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setY(i, y - deflate * (1 - Math.abs(x)) * 0.5 * (y > 0 ? 1 : 0.3)); p.setX(i, x * (1 - deflate * 0.15 * Math.sin(y * 3))); } g.computeVertexNormals();
  const m = mesh(g, col, { roughness: 0.35 }); const grp = new THREE.Group(); grp.add(m); put(grp, B(0.02, 1.4, 0.02, '#d8d8dc'), 0, -1.7, 0); return grp;
}
export function cover({ sub = null }) {
  const s = new THREE.Scene(); s.background = new THREE.Color(GREY); lights(s, { hemi: 1.0, keyI: 0.9 }); const sl = new THREE.Group(); s.add(sl); put(sl, B(4, 4, 0.08, '#9a9aa0'));
  const h = heart(); put(sl, h, 0, 0.3, 0.2); h.scale.setScalar(1.0); let sb = null; if (sub) { sb = txt(sub, { w: 4.6, h: 0.5, bg: GREY, fg: INK, glow: 0.4 }); put(s, sb, 0, -2.5, 0.3); }
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { h.rotation.y = Math.sin(t * 0.7) * 0.25; h.position.y = 0.3 + Math.sin(t * 1.3) * 0.05; if (sb) sb.scale.setScalar(pop(t, 0.8)); base(c, t, dur, [0.4, 0, 8], [0, 0, 6.8], [0, -0.1, 0]); } };
}
// Roland TR-808 drum machine with step lights
export function drum808({ caption = null, zoom = false }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#141418'); lights(s, { hemi: 0.8, keyI: 1.1 });
  const m = new THREE.Group(); s.add(m); m.rotation.x = 0.55; put(m, B(6.4, 0.35, 2.6, '#2a2a2e')); put(m, B(6.4, 0.06, 0.9, '#c8c4bc'), 0, 0.2, -0.85);
  put(m, txt('Rhythm Composer  TR-808', { w: 3.2, h: 0.3, bg: '#2a2a2e', fg: '#e8e2d4', glow: 0.4 }), -1.4, 0.19, 0.95).rotation.x = -Math.PI / 2;
  const cols = ['#d8401a', '#d8401a', '#d8401a', '#d8401a', '#e88a1a', '#e88a1a', '#e88a1a', '#e88a1a', '#e8d21a', '#e8d21a', '#e8d21a', '#e8d21a', '#f2f0e8', '#f2f0e8', '#f2f0e8', '#f2f0e8'];
  const keys = cols.map((col, i) => { const k = B(0.3, 0.12, 0.42, col); put(m, k, -2.9 + i * 0.385, 0.22, 0.35); const led = mesh(new THREE.SphereGeometry(0.04, 6, 4), '#ff2a1a', { emissive: '#ff2a1a', emissiveIntensity: 0 }); put(m, led, -2.9 + i * 0.385, 0.25, 0.05); k.userData.led = led; return k; });
  for (let i = 0; i < 12; i++) { const kn = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 8), '#e8e2d4'); put(m, kn, -2.6 + i * 0.5, 0.25, -0.85); }
  let cp = null; if (caption) { cp = txt(caption, { w: 5.6, h: 0.6, bg: '#141418', fg: '#ff8a5a' }); put(s, cp, 0, 2.2, 0); }
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { const step = Math.floor(t * 8) % 16; keys.forEach((k, i) => { const on = i === step || [0, 6, 10].includes(i) && step % 4 === 0; k.userData.led.material.emissiveIntensity = on ? 2.5 : 0.05; k.position.y = 0.22 - (i === step ? 0.04 : 0); }); if (cp) cp.scale.setScalar(pop(t, 0.3)); base(c, t, dur, zoom ? [-2.5, 2.2, 3.5] : [0, 2.6, 7.6], zoom ? [-1.4, 1.6, 2.6] : [0.3, 2.2, 6.6], zoom ? [-1.6, 0, 0] : [0, 0.2, 0]); } };
}
// Auto-Tune: a jagged waveform snapping to a rigid grid
export function autotune({ caption = 'AUTO-TUNE', sub = null }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#0c1218'); lights(s, { hemi: 1.0, keyI: 0.8 });
  for (let i = 0; i < 7; i++) put(s, B(11, 0.02, 0.02, '#1e3a4a', { emissive: '#1e3a4a', emissiveIntensity: 0.6 }), 0, -1.5 + i * 0.5, -0.1);
  const bars = []; for (let i = 0; i < 60; i++) { const b = B(0.13, 0.08, 0.06, '#7ad0ff', { emissive: '#7ad0ff', emissiveIntensity: 1.2 }); put(s, b, -5.2 + i * 0.176, 0, 0); bars.push(b); }
  const ls = caps(s, [[caption, 0, 2.3, 0.2, { w: 4, h: 0.7, fg: ICE, bg: '#0c1218' }], ...(sub ? [[sub, 0, -2.3, 1.2, { w: 6.5, h: 0.5, fg: '#ffffff', bg: '#0c1218' }]] : [])]);
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { const k = ease((t - 0.8) / 0.8); bars.forEach((b, i) => { const raw = Math.sin(i * 0.33 + t * 3) * 1.1 + Math.sin(i * 0.9 + t * 5) * 0.3; const snapped = Math.round(raw * 2) / 2; b.position.y = raw * (1 - k) + snapped * k; b.material.color.set(k > 0.5 ? '#ff8ad8' : '#7ad0ff'); b.material.emissive.set(k > 0.5 ? '#ff8ad8' : '#7ad0ff'); }); capUpd(ls, t); base(c, t, dur, [0, 0, 8.6], [0, 0, 7.8], [0, 0, 0]); } };
}
// Hawaii: palm trees, ocean, studio building
export function hawaii({ caption = 'HONOLULU, HAWAII', sub = 'SEPTEMBER 2008' }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#ff9a6a'); lights(s, { hemi: 1.0, keyI: 1.2, key: '#ffc080' });
  put(s, B(80, 0.1, 30, '#2a7ab0', { roughness: 0.3 }), 0, -0.05, -20); put(s, B(80, 0.12, 14, '#e8d29a'), 0, 0, 0);
  const sun = mesh(new THREE.SphereGeometry(2.5, 16, 12), '#ffd36a', { emissive: '#ffb040', emissiveIntensity: 1 }); put(s, sun, 6, 3, -34);
  const palms = []; for (let i = 0; i < 5; i++) { const g = new THREE.Group(); put(s, g, -7 + i * 3.4 + rnd(i), 0, -2 - rnd(i + 2) * 3); for (let j = 0; j < 6; j++) put(g, B(0.25, 0.7, 0.25, '#7a5a3a'), Math.sin(j * 0.4) * 0.15 * j, 0.35 + j * 0.65, 0); for (let j = 0; j < 6; j++) { const l = B(1.8, 0.05, 0.4, '#2a8a3a'); l.position.set(0.8 * j * 0.03, 4.1, 0); l.rotation.y = j * Math.PI / 3; l.rotation.z = -0.4; const piv = new THREE.Group(); piv.position.set(0.7, 4.1, 0); piv.rotation.y = j * Math.PI / 3; put(piv, l, 0.9, -0.2, 0).rotation.z = -0.35; g.add(piv); } palms.push(g); }
  const st = new THREE.Group(); put(s, st, 3, 0, -6); put(st, B(5, 2.6, 3, '#f2ece0'), 0, 1.3, 0); put(st, B(5.2, 0.2, 3.2, '#c8b89a'), 0, 2.7, 0); put(st, txt('STUDIO', { w: 1.8, h: 0.4, bg: '#f2ece0', fg: INK, glow: 0.3 }), 0, 2.1, 1.52);
  const ls = caps(s, [[caption, -3, 4.6, 0.3, { w: 5.2, h: 0.7, fg: '#ffffff', bg: '#c8502a' }], [sub, -3, 3.8, 0.9, { w: 3.6, h: 0.5, fg: '#3a1a0a', bg: '#ffd36a' }]]);
  const c = cam(40);
  return { scene: s, camera: c, update(t, dur) { palms.forEach((g, i) => g.rotation.z = Math.sin(t * 1.2 + i) * 0.03); capUpd(ls, t); base(c, t, dur, [-2, 2.6, 13], [0, 2.4, 11], [0, 2.4, -3]); } };
}
// recording studio interior: Kanye at the mic, optional Cudi at the desk
export function studio({ caption = null, cudi = false, mood = 'blue', sing = true }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#0e0e14'); lights(s, { hemi: 0.5, keyI: 0.5 }); room(s, '#1a1a26', '#22202a');
  for (let i = 0; i < 10; i++) put(s, B(0.9, 0.9, 0.1, '#2a2a3a'), -4.5 + i, 2.5 + (i % 2) * 1.0, -3.85);
  const k = char(s, KAN08, -1.1, 0, 0.2, 'sad'); const mic = new THREE.Group(); put(s, mic, -1.1, 0, 0.75); put(mic, B(0.05, 1.7, 0.05, '#333'), 0, 0.85, 0); put(mic, mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.26, 10), '#888', { metalness: 0.6 }), 0, 1.75, 0); put(mic, mesh(new THREE.CircleGeometry(0.2, 16), '#111', { side: THREE.DoubleSide }), 0, 1.75, 0.2);
  spot(s, mood === 'blue' ? '#7ab8ff' : '#ff8ad8', 90, [-1.1, 6, 2], [-1.1, 1.2, 0], 0.35);
  let cd = null; if (cudi) { put(s, B(2.6, 0.9, 1.2, '#2a2a30'), 2.2, 0.45, -0.6); for (let i = 0; i < 18; i++) put(s, B(0.08, 0.04, 0.3, i % 3 ? '#7ad0ff' : '#ff8a5a', { emissive: '#7ad0ff', emissiveIntensity: 0.6 }), 1.1 + i * 0.13, 0.92, -0.6); cd = char(s, CUDI, 2.2, 0.4, -2.6, 'smile'); }
  const ls = caption ? caps(s, [[caption, 0, 4.2, 0.3, { w: 5.6, h: 0.65, fg: '#ffffff', bg: '#0e0e14', z: -3.7 }]]) : [];
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { if (sing) k.userData.parts.mouth.scale.set(1, 1 + Math.abs(Math.sin(t * 5)) * 1.2, 1); k.userData.parts.armR.rotation.set(-0.6, 0, 0.3); if (cd) cd.userData.parts.head.rotation.y = Math.sin(t * 2) * 0.2; capUpd(ls, t); base(c, t, dur, [1.5, 2.2, 7.2], [0.8, 2.0, 6.0], [0, 1.6, 0]); } };
}
// VMAs 2008: Kanye with taiko drummers
export function taiko({ caption = 'VMAs • SEPT 7, 2008', sub = '"LOVE LOCKDOWN"' }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#06060a'); lights(s, { hemi: 0.35, keyI: 0.35 }); stage(s);
  const k = char(s, KAN08, 0, 0.4, 0, 'sad'); k.position.y = 0.8; spot(s, '#ffffff', 220, [0, 12, 3], [0, 0.8, 0.4], 0.18);
  const drums = []; for (let i = 0; i < 8; i++) { const x = (i < 4 ? -1 : 1) * (1.8 + (i % 4) * 1.1), z = -0.8 - (i % 2) * 0.6; const dr = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.7, 12), '#8a3a1a'); dr.rotation.x = Math.PI / 2 - 0.4; put(s, dr, x, 1.2, z); put(s, mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.04, 12), '#e8d8b8'), x, 1.2, z + 0.36).rotation.x = Math.PI / 2 - 0.4; const p = char(s, SIL, x, z - 0.7, 0, 'neutral'); p.position.y = 0.8; drums.push(p); }
  const ls = caps(s, [[caption, 0, 5.2, 0.2, { w: 4.6, h: 0.55, fg: '#c8d8ff', bg: '#06060a', z: -1 }], [sub, 0, 4.5, 0.8, { w: 4.2, h: 0.55, fg: '#ffffff', bg: '#7a1a2a', z: -1 }]]);
  const c = cam(38);
  return { scene: s, camera: c, update(t, dur) { const hit = Math.abs(Math.sin(t * 6)); drums.forEach((p, i) => { p.userData.parts.armR.rotation.x = -2.2 + hit * 1.2 * (i % 2 ? 1 : -1) * 0.5; p.userData.parts.armL.rotation.x = -2.2 + (1 - hit) * 0.6; }); k.userData.parts.mouth.scale.set(1, 1 + Math.abs(Math.sin(t * 4)), 1); capUpd(ls, t); base(c, t, dur, [0, 2.8, 8.4], [0, 2.6, 7.0], [0, 2.4, 0]); } };
}
// Kanye on a tour stage, alone in a spotlight
export function tourStage({ caption = null, era = KAN07, mood = 'sad', crowdLights = true }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#08060c'); lights(s, { hemi: 0.4, keyI: 0.4 }); stage(s);
  const k = char(s, era, 0, 0, 0, mood); k.position.y = 0.8; spot(s, '#fff1d0', 200, [0, 12, 3], [0, 0.8, 0], 0.2);
  const ph = []; if (crowdLights) for (let i = 0; i < 40; i++) { const p = mesh(new THREE.SphereGeometry(0.05, 6, 4), '#fff4c0', { emissive: '#fff4c0', emissiveIntensity: 2 }); put(s, p, (rnd(i) - 0.5) * 16, 0.8 + rnd(i + 3) * 1.2, 4 + rnd(i + 5) * 4); ph.push(p); }
  const ls = caption ? caps(s, [[caption, 0, 5.0, 0.3, { w: 5.2, h: 0.6, fg: '#ffffff', bg: '#08060c', z: -1 }]]) : [];
  const c = cam(38);
  return { scene: s, camera: c, update(t, dur) { ph.forEach((p, i) => p.position.y += Math.sin(t * 2 + i) * 0.002); capUpd(ls, t); base(c, t, dur, [0, 2.3, 7.0], [0, 2.3, 5.6], [0, 2.1, 0]); } };
}
// Donda memorial: portrait, candles, dates
export function memorial({ lines = ['DONDA WEST', '1949 – 2007'], sub = null }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#0c0a0a'); lights(s, { hemi: 0.35, keyI: 0.3 });
  const f = new THREE.Group(); put(s, f, 0, 2.2, -1); put(f, B(1.9, 2.4, 0.08, GOLD, { metalness: 0.6, roughness: 0.3 })); put(f, B(1.6, 2.1, 0.09, '#4a3a30'));
  const pl = new THREE.PointLight('#ffe0b0', 6, 5, 1.4); pl.position.set(0, 2.4, 0.6); s.add(pl);
  const d = char(s, DONDA, 0, -0.95, 0, 'smile'); d.scale.setScalar(0.5); d.position.y = 1.3;
  const cs = []; for (let i = 0; i < 6; i++) { const x = -1.8 + i * 0.72; put(s, B(0.14, 0.5 + (i % 2) * 0.2, 0.14, '#f2ece0'), x, 0.3, 0.6); const fl = mesh(new THREE.ConeGeometry(0.06, 0.16, 6), '#ffb040', { emissive: '#ffb040', emissiveIntensity: 2 }); put(s, fl, x, 0.68 + (i % 2) * 0.2, 0.6); const l = new THREE.PointLight('#ffb040', 1.2, 3); l.position.set(x, 0.9, 0.7); s.add(l); cs.push([fl, l]); }
  put(s, B(6, 0.4, 1.4, '#2a2020'), 0, 0.2, 0.4);
  const ls = caps(s, [[lines[0], 0, 0.55, 0.4, { w: 3.6, h: 0.5, fg: '#f2ece0', bg: '#1a1414', z: 1.3 }], [lines[1], 0, 0.0, 0.9, { w: 2.6, h: 0.42, fg: GOLD, bg: '#1a1414', z: 1.3 }], ...(sub ? [[sub, 0, -0.5, 1.5, { w: 4.6, h: 0.38, fg: '#c8c0b8', bg: '#1a1414', z: 1.3 }]] : [])]);
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { cs.forEach(([fl, l], i) => { const f2 = 0.8 + Math.sin(t * 12 + i * 3) * 0.2; fl.scale.set(1, f2, 1); l.intensity = 1.2 * f2; }); capUpd(ls, t); base(c, t, dur, [0, 1.5, 7.0], [0, 1.5, 6.0], [0, 1.2, 0]); } };
}
// two figures drifting apart (breakup)
export function apart({ caption = 'APRIL 2008', sub = 'ENGAGEMENT ENDS' }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#141420'); lights(s, { hemi: 0.6, keyI: 0.7 }); put(s, B(60, 0.1, 40, '#22222e'), 0, 0, 0);
  const k = char(s, KAN07, -0.5, 0, 0.3, 'sad'); const a = char(s, ALEXIS, 0.5, 0, -0.3, 'sad');
  const crack = B(0.06, 0.02, 6, '#e8a8b8', { emissive: '#e8a8b8', emissiveIntensity: 1 }); put(s, crack, 0, 0.06, 0); crack.scale.z = 0.001;
  const ls = caps(s, [[caption, 0, 4.0, 0.2, { w: 3.6, h: 0.6, fg: '#ffffff', bg: '#141420' }], [sub, 0, 3.3, 0.7, { w: 4.2, h: 0.5, fg: PINK, bg: '#141420' }]]);
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { const k2 = ease((t - 0.8) / 2.5); k.position.x = -0.5 - k2 * 1.6; a.position.x = 0.5 + k2 * 1.6; k.rotation.y = 0.3 + k2 * 1.2; a.rotation.y = -0.3 - k2 * 1.2; pose(k, k2 > 0 && k2 < 1 ? 'walk' : 'none', t); pose(a, k2 > 0 && k2 < 1 ? 'walk' : 'none', t); crack.scale.z = Math.max(0.001, ease((t - 0.5) / 0.8)); capUpd(ls, t); base(c, t, dur, [0, 2.2, 8.4], [0, 2.4, 7.4], [0, 1.6, 0]); } };
}
// sales battle: Graduation vs Curtis bars
export function salesBattle() {
  const s = new THREE.Scene(); s.background = new THREE.Color('#14101a'); lights(s, { hemi: 1.0, keyI: 1.0 });
  const bars = [['GRADUATION', 957000, '#a83ac8', -1.6], ['CURTIS', 691000, '#c8282a', 1.6]].map(([n, v, col, x]) => { const b = B(2.0, 1, 0.6, col, { emissive: col, emissiveIntensity: 0.3 }); put(s, b, x, 0, 0); const l = txt(n, { w: 2.6, h: 0.5, bg: '#14101a' }); put(s, l, x, -0.6, 0.4); return { b, v, x }; });
  const ls = caps(s, [['SEPTEMBER 11, 2007', 0, 3.8, 0.1, { w: 4.4, h: 0.5, fg: GOLD, bg: '#14101a' }], ['FIRST-WEEK SALES', 0, 3.2, 0.4, { w: 3.6, h: 0.45, fg: '#ffffff', bg: '#14101a' }], ['957,000', -1.6, 0, 2.0, { w: 2.2, h: 0.5, fg: '#ffffff', bg: '#a83ac8', z: 0.5 }], ['691,000', 1.6, 0, 2.0, { w: 2.2, h: 0.5, fg: '#ffffff', bg: '#c8282a', z: 0.5 }]]);
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { const k = ease((t - 0.4) / 1.5); bars.forEach(({ b, v }) => { const h = Math.max(0.01, (v / 957000) * 2.8 * k); b.scale.y = h; b.position.y = h / 2; }); ls[2].position.y = 2.8 * k + 0.4; ls[3].position.y = 2.8 * (691 / 957) * k + 0.4; capUpd(ls, t); base(c, t, dur, [0, 1.6, 9], [0, 1.6, 8.2], [0, 1.4, 0]); } };
}
// influence lineup: silhouettes light up with names
export function lineup({ names, title: tt = 'THE 808s GENERATION', perAt = 0.5 }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#0a0a12'); lights(s, { hemi: 0.7, keyI: 0.6 }); put(s, B(60, 0.1, 40, '#1e1e2a'), 0, 0, 0);
  const n = names.length; const ppl = names.map((nm, i) => { const x = (i - (n - 1) / 2) * 1.6; const p = char(s, SIL, x, 0, 0, 'neutral'); const l = txt(nm, { w: 1.55, h: 0.4, fg: '#ffffff', bg: '#c8507a' }); put(s, l, x, 3.1, 0.6); const sp = new THREE.SpotLight(PINK, 0, 10, 0.3, 0.5); sp.position.set(x, 6, 2); sp.target.position.set(x, 0, 0); s.add(sp, sp.target); return { p, l, sp, at: 0.4 + i * perAt }; });
  const ls = caps(s, [[tt, 0, 4.0, 0.1, { w: 5, h: 0.6, fg: PINK, bg: '#0a0a12' }]]);
  const c = cam(38);
  return { scene: s, camera: c, update(t, dur) { ppl.forEach(({ l, sp, at }) => { const k = pop(t, at, 0.3); sp.intensity = 160 * k; l.scale.setScalar(k); }); capUpd(ls, t); base(c, t, dur, [0, 2.0, 8.8], [0, 2.0, 8.0], [0, 1.6, 0]); } };
}
// reviews: split newspaper headlines
export function reviews({ items }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#e8e2d4'); lights(s, { hemi: 1.0, keyI: 1.0 });
  const ps = items.map(([tx, col, x, y, rot, at]) => { const g = new THREE.Group(); put(s, g, x, y, 0); g.rotation.z = rot; put(g, B(3.4, 1.6, 0.03, '#f8f4ea')); put(g, txt(tx, { w: 3.0, h: 0.5, bg: '#f8f4ea', fg: col, glow: 0.3 }), 0, 0.35, 0.03); for (let i = 0; i < 3; i++) put(g, B(2.8, 0.06, 0.02, '#b8b0a0'), 0, -0.15 - i * 0.22, 0.02); g.userData.at = at; return g; });
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { ps.forEach((g) => { const k = pop(t, g.userData.at, 0.15); g.scale.setScalar(k); }); base(c, t, dur, [0, 0, 8.4], [0, 0, 7.6], [0, 0, 0]); } };
}
