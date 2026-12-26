// Story kit: reusable 9:16 shot templates for "Stories Behind Songs" Shorts. Each template returns () => { scene, camera, update(t) }.
import * as THREE from 'three';
import { setFace } from './characters.js';
import { B, put, mesh, lights, spot, stage, ease, rnd } from './sets.js';
import { pose, char, cam, look, label } from './kit.js';

export const INK = '#141218', GOLD = '#e0b13a', RED = '#d0202a', BLUE = '#2a5ad0', PINK = '#ff3a7a', GREEN = '#3ad06a', CYAN = '#3af0ff';
export const SIL = { skin: '#0c0a0e', hair: 'fade', hairColor: '#0c0a0e', top: 'jacket', topColor: '#0c0a0e', inner: '#0c0a0e', pants: '#0c0a0e', shoes: '#0c0a0e' };
export const P = { // generic people
  man: { skin: '#a8724a', hair: 'fade', hairColor: '#1a120c', top: 'jacket', topColor: '#2a2a34', inner: '#e8e2d4', pants: '#22242c', shoes: '#e8e2d4' },
  woman: { skin: '#e0b898', hair: 'long', hairColor: '#3a2a1a', dress: true, topColor: '#c8b8d8', shoes: '#c8b8d8' },
  kid: { skin: '#c89070', hair: 'fade', hairColor: '#2a1a0a', top: 'tee', topColor: '#3a8fd6', pants: '#3b4a7a', shoes: '#f2f2f2', height: 0.62 },
  fan: { skin: '#d8a888', hair: 'fade', hairColor: '#2a1a0a', top: 'tee', topColor: '#c84a5a', pants: '#2a2a3a', shoes: '#e8e2d4' },
};
const pop = (t, at, d = 0.18) => ease((t - at) / d);
export const txt = (s, o = {}) => label(s, { w: o.w || 2.2, h: o.h || 0.5, bg: o.bg || INK, fg: o.fg || '#ffffff', glow: o.glow ?? 1.1, font: o.font || 'bold 150px Arial Black, Arial' });
function plain(bg) { const s = new THREE.Scene(); s.background = new THREE.Color(bg); lights(s, { hemi: 1.0, keyI: 1.0 }); return s; }
// captions: [text, opts]; stacked from y0 downwards; appear at at[i]
function caps(s, list, y0 = 4.5, gap = 0.58, z = 0.4) { return (list || []).map((c, i) => { const [w, o = {}] = Array.isArray(c) ? c : [c]; const l = txt(w, { w: o.w || 2.15, h: o.h || 0.44, fg: o.fg, bg: o.bg }); l.traverse((m) => { if (m.material) m.material.depthTest = false; m.renderOrder = 999; }); put(s, l, o.x || 0, o.y ?? (y0 - i * gap), z); l.userData.at = o.at ?? (0.1 + i * 0.6); return l; }); }
const capUpd = (ls, t) => ls.forEach((l) => l.scale.setScalar(pop(t, l.userData.at)));
function hatOn(c, col = '#141418') { const h = new THREE.Group(); put(c.userData.parts.head, h, 0, 0.36, 0); put(h, mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.04, 14), col)); put(h, mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.3, 10), col), 0, 0.15, 0); return h; }

// ---------- sets ----------
const SETS = {
  void: (s, bg) => { s.background = new THREE.Color(bg || '#101018'); lights(s, { hemi: 0.9, keyI: 0.9 }); put(s, B(40, 0.1, 40, '#1e1e28'), 0, -0.05, 0); },
  stage: (s, bg) => { s.background = new THREE.Color(bg || '#06060c'); lights(s, { hemi: 0.45, keyI: 0.45 }); stage(s); for (let i = 0; i < 3; i++) { const sp = new THREE.SpotLight([GOLD, '#ff5ab8', '#5ac8ff'][i], 120, 30, 0.3, 0.5); sp.position.set(-5 + i * 5, 12, 4); sp.target.position.set(0, 0.8, 0); s.add(sp, sp.target); } },
  studio: (s) => { s.background = new THREE.Color('#0e0e14'); lights(s, { hemi: 0.6, keyI: 0.6 }); put(s, B(40, 0.1, 40, '#22202a'), 0, -0.05, 0); put(s, B(40, 14, 0.2, '#1a1a26'), 0, 7, -4); for (let i = 0; i < 10; i++) put(s, B(0.9, 0.9, 0.1, '#2a2a3a'), -4.5 + i, 2.5 + (i % 2), -3.85); },
  room: (s, bg) => { s.background = new THREE.Color('#2a2a3a'); lights(s, { hemi: 1.0, keyI: 0.9 }); put(s, B(30, 0.1, 30, '#6a4a3a'), 0, -0.05, 0); put(s, B(30, 10, 0.1, bg || '#8a7a9a'), 0, 5, -3); },
  street: (s) => { s.background = new THREE.Color('#7ab8e8'); lights(s, { hemi: 1.0, keyI: 1.2 }); put(s, B(60, 0.1, 60, '#5a5a62'), 0, -0.05, 0); for (let i = 0; i < 7; i++) put(s, B(2.4, 4 + rnd(i) * 5, 2, ['#c8a080', '#a08070', '#d8c0a0'][i % 3]), -8 + i * 2.7, 2.5, -5); },
  roof: (s) => { s.background = new THREE.Color('#b8c0c8'); lights(s, { hemi: 1.1, keyI: 0.8 }); put(s, B(12, 0.3, 8, '#6a6a70'), 0, -0.15, 0); for (let i = 0; i < 9; i++) put(s, B(2.6, 3 + rnd(i) * 4, 2.6, ['#8a7a6a', '#7a6a60', '#9a8a7a'][i % 3]), -11 + i * 2.8, -3 + rnd(i) * 1.5, -8); },
  stadium: (s) => { s.background = new THREE.Color('#05060c'); lights(s, { hemi: 0.45, keyI: 0.45 }); put(s, B(60, 0.1, 60, '#1a4a22'), 0, -0.05, 0); stage(s, { crowd: false }); for (let i = 0; i < 160; i++) { const a = (i / 160) * Math.PI * 2, r = 12 + rnd(i) * 4; put(s, mesh(new THREE.SphereGeometry(0.06, 5, 4), '#fff4c0', { emissive: '#fff4c0', emissiveIntensity: 2 }), Math.cos(a) * r, 1 + rnd(i + 3) * 5 + (r - 12), Math.sin(a) * r); } },
  game: (s) => { s.background = new THREE.Color('#2a0a5a'); lights(s, { hemi: 1.0, keyI: 0.8 }); put(s, B(60, 0.1, 60, '#3ad06a'), 0, -0.05, 0); for (let i = 0; i < 12; i++) put(s, B(1, 1, 1, ['#7a5a3a', '#3a8a3a', '#8a8a8a'][i % 3]), -6 + (i % 6) * 2.4, 0.5 + Math.floor(i / 6), -4 - Math.floor(i / 6) * 2); for (let i = 0; i < 60; i++) put(s, mesh(new THREE.SphereGeometry(0.05, 4, 3), '#ffffff', { emissive: '#ffffff', emissiveIntensity: 1 }), (rnd(i) - 0.5) * 40, 6 + rnd(i + 1) * 10, -15 - rnd(i + 2) * 10); },
  pixel: (s) => { s.background = new THREE.Color('#5c94fc'); lights(s, { hemi: 1.2, keyI: 0.8 }); for (let i = -10; i < 10; i++) put(s, B(1, 1, 1, '#c84c0c'), i, -0.5, 0); for (let i = 0; i < 4; i++) put(s, B(1, 1, 1, i === 1 ? '#fc9838' : '#c84c0c'), -1 + i, 5.5, -1); put(s, mesh(new THREE.CylinderGeometry(0.6, 0.6, 1.6, 12), '#00a800'), 3.5, 0.8, 0); for (let i = 0; i < 3; i++) put(s, mesh(new THREE.IcosahedronGeometry(0.8, 0), '#fcfcfc'), -5 + i * 4, 6 + (i % 2), -3); },
  night: (s) => { s.background = new THREE.Color('#0a0a24'); lights(s, { hemi: 0.4, keyI: 0.35 }); put(s, B(60, 0.1, 60, '#1a2a2a'), 0, -0.05, 0); for (let i = 0; i < 120; i++) put(s, mesh(new THREE.SphereGeometry(0.05, 4, 3), '#ffffff', { emissive: '#ffffff', emissiveIntensity: 1 }), (rnd(i) - 0.5) * 50, 5 + rnd(i + 1) * 15, -20 - rnd(i + 2) * 10); },
  snow: (s) => { s.background = new THREE.Color('#9ac8f0'); lights(s, { hemi: 1.2, keyI: 0.9 }); put(s, B(60, 0.1, 60, '#f0f6ff'), 0, -0.05, 0); for (let i = 0; i < 5; i++) put(s, mesh(new THREE.ConeGeometry(3 + rnd(i) * 2, 6, 5), '#dde8f4'), -12 + i * 6, 3, -14); },
  upside: (s) => { s.background = new THREE.Color('#2a0a0e'); lights(s, { hemi: 0.5, keyI: 0.5, key: '#ff6a6a' }); put(s, B(60, 0.1, 60, '#2a1a1e'), 0, -0.05, 0); for (let i = 0; i < 80; i++) put(s, mesh(new THREE.SphereGeometry(0.04, 4, 3), '#c8a8b8', { emissive: '#ff8a8a', emissiveIntensity: 0.4 }), (rnd(i) - 0.5) * 12, rnd(i + 1) * 7, (rnd(i + 2) - 0.5) * 6); },
  party: (s) => { s.background = new THREE.Color('#1a0a20'); lights(s, { hemi: 0.6, keyI: 0.5 }); put(s, B(40, 0.1, 40, '#2a1a30'), 0, -0.05, 0); for (let i = 0; i < 4; i++) { const sp = new THREE.SpotLight(['#ff5ab8', '#5ac8ff', GOLD, '#c87aff'][i], 80, 25, 0.35, 0.5); sp.position.set(-6 + i * 4, 9, 3); sp.target.position.set(0, 0, 0); s.add(sp, sp.target); } },
};
function setup(set, bg) { const s = new THREE.Scene(); (SETS[set] || SETS.void)(s, bg); return s; }

// ---------- templates ----------
// big text card. lines: [[text, color?, size?]]
export const title = ({ lines, bg = INK, sub = null, shake = 0, sparks = false }) => () => {
  const s = plain(bg); const n = lines.length; const ls = lines.map(([w, col = '#ffffff', h = 0.75], i) => { const l = txt(w, { w: 2.15, h: Math.min(h, 0.7), fg: col, bg }); put(s, l, 0, (n - 1) * 0.5 - i * 1.0 + 0.4, 0); l.userData.at = 0.05 + i * 0.45; return l; });
  if (sub) { const l = txt(sub, { w: 2.3, h: 0.36, fg: '#9a94a6', bg }); put(s, l, 0, -(n) * 0.5 - 0.2, 0); l.userData.at = 0.5 + n * 0.45; ls.push(l); }
  const sp = []; if (sparks) for (let i = 0; i < 30; i++) { const p = mesh(new THREE.OctahedronGeometry(0.05, 0), '#fff4c0', { emissive: GOLD, emissiveIntensity: 2 }); s.add(p); sp.push(p); }
  const c = cam(34);
  return { scene: s, camera: c, update(t) { ls.forEach((l) => l.scale.setScalar(pop(t, l.userData.at))); sp.forEach((p, i) => { const a = t + i / 30 * Math.PI * 2; p.position.set(Math.cos(a) * 1.5, 0.3 + Math.sin(a) * 1.4, 0.3); }); const sh = shake * Math.max(0, 1 - t * 1.5); look(c, [Math.sin(t * 50) * sh, Math.cos(t * 41) * sh, 7.2 - t * 0.3], [0, 0, 0], 1); } };
};
// one or more characters on a set. who: [spec | {spec, x, ry, face, hat, pose, scale}]
export const scene = ({ set = 'void', bg, who = [], caps: cs = [], cam: cp = null, tgt = null, fov = 40, orbit = 0, shake = 0, crowd = 0, extra = null }) => () => {
  const s = setup(set, bg); const n = who.length;
  const cs2 = who.map((w, i) => { const o = w.spec ? w : { spec: w }; const x = o.x ?? (n > 1 ? (i - (n - 1) / 2) * (n > 3 ? 1.1 : 1.6) : 0); const c = char(s, o.spec, x, o.z ?? 0, o.ry ?? (n > 1 ? (x < 0 ? 0.3 : x > 0 ? -0.3 : 0) : 0), o.face || 'neutral'); if (set === 'stage' || set === 'stadium') c.position.y = 0.8; if (o.hat) hatOn(c, o.hat); if (o.scale) c.scale.setScalar(o.scale); c.userData.o = o; return c; });
  const fans = []; for (let i = 0; i < crowd; i++) { const f = char(s, { ...P.fan, topColor: ['#c84a5a', '#3a8fd6', '#d6c83a', '#5ac87a'][i % 4] }, -3 + (i % 6) * 1.2 + (Math.floor(i / 6) % 2) * 0.6, -2.2 - Math.floor(i / 6) * 1.1, 0, 'smile'); fans.push(f); }
  if (set === 'stage' || set === 'stadium') spot(s, '#fff1d0', 180, [0, 12, 3], [0, 0.8, 0], 0.25);
  const ex = extra ? extra(s, cs2) : null; const ls = caps(s, cs, 1.45, 0.5).map((l) => { l.scale.setScalar(0.001); l.userData.ry = l.position.y; return l; }); const c = cam(fov); const d = n > 2 ? 11 : 9.2;
  const P0 = cp || [0, 2.6, d], T0 = tgt || [0, set === 'stage' || set === 'stadium' ? 2.6 : 1.9, 0];
  return { scene: s, camera: c, update(t) { cs2.forEach((ch, i) => { const o = ch.userData.o; if (o.pose) pose(ch, o.pose, t + i); if (o.talk) ch.userData.parts.mouth.scale.set(1, 1 + Math.abs(Math.sin(t * 10)) * 1.2, 1); }); fans.forEach((f, i) => { pose(f, 'cheer', t * 2 + i); f.position.y = Math.abs(Math.sin(t * 6 + i)) * 0.12; }); if (ex && ex.update) ex.update(t);
    const a = orbit * t; const sh = shake * Math.max(0, 1 - t); look(c, [P0[0] * Math.cos(a) + Math.sin(a) * P0[2] + Math.sin(t * 50) * sh, P0[1], P0[2] * Math.cos(a) - t * 0.3], T0, 1);
    const dir = new THREE.Vector3(); c.getWorldDirection(dir); const up = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quaternion); ls.forEach((l) => { l.position.copy(c.position).addScaledVector(dir, 5.5).addScaledVector(up, l.userData.ry); l.quaternion.copy(c.quaternion); l.scale.setScalar(0.92 * pop(t, l.userData.at)); }); } };
};
// chart: rows, entry climbs to rank
export const chart = ({ title: tt = 'BILLBOARD HOT 100', entry, rank = 1, from = 6, sub = null, col = '#c8902a' }) => () => {
  const s = plain('#0e0e14'); const rows = []; for (let i = 0; i < 5; i++) { const r = txt(`${i + 1}   ● ● ● ● ●`, { w: 2.3, h: 0.42, bg: '#1e1e28', fg: '#5a5a70', glow: 0.5 }); put(s, r, 0, 1.3 - i * 0.55, 0); rows.push(r); } const e = txt(entry, { w: 2.3, h: 0.46, bg: col }); put(s, e, 0, -1.6, 0.05);
  const ls = caps(s, [[tt, { fg: GOLD, bg: '#0e0e14', y: 2.3 }], ...(sub ? [[sub, { y: -1.95, at: 1.8, h: 0.38 }]] : [])]); const c = cam(34);
  return { scene: s, camera: c, update(t) { const k = ease((t - 0.4) / 1.2); e.position.y = (1.3 - (from - 1) * 0.55) * (1 - k) + (1.3 - (rank - 1) * 0.55) * k; rows.forEach((r) => r.visible = Math.abs(r.position.y - e.position.y) > 0.25); capUpd(ls, t); look(c, [0, 0.2, 7.0], [0, 0.2, 0], 1); } };
};
// counter: number ticking up
export const counter = ({ to, title: tt, sub = null, suffix = '', col = GOLD, bg = '#0e0e14' }) => () => {
  const s = plain(bg); let num = txt('0', { w: 2.1, h: 0.6, bg, fg: col, font: 'bold 200px Arial Black' }); put(s, num, 0, 0.2, 0); const ls = caps(s, [[tt, { y: 1.3, fg: '#ffffff', bg, w: 2.1, h: 0.4 }], ...(sub ? [[sub, { y: -0.9, at: 1.9, fg: '#9a94a6', bg, h: 0.38 }]] : [])]); let last = ''; const c = cam(34);
  return { scene: s, camera: c, update(t) { const v = Math.round(to * ease(t / 1.8)).toLocaleString('en-US') + suffix; if (v !== last) { last = v; num.material = txt(v, { w: 2.1, h: 0.6, bg, fg: col, font: 'bold 200px Arial Black' }).material; } capUpd(ls, t); look(c, [0, 0.3, 6.8], [0, 0.3, 0], 1); } };
};
// calendar page
export const calendar = ({ top, big, col = RED, caps: cs = [] }) => () => {
  const s = plain('#1a1214'); const g = new THREE.Group(); s.add(g); put(g, B(2.2, 2.4, 0.05, '#f4ecd8')); put(g, B(2.2, 0.6, 0.06, col), 0, 0.9, 0.01); put(g, txt(top, { w: 2.0, h: 0.46, bg: col }), 0, 0.9, 0.05); put(g, txt(big, { w: 2.0, h: 1.1, bg: '#f4ecd8', fg: INK, glow: 0.4, font: 'bold 260px Arial Black' }), 0, -0.25, 0.04);
  const ls = caps(s, cs, -1.8); const c = cam(34);
  return { scene: s, camera: c, update(t) { g.rotation.x = (1 - ease(t / 0.4)) * -1.4; capUpd(ls, t); look(c, [0, -0.2, 7.0], [0, -0.3, 0], 1); } };
};
// phone screen: tiles fill or a big label, optional view counter
export const phone = ({ head, body = null, tiles = 0, tileCol = '#3a2a5a', bg = '#0c0c14', caps: cs = [], views = null }) => () => {
  const s = plain(bg); const ph = new THREE.Group(); s.add(ph); put(ph, B(1.7, 3.2, 0.1, '#111')); put(ph, B(1.56, 3.0, 0.02, '#181820', { emissive: '#181820', emissiveIntensity: 0.6 }), 0, 0, 0.06); put(ph, txt(head, { w: 1.4, h: 0.28, bg: '#c8102a' }), 0, 1.25, 0.08);
  if (body) put(ph, txt(body, { w: 1.4, h: 0.5, bg: '#181820', fg: '#ffffff' }), 0, 0.3, 0.08);
  const ts = []; for (let i = 0; i < tiles; i++) { const g = B(0.42, 0.55, 0.02, [tileCol, '#5a2a3a', '#2a4a5a'][i % 3], { emissive: '#3a2a5a', emissiveIntensity: 0.3 }); put(ph, g, -0.47 + (i % 3) * 0.47, 0.75 - Math.floor(i / 3) * 0.62, 0.08); g.visible = false; ts.push(g); }
  let vn = null, last = ''; if (views) { vn = txt('0 views', { w: 1.4, h: 0.32, bg: '#181820', fg: GREEN }); put(ph, vn, 0, -1.2, 0.08); }
  const ls = caps(s, cs, 2.5); const c = cam(36);
  return { scene: s, camera: c, update(t) { ph.rotation.y = Math.sin(t * 0.8) * 0.15; ts.forEach((g, i) => g.visible = t > 0.3 + i * 0.12); if (vn) { const v = Math.round(views * ease(t / 2)).toLocaleString('en-US') + ' views'; if (v !== last) { last = v; vn.material = txt(v, { w: 1.4, h: 0.32, bg: '#181820', fg: GREEN }).material; } } capUpd(ls, t); look(c, [0, 0.4, 7.4], [0, 0.4, 0], 1); } };
};
// quote card
export const quote = ({ lines, who, bg = '#120e16', acc = GOLD }) => () => {
  const s = plain(bg); const ls = lines.map((w, i) => { const l = txt(w, { w: 2.4, h: 0.42, bg, fg: i === lines.length - 1 ? acc : '#ffffff', font: 'italic bold 120px Georgia, serif' }); put(s, l, 0, (lines.length - 1) * 0.28 - i * 0.56 + 0.3, 0); l.userData.at = 0.1 + i * 0.7; return l; }); const w = txt(who, { w: 1.8, h: 0.3, bg, fg: '#9a94a6' }); put(s, w, 0, -lines.length * 0.3 - 0.3, 0); w.userData.at = 0.4 + lines.length * 0.7; ls.push(w); const c = cam(34);
  return { scene: s, camera: c, update(t) { capUpd(ls, t); look(c, [0, 0.2, 6.2], [0, 0.1, 0], 1); } };
};
// bars comparison
export const bars = ({ title: tt, items, sub = null }) => () => {
  const s = plain('#0e0e14'); const max = Math.max(...items.map((x) => x[1])); const n = items.length; const bs = items.map(([nm, v, col], i) => { const x = (i - (n - 1) / 2) * 1.15; const b = B(0.8, 1, 0.4, col, { emissive: col, emissiveIntensity: 0.3 }); put(s, b, x, 0, 0); const l = txt(nm, { w: 1.1, h: 0.28, bg: '#0e0e14' }); put(s, l, x, -0.25, 0.3); const nn = txt(typeof v === 'number' ? v.toLocaleString('en-US') : v, { w: 1.0, h: 0.32, bg: '#0e0e14', fg: col }); s.add(nn); return { b, v, x, nn }; });
  const ls = caps(s, [[tt, { y: 3.1, fg: GOLD, bg: '#0e0e14' }], ...(sub ? [[sub, { y: -0.8, at: 2.0, h: 0.36 }]] : [])]); const c = cam(36);
  return { scene: s, camera: c, update(t) { const k = ease((t - 0.3) / 1.4); bs.forEach(({ b, v, x, nn }) => { const h = Math.max(0.01, v / max * 2.5 * k); b.scale.y = h; b.position.y = h / 2; nn.position.set(x, h + 0.3, 0.3); }); capUpd(ls, t); look(c, [0, 1.2, 7.6], [0, 1.1, 0], 1); } };
};
// a prop centre stage
const PROPS = {
  grammy: () => { const g = new THREE.Group(); put(g, B(0.5, 0.15, 0.5, '#2a1a0a')); put(g, B(0.06, 0.4, 0.06, GOLD, { metalness: 0.7 }), 0, 0.27, 0); const h = mesh(new THREE.ConeGeometry(0.28, 0.5, 10, 1, true), GOLD, { metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide, emissive: '#7a5a10', emissiveIntensity: 0.4 }); h.rotation.z = -0.9; put(g, h, 0.2, 0.62, 0); g.scale.setScalar(2); return g; },
  oscar: () => { const g = new THREE.Group(); put(g, mesh(new THREE.CylinderGeometry(0.3, 0.35, 0.3, 10), '#2a2a2a')); put(g, B(0.18, 0.9, 0.14, GOLD, { metalness: 0.8, emissive: '#7a5a10', emissiveIntensity: 0.4 }), 0, 0.6, 0); put(g, mesh(new THREE.SphereGeometry(0.1, 8, 6), GOLD, { metalness: 0.8 }), 0, 1.12, 0); g.scale.setScalar(1.8); return g; },
  record: () => { const g = new THREE.Group(); const d = mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.04, 28), '#141418', { roughness: 0.25 }); d.rotation.x = Math.PI / 2; g.add(d); const l = mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.05, 20), RED); l.rotation.x = Math.PI / 2; g.add(l); g.userData.spin = (t) => (g.rotation.z = t * 3); return g; },
  shoe: () => { const g = new THREE.Group(); put(g, B(0.9, 0.12, 0.32, '#e02a5a')); put(g, B(0.08, 0.5, 0.08, '#e02a5a'), 0.38, -0.3, 0); put(g, B(0.4, 0.3, 0.3, '#e02a5a'), -0.25, 0.18, 0); g.userData.spin = (t) => { g.rotation.z = t * 6; g.position.x = -2 + (t % 2) * 2; }; return g; },
  fire: () => { const g = new THREE.Group(); for (let i = 0; i < 12; i++) { const f = mesh(new THREE.ConeGeometry(0.2 + rnd(i) * 0.2, 0.8 + rnd(i + 1) * 0.6, 6), ['#ff5a1a', '#ffb02a', '#ffd84a'][i % 3], { emissive: ['#ff5a1a', '#ffb02a', '#ffd84a'][i % 3], emissiveIntensity: 1.4 }); put(g, f, (rnd(i + 2) - 0.5) * 1.0, 0.4, (rnd(i + 3) - 0.5) * 0.6); } g.userData.spin = (t) => g.children.forEach((f, i) => f.scale.y = 0.7 + Math.abs(Math.sin(t * 8 + i)) * 0.6); return g; },
  gavel: () => { const g = new THREE.Group(); put(g, B(0.9, 0.3, 0.3, '#5a3a22')); put(g, B(0.08, 0.08, 1.2, '#3a2a1a'), 0, 0, 0.7); g.rotation.y = 0.6; g.userData.spin = (t) => (g.rotation.z = Math.max(0, Math.sin(t * 4)) * -0.6); return g; },
  controller: () => { const g = new THREE.Group(); put(g, B(1.8, 0.5, 0.8, '#2a2a30')); for (const x of [-0.95, 0.95]) put(g, mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.5, 12), '#2a2a30'), x, -0.05, 0.1).rotation.x = Math.PI / 2; for (const [x, y, c] of [[0.6, 0.12, GREEN], [0.75, 0, RED], [0.6, -0.12, BLUE], [0.45, 0, GOLD]]) put(g, mesh(new THREE.SphereGeometry(0.07, 8, 6), c, { emissive: c, emissiveIntensity: 0.8 }), x, y, 0.42); g.userData.spin = (t) => (g.rotation.y = Math.sin(t) * 0.4); return g; },
  piano: () => { const g = new THREE.Group(); put(g, B(2.6, 0.2, 0.9, '#141418')); for (let i = 0; i < 14; i++) put(g, B(0.16, 0.06, 0.6, '#f4f4f4'), -1.12 + i * 0.172, 0.13, 0.1); for (let i = 0; i < 10; i++) if (i % 7 !== 2 && i % 7 !== 6) put(g, B(0.1, 0.08, 0.36, '#141418'), -1.03 + i * 0.172 * 1.4, 0.18, -0.02); g.rotation.x = 0.5; return g; },
  keyboard: () => { const g = new THREE.Group(); put(g, B(2.0, 0.2, 0.7, '#7a7a82')); for (let i = 0; i < 12; i++) put(g, B(0.14, 0.05, 0.4, '#f4f4f4'), -0.85 + i * 0.155, 0.12, 0.08); g.rotation.x = 0.5; return g; },
  cake: () => { const g = new THREE.Group(); put(g, mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.6, 20), '#f4c8d8'), 0, 0.3, 0); put(g, mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.1, 20), '#ffffff'), 0, 0.62, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; put(g, B(0.06, 0.35, 0.06, ['#3af0ff', '#ff5ab8', GOLD][i % 3]), Math.cos(a) * 0.55, 0.85, Math.sin(a) * 0.55); put(g, mesh(new THREE.ConeGeometry(0.05, 0.14, 6), '#ffb02a', { emissive: '#ffb02a', emissiveIntensity: 2 }), Math.cos(a) * 0.55, 1.1, Math.sin(a) * 0.55); } g.userData.spin = (t) => (g.rotation.y = t * 0.6); return g; },
  shark: () => { const g = new THREE.Group(); const b = mesh(new THREE.IcosahedronGeometry(0.7, 1), '#ffd84a'); b.scale.set(1.8, 0.8, 0.8); g.add(b); g.scale.setScalar(0.55); put(g, mesh(new THREE.ConeGeometry(0.3, 0.6, 4), '#ffc82a'), 0, 0.7, 0); put(g, mesh(new THREE.ConeGeometry(0.35, 0.7, 4), '#ffc82a'), -1.3, 0, 0).rotation.z = Math.PI / 2; for (const z of [-0.5, 0.5]) { put(g, mesh(new THREE.SphereGeometry(0.12, 8, 6), '#ffffff'), 0.8, 0.15, z * 0.7); put(g, mesh(new THREE.SphereGeometry(0.06, 6, 4), '#111'), 0.86, 0.15, z * 0.78); } g.userData.spin = (t) => { g.rotation.y = Math.sin(t * 2) * 0.4; g.position.y = Math.sin(t * 3) * 0.2; }; return g; },
  tv: () => { const g = new THREE.Group(); put(g, B(2.6, 1.7, 0.4, '#2a2a2a')); const sc = B(2.3, 1.4, 0.02, '#5a8aff', { emissive: '#5a8aff', emissiveIntensity: 0.8 }); put(g, sc, 0, 0, 0.21); g.userData.spin = (t) => sc.material.emissive.setHSL((t * 0.3) % 1, 0.6, 0.45); return g; },
  laptop: () => { const g = new THREE.Group(); put(g, B(2.0, 0.08, 1.3, '#9a9aa2')); const s2 = B(2.0, 1.3, 0.06, '#9a9aa2'); put(g, s2, 0, 0.65, -0.65); put(g, B(1.8, 1.1, 0.02, '#1a2a4a', { emissive: '#2a5aaa', emissiveIntensity: 0.7 }), 0, 0.65, -0.61); return g; },
  money: () => { const g = new THREE.Group(); for (let i = 0; i < 8; i++) put(g, B(1.2, 0.08, 0.6, '#5ab86a', { emissive: '#2a6a3a', emissiveIntensity: 0.3 }), (rnd(i) - 0.5) * 0.3, i * 0.09, (rnd(i + 1) - 0.5) * 0.2).rotation.y = rnd(i + 2) * 0.4; g.userData.spin = (t) => (g.rotation.y = t * 0.5); return g; },
  can: () => { const g = new THREE.Group(); put(g, mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.2, 16), '#1a3aa8')); put(g, mesh(new THREE.CylinderGeometry(0.41, 0.41, 0.3, 16), '#e8e8ea'), 0, 0.1, 0); put(g, mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 16), RED), 0, 0.1, 0); g.userData.spin = (t) => (g.rotation.y = t); return g; },
};
export const prop = ({ kind, bg = '#1a140a', caps: cs = [], n = 1, scale = 1, y = 0.2 }) => () => {
  const s = plain(bg); const ps = []; for (let i = 0; i < n; i++) { const p = PROPS[kind](); p.scale.multiplyScalar(scale); put(s, p, (i - (n - 1) / 2) * 1.3, y, 0); ps.push(p); } const ls = caps(s, cs, 2.0); const c = cam(36);
  return { scene: s, camera: c, update(t) { ps.forEach((p, i) => { p.userData.spin ? p.userData.spin(t + i) : (p.rotation.y = t * 0.6 + i); p.scale.setScalar(scale * (PROPS[kind] && 1) * pop(t, 0.05 + i * 0.25)); }); capUpd(ls, t); look(c, [0, 0.4, 7.4 - t * 0.2], [0, 0.3, 0], 1); } };
};
// split versus card
export const vs = ({ a, b, la, lb, ca = RED, cb = BLUE, caps: cs = [] }) => () => {
  const s = plain('#08070c'); put(s, B(4, 9, 0.1, ca), -2.05, 3, -2.2).material.emissiveIntensity = 0; put(s, B(4, 9, 0.1, cb), 2.05, 3, -2.2); put(s, B(40, 0.1, 40, '#16141c'), 0, -0.05, 0);
  const A = char(s, a, -0.9, 0, 0.35, 'angry'), Bc = char(s, b, 0.9, 0, -0.35, 'angry'); const l = caps(s, [[la, { x: -0.9, y: 4.15, w: 1.6, bg: ca, at: 0.2 }], [lb, { x: 0.9, y: 4.15, w: 1.6, bg: cb, at: 0.5 }], ['VS', { y: 2.9, w: 0.9, fg: GOLD, at: 0.9 }], ...cs.map((x, i) => [x, { y: 4.8 - (i ? 0 : 0) + (i ? -0.0 : 0), at: 1.3 + i * 0.6 }])]); const c = cam(38);
  return { scene: s, camera: c, update(t) { capUpd(l, t); look(c, [0, 2.4, 9.6 - t * 0.2], [0, 2.3, 0], 1); } };
};
export function build(L, DURATION) { return L.map(([a, f], i) => [a, i + 1 < L.length ? L[i + 1][0] : DURATION, f]); }
