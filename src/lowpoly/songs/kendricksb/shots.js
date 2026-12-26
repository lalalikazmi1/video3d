// "Kendrick's Super Bowl" story Short (9:16). Factual; accusations framed as accusations. Slip: "Samuel L. Jackman".
import * as THREE from 'three';
import { setFace, CAST } from '../../characters.js';
import { B, put, mesh, lights, spot, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3, label } from '../../kit.js';

export const DURATION = 86.4;
const K = { ...CAST.KENDRICK, top: 'jacket', topColor: '#141418', inner: '#e8e2d4', hat: null };
const D = { skin: '#b07a50', hair: 'fade', hairColor: '#1a120c', beard: true, top: 'hoodie', topColor: '#2a4ac8', pants: '#2a2c36', shoes: '#f2f2f2' };
const SAM = { skin: '#4a2a1a', hair: 'fade', hairColor: '#d8d4cc', beard: true, top: 'jacket', topColor: '#1a2a6a', inner: '#f2f2f2', pants: '#c8282a', shoes: '#141414' };
const SIL = { skin: '#0c0a0e', hair: 'fade', hairColor: '#0c0a0e', top: 'jacket', topColor: '#0c0a0e', inner: '#0c0a0e', pants: '#0c0a0e', shoes: '#0c0a0e' };
const RED = '#d0202a', BLUE = '#2a5ad0', GOLD = '#e0b13a', INK = '#141218', NAVY = '#0a1030';
const pop = (t, at, d = 0.18) => ease((t - at) / d);
const txt = (s, o = {}) => label(s, { w: o.w || 2.2, h: o.h || 0.5, bg: o.bg || INK, fg: o.fg || '#ffffff', glow: o.glow ?? 1.1, font: o.font || 'bold 150px Arial Black, Arial' });
function plain(bg) { const s = new THREE.Scene(); s.background = new THREE.Color(bg); lights(s, { hemi: 1.0, keyI: 1.0 }); return s; }
function caps(s, list) { return list.map(([w, y, at, o = {}]) => { const l = txt(w, o); put(s, l, o.x || 0, y, o.z ?? 0.3); l.userData.at = at; return l; }); }
const capUpd = (ls, t) => ls.forEach((l) => l.scale.setScalar(pop(t, l.userData.at)));
// stadium with a controller-shaped stage and crowd phone lights
function stadium(s, night = true) {
  s.background = new THREE.Color(night ? '#05060c' : '#1a2a4a'); lights(s, { hemi: 0.45, keyI: 0.45 });
  put(s, B(60, 0.1, 60, '#1a4a22'), 0, -0.05, 0); for (let i = -5; i <= 5; i++) put(s, B(0.06, 0.02, 30, '#e8e8e8'), i * 2.4, 0.01, 0);
  const st = new THREE.Group(); s.add(st); put(st, B(6, 0.4, 2.4, '#1a1a1e'), 0, 0.2, 0); put(st, mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.4, 16), '#1a1a1e'), -3, 0.2, 0.6); put(st, mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.4, 16), '#1a1a1e'), 3, 0.2, 0.6);
  for (const [x, z, col] of [[2.6, 0.1, '#3ad05a'], [3.3, 0.7, RED], [2.6, 1.3, BLUE], [1.9, 0.7, GOLD]]) put(st, mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 10), col, { emissive: col, emissiveIntensity: 0.8 }), x, 0.45, z);
  put(st, B(0.4, 0.1, 1.2, '#e8e8e8', { emissive: '#ffffff', emissiveIntensity: 0.5 }), -3, 0.45, 0.6); put(st, B(1.2, 0.1, 0.4, '#e8e8e8', { emissive: '#ffffff', emissiveIntensity: 0.5 }), -3, 0.45, 0.6);
  const ph = []; for (let i = 0; i < 160; i++) { const a = (i / 160) * Math.PI * 2, r = 12 + rnd(i) * 4; const p = mesh(new THREE.SphereGeometry(0.06, 5, 4), '#fff4c0', { emissive: '#fff4c0', emissiveIntensity: 2 }); put(s, p, Math.cos(a) * r, 1 + rnd(i + 3) * 5 + (r - 12), Math.sin(a) * r); ph.push(p); }
  for (let i = 0; i < 4; i++) { const sp = new THREE.SpotLight(i % 2 ? '#ffffff' : RED, 120, 30, 0.25, 0.5); sp.position.set(-8 + i * 5.3, 14, 6); sp.target.position.set(0, 0, 0); s.add(sp, sp.target); }
  return { st, ph };
}
const grammy = () => { const g = new THREE.Group(); put(g, B(0.5, 0.15, 0.5, '#2a1a0a')); put(g, B(0.06, 0.4, 0.06, GOLD, { metalness: 0.7 }), 0, 0.27, 0); const h = mesh(new THREE.ConeGeometry(0.28, 0.5, 10, 1, true), GOLD, { metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide, emissive: '#7a5a10', emissiveIntensity: 0.4 }); h.rotation.z = -0.9; put(g, h, 0.2, 0.62, 0); return g; };
const gavel = () => { const g = new THREE.Group(); put(g, B(0.9, 0.3, 0.3, '#5a3a22')); put(g, B(0.08, 0.08, 1.2, '#3a2a1a'), 0, 0, 0.7); return g; };

const L = [
  // HOOK: Kendrick tiny in a sea of lights; 130,000,000
  [0, () => { const s = new THREE.Scene(); const { ph } = stadium(s); const k = char(s, K, 0, 0, 0, 'smile'); k.position.y = 0.4; spot(s, '#fff1d0', 200, [0, 14, 3], [0, 0.4, 0], 0.12);
    const ls = caps(s, [['A DISS TRACK', 5.4, 0.1, { w: 2.4 }], ['130,000,000 VIEWERS', 4.8, 2.2, { w: 2.6, fg: GOLD }]]); const c = cam(40);
    return { scene: s, camera: c, update(t) { ph.forEach((p, i) => p.visible = Math.sin(t * 3 + i) > -0.6); capUpd(ls, t); look(c, lerp3([0, 9, 16], [0, 3, 8], ease(t / 5)), [0, 2.4, 0], 1); } }; }],
  [5.1, () => { const s = plain('#08070c'); const k = char(s, K, -0.9, 0, 0.4, 'angry'); const d = char(s, D, 0.9, 0, -0.4, 'angry'); put(s, B(0.04, 6, 0.05, '#ffffff'), 0, 2, -0.5);
    const ls = caps(s, [['KENDRICK', 4.0, 0.1, { w: 1.5, h: 0.4, bg: RED, x: -0.9 }], ['DRAKE', 4.0, 0.4, { w: 1.5, h: 0.4, bg: BLUE, x: 0.9 }], ['2024 • THE BIGGEST BEEF', 3.3, 1.2, { w: 2.4, h: 0.36, fg: GOLD }]]); const c = cam(36);
    return { scene: s, camera: c, update(t) { capUpd(ls, t); look(c, [0, 2.4, 9.6 - t * 0.2], [0, 2.2, 0], 1); } }; }],
  [10.38, () => { const s = plain('#1a0a0a'); const sl = new THREE.Group(); s.add(sl); put(sl, B(2.4, 2.4, 0.06, '#e8e2d4')); put(sl, txt('"NOT LIKE US"', { w: 2.1, h: 0.5, bg: '#e8e2d4', fg: RED }), 0, 0.3, 0.04); put(sl, txt('KENDRICK LAMAR', { w: 1.8, h: 0.3, bg: '#e8e2d4', fg: INK }), 0, -0.4, 0.04); const c = cam(32);
    return { scene: s, camera: c, update(t) { sl.position.y = 3 * (1 - ease(t / 0.5)); sl.rotation.z = (1 - ease(t / 0.5)) * 0.5 + Math.sin(t) * 0.03; look(c, [0, 0, 6.2], [0, 0, 0], 1); } }; }],
  [13.74, () => { const s = plain('#141018'); const p = new THREE.Group(); s.add(p); put(p, B(2.0, 2.6, 0.02, '#f4ecd8')); for (let i = 0; i < 9; i++) { const b = B(1.5, i % 3 === 1 ? 0.14 : 0.04, 0.02, i % 3 === 1 ? INK : '#9a9aa0'); put(p, b, 0, 1.0 - i * 0.24, 0.015); }
    const ls = caps(s, [['SERIOUS ACCUSATIONS', 1.8, 0.2, { w: 2.3, h: 0.4, bg: RED }], ['DRAKE HAS ALWAYS DENIED THEM', -1.7, 3.4, { w: 2.4, h: 0.34, fg: '#9ad0ff' }]]); const c = cam(32);
    return { scene: s, camera: c, update(t) { capUpd(ls, t); look(c, [0, 0, 7.8], [0, 0, 0], 1); } }; }],
  [20.12, () => { const s = plain('#0e0e14'); const bars = []; for (let i = 0; i < 16; i++) { const b = B(0.12, 1, 0.12, RED, { emissive: RED, emissiveIntensity: 0.8 }); put(s, b, -1.0 + i * 0.135, 0, 0); bars.push(b); } const ls = caps(s, [['MONSTER HIT', 2.0, 0.1, { w: 2.2, fg: GOLD }]]); const c = cam(34);
    return { scene: s, camera: c, update(t) { bars.forEach((b, i) => { const h = 0.3 + Math.abs(Math.sin(t * 7 + i * 0.6)) * 2.0; b.scale.y = h; b.position.y = h / 2 - 1; }); capUpd(ls, t); look(c, [0, 0.4, 7], [0, 0.4, 0], 1); } }; }],
  [22.5, () => { const s = plain('#1a140a'); const gs = []; for (let i = 0; i < 5; i++) { const g = grammy(); put(s, g, -1.2 + i * 0.6, -0.3, 0); gs.push(g); } const ls = caps(s, [['5 GRAMMYS', 1.5, 0.1, { w: 2.0, fg: GOLD, bg: '#1a140a' }], ['INCL. SONG OF THE YEAR', -1.3, 1.6, { w: 2.4, h: 0.36 }]]); const c = cam(34);
    return { scene: s, camera: c, update(t) { gs.forEach((g, i) => { g.scale.setScalar(pop(t, 0.3 + i * 0.25)); g.rotation.y = t + i; }); capUpd(ls, t); look(c, [0, 0.2, 8.6], [0, 0.1, 0], 1); } }; }],
  [25.7, () => { const s = plain(NAVY); const f = mesh(new THREE.IcosahedronGeometry(0.6, 0), '#7a4a2a'); f.scale.set(1.5, 0.95, 0.95); put(s, f, 0, 0.6, 0); for (let i = 0; i < 4; i++) put(f, B(0.05, 0.4, 0.05, '#f2f2f2'), -0.25 + i * 0.17, 0.55, 0.3).rotation.x = Math.PI / 2;
    const ls = caps(s, [['SUPER BOWL', 2.4, 0.4, { w: 2.2, fg: '#ffffff', bg: RED }], ['HALFTIME HEADLINER', 1.8, 1.0, { w: 2.3, h: 0.4, fg: GOLD, bg: NAVY }]]); const c = cam(34);
    return { scene: s, camera: c, update(t) { f.rotation.set(t * 2, t * 4, 0.3); f.scale.setScalar(pop(t, 0.05) * 1); capUpd(ls, t); look(c, [0, 1.2, 6.4], [0, 1.2, 0], 1); } }; }],
  [30.16, () => { const s = new THREE.Scene(); stadium(s, false); const ls = caps(s, [['FEBRUARY 2025', 5.2, 0.1, { w: 2.2, fg: GOLD }], ['NEW ORLEANS', 4.6, 0.8, { w: 2.0 }]]); const c = cam(42);
    return { scene: s, camera: c, update(t) { capUpd(ls, t); look(c, lerp3([0, 14, 18], [0, 10, 14], ease(t / 3)), [0, 2, 0], 1); } }; }],
  [33.06, () => { const s = new THREE.Scene(); stadium(s); const ls = caps(s, [['A GIANT GAME CONTROLLER 🎮', 4.0, 0.3, { w: 2.5, h: 0.38 }]]); const c = cam(44);
    return { scene: s, camera: c, update(t) { capUpd(ls, t); look(c, [0, 6.5 - t * 0.5, 9], [0, 1.2, 0.4], 1); } }; }],
  [36.36, () => { const s = new THREE.Scene(); stadium(s); const sm = char(s, SAM, 0, 0.6, 0, 'smile'); sm.position.y = 0.4; const hat = new THREE.Group(); put(sm.userData.parts.head, hat, 0, 0.38, 0); put(hat, mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.4, 10), '#f2f2f2'), 0, 0.2, 0); put(hat, mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.04, 12), BLUE), 0, 0, 0); put(hat, mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.08, 10), RED), 0, 0.12, 0); spot(s, '#fff1d0', 160, [0, 12, 4], [0, 1, 0.6], 0.2);
    const ls = caps(s, [['SAMUEL L. JACKMAN', 4.2, 0.4, { w: 2.4, h: 0.45, fg: '#ffffff', bg: BLUE }], ['AS "UNCLE SAM"', 3.65, 1.2, { w: 1.9, h: 0.38, fg: '#ffffff', bg: RED }]]); const c = cam(36);
    return { scene: s, camera: c, update(t) { capUpd(ls, t); sm.userData.parts.armR.rotation.set(-1.2, 0, -0.4 + Math.sin(t * 3) * 0.2); look(c, [0, 2.6, 7.2 - t * 0.3], [0, 2.4, 0.6], 1); } }; }],
  [39.72, () => { const s = new THREE.Scene(); const { ph } = stadium(s); const ls = caps(s, [['EVERYONE WAITED FOR...', 4.4, 0.2, { w: 2.4, h: 0.4 }], ['ONE SONG', 3.8, 1.2, { w: 2.0, fg: GOLD }]]); const c = cam(40);
    return { scene: s, camera: c, update(t) { capUpd(ls, t); look(c, [8 * Math.cos(t * 0.3), 3.4, 10 * Math.sin(t * 0.3 + 1.6)], [0, 2.6, 0], 1); } }; }],
  [42.44, () => { const s = new THREE.Scene(); stadium(s); const k = char(s, K, 0, 0, 0, 'smile'); k.position.y = 0.4; spot(s, '#fff1d0', 200, [0, 12, 3], [0, 0.4, 0], 0.15); const c = cam(34);
    const ls = caps(s, [['"I WANNA PERFORM', 4.9, 1.4, { w: 1.9, h: 0.32 }], ['THEIR FAVORITE SONG..."', 4.5, 1.9, { w: 1.9, h: 0.32 }], ['"...BUT YOU KNOW', 4.1, 3.4, { w: 1.9, h: 0.32, fg: GOLD }], ['THEY LOVE TO SUE"', 3.7, 4.0, { w: 1.9, h: 0.32, fg: GOLD }]]);
    return { scene: s, camera: c, update(t) { capUpd(ls, t); k.userData.parts.mouth.scale.set(1, 1 + Math.abs(Math.sin(t * 9)) * 1.2, 1); look(c, [0, 3.0, 8.6 - t * 0.15], [0, 3.0, 0], 1); } }; }],
  [48.54, () => { const s = new THREE.Scene(); const { ph } = stadium(s); const k = char(s, K, 0, 0, 0, 'angry'); k.position.y = 0.4; spot(s, RED, 260, [0, 12, 3], [0, 0.4, 0], 0.25); const ls = caps(s, [['THE BEAT DROPS', 4.6, 0.05, { w: 2.3, bg: RED }]]); const c = cam(40);
    return { scene: s, camera: c, update(t) { capUpd(ls, t); const sh = Math.max(0, 1 - t * 2) * 0.15; look(c, [Math.sin(t * 50) * sh, 2.6 + Math.cos(t * 40) * sh, 5.4], [0, 2.2, 0], 1); pose(k, 'cheer', t); } }; }],
  [50.24, () => { const s = new THREE.Scene(); const { ph } = stadium(s); const ls = caps(s, [['THE WHOLE STADIUM', 4.6, 0.1, { w: 2.4, h: 0.42 }], ['SANG ALONG', 4.05, 0.7, { w: 2.0, fg: GOLD }]]); const c = cam(44);
    return { scene: s, camera: c, update(t) { ph.forEach((p, i) => p.position.y += Math.sin(t * 8 + i) * 0.01); capUpd(ls, t); look(c, [0, 6, 14 - t], [0, 3, 0], 1); } }; }],
  [52.64, () => { const s = new THREE.Scene(); stadium(s); const k = char(s, K, 0, 0, 0, 'smile'); k.position.y = 0.4; spot(s, '#fff1d0', 200, [0, 12, 3], [0, 0.4, 0], 0.15); const rec = txt('● LIVE', { w: 0.9, h: 0.3, bg: RED }); s.add(rec); const c = cam(26);
    return { scene: s, camera: c, update(t) { look(c, [0, 2.4, 4.6 - t * 0.2], [0, 2.3, 0], 1); const d = new THREE.Vector3(); c.getWorldDirection(d); rec.position.copy(c.position).addScaledVector(d, 2).add(new THREE.Vector3(-0.35, 0.75, 0)); rec.quaternion.copy(c.quaternion); rec.visible = Math.floor(t * 2) % 2 === 0; setFace(k, t > 2.0 ? 'smile' : 'neutral'); } }; }],
  [57.08, () => { const s = plain('#0e0e14'); let num = txt('0', { w: 2.1, h: 0.8, bg: '#0e0e14', font: 'bold 220px Arial Black' }); put(s, num, 0, 0, 0); const ls = caps(s, [['MOST-WATCHED HALFTIME', 1.4, 0.2, { w: 2.0, h: 0.4, fg: GOLD, bg: '#0e0e14' }], ['SHOW EVER', 0.9, 0.5, { w: 1.6, h: 0.4, fg: GOLD, bg: '#0e0e14' }]]); let last = ''; const c = cam(34);
    return { scene: s, camera: c, update(t) { const v = Math.round(133500000 * ease(t / 1.8)).toLocaleString('en-US'); if (v !== last) { last = v; num.material = txt(v, { w: 2.1, h: 0.8, bg: '#0e0e14', font: 'bold 220px Arial Black' }).material; } capUpd(ls, t); look(c, [0, 0.5, 6], [0, 0.5, 0], 1); } }; }],
  [60.38, () => { const s = plain('#0a0e1a'); const d = char(s, D, 0, 0, 0, 'angry'); spot(s, '#9ad0ff', 120, [0, 8, 3], [0, 1, 0], 0.3); const ls = caps(s, [['DRAKE WASN\'T LAUGHING', 4.0, 0.2, { w: 2.4, h: 0.42, bg: BLUE }]]); const c = cam(34);
    return { scene: s, camera: c, update(t) { capUpd(ls, t); look(c, [0, 2.6, 5.6 - t * 0.3], [0, 2.4, 0], 1); } }; }],
  [62.26, () => { const s = plain('#1a1a22'); const p = new THREE.Group(); s.add(p); put(p, B(2.2, 2.8, 0.02, '#f4ecd8')); put(p, txt('LAWSUIT', { w: 1.8, h: 0.4, bg: '#f4ecd8', fg: INK, glow: 0.3 }), 0, 1.0, 0.02); put(p, txt('DRAKE v. UNIVERSAL', { w: 1.9, h: 0.3, bg: '#f4ecd8', fg: RED, glow: 0.3 }), 0, 0.5, 0.02); for (let i = 0; i < 6; i++) put(p, B(1.7, 0.04, 0.02, '#9a9aa0'), 0, 0.1 - i * 0.24, 0.015);
    const ls = caps(s, [['"THEY HELPED SPREAD LIES"', -1.8, 2.0, { w: 2.4, h: 0.36, fg: '#9ad0ff' }], ['— DRAKE\'S CLAIM', -2.3, 2.4, { w: 1.6, h: 0.28, fg: '#9a94a6' }]]); const c = cam(34);
    return { scene: s, camera: c, update(t) { p.position.y = 3 * (1 - ease(t / 0.5)); capUpd(ls, t); look(c, [0, 0, 7.2], [0, -0.1, 0], 1); } }; }],
  [67.34, () => { const s = plain('#1a1410'); put(s, B(4, 1.2, 1.2, '#5a3a22'), 0, -1.2, 0); const g = gavel(); put(s, g, 0.4, 0.2, 0.2); const ls = caps(s, [['OCTOBER 2025', 2.4, 0.2, { w: 2.0, fg: GOLD, bg: '#1a1410' }], ['CASE DISMISSED', 1.7, 1.6, { w: 2.3, bg: RED }], ['"OPINION, NOT FACT"', 1.05, 3.4, { w: 2.3, h: 0.4 }]]); const c = cam(34);
    return { scene: s, camera: c, update(t) { const hit = t > 1.4 ? Math.max(0, 1 - (t - 1.4) * 5) : 0; g.rotation.z = t < 1.4 ? -0.6 * ease(t / 1.2) : -0.6 + 0.9 * Math.min(1, (t - 1.4) * 8); capUpd(ls, t); look(c, [0, 0.8 + hit * 0.05, 7], [0, 0.6, 0], 1); } }; }],
  [73.42, () => { const s = plain('#1a1a22'); const p = new THREE.Group(); s.add(p); put(p, B(2.2, 2.8, 0.02, '#f4ecd8')); put(p, txt('NOTICE OF APPEAL', { w: 1.9, h: 0.36, bg: '#f4ecd8', fg: INK, glow: 0.3 }), 0, 1.0, 0.02); for (let i = 0; i < 6; i++) put(p, B(1.7, 0.04, 0.02, '#9a9aa0'), 0, 0.4 - i * 0.24, 0.015);
    const ls = caps(s, [['STILL IN COURT ⚖', -1.8, 1.3, { w: 2.2, h: 0.42, fg: GOLD }]]); const c = cam(34);
    return { scene: s, camera: c, update(t) { p.rotation.z = Math.sin(t) * 0.03; capUpd(ls, t); look(c, [0, 0, 7.0 - t * 0.2], [0, -0.1, 0], 1); } }; }],
  [76.9, () => { const s = new THREE.Scene(); stadium(s); const k = char(s, K, 0, 0, 0, 'smile'); k.position.y = 0.4; spot(s, '#fff1d0', 200, [0, 12, 3], [0, 0.4, 0], 0.15); const ls = caps(s, [['THE FINAL BLOW?', 4.4, 0.2, { w: 2.3, fg: GOLD }]]); const c = cam(36);
    return { scene: s, camera: c, update(t) { capUpd(ls, t); look(c, [0, 2.6, 7.4], [0, 2.4, 0], 1); } }; }],
  [79.66, () => { const s = plain('#08070c'); const k = char(s, K, -0.9, 0, 0.4, 'angry'); const d = char(s, D, 0.9, 0, -0.4, 'angry'); put(s, B(0.04, 6, 0.05, '#ffffff'), 0, 2, -0.5); const ls = caps(s, [['OR NOT OVER?', 4.2, 0.2, { w: 2.2, fg: '#9ad0ff' }]]); const c = cam(36);
    return { scene: s, camera: c, update(t) { capUpd(ls, t); look(c, [0, 2.4, 9.6], [0, 2.2, 0], 1); } }; }],
  [82.04, () => { const s = plain('#08070c'); const k = char(s, K, -0.9, 0, 0.4, 'neutral'); const d = char(s, D, 0.9, 0, -0.4, 'neutral'); const ls = caps(s, [['WHAT DO YOU THINK?', 4.4, 0.1, { w: 2.3, fg: INK, bg: GOLD }], ['COMMENT BELOW ↓', 3.8, 0.5, { w: 2.1, h: 0.42 }]]); const c = cam(36);
    return { scene: s, camera: c, update(t) { capUpd(ls, t); look(c, [0, 2.4, 9.8 - t * 0.2], [0, 2.2, 0], 1); } }; }],
];
export const SHOTS = L.map(([a, f], i) => [a, i + 1 < L.length ? L[i + 1][0] : DURATION, f]);
export const flash = (t) => (t >= 48.54 && t < 48.66 ? 1 : 0);
