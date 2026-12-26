// Scene templates for the long-form DAMN. documentary (16:9). Each returns { scene, camera, update(t, dur) }.
import * as THREE from 'three';
import { setFace, CAST } from '../../characters.js';
import { B, put, mesh, lights, spot, street, car, stage, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3, label } from '../../kit.js';

export const RED = '#d0202a', CREAM = '#ece6da', INK = '#16141a', GOLD = '#e0b13a';
export const K = CAST.KENDRICK;
export const K_DAMN = { ...CAST.KENDRICK, topColor: '#f4f4f4' };
export const ANTHONY = { skin: '#5e3a24', hair: 'fade', top: 'hoodie', topColor: '#4a4a52', pants: '#22242c', shoes: '#e8e2d4' };
export const ANTHONY_OLD = { ...ANTHONY, beard: true, top: 'jacket', topColor: '#121216', inner: GOLD, hairColor: '#3a3430' };
export const DUCKY = { skin: '#6e4228', hair: 'fade', hairColor: '#1a120c', beard: true, top: 'tee', topColor: '#c8282a', pants: '#2a2c36', shoes: '#1d1d22' };
export const WOMAN = { skin: '#7a4a2e', hair: 'bun', hairColor: '#3a3430', dress: true, topColor: '#5a5a6a', shoes: '#2a2a2a', height: 0.95 };
const SIL = { skin: '#0c0a0e', hair: 'fade', hairColor: '#0c0a0e', top: 'jacket', topColor: '#0c0a0e', inner: '#0c0a0e', pants: '#0c0a0e', shoes: '#0c0a0e' };

const FONT = 'bold 150px Arial Black, Arial';
const SERIF = 'italic bold 120px Georgia, serif';
function room(s, col = '#1a1420', floor = '#2a2026') { put(s, B(60, 0.1, 40, floor), 0, 0, 0); put(s, B(60, 20, 0.2, col), 0, 10, -4); }
function brick(s) { put(s, B(60, 20, 0.2, CREAM), 0, 10, -4); for (let r = 0; r < 30; r++) for (let c = -24; c < 24; c++) put(s, B(0.9, 0.04, 0.02, '#cfc6b6'), c * 1.0 + (r % 2) * 0.5, r * 0.45, -3.88); put(s, B(60, 0.1, 40, '#3a3a40'), 0, 0, 0); }
function txt(text, o = {}) { return label(text, { w: o.w || 6, h: o.h || 0.9, bg: o.bg || INK, fg: o.fg || '#ffffff', glow: o.glow ?? 1.1, font: o.font || FONT }); }
const pop = (t, at, d = 0.2) => ease((t - at) / d);
function baseCam(c, t, dur, from, to, target) { look(c, lerp3(from, to, ease(t / Math.max(dur, 0.01))), target, 1); }
function stack(s, lines, { y0 = 0.9, gap = 1.0, w = 7, h = 0.85, bg = INK, font = FONT } = {}) { return lines.map(([tx, col], i) => { const l = txt(tx, { w, h, fg: col, bg, font }); put(s, l, 0, y0 - i * gap, 0); return l; }); }
function medal(sub = 'PULITZER PRIZE', yr = '') { const g = new THREE.Group(); const d = mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.12, 28), GOLD, { metalness: 0.8, roughness: 0.25, emissive: '#7a5a10', emissiveIntensity: 0.5 }); d.rotation.x = Math.PI / 2; g.add(d); const a = label(sub, { w: 1.5, h: 0.28, bg: GOLD, fg: '#3a2a0a', glow: 0.4 }); put(g, a, 0, 0.18, 0.07); if (yr) { const b = label(yr, { w: 0.8, h: 0.26, bg: GOLD, fg: '#3a2a0a', glow: 0.4 }); put(g, b, 0, -0.2, 0.07); } return g; }
function phone() { const g = new THREE.Group(); put(g, B(1.1, 2.1, 0.1, '#111')); const scr = B(0.98, 1.92, 0.02, '#1a2a3a', { emissive: '#1a3a5a', emissiveIntensity: 0.8 }); put(g, scr, 0, 0, 0.06); return g; }
function gramophone() { const g = new THREE.Group(); put(g, B(0.5, 0.2, 0.5, '#3a2a1a')); put(g, B(0.06, 0.5, 0.06, GOLD, { metalness: 0.7 }), 0, 0.35, 0); const h = mesh(new THREE.ConeGeometry(0.4, 0.7, 10, 1, true), GOLD, { metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide, emissive: '#7a5a10', emissiveIntensity: 0.4 }); h.rotation.z = -0.9; put(g, h, 0.3, 0.9, 0); return g; }
function cassette(lbl) { const g = new THREE.Group(); put(g, B(2.4, 1.5, 0.25, '#1d1d22')); const l = label(lbl, { w: 1.9, h: 0.35, bg: CREAM, fg: INK, glow: 0.3 }); put(g, l, 0, 0.45, 0.14); const reels = [-0.55, 0.55].map((x) => { const r = new THREE.Group(); put(g, r, x, -0.15, 0.14); put(r, mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 6), '#e8e2d4')).rotation.x = Math.PI / 2; for (let i = 0; i < 3; i++) put(r, B(0.05, 0.3, 0.05, INK), 0, 0, 0.03).rotation.z = i * Math.PI / 3; return r; }); g.userData.reels = reels; return g; }
export const TRACKS = ['BLOOD.', 'DNA.', 'YAH.', 'ELEMENT.', 'FEEL.', 'LOYALTY.', 'PRIDE.', 'HUMBLE.', 'LUST.', 'LOVE.', 'XXX.', 'FEAR.', 'GOD.', 'DUCKWORTH.'];

// ---------- text-led templates ----------
export function title({ lines, bg = INK, wall = null, sub = null, motion = 'push' }) {
  const s = new THREE.Scene(); s.background = new THREE.Color(bg); lights(s, { hemi: 1.0, keyI: 1.0 }); if (wall === 'brick') brick(s);
  const z = wall ? -3.7 : 0, L = new THREE.Group(); put(s, L, 0, wall ? 3 : 0, z);
  const ls = lines.map(([tx, col, at = 0, w = 7, h = 1.0, font = FONT], i) => { const l = label(tx, { w, h, bg: wall ? CREAM : bg, fg: col, glow: wall ? 0.4 : 1.1, font }); put(L, l, 0, (lines.length - 1) * 0.6 - i * 1.2, 0); l.userData.at = at; return l; });
  let sl = null; if (sub) { const lastH = (lines[lines.length - 1][4] || 1.0); sl = label(sub, { w: 6, h: 0.42, bg: wall ? CREAM : bg, fg: wall ? '#5a5460' : '#9a94a6', glow: 0.8 }); put(L, sl, 0, (lines.length - 1) * 0.6 - (lines.length - 1) * 1.2 - lastH / 2 - 0.45, 0); }
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { ls.forEach((l) => l.scale.setScalar(pop(t, l.userData.at, 0.18) * (1 + 0.06 * Math.max(0, 1 - (t - l.userData.at - 0.18) * 4)))); if (sl) sl.scale.setScalar(pop(t, 0.6)); const zc = (wall ? z + 9.5 : 9.5) - (motion === 'push' ? ease(t / dur) * 1.2 : 0); look(c, [Math.sin(t * 0.3) * 0.2, wall ? 3 : 0, zc], [0, wall ? 3 : 0, z], 1); } };
}
export function calendar({ pages, bg = '#1a1214', accent = RED, flipEvery = 0.9 }) {
  const s = new THREE.Scene(); s.background = new THREE.Color(bg); lights(s, { hemi: 1.0, keyI: 1.0 });
  const ps = pages.map(([top, big, strike], i) => { const g = new THREE.Group(); put(s, g, 0, 0, -i * 0.02); put(g, B(3.4, 3.6, 0.05, '#f4ecd8')); put(g, B(3.4, 0.9, 0.06, accent), 0, 1.35, 0.01); const a = label(top, { w: 3.0, h: 0.6, bg: accent, fg: '#ffffff', glow: 0.6 }); put(g, a, 0, 1.35, 0.05); const b = label(big, { w: 3.0, h: 1.6, bg: '#f4ecd8', fg: INK, glow: 0.4, font: 'bold 300px Arial Black' }); put(g, b, 0, -0.3, 0.04); if (strike) { const x1 = B(3.2, 0.12, 0.02, RED, { emissive: RED, emissiveIntensity: 0.6 }); x1.rotation.z = 0.6; put(g, x1, 0, -0.3, 0.07); const x2 = x1.clone(); x2.rotation.z = -0.6; put(g, x2, 0, -0.3, 0.07); g.userData.x = [x1, x2]; } return g; });
  const c = cam(32);
  return { scene: s, camera: c, update(t, dur) { ps.forEach((g, i) => { const k = i < ps.length - 1 ? ease((t - 0.6 - i * flipEvery) / 0.3) : 0; g.rotation.x = -k * 1.7; g.position.y = k * 1.8; g.visible = k < 0.98; if (g.userData.x) g.userData.x.forEach((x) => x.scale.x = ease((t - 0.2 - i * flipEvery) / 0.25)); }); baseCam(c, t, dur, [0.3, 0.2, 8.2], [0, 0.1, 7.2], [0, 0, 0]); } };
}
export function agenda({ items, bg = INK }) {
  const s = new THREE.Scene(); s.background = new THREE.Color(bg); lights(s, { hemi: 1.0, keyI: 1.0 });
  const ls = items.map(([n, tx, at], i) => { const g = new THREE.Group(); put(s, g, -0.2, 0.55 - i * 1.1, 0); const a = label(n, { w: 0.9, h: 0.7, bg: RED, fg: '#ffffff', glow: 0.8 }); put(g, a, -3.1, 0, 0); const b = label(tx, { w: 5.6, h: 0.7, bg: '#221e28', fg: CREAM, glow: 0.9 }); put(g, b, 0.3, 0, 0); g.userData.at = at; return g; });
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { ls.forEach((g) => { const k = pop(t, g.userData.at, 0.25); g.position.x = -0.2 + (1 - k) * -10; }); baseCam(c, t, dur, [0, 0, 8.4], [0.3, 0, 7.8], [0, 0, 0]); } };
}
export function chart({ title: tt = 'BILLBOARD HOT 100', entry = 'HUMBLE.', from = 2, rows = 5, finalAt = 1.2, to = 1 }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#0e0e14'); lights(s, { hemi: 1.0, keyI: 1.0 });
  const hd = txt(tt, { w: 5.5, h: 0.6, fg: GOLD, bg: '#0e0e14' }); put(s, hd, 0, 2.6, 0);
  const R = []; for (let i = 0; i < rows; i++) { const r = label(`${i + 1}    ● ● ● ● ● ● ●`, { w: 5.5, h: 0.62, bg: '#1e1e28', fg: '#5a5a70', glow: 0.5 }); put(s, r, 0, 1.6 - i * 0.75, 0); R.push(r); }
  const e = label(`${entry}`, { w: 5.5, h: 0.66, bg: RED, fg: '#ffffff', glow: 1.0 }); put(s, e, 0, 0, 0.05); const num = label('#' + to, { w: 0.9, h: 0.66, bg: GOLD, fg: INK, glow: 0.8 }); put(s, num, -3.4, 1.6 - (to - 1) * 0.75, 0.06);
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { const k = ease((t - finalAt) / 0.6); const y = (1.6 - (from - 1) * 0.75) * (1 - k) + (1.6 - (to - 1) * 0.75) * k; e.position.y = y; R.forEach((r, i) => { const rank = i + 1; r.visible = !(Math.abs(r.position.y - y) < 0.3); }); num.scale.setScalar(pop(t, finalAt + 0.6, 0.15)); baseCam(c, t, dur, [0, 0.6, 9], [0, 0.7, 8.2], [0, 0.6, 0]); } };
}
export function counter({ to = 603000, title: tt = 'FIRST-WEEK UNITS', sub = 'BIGGEST DEBUT OF 2017 (AT THE TIME)' }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#0e0e14'); lights(s, { hemi: 1.0, keyI: 1.0 });
  const hd = txt(tt, { w: 5, h: 0.55, fg: GOLD, bg: '#0e0e14' }); put(s, hd, 0, 1.7, 0);
  let num = txt('0', { w: 6, h: 1.4, fg: '#ffffff', bg: '#0e0e14', font: 'bold 260px Arial Black' }); put(s, num, 0, 0.2, 0);
  const sb = txt(sub, { w: 6, h: 0.45, fg: '#ff8a8a', bg: '#0e0e14' }); put(s, sb, 0, -1.3, 0);
  const c = cam(34); let last = '';
  return { scene: s, camera: c, update(t, dur) { const v = Math.round(to * ease(t / 1.6)); const str = v.toLocaleString('en-US'); if (str !== last) { last = str; const n2 = txt(str, { w: 6, h: 1.4, fg: '#ffffff', bg: '#0e0e14', font: 'bold 260px Arial Black' }); num.material = n2.material; } sb.scale.setScalar(pop(t, 1.8)); baseCam(c, t, dur, [0, 0.2, 8.6], [0, 0.2, 7.8], [0, 0.2, 0]); } };
}
export function credits({ head, names, bg = '#141018', fig = null }) {
  const s = new THREE.Scene(); s.background = new THREE.Color(bg); lights(s, { hemi: 0.9, keyI: 1.0 }); room(s, '#1c1620', '#241e28');
  const hd = txt(head, { w: 5, h: 0.5, fg: GOLD, bg }); put(s, hd, fig ? 1.6 : 0, 3.6, -3.7);
  const ns = names.map((n, i) => { const l = txt(n, { w: 5.2, h: 0.62, fg: '#ffffff', bg: '#221c28' }); put(s, l, fig ? 1.6 : 0, 2.8 - i * 0.78, -3.6); l.userData.at = 0.3 + i * 0.45; return l; });
  let f = null; if (fig) { f = char(s, fig, -2.6, -1.0, 0.3, 'smile'); spot(s, '#ffe7b0', 60, [-2.6, 7, 2], [-2.6, 1, -1], 0.3); }
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { hd.scale.setScalar(pop(t, 0.05)); ns.forEach((l) => l.scale.setScalar(pop(t, l.userData.at))); baseCam(c, t, dur, [0, 2.4, 6.8], [0.2, 2.4, 6.0], [0, 2.2, -3]); } };
}
export function tracklist({ reveal = 0, highlight = [], reverse = false, flipAt = null, bg = CREAM, perItem = 0.45, scroll = false }) {
  const s = new THREE.Scene(); s.background = new THREE.Color(bg); lights(s, { hemi: 1.0, keyI: 1.0 });
  const rows = TRACKS.map((nm, i) => { const hi = highlight.includes(nm); const r = label(`${String(i + 1).padStart(2, ' ')}  ${nm}`, { w: 3.2, h: 0.5, bg: hi ? RED : '#e2dccf', fg: hi ? '#ffffff' : INK, glow: hi ? 0.9 : 0.35 }); s.add(r); return r; });
  const c = cam(34);
  const pos = (i, rev) => { const idx = rev ? 13 - i : i; const col = idx < 7 ? 0 : 1; return [col ? 1.9 : -1.9, 1.8 - (idx % 7) * 0.62]; };
  return { scene: s, camera: c, update(t, dur) {
    const k = flipAt != null ? ease((t - flipAt) / 1.2) : (reverse ? 1 : 0);
    rows.forEach((r, i) => { const a = pos(i, false), b = pos(i, true); const kk = clamp(k * 1.4 - i * 0.03); r.position.set(a[0] + (b[0] - a[0]) * kk, a[1] + (b[1] - a[1]) * kk + Math.sin(kk * Math.PI) * 0.4 * (i % 2 ? 1 : -1), Math.sin(kk * Math.PI) * 0.6); r.scale.setScalar(reveal ? pop(t, reveal + i * perItem, 0.15) : 1); });
    baseCam(c, t, dur, [0, scroll ? 1.2 : 0, 8.6], [0, scroll ? -0.6 : -0.1, 7.6], [0, scroll ? 0.9 - ease(t / dur) * 1.2 : -0.1, 0]);
  } };
}
export function pairs({ list, bg = '#141014', sub = null }) {
  const s = new THREE.Scene(); s.background = new THREE.Color(bg); lights(s, { hemi: 1.0, keyI: 1.0 });
  const items = list.map(([a, b, sym = '+', at = 0], i) => { const g = new THREE.Group(); put(s, g, 0, (list.length - 1) * 0.8 - i * 1.6, 0); const la = txt(a, { w: 3.0, h: 0.85, fg: RED, bg: CREAM }); put(g, la, -2.2, 0, 0); const lb = txt(b, { w: 3.0, h: 0.85, fg: INK, bg: CREAM }); put(g, lb, 2.2, 0, 0); const ls = txt(sym, { w: 0.8, h: 0.8, fg: GOLD, bg }); put(g, ls, 0, 0, 0); g.userData = { la, lb, ls, at }; return g; });
  let sl = null; if (sub) { sl = txt(sub, { w: 6, h: 0.45, fg: '#b8b0c8', bg }); put(s, sl, 0, -(list.length) * 0.8 - 0.5, 0); }
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { items.forEach((g) => { const u = g.userData; u.la.scale.setScalar(pop(t, u.at)); u.ls.scale.setScalar(pop(t, u.at + 0.35)); u.lb.scale.setScalar(pop(t, u.at + 0.6)); }); if (sl) sl.scale.setScalar(pop(t, 1.2)); baseCam(c, t, dur, [0, -0.2, 9.4], [0, -0.2, 8.6], [0, -0.3, 0]); } };
}
export function trackCard({ name, sub = null, bg = CREAM, fg = RED }) { return title({ lines: [[name, fg, 0.05, 6.5, 1.5, 'bold 230px Arial Black, Arial']], bg, sub }); }
export function quote({ lines, who, bg = '#120e16', acc = '#ff8a8a' }) {
  const s = new THREE.Scene(); s.background = new THREE.Color(bg); lights(s, { hemi: 1.0, keyI: 1.0 });
  const ls = lines.map(([tx, at], i) => { const l = label(tx, { w: 7.5, h: 0.62, bg, fg: i === lines.length - 1 ? acc : '#ffffff', glow: 1.1, font: SERIF }); put(s, l, 0, (lines.length - 1) * 0.42 - i * 0.84, 0); l.userData.at = at; return l; });
  const w = label(who, { w: 4.5, h: 0.32, bg, fg: '#a8a0b8', glow: 0.9 }); put(s, w, 0, -(lines.length) * 0.42 - 0.5, 0);
  const c = cam(32);
  return { scene: s, camera: c, update(t, dur) { ls.forEach((l) => l.scale.setScalar(pop(t, l.userData.at))); w.scale.setScalar(pop(t, lines[lines.length - 1][1] + 0.5)); baseCam(c, t, dur, [0, 0, 9.4], [0, 0, 8.8], [0, -0.1, 0]); } };
}

// ---------- scene templates ----------
export function medalShot({ sub = 'PULITZER PRIZE', yr = 'MUSIC • 2018', caption = null }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#1a140a'); lights(s, { hemi: 0.9, keyI: 1.2, key: '#ffe0a0' });
  const md = medal(sub, yr); s.add(md); put(s, B(0.5, 1.6, 0.04, RED), -0.3, 1.6, -0.1).rotation.z = 0.35; put(s, B(0.5, 1.6, 0.04, RED), 0.3, 1.6, -0.1).rotation.z = -0.35;
  let cp = null; if (caption) { cp = txt(caption, { w: 6, h: 0.55, fg: GOLD, bg: '#1a140a' }); put(s, cp, 0, -1.6, 0.2); }
  const sp = []; for (let i = 0; i < 30; i++) { const p = mesh(new THREE.OctahedronGeometry(0.04, 0), '#fff4c0', { emissive: '#ffe0a0', emissiveIntensity: 1.5 }); s.add(p); sp.push(p); }
  const c = cam(32);
  return { scene: s, camera: c, update(t, dur) { md.rotation.y = (1 - ease(t / 1.4)) * Math.PI * 3 + Math.sin(t) * 0.15; md.scale.setScalar(ease(t / 0.4)); if (cp) cp.scale.setScalar(pop(t, 1.2)); sp.forEach((p, i) => { const a = t * 0.6 + i / 30 * Math.PI * 2; p.position.set(Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0.2); }); baseCam(c, t, dur, [0, -0.1, 7.6], [0, -0.1, 6.8], [0, -0.1, 0]); } };
}
export function pulitzerHistory({ hi = null }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#14100a'); lights(s, { hemi: 0.9, keyI: 1.1, key: '#ffe0a0' });
  put(s, B(16, 0.06, 0.06, '#5a4a2a'), 0, 0, 0);
  const marks = [['1943', 'CLASSICAL', '#c8c0b0'], ['1960s', 'CLASSICAL', '#c8c0b0'], ['1980s', 'CLASSICAL', '#c8c0b0'], ['1997', 'FIRST JAZZ WIN', '#7ab8ff'], ['2018', '?', GOLD]].map(([y, tag, col], i) => { const g = new THREE.Group(); put(s, g, -6 + i * 3, 0, 0); const m = medal('', ''); m.scale.setScalar(0.6); put(g, m, 0, 1.0, 0); const a = txt(y, { w: 2.2, h: 0.6, fg: '#ffffff', bg: '#14100a' }); put(g, a, 0, -0.55, 0); const b = txt(tag, { w: 2.8, h: 0.5, fg: col, bg: '#14100a' }); put(g, b, 0, -1.2, 0); g.userData = { y, b }; return g; });
  const dm = txt('DAMN.', { w: 2.8, h: 0.62, fg: '#ffffff', bg: RED }); put(marks[4], dm, 0, -1.2, 0.05); dm.visible = false;
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { marks.forEach((g, i) => { g.scale.setScalar(pop(t, 0.2 + i * 0.4)); const on = hi && g.userData.y === hi; g.position.y = on ? 0.15 + Math.sin(t * 4) * 0.05 : 0; }); if (hi === '2018') { const sw = t > dur - 2.6; dm.visible = sw; marks[4].userData.b.visible = !sw; dm.scale.setScalar(pop(t, dur - 2.6, 0.15)); } const fx = hi === '1997' ? 3 : hi === '2018' ? 6 : 0; baseCam(c, t, dur, [fx * 0.4, 0.2, hi ? 10 : 13.5], [fx * 0.7, 0.2, hi ? 8 : 12.4], [fx * 0.6, 0.0, 0]); } };
}
export function albumSleeve({ name, col = '#3a2a5a', fg = '#ffd36a', tags = [] }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.9, keyI: 1.1 });
  const sl = new THREE.Group(); s.add(sl); put(sl, B(3.2, 3.2, 0.08, col)); const n = label(name, { w: 2.8, h: 0.5, bg: col, fg, glow: 0.9 }); put(sl, n, 0, 1.2, 0.05);
  const disc = mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.05, 28), '#1e1a26', { roughness: 0.25, metalness: 0.3 }); disc.rotation.x = Math.PI / 2; put(s, disc, 0.9, 0, -0.1);
  const ts = tags.map((tg, i) => { const l = txt(tg, { w: 3.2, h: 0.5, fg: '#ffffff', bg: RED }); put(s, l, 3.6, 0.8 - i * 0.7, 0.3); return l; });
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { sl.rotation.y = -0.25 + Math.sin(t * 0.6) * 0.08; disc.position.x = 0.9 + ease(t / 1.0) * 1.0; disc.rotation.y = t * 2; ts.forEach((l, i) => l.scale.setScalar(pop(t, 0.8 + i * 0.5))); baseCam(c, t, dur, [-0.4, 0.2, 7.4], [0.2, 0.2, 6.6], [1.2, 0, 0]); } };
}
export function protest() {
  const s = new THREE.Scene(); s.background = new THREE.Color('#e8a070'); lights(s, { hemi: 1.0, keyI: 1.3, key: '#ffc080', fog: ['#e8a070', 14, 40] }); street(s, { seed: 7, len: 70, night: false });
  const ppl = []; for (let i = 0; i < 22; i++) { const sp = [CAST.HOMIE, CAST.KEISHAS_SISTER, CAST.DAVE, CAST.KEISHA, CAST.ELDER][i % 5]; const p = char(s, sp, -8 + (i % 11) * 1.5 + rnd(i) * 0.4, 1.8 + Math.floor(i / 11) * 1.4, 0.15, 'smile'); const sg = label(i % 3 ? 'ALRIGHT' : 'WE GON\' BE ALRIGHT', { w: 1.2, h: 0.5, bg: CREAM, fg: INK, glow: 0.4 }); put(p.userData.parts.armR, sg, 0, -1.3, 0.1); p.userData.parts.armR.rotation.z = -2.9; ppl.push(p); }
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { ppl.forEach((p, i) => { p.position.y = Math.abs(Math.sin(t * 4 + i)) * 0.1; }); baseCam(c, t, dur, [-4, 2.6, 13], [4, 2.8, 12], [0, 2, 1]); } };
}
export function policeCar() {
  const s = new THREE.Scene(); s.background = new THREE.Color('#06050a'); lights(s, { hemi: 0.35, keyI: 0.3 }); stage(s);
  const cr = car('#e8e8ec'); put(s, cr, 0, 0.8, -0.5); cr.scale.setScalar(1.2);
  for (let i = 0; i < 9; i++) put(cr, B(0.5 + rnd(i) * 0.5, 0.25, 0.02, ['#ff3a8a', '#3ad0ff', '#ffd36a', '#a86aff'][i % 4], { emissive: ['#ff3a8a', '#3ad0ff', '#ffd36a', '#a86aff'][i % 4], emissiveIntensity: 0.4 }), -1.4 + (i % 5) * 0.7, 0.55 + Math.floor(i / 5) * 0.3, 0.87);
  put(cr, B(0.7, 0.12, 0.3, '#2a3a8a', { emissive: '#3a5aff', emissiveIntensity: 0.6 }), -0.2, 1.65, 0); put(cr, B(0.7, 0.12, 0.3, '#8a2a2a', { emissive: '#ff3a3a', emissiveIntensity: 0.6 }), 0.5, 1.65, 0);
  const k = char(s, K, -0.2, -0.5, 0, 'angry'); k.position.y = 0.8 + 1.72 * 1.2;
  spot(s, '#fff1d0', 160, [0, 12, 4], [0, 2.6, -0.5], 0.28);
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { pose(k, t > 1.5 ? 'cheer' : 'hold'); k.userData.parts.head.rotation.x = 0.1 * Math.sin(t * 6); baseCam(c, t, dur, [0, 2.8, 9.4], [-1.0, 3.4, 8.0], [0, 3.0, 0]); } };
}
export function tvNews({ ticker, extra = null, watcher = false }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#141418'); lights(s, { hemi: 0.6, keyI: 0.7 }); room(s, '#1e1e26', '#26262e');
  const tv = new THREE.Group(); put(s, tv, watcher ? 1.4 : 0, 2.4, -2.2); put(tv, B(4.8, 2.9, 0.25, '#111')); const scr = B(4.5, 2.6, 0.02, '#1a2a5a', { emissive: '#1a2a5a', emissiveIntensity: 0.7 }); put(tv, scr, 0, 0, 0.13);
  const anchors = [-0.9, 0.9].map((x) => { const a = char(s, { ...SIL, skin: '#c89070', topColor: '#2a2a3a', inner: '#e8e8ea', hair: 'fade', hairColor: '#3a2a20' }, 0, 0, 0, 'neutral'); a.scale.setScalar(0.45); tv.add(a); a.position.set(x, -1.2, 0.2); return a; });
  const nb = label('NEWS', { w: 0.9, h: 0.3, bg: RED, fg: '#ffffff', glow: 1 }); put(tv, nb, -1.7, -0.8, 0.16);
  const tk = label(ticker, { w: 4.4, h: 0.36, bg: '#f4f4f4', fg: INK, glow: 0.6 }); put(tv, tk, 0, -1.08, 0.16);
  let w = null; if (watcher) { w = char(s, K, -1.6, 0.8, -2.4 + Math.PI, 'angry'); pose(w, 'sit'); w.position.y = 0.85; put(s, B(1.2, 0.85, 0.8, '#3a2a3a'), -1.6, 0.43, 0.9); }
  let ex = null; if (extra) { ex = txt(extra, { w: 3.0, h: 0.45, fg: '#ffd36a', bg: '#141418' }); put(s, ex, watcher ? 1.4 : 0, 4.3, -2.1); }
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { scr.material.emissiveIntensity = 0.6 + 0.15 * Math.sin(t * 9); anchors.forEach((a, i) => { a.userData.parts.mouth.scale.set(1, 1 + (i === Math.floor(t * 1.5) % 2 ? Math.abs(Math.sin(t * 12)) * 1.5 : 0), 1); }); tk.scale.setScalar(pop(t, 0.4, 0.25)); if (ex) ex.scale.setScalar(pop(t, 1.0)); if (w) w.userData.parts.head.rotation.x = 0.05; baseCam(c, t, dur, watcher ? [-3.4, 2.6, 5.4] : [0, 2.6, 5.6], watcher ? [-2.6, 2.5, 4.4] : [0, 2.5, 4.6], [watcher ? 0.4 : 0, 2.3, -2.2]); } };
}
export function tvToTape() {
  const s = new THREE.Scene(); s.background = new THREE.Color('#141418'); lights(s, { hemi: 0.7, keyI: 0.8 }); room(s, '#1e1e26', '#26262e');
  const tv = new THREE.Group(); put(s, tv, -2.4, 2.2, -2.2); put(tv, B(3.2, 2.0, 0.25, '#111')); put(tv, B(3.0, 1.8, 0.02, '#1a2a5a', { emissive: '#1a2a5a', emissiveIntensity: 0.7 }), 0, 0, 0.13); const nb = label('2015', { w: 1.0, h: 0.35, bg: RED, fg: '#fff', glow: 1 }); put(tv, nb, 0, 0, 0.15);
  const cs = cassette('DAMN. — 2017'); put(s, cs, 2.6, 1.8, -1.6);
  const bits = []; for (let i = 0; i < 14; i++) { const b = B(0.18, 0.18, 0.02, '#7ab8ff', { emissive: '#7ab8ff', emissiveIntensity: 1.2 }); s.add(b); bits.push(b); }
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { cs.userData.reels.forEach((r) => r.rotation.z = -t * 4); bits.forEach((b, i) => { const q = (t * 0.6 + i / 14) % 1; b.position.set(-2.4 + q * 5.0, 2.1 + Math.sin(q * Math.PI) * 1.0, -1.9); }); baseCam(c, t, dur, [0, 2.2, 7.4], [0, 2.2, 6.4], [0, 2.0, -2]); } };
}
export function warning({ text: tx = 'APRIL 7?' }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#0c0808'); lights(s, { hemi: 0.5, keyI: 0.5 });
  const tri = mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.1, 3), '#ffd02a', { emissive: '#ffb020', emissiveIntensity: 0.6 }); tri.rotation.x = Math.PI / 2; put(s, tri, -2.4, 0, 0);
  const ex = label('!', { w: 0.7, h: 1.0, bg: '#ffd02a', fg: INK, glow: 0.5, font: 'bold 700px Arial Black' }); put(s, ex, -2.4, -0.1, 0.08);
  const l = txt(tx, { w: 4, h: 1.0, fg: '#ffffff', bg: '#0c0808' }); put(s, l, 1.6, 0, 0);
  const red = new THREE.PointLight('#ff2a2a', 0, 10, 1.2); red.position.set(0, 0, 3); s.add(red);
  const c = cam(32);
  return { scene: s, camera: c, update(t, dur) { red.intensity = Math.floor(t * 3) % 2 ? 0 : 25; l.scale.setScalar(pop(t, 0.4)); baseCam(c, t, dur, [0, 0, 7.6], [0, 0, 6.8], [0, 0, 0]); } };
}
export function blindWoman({ phase = 'help' }) {
  const s = new THREE.Scene(); s.background = new THREE.Color(phase === 'walk' ? '#e8b080' : '#c88a6a'); lights(s, { hemi: 1.0, keyI: 1.2, key: '#ffc080', fog: [phase === 'walk' ? '#e8b080' : '#c88a6a', 14, 40] }); street(s, { seed: 13, len: 70, night: false });
  const k = char(s, K, phase === 'walk' ? -6 : -1.2, 1.4, Math.PI / 2, 'neutral');
  const w = char(s, WOMAN, 1.0, 1.2, -Math.PI / 2, 'neutral'); w.userData.parts.eyes.forEach((e) => e.scale.set(1, 0.12, 1)); put(w.userData.parts.armL, B(0.04, 1.4, 0.04, '#f4f4f4'), 0, -1.1, 0.25).rotation.x = 0.3;
  const item = put(s, B(0.3, 0.12, 0.2, '#8a5a2a'), 0.3, 0.06, 1.4);
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) {
    if (phase === 'walk') { k.position.x = -6 + Math.min(t, dur) * 1.3; pose(k, 'walk', t); baseCam(c, t, dur, [k.position.x - 3, 2.2, 7], [k.position.x - 1, 2.2, 6], [k.position.x + 1.5, 1.6, 1.2]); return; }
    if (phase === 'help') { k.position.x = -1.2 + ease(t / 1.6) * 0.8; pose(k, t < 1.6 ? 'walk' : 'none', t); if (t > 1.8) { k.userData.parts.body.rotation.x = 0.45 * ease((t - 1.8) / 0.4); k.userData.parts.armR.rotation.x = -1.2; } baseCam(c, t, dur, [-0.5, 2.0, 7.4], [-0.2, 1.8, 6.2], [0, 1.4, 1.3]); return; }
    // shot: the frame snaps white (flash) and the screen falls to black — nothing graphic is shown
    k.position.x = -0.4; k.userData.parts.body.rotation.x = 0.45; k.userData.parts.armR.rotation.x = -1.2; w.userData.parts.armR.rotation.x = -1.3 * ease(t / 0.4);
    baseCam(c, t, dur, [0.4, 1.9, 5.4], [0.3, 1.9, 5.0], [0.3, 1.6, 1.3]); item;
  } };
}
export function theories() {
  const s = new THREE.Scene(); s.background = new THREE.Color('#141014'); lights(s, { hemi: 0.8, keyI: 1.0 }); room(s, '#1e1820', '#26202a');
  const w = char(s, { ...WOMAN, skin: '#2a2a2e', topColor: '#2a2a2e', hairColor: '#1a1a1e', shoes: '#1a1a1e' }, 0, -1, 0, 'neutral');
  const q = txt('WHO IS SHE?', { w: 3.6, h: 0.6, fg: '#ffffff', bg: '#141014' }); put(s, q, 0, 3.6, -1);
  const cards = [['GOD?', '#ffd36a', -3.0], ['KENDRICK HIMSELF?', '#ff8a8a', 3.0]].map(([tx, col, x], i) => { const l = txt(tx, { w: 3.2, h: 0.6, fg: col, bg: '#221c28' }); put(s, l, x, 2.0, 0); l.userData.at = 1.4 + i * 1.0; return l; });
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { q.scale.setScalar(pop(t, 0.2)); cards.forEach((l) => l.scale.setScalar(pop(t, l.userData.at))); baseCam(c, t, dur, [0, 2.4, 9.4], [0, 2.4, 8.4], [0, 2.0, 0]); } };
}
export function voicemail({ lines = ['VOICEMAIL — CARL DUCKWORTH', 'DEUTERONOMY'] }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#0c1018'); lights(s, { hemi: 0.7, keyI: 0.8 });
  const ph = phone(); put(s, ph, -2.2, 0, 0); ph.rotation.y = 0.25;
  const hd = label(lines[0], { w: 0.9, h: 0.16, bg: '#1a3a5a', fg: '#ffffff', glow: 1 }); put(ph, hd, 0, 0.7, 0.08);
  const bars = []; for (let i = 0; i < 16; i++) { const b = B(0.045, 0.3, 0.02, '#7ab8ff', { emissive: '#7ab8ff', emissiveIntensity: 1.3 }); put(ph, b, -0.36 + i * 0.048, 0, 0.08); bars.push(b); }
  const book = new THREE.Group(); put(s, book, 2.2, 0.2, 0); for (const sg of [-1, 1]) { const p = B(1.5, 2.0, 0.06, '#f4ecd8', { emissive: '#ffe7a0', emissiveIntensity: 0.3 }); p.position.x = sg * 0.78; p.rotation.y = -sg * 0.25; book.add(p); }
  const bt = label(lines[1], { w: 2.6, h: 0.42, bg: '#0c1018', fg: '#ffd36a', glow: 1.2 }); put(s, bt, 2.2, 1.6, 0.2);
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { bars.forEach((b, i) => b.scale.y = 0.3 + Math.abs(Math.sin(t * 8 + i * 0.7)) * 2.2); bt.scale.setScalar(pop(t, 1.2)); book.rotation.y = Math.sin(t * 0.5) * 0.15; baseCam(c, t, dur, [0, 0.4, 8], [0, 0.3, 7.2], [0, 0.2, 0]); } };
}
export function fearAge({ age }) {
  const s = new THREE.Scene();
  if (age === 'child') { s.background = new THREE.Color('#2a2030'); lights(s, { hemi: 0.8, keyI: 1.0 }); room(s, '#3a3048', '#4a3a3a');
    const kid = char(s, { ...K, hair: 'fade', beard: false, height: 0.6, topColor: '#3a8fd6' }, 0.8, 0.4, -0.5, 'shocked'); const mom = char(s, { ...SIL, hair: 'long', dress: true }, -1.2, -0.2, 0.6, 'angry'); mom.userData.parts.armR.rotation.x = -1.4;
    const tg = txt('AS A CHILD', { w: 3, h: 0.55, fg: '#ffd36a', bg: '#2a2030' }); put(s, tg, 0, 3.6, -1); const c = cam(34);
    return { scene: s, camera: c, update(t, dur) { tg.scale.setScalar(pop(t, 0.2)); baseCam(c, t, dur, [0, 2.4, 8.4], [0.3, 2.3, 7.6], [0, 2.0, 0]); } }; }
  if (age === 'teen') { s.background = new THREE.Color('#0b0d18'); lights(s, { hemi: 0.5, keyI: 0.5, fog: ['#0b0d18', 10, 34] }); street(s, { seed: 33, len: 60 });
    const tn = char(s, { ...K, beard: false, height: 0.9, top: 'hoodie', topColor: '#2a2a32' }, 0, 1, 0, 'sad'); const red = new THREE.PointLight('#ff2a2a', 0, 14, 1.2); red.position.set(-5, 2, 4); s.add(red); const blue = new THREE.PointLight('#2a6aff', 0, 14, 1.2); blue.position.set(5, 2, 4); s.add(blue);
    const tg = txt('AS A TEENAGER IN COMPTON', { w: 4.6, h: 0.55, fg: '#ffd36a', bg: '#0b0d18' }); put(s, tg, 0, 4.2, -1); const c = cam(36);
    return { scene: s, camera: c, update(t, dur) { const f = Math.floor(t * 4) % 2; red.intensity = f ? 14 : 2; blue.intensity = f ? 2 : 14; tg.scale.setScalar(pop(t, 0.2)); baseCam(c, t, dur, [0, 2.4, 9], [0, 2.3, 7.6], [0, 1.8, 1]); } }; }
  s.background = new THREE.Color('#06050a'); lights(s, { hemi: 0.3, keyI: 0.25 }); stage(s);
  const st = char(s, K, 0, 0, 0, 'sad'); st.position.y = 0.8; spot(s, '#fff1d0', 140, [0, 12, 3], [0, 0.8, 0], 0.3);
  const fl = []; for (let i = 0; i < 6; i++) { const l = new THREE.PointLight('#ffffff', 0, 8, 1.2); l.position.set(-5 + i * 2, 2.2, 5); s.add(l); fl.push(l); }
  const tg = txt('AT 27, A NEW STAR', { w: 5.0, h: 0.8, fg: '#ffd36a', bg: '#06050a' }); put(s, tg, 0, 5.4, -3.8); const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { fl.forEach((l, i) => { l.intensity = ((t * 4 + i * 0.27) % 1) < 0.1 ? 40 : 0; }); tg.scale.setScalar(pop(t, 0.2)); baseCam(c, t, dur, [0, 2.6, 12], [0, 3.0, 10.6], [0, 2.6, 0]); } };
}
function chickenBox() { const g = new THREE.Group(); put(g, B(0.5, 0.45, 0.4, '#c8282a'), 0, 0.22, 0); put(g, B(0.52, 0.06, 0.42, '#f4ecd8'), 0, 0.3, 0); for (let i = 0; i < 4; i++) put(g, mesh(new THREE.IcosahedronGeometry(0.11, 0), '#c88a3a'), -0.15 + i * 0.1, 0.5, (rnd(i) - 0.5) * 0.15); return g; }
export function restaurant({ phase = 'free' }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#3a2018'); lights(s, { hemi: 0.8, keyI: 1.2, key: '#fff0d0', sky: '#ffe9c8', ground: '#3a2a20' });
  put(s, B(30, 0.1, 16, '#d8cfc0'), 0, 0, 0); for (let i = 0; i < 16; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) put(s, B(1, 0.02, 1, '#b02a2a'), -8 + i + 0.5, 0.06, -4 + j + 0.5);
  put(s, B(30, 8, 0.2, '#f2e6d0'), 0, 4, -3.5); put(s, B(8, 1.1, 1, '#c8282a'), 0, 0.55, -1.2); put(s, B(8.2, 0.1, 1.1, '#e8e2d4'), 0, 1.12, -1.2);
  const menu = label('FRIED CHICKEN • BISCUITS', { w: 5, h: 0.8, bg: INK, fg: '#ffd36a', glow: 0.9 }); put(s, menu, 0, 3.4, -3.35);
  const d = char(s, DUCKY, 0, -2.1, 0, phase === 'robbery' ? 'shocked' : 'smile');
  const a = char(s, ANTHONY, phase === 'robbery' ? 0.2 : 1.6, 0.7, Math.PI, phase === 'robbery' ? 'angry' : 'smile');
  const crew = phase === 'robbery' ? [-1.2, 1.6].map((x) => char(s, { ...CAST.HOMIE, top: 'hoodie', topColor: '#22242c' }, x, 1.5, Math.PI, 'angry')) : [];
  const bx = chickenBox(); put(s, bx, 0, 1.17, -1.0);
  const tag = txt(phase === 'free' ? 'FREE CHICKEN + EXTRA BISCUITS' : phase === 'robbery' ? 'THE ROBBERY' : 'ANTHONY LETS HIM GO', { w: 4.8, h: 0.5, fg: '#ffffff', bg: RED }); put(s, tag, 0, 4.4, -3.3);
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { tag.scale.setScalar(pop(t, 0.3)); if (phase === 'free') { bx.position.z = -1.0 + ease(t / 0.8) * 0.5; } if (phase === 'spared') { a.rotation.y = Math.PI + ease((t - 1.0) / 0.5) * Math.PI; if (t > 1.0) setFace(d, 'smile'); } baseCam(c, t, dur, [2.4, 2.8, 10.4], [1.2, 2.7, 9.2], [0, 1.9, -0.5]); crew; } };
}
export function topDawg() {
  const s = new THREE.Scene(); s.background = new THREE.Color('#0e0a12'); lights(s, { hemi: 0.6, keyI: 0.8 }); room(s, '#1a1218', '#2a2026');
  const sg = label('TOP DAWG ENTERTAINMENT', { w: 5.4, h: 0.8, bg: '#120e18', fg: '#ff3a5a', glow: 1.6 }); put(s, sg, 0, 4.2, -3.8);
  const a = char(s, ANTHONY_OLD, -1.0, -0.6, 0.4, 'smile'); const k = char(s, K, 1.0, -0.6, -0.4, 'smile');
  const tags = ['FOUNDER', 'SIGNED KENDRICK', 'EXECUTIVE PRODUCER OF DAMN.'].map((tx, i) => { const l = txt(tx, { w: 4.2, h: 0.45, fg: '#ffffff', bg: '#2a1e2a' }); put(s, l, -3.6, 2.8 - i * 0.6, -1); l.userData.at = 0.8 + i * 1.6; return l; });
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { sg.material.emissiveIntensity = t > 0.3 || (t > 0.12 && t < 0.18) ? 1.6 : 0.03; tags.forEach((l) => l.scale.setScalar(pop(t, l.userData.at))); const h = ease((t - 3.0) / 0.4); a.userData.parts.armR.rotation.x = -1.3 * h; k.userData.parts.armL.rotation.x = -1.3 * h; baseCam(c, t, dur, [0.6, 2.6, 9.4], [0.2, 2.5, 8.2], [-0.6, 2.2, -0.6]); } };
}
export function rewind({ caption = '◀◀  REWIND' }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#121016'); lights(s, { hemi: 0.8, keyI: 1.0 });
  const cs = cassette('DUCKWORTH.  →  BLOOD.'); s.add(cs);
  const cp = txt(caption, { w: 4, h: 0.6, fg: '#ffd36a', bg: '#121016' }); put(s, cp, 0, -1.4, 0.2);
  const lines = []; for (let i = 0; i < 8; i++) { const l = B(9, 0.03, 0.01, '#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.7 }); put(s, l, 0, 0, 0.4); lines.push(l); }
  const c = cam(32);
  return { scene: s, camera: c, update(t, dur) { cs.userData.reels.forEach((r) => r.rotation.z = t * 14); lines.forEach((l, i) => { l.position.y = -2.5 + ((t * 3 + i / 8) % 1) * 5; l.visible = t > 0.6; }); cp.scale.setScalar(pop(t, 0.4)); baseCam(c, t, dur, [0, 0, 6.4], [0, 0, 5.8], [0, -0.1, 0]); } };
}
export function loop({ dir = 'fwd', top = 'BLOOD.', bottom = 'DUCKWORTH.', caption = null }) {
  const s = new THREE.Scene(); s.background = new THREE.Color(CREAM); lights(s, { hemi: 1.0, keyI: 1.0 });
  const ring = mesh(new THREE.TorusGeometry(2.2, 0.06, 6, 64), '#2a2630'); s.add(ring);
  const ta = txt(top, { w: 2.6, h: 0.7, fg: '#ffffff', bg: RED }); put(s, ta, 0, 2.2, 0.1); const tb = txt(bottom, { w: 3.4, h: 0.7, fg: '#ffffff', bg: INK }); put(s, tb, 0, -2.2, 0.1);
  const dot = mesh(new THREE.IcosahedronGeometry(0.2, 0), GOLD, { emissive: GOLD, emissiveIntensity: 1 }); s.add(dot);
  let cp = null; if (caption) { cp = txt(caption, { w: 6.5, h: 0.6, fg: INK, bg: CREAM }); put(s, cp, 0, -3.3, 0.1); }
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { const a = Math.PI / 2 + (dir === 'fwd' ? -1 : 1) * t * 1.4; dot.position.set(Math.cos(a) * 2.2, Math.sin(a) * 2.2, 0.15); if (cp) cp.scale.setScalar(pop(t, 0.6)); baseCam(c, t, dur, [0, -0.4, 10.4], [0, -0.4, 9.8], [0, -0.5, 0]); } };
}
export function interview() {
  const s = new THREE.Scene(); s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.8, keyI: 1.0 }); room(s, '#1e1824', '#26202c');
  const k = char(s, K, 1.0, 0, -0.5, 'smile'); pose(k, 'sit'); k.position.y = 0.9; put(s, B(0.7, 0.88, 0.7, '#3a2a2a'), 1.0, 0.44, -0.1);
  const q = char(s, { ...SIL, skin: '#c89070', topColor: '#2a3a5a', inner: '#e8e8ea', hairColor: '#3a2a20' }, -1.2, 0, 0.5, 'neutral'); pose(q, 'sit'); q.position.y = 0.9; put(s, B(0.7, 0.88, 0.7, '#3a2a2a'), -1.2, 0.44, -0.1);
  const mic = put(s, mesh(new THREE.IcosahedronGeometry(0.1, 0), '#999', { metalness: 0.6 }), -0.2, 2.4, 0.4); put(s, B(0.04, 2.4, 0.04, '#333'), -0.2, 1.2, 0.4);
  const tg = txt('MTV NEWS — AUGUST 2017', { w: 4.4, h: 0.5, fg: '#ffd36a', bg: '#141018' }); put(s, tg, 0, 4.0, -3.7);
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { k.userData.parts.mouth.scale.set(1, 1 + Math.abs(Math.sin(t * 10)) * 1.4 * (Math.floor(t / 1.6) % 2), 1); k.userData.parts.armR.rotation.set(-0.8, 0, -0.5 * Math.abs(Math.sin(t * 2))); tg.scale.setScalar(pop(t, 0.2)); baseCam(c, t, dur, [0, 2.4, 8], [0.3, 2.3, 7], [0, 1.9, 0]); mic; } };
}
export function twoEndings({ focus = 'both' }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#141014'); lights(s, { hemi: 0.7, keyI: 0.8 });
  put(s, B(7, 5, 0.1, '#f0c890', { emissive: '#ffb050', emissiveIntensity: 0.25 }), -3.6, 2.3, -2); put(s, B(7, 5, 0.1, '#1a1a22'), 3.6, 2.3, -2); put(s, B(0.1, 5.2, 0.12, '#ffffff'), 0, 2.3, -1.9);
  const fam = [DUCKY, K, CAST.ELDER].map((sp, i) => char(s, sp, -5 + i * 1.3, -0.5, 0.2, 'smile'));
  const solo = char(s, K, 3.6, -0.5, 0, 'shocked');
  const lA = txt('FORWARDS: A FAMILY SURVIVES', { w: 5.6, h: 0.5, fg: INK, bg: '#f0c890' }); put(s, lA, -3.6, 4.4, -1.8); const lB = txt('BACKWARDS: THE GUNSHOT', { w: 5.6, h: 0.5, fg: '#ff8a8a', bg: '#1a1a22' }); put(s, lB, 3.6, 4.4, -1.8);
  const flash = new THREE.PointLight('#ffffff', 0, 8, 1); flash.position.set(3.6, 2, 1); s.add(flash);
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { lA.scale.setScalar(pop(t, 0.2)); lB.scale.setScalar(pop(t, focus === 'left' ? 99 : 0.9)); solo.visible = focus !== 'left'; flash.intensity = focus === 'right' && t > 1.2 && t < 1.35 ? 60 : 0; const tx = focus === 'left' ? -3.6 : focus === 'right' ? 3.6 : 0; baseCam(c, t, dur, [tx, 2.4, focus === 'both' ? 12 : 8.6], [tx, 2.4, focus === 'both' ? 11 : 7.6], [tx, 2.2, -1]); } };
}
export function collectors() {
  const s = new THREE.Scene(); s.background = new THREE.Color('#e8e8e8'); lights(s, { hemi: 1.0, keyI: 1.2 });
  const sl = new THREE.Group(); s.add(sl); put(sl, B(3.4, 3.4, 0.08, '#d8d8d8')); const k = char(s, { ...K_DAMN, skin: '#5a5a5a', hairColor: '#1a1a1a', pants: '#2a2a2a', shoes: '#f4f4f4' }, 0, 0, 0, 'neutral'); sl.add(k); k.scale.setScalar(0.8); k.position.set(0, -1.65, 0.1);
  const sh = label('DAMN.', { w: 0.42, h: 0.16, bg: '#f4f4f4', fg: INK, glow: 0.3 }); put(k.userData.parts.body, sh, 0, 1.55, 0.23);
  const tag = txt("COLLECTOR'S EDITION — DEC 8, 2017", { w: 5.4, h: 0.5, fg: '#ffffff', bg: INK }); put(s, tag, 0, -2.3, 0.2);
  const c = cam(32);
  return { scene: s, camera: c, update(t, dur) { sl.rotation.y = (1 - ease(t / 0.8)) * Math.PI + Math.sin(t * 0.5) * 0.1; tag.scale.setScalar(pop(t, 1.0)); baseCam(c, t, dur, [0, -0.2, 8.4], [0, -0.2, 7.6], [0, -0.3, 0]); } };
}
export function plaques({ n = 3, caption = 'CERTIFIED 3× PLATINUM — MAY 2018' }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.9, keyI: 1.1 }); room(s, '#1e1824', '#26202c');
  const ps = []; for (let i = 0; i < n; i++) { const g = new THREE.Group(); put(s, g, -2.2 + i * 2.2, 2.6, -3.7); put(g, B(1.8, 2.2, 0.08, INK)); const d = mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.05, 24), '#d8dce4', { metalness: 0.8, roughness: 0.2, emissive: '#6a7080', emissiveIntensity: 0.4 }); d.rotation.x = Math.PI / 2; put(g, d, 0, 0.2, 0.06); const l = label('DAMN.', { w: 1.0, h: 0.26, bg: INK, fg: '#ffffff', glow: 0.7 }); put(g, l, 0, -0.8, 0.06); ps.push(g); }
  const cp = txt(caption, { w: 6, h: 0.5, fg: '#d8dce4', bg: '#141018' }); put(s, cp, 0, 0.8, -3.6);
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { ps.forEach((g, i) => { const k = pop(t, 0.2 + i * 0.35, 0.15); g.position.z = -3.7 + (1 - k) * 3; g.visible = k > 0; }); cp.scale.setScalar(pop(t, 1.4)); baseCam(c, t, dur, [0, 2.2, 6.4], [0, 2.2, 5.6], [0, 2.0, -3.6]); } };
}
export function grammyStage() {
  const s = new THREE.Scene(); s.background = new THREE.Color('#0a0810'); lights(s, { hemi: 0.7, keyI: 0.6 }); stage(s);
  const k = char(s, K, 0, 0, 0, 'angry'); k.position.y = 0.8; const sps = [-5, -2.5, 2.5, 5].map((x, i) => spot(s, ['#ff3a3a', '#ffffff', '#ffffff', '#ff3a3a'][i], 110, [x, 11, 3], [x * 0.2, 0.8, 0], 0.28)); spot(s, '#fff1d0', 160, [0, 12, 3], [0, 0.8, 0], 0.25);
  const tg = txt('60TH GRAMMY AWARDS — NEW YORK, JAN 2018', { w: 7, h: 0.55, fg: GOLD, bg: '#06050a' }); put(s, tg, 0, 6.2, -4.2);
  const g1 = txt('WITH U2', { w: 2.4, h: 0.5, fg: '#ffffff', bg: '#2a1a2a' }); put(s, g1, -4.4, 4.2, -3); const g2 = txt('AND DAVE CHAPPELLE', { w: 3.6, h: 0.5, fg: '#ffffff', bg: '#2a1a2a' }); put(s, g2, 4.4, 4.2, -3);
  const c = cam(38);
  return { scene: s, camera: c, update(t, dur) { pose(k, t > 1 ? 'cheer' : 'hold'); sps.forEach((sp, i) => { sp.intensity = (Math.floor(t * 3) + i) % 2 ? 140 : 30; }); tg.scale.setScalar(pop(t, 0.2)); g1.scale.setScalar(pop(t, 2.2)); g2.scale.setScalar(pop(t, 3.0)); baseCam(c, t, dur, [0, 2.8, 12], [0, 3.4, 10.6], [0, 3.2, 0]); } };
}
export function trophies({ labels: ls = ['BEST RAP ALBUM', 'BEST RAP PERFORMANCE', 'BEST RAP SONG', 'BEST MUSIC VIDEO', 'BEST RAP/SUNG PERFORMANCE'] }) {
  const s = new THREE.Scene(); s.background = new THREE.Color('#1a140a'); lights(s, { hemi: 0.9, keyI: 1.2, key: '#ffe0a0' });
  put(s, B(14, 0.3, 2, '#3a2a1a'), 0, -0.15, 0);
  const gs = ls.map((lb, i) => { const g = new THREE.Group(); put(s, g, -4.4 + i * 2.2, 0, 0); g.add(gramophone()); const l = label(lb, { w: 2.3, h: 0.32, bg: '#1a140a', fg: '#ffe7b0', glow: 0.9 }); put(g, l, 0, -0.6, 0.6); return g; });
  const hd = txt('5 GRAMMYS', { w: 3.6, h: 0.8, fg: GOLD, bg: '#1a140a' }); put(s, hd, 0, 2.6, -0.5);
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { gs.forEach((g, i) => { g.scale.setScalar(pop(t, 0.3 + i * 0.5, 0.15)); g.rotation.y = Math.sin(t + i) * 0.2; }); hd.scale.setScalar(pop(t, 3.0)); baseCam(c, t, dur, [0, 1.3, 10.4], [0, 1.2, 9.6], [0, 0.7, 0]); } };
}
export function envelope() {
  const s = new THREE.Scene(); s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.9, keyI: 1.1 });
  const env = new THREE.Group(); s.add(env); put(env, B(4.4, 2.6, 0.06, '#e0b13a', { metalness: 0.4 })); const hd = label('ALBUM OF THE YEAR', { w: 3.6, h: 0.45, bg: '#e0b13a', fg: INK, glow: 0.4 }); put(env, hd, 0, 0.8, 0.04);
  const card = new THREE.Group(); s.add(card); put(card, B(3.8, 1.4, 0.03, '#f4ecd8')); const w = label('BRUNO MARS — 24K MAGIC', { w: 3.4, h: 0.4, bg: '#f4ecd8', fg: INK, glow: 0.3 }); put(card, w, 0, 0, 0.02);
  const c = cam(32);
  return { scene: s, camera: c, update(t, dur) { card.position.set(0, -0.2 + ease((t - 0.8) / 0.6) * 2.4, 0.1); baseCam(c, t, dur, [0, 0.9, 8.2], [0, 1.0, 7.4], [0, 0.9, 0]); } };
}
export function citation() {
  return quote({ lines: [['"A virtuosic song collection', 0.2], ['unified by its vernacular authenticity', 1.6], ['and rhythmic dynamism..."', 3.2]], who: '— 2018 PULITZER PRIZE CITATION', bg: '#1a140a', acc: GOLD });
}
export function person({ name, role, spec, bg = '#141018' }) {
  const s = new THREE.Scene(); s.background = new THREE.Color(bg); lights(s, { hemi: 0.8, keyI: 1.0 }); room(s, '#1e1824', '#26202c');
  const p = char(s, spec, -1.6, 0, 0.3, 'smile');
  const n = txt(name, { w: 4.2, h: 0.6, fg: '#ffffff', bg: '#2a1e2a' }); put(s, n, 2.2, 2.8, -1); const r = txt(role, { w: 4.6, h: 0.42, fg: GOLD, bg: bg }); put(s, r, 2.2, 2.1, -1);
  const c = cam(34);
  return { scene: s, camera: c, update(t, dur) { n.scale.setScalar(pop(t, 0.3)); r.scale.setScalar(pop(t, 0.7)); p.userData.parts.armR.rotation.set(-0.8, 0, -0.4 * Math.abs(Math.sin(t * 2))); baseCam(c, t, dur, [0, 2.2, 8], [0, 2.2, 7], [0.2, 1.9, 0]); } };
}
export function jury() {
  const s = new THREE.Scene(); s.background = new THREE.Color('#1a1418'); lights(s, { hemi: 0.8, keyI: 1.0, key: '#ffe7c0' }); room(s, '#2a1e24', '#3a2a30');
  put(s, B(5.4, 0.12, 1.8, '#5a3e28'), 0, 1.0, 0); for (const [x, z] of [[-2.5, -0.8], [2.5, -0.8], [-2.5, 0.8], [2.5, 0.8]]) put(s, B(0.1, 1.0, 0.1, '#3a2a1e'), x, 0.5, z);
  const ppl = []; for (let i = 0; i < 6; i++) { const side = i < 3 ? -1 : 1; const p = char(s, { ...SIL, skin: ['#c89070', '#6e4228', '#e0b896'][i % 3], topColor: ['#2a3a5a', '#3a2a3a', '#2a4a3a'][i % 3], inner: '#e8e8ea', hairColor: '#3a2a20' }, -1.6 + (i % 3) * 1.6, side * 1.5, side > 0 ? Math.PI : 0, 'neutral'); pose(p, 'sit'); p.position.y = 0.75; ppl.push(p); }
  const doc = label('HIP-HOP INFLUENCED WORK', { w: 1.8, h: 0.4, bg: '#f4ecd8', fg: INK, glow: 0.3 }); doc.rotation.x = -Math.PI / 2; put(s, doc, 0, 1.08, 0);
  const bub = txt('"WHY NOT HIP-HOP ITSELF?"', { w: 4.6, h: 0.6, fg: INK, bg: '#ffffff' }); put(s, bub, 1.2, 3.6, 0);
  const arrow = txt('→  KENDRICK LAMAR — DAMN.', { w: 4.8, h: 0.55, fg: '#ffffff', bg: RED }); put(s, arrow, 0, 4.5, -1);
  const c = cam(36);
  return { scene: s, camera: c, update(t, dur) { bub.scale.setScalar(pop(t, 2.0)); arrow.scale.setScalar(pop(t, dur - 2.6)); ppl[4].userData.parts.armR.rotation.x = t > 2 ? -2.6 : 0; baseCam(c, t, dur, [0, 5.2, 7.4], [0, 4.8, 6.6], [0, 1.8, 0]); } };
}
export function wordStorm({ words, bg = CREAM }) {
  const s = new THREE.Scene(); s.background = new THREE.Color(bg); lights(s, { hemi: 1.0, keyI: 1.0 });
  const ls = words.map((w, i) => { const l = txt(w, { w: 3.0, h: 0.8, fg: i % 2 ? INK : RED, bg }); s.add(l); return l; });
  const c = cam(32);
  return { scene: s, camera: c, update(t, dur) { const per = dur / words.length; const i = Math.min(words.length - 1, Math.floor(t / per)); ls.forEach((l, j) => { l.visible = j === i; l.scale.setScalar(1 + 0.15 * Math.max(0, 1 - (t - j * per) * 5)); }); baseCam(c, t, dur, [0, 0, 6], [0, 0, 5.6], [0, 0, 0]); } };
}
export function sixty() {
  const s = new THREE.Scene(); s.background = new THREE.Color('#0e0c12'); lights(s, { hemi: 0.9, keyI: 1.0 });
  let n = txt('0:00', { w: 4, h: 1.4, fg: '#ffffff', bg: '#0e0c12', font: 'bold 260px Courier New, monospace' }); s.add(n);
  const sb = txt('THE FIRST 60 SECONDS', { w: 5, h: 0.5, fg: '#ff8a8a', bg: '#0e0c12' }); put(s, sb, 0, -1.3, 0);
  const c = cam(32); let last = '';
  return { scene: s, camera: c, update(t, dur) { const sec = Math.min(60, Math.floor(ease(t / (dur * 0.8)) * 60)); const str = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; if (str !== last) { last = str; n.material = txt(str, { w: 4, h: 1.4, fg: '#ffffff', bg: '#0e0c12', font: 'bold 260px Courier New, monospace' }).material; } sb.scale.setScalar(pop(t, 0.3)); baseCam(c, t, dur, [0, -0.2, 7.2], [0, -0.2, 6.6], [0, -0.2, 0]); } };
}
