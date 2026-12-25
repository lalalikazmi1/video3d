// Brain Rot Ep.1 "GERALD ATE THE SUN" — 16:9 long-form. Shots are [start, builder]; each ends where the next starts.
import * as THREE from 'three';
import * as K from '../../brainrot/kit.js';
import { googly } from '../../brainrot/cast.js';
const { CHAR, caption, pop, ease, put, box, mesh, rnd, aim, punchAt } = K;

export const DURATION = 246.2;
const AS = Math.min(1, (globalThis.ASPECT || 1.78) / 1.78 * 1.75);
const BLUE = '#6ac8ff', PINK = '#ff5ab8', YEL = '#ffd23a', NIGHT = '#0a0a24';

// ---------- templates ----------
function addCap(s, text, o = {}) { if (!text) return null; const c = caption(text, { w: o.w || 4.2, h: o.h || 0.8, bg: o.bg || '#000', fg: o.fg || '#fff' }); c.traverse((m) => { if (m.material) { m.material.depthTest = false; m.material.depthWrite = false; } m.renderOrder = 999; }); s.add(c); c.userData.at = o.at ?? 0.05; c.userData.y = o.y ?? 3.6; return c; }
function capUpd(c, t, cam) { if (!c) return; c.scale.setScalar(pop(t, c.userData.at) * AS); const d = new THREE.Vector3(); cam.getWorldDirection(d); c.position.copy(cam.position).addScaledVector(d, 7); c.position.y += c.userData.y - 2.2; c.quaternion.copy(cam.quaternion); }
function setFor(s, kind) {
  if (kind === 'grass') { K.grass(s); }
  else if (kind === 'night') { s.background = new THREE.Color(NIGHT); K.grass(s, '#1a3a2a'); K.stars(s); }
  else if (kind === 'moon') { s.background = new THREE.Color('#05050f'); K.moonSurface(s); K.stars(s); const e = K.earth(4); put(s, e, -14, 9, -40); }
  else if (kind === 'rays') { K.rays(s); const f = mesh(new THREE.CircleGeometry(3, 20), '#ffffff'); f.rotation.x = -Math.PI / 2; s.add(f); }
  else if (kind === 'void') { const f = mesh(new THREE.CircleGeometry(30, 20), '#ffffff', { transparent: true, opacity: 0 }); f.rotation.x = -Math.PI / 2; s.add(f); }
  else if (kind === 'ocean') { s.userData.ocean = K.ocean(s); }
}
// a character hero shot. o: { set, bg, cap, capFg, capBg, scale, from, to, tgtY, spin, shake, punch:[t..], extra(s,c) }
const CH = (key, o = {}) => () => {
  const s = K.scene(o.bg || BLUE, o.set === 'night' || o.set === 'moon' ? 0.55 : 1.0); setFor(s, o.set || 'grass');
  const c = CHAR[key](); s.add(c); c.scale.setScalar(o.scale || 1); c.rotation.y = o.ry || 0;
  const ex = o.extra ? o.extra(s, c) : null; const cap = addCap(s, o.cap, { fg: o.capFg, bg: o.capBg, y: o.capY });
  const cam = K.camera(o.fov || 40); const from = o.from || [0, 2.2, 6.5], to = o.to || [0, 1.9, 5.0], ty = o.tgtY ?? 1.2 * (o.scale || 1);
  return { scene: s, camera: cam, update(t) { c.userData.animate(t); if (o.spin) c.rotation.y = t * o.spin; if (s.userData.ocean) s.userData.ocean.userData.animate(t); s.children.forEach((ch) => ch.userData.animate && ch !== c && ch.userData.animate(t));
    const k = ease(t / (o.dur || 2.5)); const p = [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k, from[2] + (to[2] - from[2]) * k];
    const pu = (o.punch || []).reduce((m, a) => Math.max(m, punchAt(t, a)), 0); aim(cam, p, [0, ty, 0], t, o.shake || 0, pu); if (ex && ex.update) ex.update(t, cam); capUpd(cap, t, cam); } };
};
// big meme text card
const TXT = (lines, o = {}) => () => {
  const s = K.scene(o.bg || PINK); if (o.rays !== false) K.rays(s, o.a || YEL, o.b || '#ff7a2a'); if (o.confetti) K.confetti(s);
  const caps = lines.map((l, i) => { const c = caption(l, { w: o.w || 6, h: o.h || 1.2, bg: o.capBg || '#000', fg: i === lines.length - 1 ? (o.fg || YEL) : '#fff' }); put(s, c, 0, (lines.length - 1) * 0.75 - i * 1.5, 0); return c; });
  const cam = K.camera(40); return { scene: s, camera: cam, update(t) { s.children.forEach((ch) => ch.userData.animate && ch.userData.animate(t)); caps.forEach((c, i) => { c.scale.setScalar(pop(t, 0.05 + i * (o.gap ?? 0.35)) * AS); c.rotation.z = Math.sin(t * 6 + i) * 0.03; }); aim(cam, [0, 0, 9 - t * 0.4], [0, 0, 0], t, o.shake || 0, punchAt(t, 0.05)); } };
};
// tiny town for scale shots
function town(s, n = 9, dark = false) { const hs = [], ls = []; for (let i = 0; i < n; i++) { const h = K.house(['#f2a0c0', '#a0d8f2', '#f2e0a0', '#c0f2a0'][i % 4]); put(s, h, -12 + i * 3, 0, 2 + (i % 2) * 1.5); hs.push(h); const l = K.streetlight(); put(s, l, -10.5 + i * 3, 0, 4.4); ls.push(l); } const set = (night) => { hs.forEach((h) => h.userData.win.material.emissiveIntensity = night ? 1.2 : 0); ls.forEach((l) => l.userData.bulb.material.emissiveIntensity = night ? 2 : 0); }; set(dark); return set; }
// giant Gerald over a town. o: { g0, g1 (scale range), dark, sunIn, coo:[t], cap, look }
const GIANT = (o = {}) => () => {
  const s = K.scene(o.dark ? NIGHT : BLUE, o.dark ? 0.35 : 1.0, o.dark ? 0.25 : 1.1); K.grass(s, o.dark ? '#1a3a2a' : '#5ad05a'); if (o.dark) K.stars(s);
  const setNight = town(s, 9, o.dark); const g = CHAR.gerald(); put(s, g, 0, 0, -14); g.rotation.y = 0;
  let glow = null; if (o.sunIn) { glow = new THREE.PointLight('#ffb000', 0, 60, 1.2); glow.position.set(0, 12, -6); s.add(glow); const sb = K.sunBall(3); put(g.userData.body, sb, 0, 0, 0); sb.scale.setScalar(0.25); g.userData.body.children[0].material = g.userData.body.children[0].material.clone(); g.userData.body.children[0].material.emissive = new THREE.Color('#ff8a00'); }
  const cap = addCap(s, o.cap, { fg: o.capFg, y: o.capY ?? 3.9 }); const cam = K.camera(50);
  return { scene: s, camera: cam, update(t) { g.userData.animate(t); const sc = (o.g0 ?? 6) + ((o.g1 ?? 6) - (o.g0 ?? 6)) * ease(t / (o.dur || 3)); g.scale.setScalar(sc);
    let day = !o.dark; if (o.coo) for (const a of o.coo) if (t >= a && t < a + 1) day = true; s.background.set(o.dark && !day ? NIGHT : BLUE); setNight(!day);
    if (glow) { glow.intensity = 300 + Math.sin(t * 4) * 120; const m = g.userData.body.children[0].material; m.emissiveIntensity = 0.5 + 0.3 * Math.sin(t * 4); }
    aim(cam, o.cam || [0, 2, 14], o.tgt || [0, 6 + sc * 0.8, -14], t, o.shake || 0, punchAt(t, o.punch ?? -9)); capUpd(cap, t, cam); } };
};
// Earth in space with the sun; o: { eat (Gerald gulps the sun at time), dark }
const SPACE = (o = {}) => () => {
  const s = K.scene('#04040c', 0.6); K.stars(s, 400); const e = K.earth(3); put(s, e, -3, 0, 0); const sun = K.sunBall(1.6); put(s, sun, 5, 1.5, -2); const sl = new THREE.PointLight('#ffe0a0', 200, 50); sun.add(sl);
  const g = CHAR.gerald(); g.scale.setScalar(o.gs || 2.2); put(s, g, -3, 2.4, 0.4); g.rotation.y = 0.9; g.visible = !!o.gerald;
  const cap = addCap(s, o.cap, { fg: o.capFg }); const cam = K.camera(45);
  return { scene: s, camera: cam, update(t) { e.rotation.y = t * 0.3; g.userData.animate(t); if (o.eat != null) { const k = ease((t - o.eat) / 0.5); sun.position.set(5 - k * 6.4, 1.5 + k * 2.8, -2 + k * 2.6); sun.scale.setScalar(1 - k * 0.95); g.userData.head.scale.setScalar(1 + Math.sin(Math.min(1, k) * Math.PI) * 0.6); if (k >= 1) { sun.visible = false; s.background.set('#000000'); } }
    aim(cam, [1, 1.5, 12 - t * 0.6], [0.5, 0.8, 0], t, o.shake || 0, punchAt(t, o.eat ?? -9)); capUpd(cap, t, cam); } };
};
// street at night: streetlights flick on in sequence + screaming cow
const STREET = (o = {}) => () => {
  const s = K.scene(o.dark === false ? BLUE : NIGHT, o.dark === false ? 1 : 0.35, o.dark === false ? 1.1 : 0.2); K.grass(s, o.dark === false ? '#5ad05a' : '#1a3a2a');
  put(s, box(40, 0.02, 3, '#3a3a44'), 0, 0.01, 2.5); const hs = [], ls = []; for (let i = 0; i < 8; i++) { const h = K.house(['#f2a0c0', '#a0d8f2', '#f2e0a0', '#c0f2a0'][i % 4]); put(s, h, -9 + i * 2.6, 0, -0.5); hs.push(h); const l = K.streetlight(); put(s, l, -8 + i * 2.6, 0, 4.3); ls.push(l); const pl = new THREE.PointLight('#ffd060', 0, 6); pl.position.set(-8 + i * 2.6, 2.6, 4.3); s.add(pl); l.userData.pl = pl; }
  let cw = null; if (o.cow) { cw = K.cow(); put(s, cw, 0.5, 0, 2.6); cw.rotation.y = -0.6; }
  const cap = addCap(s, o.cap, { fg: o.capFg }); const cam = K.camera(42);
  return { scene: s, camera: cam, update(t) { ls.forEach((l, i) => { const on = o.dark === false ? false : (o.seq ? t > 0.25 + i * 0.12 : true); l.userData.bulb.material.emissiveIntensity = on ? 2.5 : 0; l.userData.pl.intensity = on ? 8 : 0; }); hs.forEach((h) => h.userData.win.material.emissiveIntensity = o.dark === false ? 0 : 1.2);
    if (cw) { cw.userData.mouth.scale.set(1, 1 + Math.abs(Math.sin(t * 25)) * 5, 1 + Math.abs(Math.sin(t * 25)) * 2); cw.userData.head.rotation.z = 0.4 + Math.sin(t * 30) * 0.05; cw.position.y = Math.abs(Math.sin(t * 12)) * 0.05; }
    aim(cam, o.cam || (cw ? [2.6, 1.5, 6.8 - t * 0.3] : [0, 3, 12 - t * 0.6]), o.tgt || (cw ? [0.6, 1.1, 2.6] : [0, 1.5, 1]), t, o.shake || (cw ? 0.03 : 0)); capUpd(cap, t, cam); } };
};
// Moon bank with Spaghetti Boss; o: { dark, explode, meeting (boss clones), money }
const BANK = (o = {}) => () => {
  const s = K.scene('#05050f', o.dark ? 0.3 : 0.8, o.dark ? 0.15 : 1.0); K.moonSurface(s); K.stars(s); put(s, K.earth(4), -14, 9, -40);
  const b = K.bank(); put(s, b, 0, 0, -3); const bosses = []; const n = o.meeting ? 3 : 1; for (let i = 0; i < n; i++) { const bb = CHAR.boss(); put(s, bb, (i - (n - 1) / 2) * 1.8, 0, 1.2); bosses.push(bb); if (n > 1) bb.rotation.y = (i - 1) * -0.5; }
  const pan = []; if (o.solar) for (let i = 0; i < 6; i++) { const p = box(1.4, 0.06, 0.9, '#1a2a6a', { emissive: '#2a4ad0', emissiveIntensity: o.dark ? 0 : 0.5, metalness: 0.5 }); p.rotation.x = -0.5; put(s, p, -5 + (i % 3) * 1.6 + (i > 2 ? 8.4 : 0), 0.6, 0.5); pan.push(p); }
  const boom = []; if (o.explode != null) for (let i = 0; i < 30; i++) boom.push(put(s, box(0.3, 0.3, 0.3, ['#ff7a2a', '#ffd23a', '#ff3a3a'][i % 3], { emissive: '#ff7a2a', emissiveIntensity: 1 }), 0, 1.5, 1.2));
  const cap = addCap(s, o.cap, { fg: o.capFg }); const cam = K.camera(45);
  return { scene: s, camera: cam, update(t) { bosses.forEach((bb, i) => { bb.userData.animate(t + i); if (o.angry) bb.position.y = Math.abs(Math.sin(t * 14)) * 0.12; }); if (o.explode != null) { const k = Math.max(0, t - o.explode); boom.forEach((p, i) => { p.visible = k > 0; p.position.set(Math.sin(i * 2.3) * k * 5, 1.5 + Math.cos(i * 1.7) * k * 4 + k, 1.2 + Math.sin(i) * k * 3); p.rotation.set(k * 5 + i, k * 3, 0); }); bosses.forEach((bb) => bb.visible = k < 0.05); }
    aim(cam, o.cam || [0, 2.6, 9 - t * 0.5], o.tgt || [0, 1.7, 0], t, o.shake || (o.explode != null && t > o.explode ? 0.12 : 0), punchAt(t, o.explode ?? -9)); capUpd(cap, t, cam); } };
};
// fizzy lake; o: { fridge, ice (freeze at t), drink (gerald drinks) }
const LAKE = (o = {}) => () => {
  const s = K.scene(BLUE); K.grass(s); const lk = K.lake(); s.add(lk); const ice = put(s, mesh(new THREE.CylinderGeometry(4.02, 4.02, 0.26, 20), '#d8f4ff', { transparent: true, opacity: 0.85, emissive: '#bfe8ff', emissiveIntensity: 0.3 }), 0, 0.06, 0); ice.visible = false;
  let fr = null; if (o.fridge) { fr = CHAR.fridge(); put(s, fr, 0, 0, 4.6); fr.rotation.y = Math.PI; }
  let g = null; if (o.drink) { g = CHAR.gerald(); put(s, g, 0, 0, -9); g.scale.setScalar(7); }
  const flakes = []; if (o.ice != null) for (let i = 0; i < 40; i++) flakes.push(put(s, box(0.08, 0.08, 0.08, '#ffffff', { emissive: '#ffffff', emissiveIntensity: 1 }), 0, 1, 4));
  const cap = addCap(s, o.cap, { fg: o.capFg }); const cam = K.camera(45);
  return { scene: s, camera: cam, update(t) { lk.userData.animate(t); if (fr) fr.userData.animate(t); if (o.ice != null) { const k = Math.max(0, t - o.ice); ice.visible = k > 0.4; flakes.forEach((f, i) => { const q = (k * 1.5 + rnd(i)) % 1; f.visible = k > 0; f.position.set(Math.sin(i) * q * 4, 0.8 + Math.cos(i * 3) * 0.3, 4.4 - q * 4 + Math.cos(i) * q * 3); }); }
    if (g) { g.userData.animate(t); const k = ease(t / 1.6); lk.scale.set(1 - k * 0.98, 1, 1 - k * 0.98); g.userData.head.rotation.x = 0.5 * Math.sin(t * 10); }
    aim(cam, o.cam || (g ? [0, 5, 16] : [0, 4, 11 - t * 0.5]), o.tgt || (g ? [0, 6, -6] : [0, 0.5, 1]), t, o.shake || 0); capUpd(cap, t, cam); } };
};
// sandwich scientist
function sandwich() { const g = new THREE.Group(); put(g, box(1.4, 0.25, 1.4, '#f4d090'), 0, 0.15, 0); put(g, box(1.5, 0.1, 1.5, '#5ad05a'), 0, 0.32, 0); put(g, box(1.42, 0.12, 1.42, '#e83a3a'), 0, 0.42, 0); put(g, box(1.46, 0.1, 1.46, '#ffd23a'), 0, 0.52, 0); put(g, box(1.4, 0.25, 1.4, '#f4d090'), 0, 0.7, 0); const e = [googly(g, -0.3, 0.75, 0.72, 0.16), googly(g, 0.3, 0.75, 0.72, 0.16)]; put(g, box(0.5, 0.06, 0.05, '#3a1010'), 0, 0.45, 0.72); g.userData.animate = (t) => { e.forEach((x, i) => x.userData.pupil.position.x = Math.sin(t * 8 + i) * 0.05); g.rotation.y = Math.sin(t * 2) * 0.3; }; return g; }
const PROP = (make, o = {}) => () => { const s = K.scene(o.bg || BLUE); if (o.rays) K.rays(s); else K.grass(s); const p = make(); put(s, p, 0, o.y ?? 0, 0); p.scale.setScalar(o.scale || 1.5); const cap = addCap(s, o.cap, { fg: o.capFg }); const cam = K.camera(40);
  return { scene: s, camera: cam, update(t) { p.userData.animate && p.userData.animate(t); if (o.spin) p.rotation.y = t * o.spin; aim(cam, [0, 2.2, 6 - t * 0.3], [0, 0.9, 0], t, o.shake || 0, punchAt(t, 0.05)); capUpd(cap, t, cam); } }; };
function pizza() { const g = new THREE.Group(); const b = put(g, mesh(new THREE.CylinderGeometry(1, 1, 0.12, 12), '#f4c070')); for (let i = 0; i < 7; i++) put(g, mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 8), '#c8282a'), Math.sin(i * 2.4) * 0.55, 0.08, Math.cos(i * 2.4) * 0.55); g.rotation.x = 0.5; return g; }
function soup() { const g = new THREE.Group(); put(g, mesh(new THREE.CylinderGeometry(1, 0.7, 0.6, 14), '#f4f0e6'), 0, 0.3, 0); put(g, mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.05, 14), '#e8603a', { emissive: '#e8603a', emissiveIntensity: 0.2 }), 0, 0.56, 0); return g; }
// Mike vs Toastalot vs Gerald fight. o: { toast (launch time), short (short-circuit time), roll }
const FIGHT = (o = {}) => () => {
  const s = K.scene(o.night ? '#1a1a4a' : '#ff9a5a', o.night ? 0.95 : 1, 1.0); if (o.night) { const ml = new THREE.PointLight('#c87aff', 30, 12); ml.position.set(3, 3, 3); s.add(ml); } K.grass(s, o.night ? '#1a3a2a' : '#7ae05a'); const m = CHAR.mike(); put(s, m, 3, 0, 0); m.rotation.y = -Math.PI / 2;
  const tt = CHAR.toast(); put(s, tt, -0.2, 0, 0.3); tt.rotation.y = Math.PI / 2; tt.visible = o.toast != null || !!o.toaster;
  const g = CHAR.gerald(); put(s, g, -9, 0, -6); g.scale.setScalar(5); g.rotation.y = 0.6;
  const sl = [toastSlice(), toastSlice()]; sl.forEach((x) => { s.add(x); x.visible = false; }); const more = []; for (let i = 0; i < 24; i++) { const x = toastSlice(); s.add(x); x.visible = false; more.push(x); }
  const sparks = []; for (let i = 0; i < 20; i++) sparks.push(put(s, box(0.06, 0.06, 0.06, '#7af4ff', { emissive: '#7af4ff', emissiveIntensity: 2 }), 3, 1, 0));
  const cap = addCap(s, o.cap, { fg: o.capFg }); const cam = K.camera(45);
  return { scene: s, camera: cam, update(t) { m.userData.animate(t); tt.userData.animate(t); g.userData.animate(t); if (o.roll) m.position.x = 5 - ease(t / 2) * 2;
    if (o.toast != null) { const k = Math.max(0, t - o.toast); sl.forEach((x, i) => { x.visible = k > 0 && k < 0.6; x.position.set(-0.2 + k * 5.5, 1.8 + Math.sin(k * 5) * 0.8 + i * 0.3, 0.3 - i * 0.4); x.rotation.z = k * 12; }); }
    if (o.more != null) { const k = Math.max(0, t - o.more); more.forEach((x, i) => { x.visible = k > 0; x.position.set(3 + Math.sin(i * 2.1) * k * 3, 1 + Math.abs(Math.cos(i * 1.3)) * k * 3, Math.sin(i) * k * 2); x.rotation.set(k * 6 + i, k * 4, 0); }); }
    if (o.short != null) { const k = Math.max(0, t - o.short); sparks.forEach((p, i) => { p.visible = k > 0; const q = (k * 2 + rnd(i)) % 1; p.position.set(3 + Math.sin(i * 7) * q * 1.5, 1 + q * 1.5, Math.cos(i * 5) * q * 1.5); }); if (k > 0) { m.rotation.z = Math.sin(t * 40) * 0.08; m.userData.win.material.emissiveIntensity = Math.random() > 0.5 ? 2 : 0; } if (k > 1.6) { m.rotation.z = -1.4; m.position.y = 0.6; } }
    aim(cam, o.cam || [0.8, 2.4, 9 - t * 0.4], o.tgt || [1.2, 1.2, 0], t, o.shake || 0, punchAt(t, o.toast ?? o.short ?? -9)); capUpd(cap, t, cam); } };
};
const toastSlice = K.toastSlice;
// burp: Gerald fires the sun into the sky, it bounces
const BURP = (o = {}) => () => {
  const s = K.scene(o.sky ? BLUE : NIGHT, o.sky ? 1 : 0.4); K.grass(s, o.sky ? '#5ad05a' : '#1a3a2a'); const g = CHAR.gerald(); put(s, g, 0, 0, -4); g.scale.setScalar(4); const sun = K.sunBall(1.2); put(s, sun, 0, 5, -1); sun.visible = false; const pl = new THREE.PointLight('#ffb000', 0, 40); sun.add(pl);
  const rings = []; for (let i = 0; i < 4; i++) { const r = put(s, mesh(new THREE.TorusGeometry(1, 0.08, 4, 20), '#ffffff', { emissive: '#ffe080', emissiveIntensity: 1, transparent: true }), 0, 5.6, -1.5); rings.push(r); }
  const cap = addCap(s, o.cap, { fg: o.capFg, y: 4.2 }); const cam = K.camera(50);
  return { scene: s, camera: cam, update(t) { g.userData.animate(t); const glow = Math.min(1, t / (o.glowUp || 1.5)); g.userData.body.children[0].material.emissive = new THREE.Color('#ff8a00'); g.userData.body.children[0].material.emissiveIntensity = o.launch != null ? (t < o.launch ? glow * (0.6 + 0.4 * Math.sin(t * 30)) : 0) : glow * (0.5 + 0.4 * Math.sin(t * 8));
    if (o.launch != null) { const k = Math.max(0, t - o.launch); sun.visible = k > 0; pl.intensity = 400; sun.position.set(0, 5.6 + k * 9, -1.5 - k * 4); rings.forEach((r, i) => { const q = Math.max(0, k * 3 - i * 0.3); r.scale.setScalar(1 + q * 3); r.material.opacity = Math.max(0, 1 - q / 2); }); if (k > 0.05) s.background.set(BLUE); g.userData.head.rotation.x = -0.6 * Math.min(1, k * 4); }
    aim(cam, [0, 4, 12], [0, 5 + (o.launch != null ? Math.min(6, Math.max(0, t - o.launch) * 4) : 0), -2], t, o.shake ?? (t < (o.launch ?? 99) ? 0.04 + glow * 0.08 : 0.2), punchAt(t, o.launch ?? -9)); capUpd(cap, t, cam); } };
};
// ocean run: Toastalot sprinting across the sea
const RUN = (o = {}) => () => { const s = K.scene('#7ad0ff'); s.userData.ocean = K.ocean(s); const tt = CHAR.toast(); s.add(tt); tt.rotation.y = Math.PI / 2; const sp = []; for (let i = 0; i < 16; i++) sp.push(put(s, box(0.12, 0.12, 0.12, '#ffffff'), 0, 0, 0)); const cap = addCap(s, o.cap, { fg: o.capFg }); const cam = K.camera(45);
  return { scene: s, camera: cam, update(t) { s.userData.ocean.userData.animate(t); tt.userData.animate(t * 2.2); tt.position.set(t * 6 - 6, 0.2 + Math.abs(Math.sin(t * 14)) * 0.15, 0); sp.forEach((p, i) => { const q = (t * 3 + i / 16) % 1; p.position.set(tt.position.x - q * 3, 0.3 + Math.sin(q * Math.PI) * 0.8, (i % 2 ? 1 : -1) * q); }); aim(cam, [tt.position.x - 2, 1.6, 6], [tt.position.x, 1, 0], t, 0.04); capUpd(cap, t, cam); } }; };
// crowd clapping for Lil Fridge's speech
const SPEECH = (o = {}) => () => { const s = K.scene(BLUE); K.grass(s); K.confetti(s, 90); const st = put(s, box(2.4, 0.8, 1.6, '#c8282a'), 0, 0.4, 0); const fr = CHAR.fridge(); put(s, fr, 0, 0.8, 0); const crowd = ['toast', 'boss', 'mike'].map((k, i) => { const c = CHAR[k](); put(s, c, -3 + i * 3, 0, 4); c.rotation.y = Math.PI; return c; }); const g = CHAR.gerald(); g.scale.setScalar(2); put(s, g, 4.5, 0, -2); g.rotation.y = -0.6;
  const cap = addCap(s, o.cap, { fg: o.capFg }); const cam = K.camera(45);
  return { scene: s, camera: cam, update(t) { s.children.forEach((ch) => ch.userData.animate && ch.userData.animate(t)); crowd.forEach((c, i) => c.position.y = Math.abs(Math.sin(t * 9 + i)) * 0.25); aim(cam, [0, 2.8, 9 - t * 0.4], [0, 1.6, 0], t, o.shake ?? 0.04); capUpd(cap, t, cam); } }; };

// ---------- the episode ----------
const L = [
  // HOOK
  [0.0, SPACE({ eat: 1.6, cap: '9:14 AM', capFg: YEL })],
  [3.78, GIANT({ dark: true, sunIn: true, g0: 6, g1: 7, cap: '40% SUN', capFg: YEL, shake: 0.12, punch: 0.05 })],
  [6.1, TXT(['HI. WELCOME.'], { bg: BLUE })],
  [8.04, TXT(['NOTHING IS OKAY'], { bg: '#ff3a3a', shake: 0.08 })],
  [9.3, CH('gerald', { set: 'rays', bg: YEL, cap: 'LET ME EXPLAIN', from: [0, 2, 7], to: [0, 1.6, 4.5] })],
  [10.68, CH('gerald', { cap: 'THIS IS GERALD', from: [2, 1.6, 5], to: [0, 1.4, 3.8], punch: [0.05] })],
  [11.76, CH('gerald', { set: 'rays', bg: PINK, cap: 'PIGEON', spin: 1.5 })],
  [13.36, CH('gerald', { cap: '+1 PIXEL PER BLINK 👁', capFg: YEL, extra: (s, c) => ({ update: (t) => c.scale.setScalar(1 + Math.floor(t * 3) * 0.08) }) })],
  [16.7, TXT(['8,000,000,000 PEOPLE', 'BLINKED'], { bg: '#7a3aff' })],
  [18.6, TXT(['AT THE', 'SAME TIME'], { bg: '#ff3a3a', shake: 0.1 })],
  [20.52, GIANT({ g0: 1, g1: 4, cap: 'ENORMOUS', shake: 0.05, tgt: [0, 3, -14] })],
  [24.14, GIANT({ g0: 4, g1: 9, cap: 'MOUNTAIN SIZE', shake: 0.08 })],
  [25.96, GIANT({ g0: 9, g1: 14, cap: 'COUNTRY SIZE', shake: 0.1, cam: [0, 3, 20] })],
  [27.98, TXT(['AUSTRALIA:', '"uh oh"'], { bg: '#ff9a2a' })],
  [30.16, GIANT({ g0: 14, g1: 14, cam: [6, 1, 12], tgt: [0, 22, -14], cap: 'GERALD LOOKED UP' })],
  [32.52, SPACE({ cap: 'A BIG ROUND YELLOW CRUMB', capFg: YEL })],
  [35.46, TXT(['IT WAS', 'THE SUN'], { bg: '#000', a: '#2a2a2a', b: '#111' })],
  [36.86, SPACE({ eat: 0.05, gerald: true, cap: 'GULP.', shake: 0.15 })],
  // DARKNESS
  [37.88, STREET({ seq: false, cap: 'THE WHOLE PLANET WENT DARK', cam: [0, 6, 16], tgt: [0, 1, 0] })],
  [39.88, STREET({ seq: true, cap: 'EVERY STREETLIGHT. AT ONCE.', capFg: YEL })],
  [42.7, STREET({ cow: true, cap: 'COW IN OHIO', capFg: YEL })],
  [44.2, STREET({ cow: true, cap: 'SCREAMING: 11 MINUTES', capFg: '#ff5a5a', cam: [1.4, 1.3, 4.6], shake: 0.06 })],
  [45.68, GIANT({ dark: true, sunIn: true, g0: 8, g1: 8, cap: 'AND GERALD?' })],
  [46.52, GIANT({ dark: true, sunIn: true, g0: 8, g1: 8.5, cap: 'GLOWING', capFg: YEL, cam: [0, 8, 26] })],
  [49.26, CH('gerald', { set: 'void', bg: '#3a0a5a', cap: 'LAVA LAMP WITH FEATHERS', extra: (s, c) => { const m = c.userData.body.children[0].material; m.emissive = new THREE.Color('#ff3ab8'); return { update: (t) => { m.emissiveIntensity = 0.5 + 0.5 * Math.sin(t * 5); m.emissive.setHSL((t * 0.3) % 1, 1, 0.5); } }; } })],
  [51.06, GIANT({ dark: true, sunIn: true, g0: 8, g1: 8, coo: [0.8], cap: '"coo"', capFg: YEL, cam: [0, 3, 22] })],
  [53.74, TXT(['DAYTIME', 'FOR 1 SECOND'], { bg: BLUE })],
  [55.64, TXT(['SCIENTISTS', 'ARE BAFFLED'], { bg: '#3a3a5a' })],
  [58.0, PROP(sandwich, { rays: true, bg: '#ffd23a', cap: 'EX-SCIENTIST (NOW A SANDWICH)' })],
  // MOON BANK
  [61.02, BANK({ dark: true, cap: 'MEANWHILE... ON THE MOON', cam: [0, 6, 18], tgt: [0, 2, -3] })],
  [63.3, BANK({ dark: true, angry: true, cap: 'NOT HAPPY', capFg: '#ff5a5a', cam: [0, 2.4, 4.5], tgt: [0, 2, 1.2] })],
  [65.32, BANK({ cap: 'BANK OF THE MOON', capFg: YEL })],
  [67.38, CH('boss', { set: 'rays', bg: '#ff9a2a', cap: 'BOWL OF SPAGHETTI', tgtY: 1.6, from: [0, 2.6, 6.5], to: [0, 2.2, 5] })],
  [68.96, CH('boss', { set: 'moon', cap: 'WEARING A SUIT', tgtY: 1.3, from: [0, 1, 4], to: [0, 1.6, 5.5] })],
  [70.32, TXT(['NOBODY ASKS', 'QUESTIONS'], { bg: '#2a2a3a' })],
  [71.86, BANK({ solar: true, cap: 'RUNS ON SOLAR POWER', capFg: YEL, cam: [0, 5, 13] })],
  [74.38, TXT(['NO SUN'], { bg: '#000', a: '#222', b: '#111' })],
  [75.6, TXT(['NO POWER'], { bg: '#3a3a5a' })],
  [76.9, TXT(['NO MONEY 💸'], { bg: '#2a8a3a' })],
  [78.2, TXT(['NO MEATBALLS'], { bg: '#ff3a3a', shake: 0.12 })],
  [79.86, BANK({ dark: true, cap: 'EMERGENCY MEETING', capFg: '#ff5a5a', shake: 0.04 })],
  [81.98, BANK({ dark: true, meeting: true, cap: 'WITH HIMSELF', cam: [0, 2.8, 6.5] })],
  [82.98, BANK({ dark: true, meeting: true, cap: 'VOTE: NO ❌', cam: [-1, 2.4, 5.5] })],
  [84.16, BANK({ dark: true, meeting: true, cap: 'VOTE: YES ✅', cam: [1, 2.4, 5.5] })],
  [84.86, BANK({ dark: true, meeting: true, explode: 0.6, cap: 'MEETING EXPLODED', capFg: '#ff7a2a', cam: [0, 2.8, 7] })],
  // LIL FRIDGE
  [87.54, STREET({ cap: 'MEANWHILE ON EARTH...', cam: [0, 5, 14] })],
  [90.12, CH('fridge', { set: 'night', bg: NIGHT, cap: 'SOMEONE SMALL', from: [0, 3, 8], to: [0, 2, 6], tgtY: 0.6 })],
  [91.38, CH('fridge', { set: 'night', bg: NIGHT, cap: 'SOMEONE COLD 🥶', from: [-2, 1, 3.5], to: [-1, 1, 3], tgtY: 0.8 })],
  [92.44, CH('fridge', { set: 'night', bg: NIGHT, cap: 'SOMEONE LOUD', capFg: '#ff5a5a', from: [0, 1, 3], to: [0, 0.9, 2.2], tgtY: 0.9, shake: 0.06 })],
  [94.38, CH('fridge', { set: 'rays', bg: '#ff3a3a', cap: 'LIL FRIDGE!!!', capFg: YEL, from: [0, 1.6, 6], to: [0, 1.2, 3.6], tgtY: 0.8, shake: 0.1, punch: [0.05] })],
  [95.48, CH('fridge', { cap: 'TINY FRIDGE. CAPE.', tgtY: 0.8, from: [3, 1.5, 4], to: [1, 1.2, 3.4] })],
  [97.94, CH('fridge', { set: 'rays', bg: YEL, cap: 'THE HERO', tgtY: 0.8, spin: 2 })],
  [99.18, TXT(['NOBODY VOTED', 'FOR THIS'], { bg: '#5a5a7a' })],
  [100.56, TXT(['IT JUST', 'HAPPENED'], { bg: '#7a3aff' })],
  [101.74, CH('fridge', { set: 'night', bg: NIGHT, cap: '"I WILL GET THE SUN BACK!"', capFg: YEL, from: [0, 0.8, 2.6], to: [0, 0.9, 2.0], tgtY: 0.9, shake: 0.12 })],
  [103.66, CH('fridge', { cap: 'ONE IDEA 💡', tgtY: 0.8 })],
  [105.6, TXT(['MAKE GERALD', 'BURP'], { bg: '#3ad05a', shake: 0.06 })],
  [107.26, TXT(['STEP 1:', 'BIGGEST FIZZY DRINK'], { bg: '#ff5ab8' })],
  [110.36, LAKE({ cap: 'HE FOUND IT', cam: [0, 8, 14] })],
  [111.08, LAKE({ cap: 'IT WAS A LAKE', capFg: YEL })],
  [112.0, LAKE({ cap: 'A WHOLE LAKE OF FIZZY DRINK', cam: [3, 1.5, 7], tgt: [0, 0.3, 0] })],
  [114.28, TXT(['NOBODY', 'KNOWS WHY'], { bg: '#3a3a5a' })],
  [115.8, TXT(['DO NOT ASK', 'ABOUT THE LAKE'], { bg: '#ff3a3a', shake: 0.1 })],
  [117.84, LAKE({ fridge: true, ice: 0.3, cap: 'CHILLED THE ENTIRE LAKE 🥶' })],
  [120.06, CH('fridge', { set: 'rays', bg: BLUE, cap: 'BECAUSE HE IS A FRIDGE', tgtY: 0.8 })],
  [121.2, TXT(['THAT IS HIS', 'WHOLE THING'], { bg: BLUE })],
  // MIKE ROWAVE
  [122.9, STREET({ cap: 'BUT THEN...', extra: 0, shake: 0.03 })],
  [125.02, TXT(['mmmmmmmmmm'], { bg: '#1a0a2a', a: '#3a1a5a', b: '#2a0a3a', fg: '#c87aff' })],
  [127.36, CH('mike', { set: 'night', bg: NIGHT, cap: '...', from: [0, 1.2, 9], to: [0, 1.2, 6], tgtY: 1 })],
  [129.2, CH('mike', { set: 'rays', bg: '#6a1a8a', cap: 'MIKE ROWAVE', capFg: '#c87aff', tgtY: 1, from: [0, 1.4, 5], to: [0, 1.3, 3.6], shake: 0.06, punch: [0.05] })],
  [131.34, CH('mike', { set: 'night', bg: NIGHT, cap: 'MICROWAVE. TOP HAT.', tgtY: 1.2, from: [3, 1.4, 4], to: [1, 1.4, 3.6] })],
  [134.32, CH('mike', { set: 'void', bg: '#2a0a0a', cap: 'EVIL 😈', capFg: '#ff3a3a', tgtY: 1, from: [0, 0.6, 3], to: [0, 0.5, 2.4], shake: 0.04 })],
  [135.58, CH('mike', { set: 'night', bg: NIGHT, cap: 'REHEATS THINGS WRONG', tgtY: 1 })],
  [137.32, PROP(pizza, { bg: '#ff9a5a', rays: true, cap: 'PIZZA ➡ SOUP', y: 1, spin: 2 })],
  [140.02, PROP(soup, { bg: '#5aa0ff', rays: true, cap: 'SOUP ➡ PIZZA', spin: 2 })],
  [142.38, CH('mike', { set: 'night', bg: NIGHT, cap: 'MIKE HAD A PLAN', tgtY: 1 })],
  [144.92, GIANT({ dark: true, sunIn: true, g0: 8, g1: 8, cap: 'GERALD = SNACK?', capFg: YEL })],
  [149.56, CH('mike', { set: 'void', bg: '#1a0a0a', cap: '"3 MINUTES. ON HIGH."', capFg: '#ff3a3a', tgtY: 1.1, from: [0, 1.1, 2.6], to: [0, 1.1, 2.0], shake: 0.03 })],
  [152.22, FIGHT({ night: true, roll: true, cap: 'DOOR WIDE OPEN', cam: [6, 2, 8], tgt: [0, 2, -3] })],
  [154.94, TXT(['DING'], { bg: '#ffffff', capBg: '#000', gap: 0 })],
  [155.8, TXT(['DING'], { bg: '#ffd23a', shake: 0.05 })],
  [156.6, TXT(['DING!!!'], { bg: '#ff3a3a', shake: 0.15 })],
  // SIR TOASTALOT
  [157.46, TXT(['THE HERO WE', 'DID NOT DESERVE'], { bg: '#2a2a3a' })],
  [160.38, CH('toast', { set: 'rays', bg: '#ff9a2a', cap: 'SIR TOASTALOT', capFg: YEL, from: [0, 1.6, 6], to: [0, 1.4, 3.8], shake: 0.08, punch: [0.05] })],
  [162.1, CH('toast', { cap: 'A TOASTER', from: [0, 1.4, 4], to: [0, 1.4, 3.6] })],
  [163.06, CH('toast', { cap: 'WITH SHARK LEGS 🦈', from: [1.5, 0.4, 3], to: [1, 0.5, 2.6], tgtY: 0.5 })],
  [164.36, CH('toast', { set: 'void', bg: '#ffffff', cap: 'ONLY ONE WORD', capFg: '#000', capBg: '#ffd23a' })],
  [165.5, TXT(['BREAD.'], { bg: '#d69a4a', a: '#f4d090', b: '#d69a4a', shake: 0.1 })],
  [166.94, RUN({ cap: 'SPRINTING ACROSS THE OCEAN' })],
  [169.42, RUN({ cap: 'ON SHARK LEGS' })],
  [170.54, TXT(['APPARENTLY', 'ALLOWED'], { bg: BLUE })],
  [171.56, FIGHT({ night: true, toaster: true, cap: 'BETWEEN MIKE AND GERALD' })],
  [173.6, FIGHT({ night: true, toast: 0.3, cap: 'TOAST LAUNCHED 🍞🍞', capFg: YEL, cam: [0, 2.2, 6], shake: 0.04 })],
  [175.88, FIGHT({ night: true, toast: -0.3, cap: 'STRAIGHT INTO THE DOOR', cam: [5.5, 1.6, 3.4], tgt: [3, 1, 0] })],
  [177.66, FIGHT({ night: true, toaster: true, more: 0.6, cap: 'REHEATED THE TOAST', cam: [6, 2.4, 5], tgt: [3, 1.2, 0] })],
  [179.72, TXT(['THE TOAST BECAME', 'MORE TOAST'], { bg: '#d69a4a', a: '#f4d090', b: '#d69a4a', confetti: true })],
  [182.14, FIGHT({ night: true, toaster: true, short: 0.1, cap: 'CANNOT HANDLE IT', cam: [5, 1.6, 4], tgt: [3, 1, 0] })],
  [183.74, FIGHT({ night: true, toaster: true, short: -1.2, cap: 'SHORT CIRCUITED ⚡', capFg: '#7af4ff', cam: [5.5, 2, 4.5], tgt: [3, 1, 0], shake: 0.05 })],
  [185.08, TXT(['DEFEATED', 'BY BREAD'], { bg: '#d69a4a', a: '#f4d090', b: '#d69a4a', confetti: true })],
  // THE BURP
  [188.16, TXT(['NOW IT WAS', 'TIME'], { bg: '#3a3a5a' })],
  [189.9, LAKE({ fridge: true, ice: -5, cap: 'THE FROZEN FIZZY LAKE', cam: [0, 6, 13] })],
  [193.94, LAKE({ drink: true, ice: -5, cap: 'ONE SIP', capFg: YEL })],
  [196.68, BURP({ cap: 'EVERYONE WAITED...', shake: 0 })],
  [198.02, CH('boss', { set: 'moon', cap: 'WAITING', tgtY: 1.4 })],
  [199.26, STREET({ cow: true, cap: 'OHIO COW: WAITING', cam: [2.6, 1.5, 6] })],
  [200.98, BURP({ glowUp: 1.8, cap: 'BELLY GLOWING' })],
  [202.9, BURP({ glowUp: 0.4, cap: 'BRIGHTER', capFg: YEL })],
  [203.66, BURP({ glowUp: 0.2, cap: 'BRIGHTER!!!', capFg: '#ff7a2a', shake: 0.25 })],
  [205.12, BURP({ launch: 0.1, cap: 'BUUURRRP', capFg: YEL })],
  [208.08, BANK({ cap: 'BOUNCED OFF THE MOON', cam: [0, 4, 14], extra: 0 })],
  [209.16, CH('boss', { set: 'moon', cap: 'HIT HIM IN THE FACE', tgtY: 1.8, from: [0, 2, 3], to: [0, 2, 2.2], shake: 0.2, punch: [0.3] })],
  [210.74, SPACE({ cap: 'BACK INTO THE SKY ☀', capFg: YEL })],
  [212.68, STREET({ dark: false, cap: 'DAYTIME RETURNED', capFg: YEL, cam: [0, 4, 13] })],
  [214.08, STREET({ dark: false, cap: 'STREETLIGHTS: OFF' })],
  [215.64, STREET({ dark: false, cow: true, cap: 'COW: FINALLY QUIET', cam: [2.6, 1.5, 6] })],
  [218.14, BANK({ solar: true, cap: 'POWER: BACK ✅', capFg: '#7aff5a' })],
  [220.34, CH('boss', { set: 'rays', bg: '#3ad05a', cap: 'BOUGHT HIMSELF', tgtY: 1.6, extra: (s) => { K.confetti(s, 50, ['#3ad05a', '#ffd23a']); } })],
  [222.34, TXT(['TWICE.'], { bg: '#3ad05a', confetti: true })],
  [223.4, SPEECH({ cap: 'LIL FRIDGE: HERO' })],
  [224.92, SPEECH({ cap: 'GAVE A SPEECH' })],
  [226.02, CH('fridge', { set: 'rays', bg: '#ff3a3a', cap: 'AAAAAAAAAAAA', capFg: YEL, tgtY: 0.9, from: [0, 1, 2.6], to: [0, 0.95, 2.1], shake: 0.15 })],
  [227.68, SPEECH({ cap: '👏👏👏', shake: 0.06 })],
  [228.42, CH('toast', { set: 'grass', cap: '...', from: [0, 1.4, 4], to: [0, 1.3, 2.8] })],
  [230.4, TXT(['BREAD.'], { bg: '#d69a4a', a: '#f4d090', b: '#d69a4a', shake: 0.12 })],
  // ENDING STING
  [231.9, CH('gerald', { cap: 'AND GERALD?' })],
  [232.86, CH('gerald', { cap: 'NORMAL SIZED ✅', capFg: '#7aff5a' })],
  [235.48, CH('gerald', { cap: 'UNTIL...', from: [0, 1.6, 4], to: [0, 1.5, 2.4], tgtY: 1.5 })],
  [237.58, TXT(['YOU JUST', 'BLINKED'], { bg: '#000', a: '#2a0a0a', b: '#111', fg: '#ff3a3a' })],
  [238.86, GIANT({ g0: 1, g1: 12, cap: 'HE IS GROWING AGAIN', capFg: '#ff5a5a', shake: 0.1 })],
  [240.46, TXT(['IT IS', 'YOUR FAULT'], { bg: '#ff3a3a', shake: 0.08 })],
  [242.38, TXT(['SUBSCRIBE', 'BEFORE GERALD EATS THE MOON'], { bg: '#ff0033', fg: '#ffffff', w: 7.5 })],
  [244.76, CH('gerald', { set: 'rays', bg: YEL, cap: 'SEE YOU NEXT TIME', spin: 1 })],
];
export const SHOTS = L.map(([a, f], i) => [a, i + 1 < L.length ? L[i + 1][0] : DURATION, f]);
export const flash = (t) => ([3.78, 36.86, 94.38, 160.38, 205.22].some((a) => t >= a && t < a + 0.1) ? 1 : 0);
