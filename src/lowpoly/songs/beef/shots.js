// "Drake vs Kendrick" story Short (9:16): the 2024 beef as a boxing match. Factual; accusations framed as accusations.
import * as THREE from 'three';
import { setFace, CAST } from '../../characters.js';
import { B, put, mesh, lights, spot, stage, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3, label } from '../../kit.js';

export const DURATION = 88.6;
const K = { ...CAST.KENDRICK, topColor: '#c8282a' };
const D = { skin: '#b07a50', hair: 'fade', hairColor: '#1a120c', beard: true, top: 'hoodie', topColor: '#2a4ac8', pants: '#2a2c36', shoes: '#f2f2f2' };
const SIL = { skin: '#0c0a0e', hair: 'fade', hairColor: '#0c0a0e', top: 'jacket', topColor: '#0c0a0e', inner: '#0c0a0e', pants: '#0c0a0e', shoes: '#0c0a0e' };
const RED = '#d0202a', BLUE = '#2a5ad0', GOLD = '#e0b13a', INK = '#141218';
const pop = (t, at, d = 0.18) => ease((t - at) / d);
const txt = (s, o = {}) => label(s, { w: o.w || 2.2, h: o.h || 0.5, bg: o.bg || INK, fg: o.fg || '#ffffff', glow: o.glow ?? 1.1, font: o.font || 'bold 150px Arial Black, Arial' });

function ring(s) {
  s.background = new THREE.Color('#08070c'); lights(s, { hemi: 0.4, keyI: 0.4 });
  put(s, B(30, 0.1, 30, '#121016'), 0, -0.05, 0); put(s, B(6, 0.6, 6, '#e8e4dc'), 0, 0.3, 0);
  for (const [x, z, col] of [[-2.9, -2.9, RED], [2.9, 2.9, BLUE], [2.9, -2.9, '#e8e4dc'], [-2.9, 2.9, '#e8e4dc']]) put(s, B(0.2, 1.8, 0.2, col), x, 1.3, z);
  for (let i = 0; i < 3; i++) { const y = 1.0 + i * 0.4; for (const [x, z, w, d] of [[0, -2.9, 5.8, 0.05], [0, 2.9, 5.8, 0.05], [-2.9, 0, 0.05, 5.8], [2.9, 0, 0.05, 5.8]]) put(s, B(w, 0.05, d, i === 1 ? RED : '#e8e4dc'), x, y, z); }
  spot(s, '#fff1d0', 160, [0, 12, 2], [0, 0.6, 0], 0.45);
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; put(s, mesh(new THREE.IcosahedronGeometry(0.3, 0), '#0a0810'), Math.cos(a) * 6.2, 1.5, Math.sin(a) * 6.2); put(s, B(0.6, 1.1, 0.4, '#0a0810'), Math.cos(a) * 6.2, 0.6, Math.sin(a) * 6.2); }
}
function fighters(s, kx = -1.1, dx = 1.1) { const k = char(s, K, kx, 0, Math.PI / 2, 'angry'); k.position.y = 0.6; const d = char(s, D, dx, 0, -Math.PI / 2, 'angry'); d.position.y = 0.6; return [k, d]; }
function guard(c, t, ph = 0) { const p = c.userData.parts; p.armL.rotation.set(-1.4, 0, 0.3); p.armR.rotation.set(-1.4 + Math.max(0, Math.sin(t * 6 + ph)) * -0.4, 0, -0.3); p.body.position.y = Math.abs(Math.sin(t * 4 + ph)) * 0.05; }
function card(s, round, name, col) { const g = new THREE.Group(); s.add(g); const r = txt(round, { w: 1.8, h: 0.42, fg: '#ffffff', bg: col }); put(g, r, 0, 0.35, 0); const n = txt(name, { w: 2.4, h: 0.6, fg: INK, bg: '#f4ecd8' }); put(g, n, 0, -0.25, 0); return g; }
function calendar(s, mon, day, col = RED) { const g = new THREE.Group(); s.add(g); put(g, B(2.0, 2.2, 0.05, '#f4ecd8')); put(g, B(2.0, 0.55, 0.06, col), 0, 0.82, 0.01); put(g, txt(mon, { w: 1.8, h: 0.42, bg: col }), 0, 0.82, 0.05); put(g, txt(day, { w: 1.8, h: 1.0, bg: '#f4ecd8', fg: INK, font: 'bold 260px Arial Black' }), 0, -0.2, 0.04); return g; }
function gramophone() { const g = new THREE.Group(); put(g, B(0.5, 0.2, 0.5, '#3a2a1a')); put(g, B(0.06, 0.5, 0.06, GOLD, { metalness: 0.7 }), 0, 0.35, 0); const h = mesh(new THREE.ConeGeometry(0.4, 0.7, 10, 1, true), GOLD, { metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide, emissive: '#7a5a10', emissiveIntensity: 0.4 }); h.rotation.z = -0.9; put(g, h, 0.3, 0.9, 0); return g; }
function gavel() { const g = new THREE.Group(); put(g, B(0.9, 0.3, 0.3, '#5a3a22')); put(g, B(0.08, 0.08, 1.2, '#3a2a1a'), 0, 0, 0.7); return g; }
function plain(bg) { const s = new THREE.Scene(); s.background = new THREE.Color(bg); lights(s, { hemi: 1.0, keyI: 1.0 }); return s; }

export const SHOTS = [
  // 1. HOOK: face-off in the ring under the words THE BIGGEST RAP WAR EVER.
  [0, 3.0, () => { const s = new THREE.Scene(); ring(s); const [k, d] = fighters(s, -0.8, 0.8); const t1 = txt('THE BIGGEST', { w: 2.2, h: 0.5 }); put(s, t1, 0, 4.4, 0); const t2 = txt('RAP WAR EVER', { w: 2.2, h: 0.5, fg: GOLD }); put(s, t2, 0, 3.85, 0); const c = cam(36);
    return { scene: s, camera: c, update(t) { guard(k, t); guard(d, t, 1.5); t1.scale.setScalar(pop(t, 0.05)); t2.scale.setScalar(pop(t, 0.3)); look(c, [0, 2.6, 7.4 - t * 0.4], [0, 2.6, 0], 1); } }; }],
  // 2. "...five Grammys, a Super Bowl, and a courtroom": three icons pop in.
  [3.0, 6.0, () => { const s = plain('#1a140a'); const g = gramophone(); put(s, g, 0, 1.7, 0); const f = mesh(new THREE.IcosahedronGeometry(0.4, 0), '#7a4a2a'); f.scale.set(1.4, 0.9, 0.9); put(s, f, 0, 0.3, 0); const gv = gavel(); put(s, gv, 0, -1.0, 0);
    const ls = [['5 GRAMMYS', 1.4], ['A SUPER BOWL', 0.0], ['A COURTROOM', -1.3]].map(([w, y]) => { const l = txt(w, { w: 1.6, h: 0.32, fg: GOLD, bg: '#1a140a' }); put(s, l, 0, y - 0.55, 0.3); return l; }); const c = cam(34);
    return { scene: s, camera: c, update(t) { [g, f, gv].forEach((o, i) => { o.scale.setScalar(pop(t, 0.1 + i * 0.7)); o.rotation.y = t; }); ls.forEach((l, i) => l.scale.setScalar(pop(t, 0.3 + i * 0.7))); look(c, [0, 0.2, 9.4], [0, 0.2, 0], 1); } }; }],
  // 3. "For more than ten years, they'd been circling each other": the two circle in the ring.
  [6.0, 11.4, () => { const s = new THREE.Scene(); ring(s); const [k, d] = fighters(s); const c = cam(38);
    return { scene: s, camera: c, update(t) { const a = t * 0.5; k.position.set(Math.cos(a) * 1.4, 0.6, Math.sin(a) * 1.4); d.position.set(-Math.cos(a) * 1.4, 0.6, -Math.sin(a) * 1.4); k.lookAt(d.position.x, 0.6, d.position.z); d.lookAt(k.position.x, 0.6, k.position.z); guard(k, t); guard(d, t, 2); look(c, [0, 8.5, 6.5], [0, 0.6, 0], 1); } }; }],
  // 4. "In 2023, J. Cole called the three of them rap's 'big three'": three podiums.
  [11.4, 15.6, () => { const s = plain('#141018'); put(s, B(20, 0.1, 20, '#221c28'), 0, -0.05, 0);
    const ps = [[K, -1.3, 'KENDRICK', 1.0], [{ ...SIL, skin: '#6e4228', topColor: '#3a5a3a' }, 0, 'J. COLE', 1.3], [D, 1.3, 'DRAKE', 1.0]].map(([sp, x, nm, h]) => { put(s, B(1.1, h, 1.1, '#e8e4dc'), x, h / 2, 0); const p = char(s, sp, x, 0, 0, 'smile'); p.position.y = h; p.scale.setScalar(0.8); const l = txt(nm, { w: 1.1, h: 0.26, bg: '#e8e4dc', fg: INK, glow: 0.4 }); put(s, l, x, h * 0.5, 0.56); return p; });
    const hd = txt('"THE BIG THREE"', { w: 2.3, h: 0.5, fg: GOLD }); put(s, hd, 0, 3.9, 0); const c = cam(36);
    return { scene: s, camera: c, update(t) { hd.scale.setScalar(pop(t, 0.6)); look(c, [0, 2.3, 10.4], [0, 2.0, 0], 1); } }; }],
  // 5. "In March 2024": calendar.
  [15.6, 18.6, () => { const s = plain('#1a1214'); const g = calendar(s, 'MARCH', '2024'); const c = cam(32); return { scene: s, camera: c, update(t) { g.rotation.x = (1 - ease(t / 0.4)) * -1.4; look(c, [0, 0, 5.4 - t * 0.2], [0, 0, 0], 1); } }; }],
  // 6. "On a song with Future and METRO BOOMER (slip), Kendrick answered": Kendrick at the mic; credits glow.
  [18.6, 21.9, () => { const s = plain('#141018'); put(s, B(20, 0.1, 20, '#221c28'), 0, -0.05, 0); const k = char(s, K, 0, 0, 0, 'angry'); const m = new THREE.Group(); put(s, m, 0.05, 0, 0.6); put(m, B(0.05, 2.2, 0.05, '#333'), 0, 1.1, 0); put(m, mesh(new THREE.IcosahedronGeometry(0.12, 0), '#999', { metalness: 0.6 }), 0, 2.25, 0);
    const a = txt('"LIKE THAT"', { w: 1.8, h: 0.45, fg: RED, bg: '#f4ecd8' }); put(s, a, 0, 4.1, -0.5); const b = txt('FUTURE & METRO BOOMER', { w: 2.3, h: 0.36, fg: '#ffffff' }); put(s, b, 0, 3.55, -0.5); spot(s, '#ff6a6a', 60, [0, 6, 2], [0, 1.4, 0], 0.35); const c = cam(34);
    return { scene: s, camera: c, update(t) { a.scale.setScalar(pop(t, 0.1)); b.scale.setScalar(pop(t, 0.5)); k.userData.parts.armR.rotation.set(-1.2, 0, -0.3 * Math.sin(t * 6)); look(c, [0.4, 2.8, 9.0 - t * 0.4], [0, 2.6, 0], 1); } }; }],
  // 7. "There is no big three. Just him.": the other podiums sink away; Kendrick alone on #1.
  [21.9, 25.0, () => { const s = plain('#141018'); put(s, B(20, 0.1, 20, '#221c28'), 0, -0.05, 0);
    const side = [[-1.3, { ...SIL, skin: '#6e4228', topColor: '#3a5a3a' }], [1.3, D]].map(([x, sp]) => { const g = new THREE.Group(); put(s, g, x, 0, 0); put(g, B(1.1, 1.0, 1.1, '#e8e4dc'), 0, 0.5, 0); const p = char(s, sp, 0, 0, 0, 'shocked'); g.add(p); p.position.y = 1.0; p.scale.setScalar(0.8); return g; });
    put(s, B(1.3, 1.6, 1.3, GOLD, { metalness: 0.5, emissive: '#7a5a10', emissiveIntensity: 0.4 }), 0, 0.8, 0); const k = char(s, K, 0, 0, 0, 'smile'); k.position.y = 1.6; k.scale.setScalar(0.85); const n = txt('#1', { w: 0.8, h: 0.5, fg: INK, bg: GOLD }); put(s, n, 0, 0.8, 0.67); const c = cam(36);
    return { scene: s, camera: c, update(t) { side.forEach((g) => { g.position.y = -3.5 * ease((t - 0.6) / 0.8); }); pose(k, t > 1.4 ? 'cheer' : 'none'); look(c, [0, 2.8, 10.4], [0, 2.4, 0], 1); } }; }],
  // 8. "Drake fired back with 'Push Ups'": Drake literally doing push-ups in the ring; round card.
  [25.0, 27.5, () => { const s = new THREE.Scene(); ring(s); const d = char(s, D, 0, 0, Math.PI / 2, 'angry'); const cd = card(s, 'ROUND 1', 'PUSH UPS', BLUE); const c = cam(36);
    return { scene: s, camera: c, update(t) { const dip = Math.abs(Math.sin(t * 4)) * 0.25; d.rotation.set(0, Math.PI / 2, 0); d.rotation.z = 0; d.position.set(0, 0.85 - dip, 0); d.rotation.x = 0; d.rotateZ(-Math.PI / 2 + 0.15); d.userData.parts.armL.rotation.set(0, 0, 1.5); d.userData.parts.armR.rotation.set(0, 0, -1.5); cd.position.set(0, 3.4, 0); cd.scale.setScalar(pop(t, 0.1)); look(c, [2.4, 2.8, 8.6], [0, 2.2, 0], 1); } }; }],
  // 9. "...then 'Taylor Made', using AI voices of Tupac and Snoop Dogg": a laptop projecting two holographic heads.
  [27.5, 32.1, () => { const s = plain('#0c1018'); put(s, B(20, 0.1, 20, '#141a24'), 0, -0.05, 0); put(s, B(1.6, 0.06, 1.1, '#2a2a30'), 0, 0.9, 0); const scr = B(1.6, 1.0, 0.04, '#3ad0ff', { emissive: '#3ad0ff', emissiveIntensity: 0.7 }); put(s, scr, 0, 1.4, -0.55);
    const holo = [[-0.9, 'AI "TUPAC"'], [0.9, 'AI "SNOOP DOGG"']].map(([x, nm]) => { const h = mesh(new THREE.IcosahedronGeometry(0.45, 1), '#7ad8ff', { transparent: true, opacity: 0.45, emissive: '#3ad0ff', emissiveIntensity: 0.9 }); put(s, h, x, 2.8, 0); const l = txt(nm, { w: 1.5, h: 0.3, fg: '#7ad8ff', bg: '#0c1018' }); put(s, l, x, 2.1, 0.2); return [h, l]; });
    const cd = card(s, 'ROUND 2', 'TAYLOR MADE', BLUE); cd.position.set(0, 4.1, 0); const c = cam(34);
    return { scene: s, camera: c, update(t) { holo.forEach(([h, l], i) => { h.scale.setScalar(pop(t, 0.8 + i * 0.5)); h.rotation.y = t; h.position.y = 2.8 + Math.sin(t * 2 + i) * 0.08; l.scale.setScalar(pop(t, 1.0 + i * 0.5)); }); cd.scale.setScalar(pop(t, 0.1)); look(c, [0, 2.7, 9.4], [0, 2.6, 0], 1); } }; }],
  // 10. "On April thirtieth, Kendrick dropped 'Euphoria'. Six minutes of pure contempt.": Kendrick throws a flurry of punches.
  [32.1, 36.5, () => { const s = new THREE.Scene(); ring(s); const [k, d] = fighters(s, -0.7, 0.9); const cd = card(s, 'ROUND 3', 'EUPHORIA', RED); cd.position.set(0, 3.8, 0); const tm = txt('APRIL 30 • 6 MINUTES', { w: 2.2, h: 0.34, fg: GOLD }); put(s, tm, 0, 3.2, 0); const c = cam(36);
    return { scene: s, camera: c, update(t) { const pk = Math.floor(t * 4) % 2; k.userData.parts.armR.rotation.set(-1.55, 0, pk ? -0.1 : -0.3); k.userData.parts.armL.rotation.set(-1.55, 0, pk ? 0.3 : 0.1); guard(d, t, 1); d.position.x = 0.9 + Math.max(0, Math.sin(t * 8)) * 0.06; cd.scale.setScalar(pop(t, 0.1)); tm.scale.setScalar(pop(t, 0.5)); look(c, [0.2, 2.8, 8.8], [0, 2.7, 0], 1); } }; }],
  // 11. "Then, on May third... it got ugly.": calendar May 3 shakes.
  [36.5, 39.7, () => { const s = plain('#1a0a0c'); const g = calendar(s, 'MAY', '3'); const c = cam(32); return { scene: s, camera: c, update(t) { g.rotation.x = (1 - ease(t / 0.4)) * -1.4; const sh = t > 1.2 ? 0.03 : 0; look(c, [Math.sin(t * 60) * sh, 0, 5.4], [0, 0, 0], 1); } }; }],
  // 12. "Drake released 'Family Matters'.": Drake swings in the ring.
  [39.7, 42.9, () => { const s = new THREE.Scene(); ring(s); const [k, d] = fighters(s, -0.9, 0.7); const cd = card(s, 'ROUND 4', 'FAMILY MATTERS', BLUE); cd.position.set(0, 3.8, 0); const c = cam(36);
    return { scene: s, camera: c, update(t) { const pk = Math.floor(t * 3) % 2; d.userData.parts.armR.rotation.set(-1.55, 0, pk ? 0.1 : 0.3); guard(k, t); cd.scale.setScalar(pop(t, 0.1)); look(c, [-0.2, 2.8, 8.8], [0, 2.7, 0], 1); } }; }],
  // 13. "And less than an hour later, Kendrick replied with 'Meet the Grahams'": a clock races; Kendrick's round card.
  [42.9, 46.1, () => { const s = plain('#141018'); const cl = new THREE.Group(); s.add(cl); put(cl, mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.1, 24), '#f4ecd8')).rotation.x = Math.PI / 2; const hand = B(0.06, 0.8, 0.04, RED); hand.geometry.translate(0, 0.4, 0); put(cl, hand, 0, 0, 0.08); cl.position.y = 1.2;
    const l = txt('< 1 HOUR LATER', { w: 2.2, h: 0.42, fg: GOLD }); put(s, l, 0, -0.1, 0); const cd = card(s, 'ROUND 5', 'MEET THE GRAHAMS', RED); cd.position.set(0, -1.2, 0); const c = cam(34);
    return { scene: s, camera: c, update(t) { hand.rotation.z = -t * 6; l.scale.setScalar(pop(t, 0.3)); cd.scale.setScalar(pop(t, 1.0)); look(c, [0, 0.1, 6.6], [0, 0.1, 0], 1); } }; }],
  // 14. "...making serious accusations against Drake. Accusations Drake denied.": two cards — ACCUSATIONS / DENIED.
  [46.1, 50.3, () => { const s = plain('#141018'); const a = txt('SERIOUS ACCUSATIONS', { w: 1.95, h: 0.42, fg: '#ffffff', bg: RED }); put(s, a, 0, 0.7, 0); const b = txt('DRAKE DENIED THEM', { w: 1.95, h: 0.42, fg: '#ffffff', bg: BLUE }); put(s, b, 0, -0.2, 0); const c = cam(32);
    return { scene: s, camera: c, update(t) { a.scale.setScalar(pop(t, 0.2)); b.scale.setScalar(pop(t, 2.2)); look(c, [0, 0.25, 6.8], [0, 0.25, 0], 1); } }; }],
  // 15. "The very next night... Kendrick released 'Not Like Us'.": a neon sign flickers on in the dark.
  [50.3, 53.5, () => { const s = plain('#06050a'); put(s, B(20, 12, 0.2, '#0c0a10'), 0, 0, -1); const n1 = txt('NOT', { w: 1.6, h: 0.6, fg: '#ff3a3a', bg: '#06050a', glow: 1.7 }); put(s, n1, 0, 0.8, 0); const n2 = txt('LIKE US', { w: 2.2, h: 0.7, fg: '#ffffff', bg: '#06050a', glow: 1.7 }); put(s, n2, 0, 0, 0); const d = txt('MAY 4, 2024', { w: 1.5, h: 0.3, fg: GOLD, bg: '#06050a' }); put(s, d, 0, -0.8, 0); const c = cam(32);
    return { scene: s, camera: c, update(t) { const on = t > 0.6 || (t > 0.35 && t < 0.42); n1.visible = n2.visible = on; d.scale.setScalar(pop(t, 1.0)); look(c, [0, 0, 5.2 - t * 0.2], [0, 0, 0], 1); } }; }],
  // 16. "It became an anthem.": a packed crowd jumping, hands up.
  [53.5, 55.7, () => { const s = plain('#1a0a10'); put(s, B(30, 0.1, 30, '#221018'), 0, -0.05, 0); const ppl = []; for (let i = 0; i < 24; i++) { const p = char(s, [CAST.HOMIE, CAST.KEISHAS_SISTER, CAST.DAVE, CAST.KEISHA][i % 4], -3 + (i % 6) * 1.2 + rnd(i) * 0.3, -Math.floor(i / 6) * 1.3, 0, 'smile'); pose(p, 'cheer'); ppl.push(p); } spot(s, '#ff3a6a', 80, [0, 8, 4], [0, 0, -2], 0.6); const c = cam(38);
    return { scene: s, camera: c, update(t) { ppl.forEach((p, i) => { p.position.y = Math.abs(Math.sin(t * 6 + i * 0.7)) * 0.4; }); look(c, [0, 4.2, 9.6], [0, 1.8, -2], 1); } }; }],
  // 17. "Number one on the Hot 100.": #1 badge slams onto the title.
  [55.7, 57.6, () => { const s = plain('#0e0e14'); const t1 = txt('HOT 100', { w: 1.8, h: 0.45, fg: GOLD, bg: '#0e0e14' }); put(s, t1, 0, 1.2, 0); const n = txt('#1', { w: 1.4, h: 1.0, fg: INK, bg: GOLD, font: 'bold 300px Arial Black' }); put(s, n, 0, 0.1, 0); const t2 = txt('"NOT LIKE US"', { w: 2.2, h: 0.45, fg: '#ffffff', bg: RED }); put(s, t2, 0, -0.95, 0); const c = cam(32);
    return { scene: s, camera: c, update(t) { t1.scale.setScalar(pop(t, 0.05)); n.scale.setScalar(pop(t, 0.3, 0.12) * (1 + 0.15 * Math.max(0, 1 - (t - 0.42) * 5))); t2.scale.setScalar(pop(t, 0.7)); look(c, [0, 0.1, 5.4], [0, 0.1, 0], 1); } }; }],
  // 18. "Five Grammys, including Record and Song of the Year.": five gramophones pop.
  [57.6, 60.5, () => { const s = plain('#1a140a'); const gs = []; for (let i = 0; i < 5; i++) { const g = gramophone(); put(s, g, -1.2 + (i % 3) * 1.2, i < 3 ? 0.6 : -0.9, 0); if (i >= 3) g.position.x = -0.6 + (i - 3) * 1.2; gs.push(g); } const l1 = txt('RECORD OF THE YEAR', { w: 2.3, h: 0.34, fg: GOLD, bg: '#1a140a' }); put(s, l1, 0, 2.3, 0); const l2 = txt('SONG OF THE YEAR', { w: 2.3, h: 0.34, fg: GOLD, bg: '#1a140a' }); put(s, l2, 0, 1.85, 0); const c = cam(34);
    return { scene: s, camera: c, update(t) { gs.forEach((g, i) => { g.scale.setScalar(pop(t, 0.1 + i * 0.25, 0.12)); g.rotation.y = Math.sin(t + i) * 0.3; }); l1.scale.setScalar(pop(t, 1.4)); l2.scale.setScalar(pop(t, 1.8)); look(c, [0, 0.7, 9.2], [0, 0.7, 0], 1); } }; }],
  // 19. "In February 2025, Kendrick performed it at the Super Bowl, in front of more than a hundred million people.": a stage on a football field, phone lights everywhere.
  [60.5, 66.5, () => { const s = plain('#06080e'); put(s, B(30, 0.1, 50, '#1a5a2a'), 0, -0.05, 0); for (let i = -5; i <= 5; i++) put(s, B(30, 0.02, 0.1, '#e8e8e8'), 0, 0.01, i * 2.2); put(s, B(4, 0.6, 3, '#e8e4dc'), 0, 0.3, 0);
    const k = char(s, K, 0, 0, 0, 'angry'); k.position.y = 0.6; spot(s, '#fff1d0', 200, [0, 14, 4], [0, 0.6, 0], 0.3);
    const lights2 = []; for (let i = 0; i < 160; i++) { const a = rnd(i) * Math.PI * 2, r = 12 + rnd(i + 3) * 6; const p = B(0.08, 0.12, 0.02, '#ffffff', { emissive: '#ffffff', emissiveIntensity: 1.6 }); p.position.set(Math.cos(a) * r, 2 + rnd(i + 5) * 6, Math.sin(a) * r); s.add(p); lights2.push(p); }
    const hd = txt('SUPER BOWL LIX', { w: 3.2, h: 0.65, fg: '#ffffff', bg: BLUE }); put(s, hd, 0, 4.8, 0); const vv = txt('100M+ WATCHING', { w: 2.8, h: 0.5, fg: GOLD }); put(s, vv, 0, 4.25, 0); const c = cam(40);
    return { scene: s, camera: c, update(t) { pose(k, t > 1.5 ? 'cheer' : 'hold'); lights2.forEach((p, i) => { p.visible = t > rnd(i + 9) * 3; }); hd.scale.setScalar(pop(t, 0.2)); vv.scale.setScalar(pop(t, 2.6)); const a = 0.6 - t * 0.12; look(c, [Math.sin(a) * 9, 4.5, Math.cos(a) * 9], [0, 2.4, 0], 1); } }; }],
  // 20. "Drake took it to court, suing his own label, Universal, for defamation.": a courtroom; DRAKE v. UMG.
  [66.5, 70.1, () => { const s = plain('#2a1e14'); put(s, B(20, 0.1, 20, '#5a3e28'), 0, -0.05, 0); put(s, B(20, 12, 0.2, '#4a3220'), 0, 6, -4); put(s, B(3.2, 1.6, 1.0, '#6a4a2a'), 0, 0.8, -2.4);
    const j = char(s, { ...SIL, skin: '#c89070', topColor: '#111', inner: '#111', hair: 'fade', hairColor: '#e8e2d4' }, 0, -3.0, 0, 'neutral'); j.position.y = 0.6; const gv = gavel(); put(s, gv, 0.9, 1.75, -2.2);
    const hd = txt('DRAKE v. UMG', { w: 2.2, h: 0.5, fg: '#ffffff', bg: BLUE }); put(s, hd, 0, 3.9, -3.8); const sb = txt('DEFAMATION LAWSUIT', { w: 2.2, h: 0.34, fg: GOLD, bg: '#2a1e14' }); put(s, sb, 0, 3.35, -3.8); const c = cam(36);
    return { scene: s, camera: c, update(t) { hd.scale.setScalar(pop(t, 0.2)); sb.scale.setScalar(pop(t, 0.8)); look(c, [0, 2.6, 5.6], [0, 2.4, -2.4], 1); } }; }],
  // 21. "In October 2025...": calendar.
  [70.1, 73.3, () => { const s = plain('#1a1214'); const g = calendar(s, 'OCTOBER', '2025', '#5a3e28'); const c = cam(32); return { scene: s, camera: c, update(t) { g.rotation.x = (1 - ease(t / 0.4)) * -1.4; look(c, [0, 0, 5.4 - t * 0.2], [0, 0, 0], 1); } }; }],
  // 22. "...a judge dismissed the case, calling the lyrics opinion, not fact.": the gavel slams; DISMISSED stamp.
  [73.3, 77.2, () => { const s = plain('#2a1e14'); put(s, B(6, 0.1, 4, '#6a4a2a'), 0, -0.05, 0); const gv = gavel(); s.add(gv); const blk = put(s, B(0.6, 0.15, 0.6, '#4a2a1a'), 0.2, 0.07, 0);
    const st = txt('DISMISSED', { w: 2.0, h: 0.55, fg: '#e02a2a', bg: '#f4ecd8' }); st.rotation.z = 0.15; put(s, st, 0, 1.9, 0); const op = txt('"OPINION, NOT FACT"', { w: 2.2, h: 0.36, fg: GOLD, bg: '#2a1e14' }); put(s, op, 0, 1.25, 0); const c = cam(32);
    return { scene: s, camera: c, update(t) { const k = clamp((t - 0.4) / 0.15); gv.position.set(0.2, 0.25 + (1 - k) * 1.2, 0); gv.rotation.z = (1 - k) * 0.6; st.scale.setScalar(pop(t, 0.6, 0.1)); op.scale.setScalar(pop(t, 1.6)); const sh = t > 0.55 && t < 0.7 ? 0.04 : 0; look(c, [Math.sin(t * 80) * sh, 1.9, 6.0], [0, 1.2, 0], 1); blk; } }; }],
  // 23. "Drake's team says they will appeal.": an appeal document slides in.
  [77.2, 79.8, () => { const s = plain('#141018'); const p = new THREE.Group(); s.add(p); put(p, B(1.8, 2.3, 0.02, '#f4ecd8')); put(p, txt('NOTICE OF APPEAL', { w: 1.6, h: 0.3, bg: '#f4ecd8', fg: INK, glow: 0.3 }), 0, 0.85, 0.02); for (let i = 0; i < 6; i++) put(p, B(1.3, 0.03, 0.02, '#9a9aa0'), 0, 0.4 - i * 0.22, 0.015); const c = cam(32);
    return { scene: s, camera: c, update(t) { p.position.set((1 - ease(t / 0.5)) * 3, 0, 0); p.rotation.z = (1 - ease(t / 0.5)) * -0.4 + 0.05; look(c, [0, 0, 5.0], [0, 0, 0], 1); } }; }],
  // 24. QUESTION part 1: "So... did Kendrick win the beef?": Kendrick raises his arms in the red corner.
  [79.8, 82.0, () => { const s = new THREE.Scene(); ring(s); const k = char(s, K, -1.6, -1.6, 0.6, 'smile'); k.position.y = 0.6; const q = txt('DID KENDRICK WIN?', { w: 2.3, h: 0.5, fg: '#ffffff', bg: RED }); put(s, q, -1.0, 4.4, -1.2); const c = cam(36);
    return { scene: s, camera: c, update(t) { pose(k, 'cheer'); q.scale.setScalar(pop(t, 0.1)); look(c, [-0.4, 2.8, 6.8], [-1.0, 2.5, -1.2], 1); } }; }],
  // 25. QUESTION part 2: "Or did Drake just lose the internet?": Drake in the blue corner, shrugging, phones around.
  [82.0, 84.3, () => { const s = new THREE.Scene(); ring(s); const d = char(s, D, 1.6, 1.6, -2.4, 'neutral'); d.position.y = 0.6; d.userData.parts.armL.rotation.z = 0.9; d.userData.parts.armR.rotation.z = -0.9; const q = txt('OR DID DRAKE JUST', { w: 2.3, h: 0.45, fg: '#ffffff', bg: BLUE }); put(s, q, 1.0, 4.5, 1.0); const q2 = txt('LOSE THE INTERNET?', { w: 2.3, h: 0.45, fg: '#ffffff', bg: BLUE }); put(s, q2, 1.0, 4.0, 1.0); const c = cam(36);
    return { scene: s, camera: c, update(t) { q.scale.setScalar(pop(t, 0.1)); q2.scale.setScalar(pop(t, 0.4)); look(c, [2.4, 2.8, 8.4], [1.0, 2.6, 1.0], 1); } }; }],
  // 26. "Tell me in the comments.": both in the ring, WHO WON? with a comment bubble.
  [84.3, DURATION, () => { const s = new THREE.Scene(); ring(s); const [k, d] = fighters(s, -0.9, 0.9); const q = txt('WHO WON?', { w: 2.0, h: 0.7, fg: INK, bg: GOLD }); put(s, q, 0, 4.2, 0); const b = txt('COMMENT BELOW ↓', { w: 2.2, h: 0.4, fg: '#ffffff' }); put(s, b, 0, 3.5, 0); const c = cam(36);
    return { scene: s, camera: c, update(t) { guard(k, t); guard(d, t, 1.4); q.scale.setScalar(pop(t, 0.1) * (1 + 0.05 * Math.sin(t * 6))); b.scale.setScalar(pop(t, 0.6)); look(c, [0, 2.6, 7.4 - t * 0.2], [0, 2.4, 0], 1); } }; }],
];

export const flash = (t) => (t >= 73.85 && t < 74.0 ? 0.6 : 0);
