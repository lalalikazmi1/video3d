// Brain rot scene kit: reusable sets, effects and captions for absurd episodes.
import * as THREE from 'three';
import { label } from '../kit.js';
import * as C from './cast.js';

export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const pop = (t, at = 0, d = 0.16) => { const x = Math.min(1, Math.max(0, (t - at) / d)); return x < 1 ? x * (1 + 0.6 * Math.sin(x * Math.PI)) : 1; };
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.85, ...o });
export const mesh = (geo, c, o) => { const m = new THREE.Mesh(geo, M(c, o)); m.castShadow = m.receiveShadow = true; return m; };
export const put = (p, m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); p.add(m); return m; };
export const box = (w, h, d, c, o) => mesh(new THREE.BoxGeometry(w, h, d), c, o);
export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const CHAR = { toast: C.sirToastalot, gerald: C.gerald, boss: C.spaghettiBoss, fridge: C.lilFridge, mike: C.mikeRowave };

export function caption(text, o = {}) {
  return label(text, { w: o.w || 3.2, h: o.h || 0.7, bg: o.bg || '#000000', fg: o.fg || '#ffffff', glow: o.glow ?? 0.4, font: o.font || 'bold 160px Impact, Arial Black, Arial' });
}
export function scene(bg = '#87cefa', hemi = 1.0, key = 1.1) {
  const s = new THREE.Scene(); s.background = new THREE.Color(bg);
  s.add(new THREE.HemisphereLight('#ffffff', '#554466', hemi));
  const d = new THREE.DirectionalLight('#fff4e0', key); d.position.set(4, 9, 6); d.castShadow = true; d.shadow.mapSize.set(1024, 1024);
  Object.assign(d.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); s.add(d); s.userData.key = d; return s;
}
export function camera(fov = 45) { const c = new THREE.PerspectiveCamera(fov, globalThis.ASPECT || 16 / 9, 0.1, 400); return c; }
// camera aim with optional shake + punch zoom
export function aim(c, pos, tgt, t = 0, shake = 0, punch = 0) {
  const sx = shake * (Math.sin(t * 53) + Math.sin(t * 31)) * 0.5, sy = shake * (Math.cos(t * 47) + Math.sin(t * 29)) * 0.5;
  c.position.set(pos[0] + sx, pos[1] + sy, pos[2]); c.lookAt(tgt[0] + sx * 0.5, tgt[1] + sy * 0.5, tgt[2]);
  c.fov = (c.userData.fov0 ??= c.fov) * (1 - punch * 0.25); c.updateProjectionMatrix();
}
export const punchAt = (t, at, d = 0.35) => (t >= at && t < at + d ? 1 - (t - at) / d : 0);

// ---- sets ----
export function grass(s, col = '#5ad05a', size = 60) { const g = mesh(new THREE.CircleGeometry(size, 32), col); g.rotation.x = -Math.PI / 2; s.add(g); return g; }
export function sunBall(r = 1.4) { const g = new THREE.Group(); put(g, mesh(new THREE.IcosahedronGeometry(r, 1), '#ffd23a', { emissive: '#ffb000', emissiveIntensity: 1.2 })); const face = new THREE.Group(); g.add(face); put(face, C.googly(face, -r * 0.3, r * 0.15, r * 0.88, r * 0.18)); put(face, C.googly(face, r * 0.3, r * 0.15, r * 0.88, r * 0.18)); return g; }
export function earth(r = 3) { const g = new THREE.Group(); put(g, mesh(new THREE.IcosahedronGeometry(r, 2), '#2a7ae0')); for (let i = 0; i < 14; i++) { const l = mesh(new THREE.IcosahedronGeometry(r * (0.18 + rnd(i) * 0.2), 0), '#3ac05a'); const th = rnd(i + 3) * Math.PI * 2, ph = Math.acos(2 * rnd(i + 7) - 1); l.position.setFromSphericalCoords(r * 0.93, ph, th); g.add(l); } return g; }
export function stars(s, n = 200) { const geo = new THREE.BufferGeometry(); const p = []; for (let i = 0; i < n; i++) { p.push((rnd(i) - 0.5) * 200, (rnd(i + 1) - 0.3) * 120, -60 - rnd(i + 2) * 60); } geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#ffffff', size: 0.6 })); s.add(pts); return pts; }
export function house(col = '#f2a0c0', roof = '#c83a5a') { const g = new THREE.Group(); put(g, box(1.6, 1.4, 1.4, col), 0, 0.7, 0); const r = mesh(new THREE.ConeGeometry(1.3, 0.9, 4), roof); r.rotation.y = Math.PI / 4; put(g, r, 0, 1.85, 0); const w = put(g, box(0.4, 0.4, 0.05, '#ffe28a', { emissive: '#ffd040', emissiveIntensity: 0 }), -0.4, 0.8, 0.71); g.userData.win = w; return g; }
export function streetlight() { const g = new THREE.Group(); put(g, box(0.1, 2.6, 0.1, '#3a3a40'), 0, 1.3, 0); const bulb = put(g, mesh(new THREE.IcosahedronGeometry(0.18, 0), '#fff2b0', { emissive: '#ffd060', emissiveIntensity: 0 }), 0, 2.7, 0); g.userData.bulb = bulb; return g; }
export function cow() { const g = new THREE.Group(); put(g, box(1.2, 0.7, 0.6, '#ffffff'), 0, 0.85, 0); for (const [x, z] of [[-0.4, -0.2], [0.4, -0.2], [-0.4, 0.2], [0.4, 0.2]]) put(g, box(0.15, 0.5, 0.15, '#ffffff'), x, 0.25, z); put(g, box(0.4, 0.3, 0.08, '#111'), 0.1, 1.0, 0.31); const head = new THREE.Group(); put(g, head, 0.75, 1.05, 0); put(head, box(0.45, 0.4, 0.45, '#ffffff')); put(head, box(0.3, 0.18, 0.3, '#f4a0b0'), 0.2, -0.12, 0); const e = [C.googly(head, 0.12, 0.1, 0.2, 0.1), C.googly(head, 0.12, 0.1, -0.2, 0.1)]; e.forEach((x) => x.rotation.y = Math.PI / 2); const mouth = put(head, box(0.05, 0.05, 0.2, '#3a1010'), 0.36, -0.15, 0); g.userData = { head, mouth }; return g; }
export function lake(col = '#ff5ab8') { const g = new THREE.Group(); const w = put(g, mesh(new THREE.CylinderGeometry(4, 4, 0.2, 20), col, { emissive: col, emissiveIntensity: 0.25, roughness: 0.2 }), 0, 0.05, 0); const bub = []; for (let i = 0; i < 40; i++) { const b = put(g, mesh(new THREE.IcosahedronGeometry(0.06 + rnd(i) * 0.08, 0), '#ffffff', { transparent: true, opacity: 0.8 }), (rnd(i) - 0.5) * 7, 0, (rnd(i + 9) - 0.5) * 7); bub.push(b); } g.userData = { water: w, bubbles: bub, animate(t) { bub.forEach((b, i) => { b.position.y = ((t * (0.6 + rnd(i) * 0.6) + rnd(i + 4)) % 1) * 1.4; }); } }; return g; }
export function moonSurface(s) { const g = mesh(new THREE.CircleGeometry(50, 32), '#b8b8c4'); g.rotation.x = -Math.PI / 2; s.add(g); for (let i = 0; i < 12; i++) { const c = mesh(new THREE.CylinderGeometry(0.6 + rnd(i), 0.9 + rnd(i), 0.2, 10), '#9a9aa8'); put(s, c, (rnd(i) - 0.5) * 30, 0.02, -rnd(i + 2) * 20); } }
export function bank() { const g = new THREE.Group(); put(g, box(5, 0.4, 3, '#e8e2d4'), 0, 0.2, 0); for (let i = 0; i < 5; i++) put(g, mesh(new THREE.CylinderGeometry(0.2, 0.2, 2.6, 8), '#f4f0e6'), -2 + i, 1.7, 1.2); put(g, box(5, 0.4, 3, '#e8e2d4'), 0, 3.2, 0); const roof = mesh(new THREE.ConeGeometry(3.4, 1.0, 4), '#e8e2d4'); roof.rotation.y = Math.PI / 4; roof.scale.z = 0.6; put(g, roof, 0, 3.9, 0); put(g, box(4.6, 2.6, 2.6, '#d6cbb5'), 0, 1.7, -0.1); put(g, caption('BANK OF THE MOON', { w: 3.4, h: 0.4, bg: '#2a2a3a', fg: '#ffd23a' }), 0, 3.2, 1.55); return g; }
export function ocean(s) { const g = mesh(new THREE.PlaneGeometry(200, 200, 40, 40), '#2a8ae0', { roughness: 0.3 }); g.rotation.x = -Math.PI / 2; s.add(g); const pos = g.geometry.attributes.position; g.userData.animate = (t) => { for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), y = pos.getY(i); pos.setZ(i, Math.sin(x * 0.5 + t * 2) * 0.15 + Math.cos(y * 0.4 + t * 1.6) * 0.15); } pos.needsUpdate = true; g.geometry.computeVertexNormals(); }; return g; }
export function toastSlice() { const g = new THREE.Group(); put(g, box(0.5, 0.55, 0.12, '#d69a4a')); put(g, box(0.42, 0.47, 0.13, '#f4d090')); return g; }
// burst rays background for hero intros
export function rays(s, a = '#ffd23a', b = '#ff7a2a', n = 16) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const r = mesh(new THREE.CylinderGeometry(0.01, 4.2, 40, 3, 1, true), i % 2 ? a : b, { emissive: i % 2 ? a : b, emissiveIntensity: 0.6, side: THREE.DoubleSide }); r.rotation.z = (i / n) * Math.PI * 2; r.position.set(-Math.sin(r.rotation.z) * 20, Math.cos(r.rotation.z) * 20, 0); g.add(r); } g.position.z = -12; s.add(g); g.userData.animate = (t) => (g.rotation.z = t * 0.4); return g; }
// floating emoji-like props in a void (meme filler)
export function confetti(s, n = 60, cols = ['#ff3a8a', '#ffd23a', '#3ad0ff', '#7aff5a']) { const g = new THREE.Group(); const ps = []; for (let i = 0; i < n; i++) { const p = put(g, box(0.15, 0.15, 0.02, cols[i % cols.length], { emissive: cols[i % cols.length], emissiveIntensity: 0.5 }), (rnd(i) - 0.5) * 16, rnd(i + 1) * 10, (rnd(i + 2) - 0.5) * 6); ps.push(p); } s.add(g); g.userData.animate = (t) => ps.forEach((p, i) => { p.position.y = 9 - ((t * (1 + rnd(i)) + rnd(i + 5) * 9) % 10); p.rotation.set(t * 3 + i, t * 2 + i, 0); }); return g; }
