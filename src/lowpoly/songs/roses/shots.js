// "Roses" story Short: Grandma Portia, the waiting room, and the NBA question.
import * as THREE from 'three';
import { setFace, KANYE_CAST as KC } from '../../characters.js';
import { B, put, mesh, lights, spot, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3, label } from '../../kit.js';

export const DURATION = 71.9;
const K = KC.KANYE_2003;
const GRANDMA = { skin: '#6a3f26', hair: 'bun', hairColor: '#e0dcd4', glasses: true, dress: true, topColor: '#c84a6a', scarf: '#f2ece0', shoes: '#3a2a20', height: 0.9 };
const AUNTIE = { skin: '#7a4a2e', hair: 'long', hairColor: '#1a120c', dress: true, topColor: '#3a8fd6', shoes: '#1d1d22' };
const COUSIN = { skin: '#5e3a24', hair: 'braids', hairColor: '#120d0a', top: 'hoodie', topColor: '#c8282a', pants: '#2a2c36', shoes: '#f2f2f2', height: 0.9 };
const UNCLE = { skin: '#6e4228', hair: 'fade', beard: true, hairColor: '#5a5450', top: 'jacket', topColor: '#3a5a3a', inner: '#e8e2d4', pants: '#2a2a30', shoes: '#141414' };
const PLAYER = { skin: '#5a3420', hair: 'fade', top: 'tee', topColor: '#5a2a8a', pants: '#5a2a8a', shoes: '#f2f2f2', height: 1.15 };

function room(s, col = '#1a1420', floor = '#2a2026') { put(s, B(30, 0.1, 30, floor), 0, 0, 0); put(s, B(30, 12, 0.2, col), 0, 6, -4); }
function hosp(s, dim = false) { s.background = new THREE.Color(dim ? '#1a2630' : '#2a3a44'); lights(s, { hemi: dim ? 0.5 : 1.0, keyI: dim ? 0.5 : 1.0, key: '#e0f0ff', sky: '#e0f0ff' }); room(s, '#c8d8e0', '#a8b8c0'); }
function monitor() { const g = new THREE.Group(); put(g, B(1.4, 1.0, 0.12, '#111')); const scr = B(1.25, 0.85, 0.02, '#061a0a', { emissive: '#0a2a10', emissiveIntensity: 0.6 }); put(g, scr, 0, 0, 0.07);
  const pts = []; for (let i = 0; i < 24; i++) { const p = B(0.045, 0.045, 0.02, '#3aff6a', { emissive: '#3aff6a', emissiveIntensity: 1.8 }); put(g, p, -0.58 + i * 0.05, 0, 0.09); pts.push(p); }
  g.userData.beat = (t, flat = false) => pts.forEach((p, i) => { const ph = ((t * 1.2 * 24) - i) % 24; p.position.y = flat ? 0 : (Math.abs(ph - 2) < 1 ? 0.3 * (1 - Math.abs(ph - 2)) : 0) - (Math.abs(ph - 3) < 1 ? 0.12 * (1 - Math.abs(ph - 3)) : 0); p.material.emissiveIntensity = 0.4 + 1.6 * clamp(1 - (((t * 1.2 * 24) - i) % 24) / 24); });
  return g; }
function bed(s, x = 0, z = 0) { const g = new THREE.Group(); put(s, g, x, 0, z); put(g, B(1.2, 0.6, 2.6, '#e8e8f0'), 0, 0.5, 0); put(g, B(1.1, 0.2, 0.5, '#ffffff'), 0, 0.9, -1.0); put(g, B(1.25, 1.0, 0.1, '#8a9aa8'), 0, 0.9, -1.32); return g; }
function rose(col = '#c8102a') { const g = new THREE.Group(); put(g, B(0.03, 0.9, 0.03, '#3a7a3a'), 0, 0.45, 0); put(g, mesh(new THREE.IcosahedronGeometry(0.11, 0), col, { emissive: col, emissiveIntensity: 0.3 }), 0, 0.95, 0); const lf = B(0.14, 0.02, 0.07, '#3a8a3a'); lf.rotation.z = 0.5; put(g, lf, 0.06, 0.5, 0); return g; }
function ball() { const g = new THREE.Group(); put(g, mesh(new THREE.IcosahedronGeometry(0.25, 1), '#e07a2a')); const r = mesh(new THREE.TorusGeometry(0.25, 0.012, 4, 16), '#1d1d22'); g.add(r); const r2 = r.clone(); r2.rotation.y = Math.PI / 2; g.add(r2); return g; }

export const SHOTS = [
  // 1. HOOK: a heart monitor spikes, a giant ? slams in: THE QUESTION NO HOSPITAL COULD ANSWER.
  [0, 2.8, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0a0c10'); lights(s, { hemi: 0.6, keyI: 0.6 });
    const m = monitor(); put(s, m, 0, 0.15, 0); m.scale.setScalar(0.85);
    const q = label('?', { w: 1.4, h: 1.4, bg: '#0a0c10', fg: '#ff3a4a', glow: 1.6, font: 'bold 900px Arial Black' }); put(s, q, 0, 1.55, 0.2);
    const t1 = label('THE QUESTION', { w: 2.2, h: 0.4, bg: '#0a0c10', fg: '#ffffff', glow: 1.2 }); put(s, t1, 0, -0.75, 0.1);
    const t2 = label('NO HOSPITAL', { w: 2.2, h: 0.4, bg: '#0a0c10', fg: '#ff3a4a', glow: 1.3 }); put(s, t2, 0, -1.22, 0.1);
    const t3 = label('COULD ANSWER', { w: 2.2, h: 0.4, bg: '#0a0c10', fg: '#ffffff', glow: 1.2 }); put(s, t3, 0, -1.69, 0.1);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      m.userData.beat(t); q.scale.setScalar(ease((t - 0.05) / 0.15) * (1 + 0.08 * Math.max(0, Math.sin(t * 7.5))));
      [t1, t2, t3].forEach((l, i) => l.scale.setScalar(ease((t - 0.35 - i * 0.25) / 0.15)));
      look(c, [0, -0.15, 9.0 - t * 0.3], [0, -0.15, 0], 1);
    } };
  }],
  // 2. Hospital doors burst open; camera rushes down the corridor.
  [2.8, 5.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a3a44'); lights(s, { hemi: 1.0, keyI: 0.8, key: '#e0f0ff', sky: '#e0f0ff' });
    put(s, B(4, 0.1, 40, '#a8b8c0'), 0, 0, -10); for (const x of [-2, 2]) put(s, B(0.1, 4, 40, '#c8d8e0'), x, 2, -10); put(s, B(4, 0.1, 40, '#e0e8f0'), 0, 4, -10);
    for (let i = 0; i < 8; i++) put(s, B(1.2, 0.05, 0.4, '#ffffff', { emissive: '#e0f0ff', emissiveIntensity: 1.5 }), 0, 3.95, -2 - i * 3);
    const dl = new THREE.Group(), dr = new THREE.Group(); put(s, dl, -1, 0, 0); put(s, dr, 1, 0, 0); put(dl, B(1, 2.6, 0.08, '#8aa0b0'), 0.5, 1.3, 0); put(dr, B(1, 2.6, 0.08, '#8aa0b0'), -0.5, 1.3, 0);
    const cross = new THREE.Group(); put(s, cross, 0, 3.2, 0.1); put(cross, B(0.5, 0.14, 0.05, '#ff2a3a', { emissive: '#ff2a3a', emissiveIntensity: 1.5 })); put(cross, B(0.14, 0.5, 0.05, '#ff2a3a', { emissive: '#ff2a3a', emissiveIntensity: 1.5 }));
    const c = cam(50);
    return { scene: s, camera: c, update(t) { const k = ease(t / 0.4); dl.rotation.y = -1.4 * k; dr.rotation.y = 1.4 * k; c.position.set(0, 1.7, 3 - Math.max(0, t - 0.3) * 6); c.lookAt(0, 1.6, c.position.z - 10); } };
  }],
  // 3. "It's 2005.": the year slams onto screen over a spinning record.
  [5.5, 7.2, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a0e24'); lights(s, { hemi: 0.8, keyI: 1.0, sky: '#c8a8ff' });
    const disc = mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.08, 24), '#1e1a26', { roughness: 0.25, metalness: 0.3 }); s.add(disc);
    const yr = label('2005', { w: 2.0, h: 0.8, bg: '#1a0e24', fg: '#ffd36a', glow: 1.4 }); put(s, yr, 0, 1.2, 1);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { disc.rotation.y = -t * 3; yr.scale.setScalar(ease(t / 0.15) * (1 + 0.15 * Math.max(0, 1 - t * 4))); look(c, [0, 3, 5], [0, 0.6, 0], 1); } };
  }],
  // 4. "Making his second album... just become a star": in the studio, camera flashes pop around him.
  [7.2, 11.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.6, keyI: 0.8, key: '#ffd9a0' }); room(s, '#22181e', '#3a2a22');
    put(s, B(4, 0.9, 1.4, '#1d1d22'), 0, 0.45, -1.2);
    for (let i = 0; i < 4; i++) { const d = mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 16), '#d6a03a', { metalness: 0.7, roughness: 0.3, emissive: '#7a5a10', emissiveIntensity: 0.5 }); d.rotation.x = Math.PI / 2; put(s, d, -1.8 + i * 1.2, 3.4, -3.85); }
    const k = char(s, K, 0, 0, 0, 'smile');
    const fl = []; for (let i = 0; i < 6; i++) { const p = new THREE.PointLight('#ffffff', 0, 6, 1.2); p.position.set((rnd(i) - 0.5) * 6, 2 + rnd(i + 2) * 2, 3); s.add(p); fl.push(p); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) { fl.forEach((p, i) => { p.intensity = ((t * 3 + i * 0.37) % 1) < 0.08 && t > 2 ? 40 : 0; }); if (t > 2) pose(k, 'cheer'); look(c, lerp3([1.4, 2.4, 6.6], [0.8, 2.3, 5.4], ease(t / 4.4)), [0, 1.8, -0.6], 1); } };
  }],
  // 5. "Then he gets a call from Chicago": his phone buzzes on the desk — CHICAGO, HOME.
  [11.6, 14.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.5, keyI: 0.7 }); put(s, B(6, 0.1, 4, '#1d1d22'), 0, -0.05, 0);
    const ph = new THREE.Group(); s.add(ph); put(ph, B(0.7, 0.06, 1.3, '#111')); const scr = B(0.6, 0.02, 1.15, '#3a8fd6', { emissive: '#3a8fd6', emissiveIntensity: 0.9 }); put(ph, scr, 0, 0.04, 0);
    const lb = label('CHICAGO — HOME', { w: 0.58, h: 0.16, bg: '#3a8fd6', fg: '#ffffff', glow: 1 }); lb.rotation.x = -Math.PI / 2; put(ph, lb, 0, 0.06, -0.25);
    const c = cam(30);
    return { scene: s, camera: c, update(t) { const r = Math.sin(t * 50) * (Math.sin(t * 5) > 0 ? 1 : 0); ph.position.x = r * 0.015; ph.rotation.y = r * 0.05; look(c, [0.2, 2.6, 1.4], [0, 0, 0], 1); } };
  }],
  // 6. "His grandmother, Portia... is in the hospital": she lies in a hospital bed; her name appears.
  [14.4, 17.7, () => {
    const s = new THREE.Scene(); hosp(s); bed(s);
    const g = char(s, GRANDMA, 0, 0, 0, 'neutral'); g.rotation.x = -Math.PI / 2; g.position.set(0, 0.95, 1.0); g.userData.parts.eyes.forEach((e) => e.scale.set(1, 0.2, 1));
    const m = monitor(); put(s, m, -1.4, 1.7, -1.1); m.scale.setScalar(0.6);
    const nm = label('PORTIA', { w: 1.4, h: 0.4, bg: '#2a3a44', fg: '#ffd9e0', glow: 1.1, font: 'italic bold 150px Georgia, serif' }); put(s, nm, 0, 2.3, -0.6);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { m.userData.beat(t); nm.scale.setScalar(ease((t - 0.5) / 0.25)); look(c, lerp3([2.2, 3.4, 4.2], [1.6, 3.0, 3.4], ease(t / 3.3)), [0, 1.2, -0.2], 1); } };
  }],
  // 7. "So he flies home": a plane over the Chicago skyline at night.
  [17.7, 19.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b0d24'); lights(s, { hemi: 0.5, keyI: 0.4 });
    put(s, B(40, 0.1, 40, '#1a1a24'), 0, -0.05, 0);
    [[-3, 3], [-2, 5], [-1, 4], [0, 8], [1, 5.5], [2, 6.5], [3, 4]].forEach(([x, h], i) => { put(s, B(0.9, h, 0.9, '#2e3448'), x, h / 2, -6); for (let r = 0; r < h / 0.6 - 1; r++) if (rnd(i * 9 + r) > 0.4) put(s, B(0.2, 0.22, 0.02, '#ffd27a', { emissive: '#ffb347', emissiveIntensity: 1 }), x - 0.2 + (r % 2) * 0.4, 0.5 + r * 0.6, -5.54); });
    const pl = new THREE.Group(); s.add(pl); put(pl, B(1.4, 0.22, 0.22, '#f2f2f2')); put(pl, B(0.35, 0.04, 1.4, '#f2f2f2'), 0.1, 0, 0); put(pl, B(0.22, 0.35, 0.04, '#c8282a'), -0.6, 0.22, 0); put(pl, B(0.06, 0.06, 0.06, '#ff2a2a', { emissive: '#ff2a2a', emissiveIntensity: 2 }), 0.1, 0, 0.72);
    const c = cam(38);
    return { scene: s, camera: c, update(t) { pl.position.set(-3 + t * 2.6, 5.4 - t * 0.5, -3); pl.rotation.z = -0.1; look(c, [0, 3, 8], [0, 4, -4], 1); } };
  }],
  // 8. "And the waiting room is chaos": a crowded waiting room under hospital light.
  [19.9, 22.3, () => {
    const s = new THREE.Scene(); hosp(s);
    for (let i = 0; i < 5; i++) put(s, B(0.7, 0.5, 0.7, '#5a7a9a'), -2.4 + i * 1.2, 0.25, -2.6);
    const ps = [[AUNTIE, -1.6, -1], [COUSIN, -0.5, 0.2], [UNCLE, 0.7, -0.6], [{ ...AUNTIE, topColor: '#d6a03a', hair: 'puffs' }, 1.7, 0.3], [{ ...COUSIN, topColor: '#3a9e5a', hair: 'fade' }, -2.4, 0.5]].map(([sp, x, z], i) => char(s, sp, x, z, (rnd(i) - 0.5) * 1.5, 'angry'));
    const c = cam(36);
    return { scene: s, camera: c, update(t) { ps.forEach((p, i) => { p.userData.parts.armR.rotation.z = -0.8 - Math.abs(Math.sin(t * 6 + i)) * 0.8; p.rotation.y += Math.sin(t * 3 + i) * 0.01; }); look(c, lerp3([0, 3.2, 9], [0, 3.0, 8], ease(t / 2.4)), [0, 1.6, -0.5], 1); } };
  }],
  // 9. "Aunties. Cousins. Family he hasn't seen in years.": relatives pop in one by one with name tags.
  [22.3, 26.4, () => {
    const s = new THREE.Scene(); hosp(s);
    const sp = [[AUNTIE, 'AUNTIE'], [COUSIN, 'COUSIN'], [UNCLE, 'UNCLE']];
    const ps = sp.map(([spec, tag], i) => { const p = char(s, spec, (i - 1) * 1.2, 0, 0, 'smile'); const l = label(tag, { w: 0.9, h: 0.28, bg: '#ffffff', fg: '#c8282a', glow: 0.6 }); put(s, l, (i - 1) * 1.2, 3.25, 0.3); return [p, l]; });
    const c = cam(34);
    return { scene: s, camera: c, update(t) { ps.forEach(([p, l], i) => { const k = ease((t - 0.2 - i * 0.9) / 0.2); p.scale.setScalar(Math.max(0.001, k)); l.scale.setScalar(Math.max(0.001, k)); }); look(c, [0, 2.0, 10.4], [0, 1.7, 0], 1); } };
  }],
  // 10. "Everybody arguing. Everybody scared.": red '!' bubbles bounce over angry faces; the camera shakes.
  [26.4, 29.4, () => {
    const s = new THREE.Scene(); hosp(s); s.background = new THREE.Color('#3a2a30');
    const a = char(s, AUNTIE, -0.6, 0, 0.7, 'angry'); const b = char(s, UNCLE, 0.6, 0, -0.7, 'angry');
    const bb = [0, 1].map((i) => { const l = label('!', { w: 0.5, h: 0.5, bg: '#e02a2a', fg: '#ffffff', glow: 1 }); s.add(l); return l; });
    const c = cam(32);
    return { scene: s, camera: c, update(t) { bb[0].position.set(-0.6, 3.3 + Math.abs(Math.sin(t * 9)) * 0.15, 0.3); bb[1].position.set(0.6, 3.3 + Math.abs(Math.sin(t * 9 + 1.5)) * 0.15, 0.3); a.userData.parts.armR.rotation.z = -1.2 - Math.abs(Math.sin(t * 8)) * 0.6; b.userData.parts.armL.rotation.z = 1.2 + Math.abs(Math.sin(t * 8 + 1)) * 0.6; const sh = 0.03; look(c, [Math.sin(t * 47) * sh, 2.4 + Math.cos(t * 41) * sh, 5.6], [0, 2.2, 0], 1); } };
  }],
  // 11. "Kanye just sits there... listening to the machines beep": alone in a chair, the monitor glowing beside him.
  [29.4, 34.0, () => {
    const s = new THREE.Scene(); hosp(s, true);
    const k = char(s, K, 0, 0, 0.3, 'sad'); pose(k, 'sit'); k.position.y = 0.85; put(s, B(0.8, 0.85, 0.7, '#5a7a9a'), 0, 0.43, -0.1);
    const m = monitor(); put(s, m, 1.5, 1.8, -1.0); m.rotation.y = -0.4;
    const c = cam(34);
    return { scene: s, camera: c, update(t) { m.userData.beat(t); look(c, lerp3([-1.6, 2.4, 6.4], [-1.0, 2.3, 5.2], ease(t / 4.6)), [0.5, 1.7, -0.3], 1); } };
  }],
  // 12. "The woman who used to cook for the whole family": sepia flashback — Grandma at the stove, steam rising, kids at the table.
  [34.0, 37.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#c8a070'); lights(s, { hemi: 1.1, keyI: 1.2, key: '#ffd9a0', sky: '#ffe0b0' }); room(s, '#b08a60', '#8a6a48');
    put(s, B(1.6, 1.0, 0.9, '#e8e2d4'), -1.0, 0.5, -2.8); const pot = put(s, mesh(new THREE.CylinderGeometry(0.3, 0.26, 0.35, 10), '#5a5a62', { metalness: 0.5 }), -1.0, 1.18, -2.7);
    const steam = []; for (let i = 0; i < 8; i++) { const p = mesh(new THREE.IcosahedronGeometry(0.1, 0), '#ffffff'); p.material.transparent = true; s.add(p); steam.push(p); }
    const g = char(s, GRANDMA, -1.0, -1.9, Math.PI * 0.85, 'smile'); g.userData.parts.armR.rotation.x = -1.2;
    put(s, B(1.6, 0.08, 1.0, '#7a4a2a'), 1.0, 0.8, 0); for (const [x, z] of [[0.3, -0.4], [1.7, -0.4], [0.3, 0.4], [1.7, 0.4]]) put(s, B(0.06, 0.8, 0.06, '#5a3a22'), x, 0.4, z);
    const kid = char(s, KC.YOUNG_KANYE, 1.0, 0.9, Math.PI, 'smile');
    const c = cam(34);
    return { scene: s, camera: c, update(t) { steam.forEach((p, i) => { const k = (t * 0.6 + i / 8) % 1; p.position.set(-1.0 + Math.sin(k * 6 + i) * 0.1, 1.4 + k * 1.4, -2.7); p.material.opacity = 1 - k; p.scale.setScalar(0.6 + k); }); kid.position.y = Math.abs(Math.sin(t * 5)) * 0.06; pot; look(c, lerp3([0.6, 2.8, 8.6], [0.3, 2.6, 7.6], ease(t / 3.7)), [0, 1.3, -1.2], 1); } };
  }],
  // 13. "Then, he thinks about something else": push in on his eyes; a thought bubble pops.
  [37.7, 40.2, () => {
    const s = new THREE.Scene(); hosp(s, true);
    const k = char(s, K, 0, 0, 0, 'neutral');
    const tb = label('…', { w: 0.8, h: 0.5, bg: '#ffffff', fg: '#1d1d22', glow: 0.6 }); s.add(tb);
    const c = cam(28);
    return { scene: s, camera: c, update(t) { tb.position.set(0.8, 3.2, 0.2); tb.scale.setScalar(ease((t - 0.8) / 0.25)); k.userData.parts.head.rotation.y = -0.2 * ease((t - 0.4) / 0.6); look(c, [0, 2.5, 4.4 - t * 0.5], [0.2, 2.5, 0], 1); } };
  }],
  // 14. "Basketball legend MAGIC JACKSON" (deliberate slip): a player in purple and gold dribbles under arena lights.
  [40.2, 43.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#14101e'); lights(s, { hemi: 0.6, keyI: 0.8 });
    put(s, B(16, 0.1, 12, '#c8904a'), 0, -0.05, 0); put(s, B(16, 0.02, 0.06, '#ffffff'), 0, 0.01, 1);
    const p = char(s, PLAYER, 0, 0, 0.3, 'smile'); const num = label('32', { w: 0.4, h: 0.3, bg: '#5a2a8a', fg: '#ffd36a', glow: 0.8 }); put(p.userData.parts.body, num, 0, 1.6, 0.23);
    const bl = ball(); s.add(bl);
    const nm = label('MAGIC JACKSON', { w: 2.2, h: 0.45, bg: '#14101e', fg: '#ffd36a', glow: 1.3 }); put(s, nm, 0, 3.6, -1);
    spot(s, '#fff1d0', 100, [0, 9, 3], [0, 0.5, 0], 0.35);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { const d = Math.abs(Math.sin(t * 6)); bl.position.set(0.65, 0.25 + d * 1.0, 0.5); p.userData.parts.armR.rotation.x = -0.6 - d * 0.4; nm.scale.setScalar(ease((t - 0.3) / 0.2)); look(c, lerp3([0, 2.2, 7.4], [0, 2.4, 6.4], ease(t / 2.9)), [0, 2.0, 0], 1); } };
  }],
  // 15. "...told the world he had HIV": a podium crowded with microphones; camera flashes.
  [43.1, 45.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a22'); lights(s, { hemi: 0.6, keyI: 0.8 }); room(s, '#2a2a34', '#3a3a44');
    put(s, B(1.4, 1.3, 0.6, '#3a2a1e'), 0, 0.65, 0.4);
    for (let i = 0; i < 7; i++) { const m = new THREE.Group(); put(s, m, -0.45 + i * 0.15, 1.3, 0.75); put(m, B(0.03, 0.3, 0.03, '#333'), 0, 0.15, 0); put(m, mesh(new THREE.IcosahedronGeometry(0.05, 0), ['#c8282a', '#3a8fd6', '#ffd36a', '#3a9e5a'][i % 4]), 0, 0.32, 0); m.rotation.x = -0.4; }
    const p = char(s, { ...PLAYER, top: 'jacket', topColor: '#1d1d22', inner: '#f2f2f2', pants: '#1d1d22' }, 0, -0.1, 0, 'neutral');
    const fl = []; for (let i = 0; i < 5; i++) { const l = new THREE.PointLight('#ffffff', 0, 7, 1.2); l.position.set(-3 + i * 1.5, 2.2, 4); s.add(l); fl.push(l); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) { fl.forEach((l, i) => { l.intensity = ((t * 4 + i * 0.29) % 1) < 0.1 ? 40 : 0; }); look(c, lerp3([0, 2.3, 8.4], [0, 2.3, 7.4], ease(t / 2.8)), [0, 2.0, 0], 1); } };
  }],
  // 16. "With the best doctors money could buy... he survived": a golden room, a team of doctors, a steady heartbeat.
  [45.9, 50.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#3a2a10'); lights(s, { hemi: 1.0, keyI: 1.2, key: '#ffd890', sky: '#ffe0a0' }); room(s, '#6a4a1a', '#8a6a2a');
    const docs = [-1.4, -0.5, 0.5, 1.4].map((x, i) => char(s, KC.DOCTOR, x, -0.4 + Math.abs(x) * 0.3, -x * 0.25, 'smile'));
    const stacks = []; for (let i = 0; i < 6; i++) { const st = B(0.5, 0.06, 0.25, '#5a9a4a'); put(s, st, -2.2 + (i % 2) * 4.4, 0.05 + Math.floor(i / 2) * 0.07, 1.2); stacks.push(st); }
    const m = monitor(); put(s, m, 0, 3.3, -3.8);
    const c = cam(36);
    return { scene: s, camera: c, update(t) { m.userData.beat(t); docs.forEach((d, i) => { d.position.y = Math.max(0, Math.sin(t * 4 - i)) * 0.05; }); look(c, lerp3([0, 2.6, 8.4], [0, 2.4, 7.2], ease(t / 4.1)), [0, 2.0, 0], 1); } };
  }],
  // 17. "So Kanye asks:": he looks up from his chair, straight at us.
  [50.0, 52.0, () => {
    const s = new THREE.Scene(); hosp(s, true);
    const k = char(s, K, 0, 0, 0, 'angry'); pose(k, 'sit'); k.position.y = 0.85; put(s, B(0.8, 0.85, 0.7, '#5a7a9a'), 0, 0.43, -0.1);
    const c = cam(30);
    return { scene: s, camera: c, update(t) { k.userData.parts.head.rotation.x = 0.4 * (1 - ease(t / 0.6)); look(c, [0, 2.2, 5.6 - t * 0.3], [0, 1.9, 0], 1); } };
  }],
  // 18. QUOTE (the question itself): "You telling me that if my grandma's in the NBA... right now she'd be okay?"
  [52.0, 57.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#14101e'); lights(s, { hemi: 0.9, keyI: 1.0, sky: '#c8a8ff' });
    const F = 'italic bold 120px Georgia, serif';
    const qs = [['"You telling me', '#ffffff'], ['that if my grandma\'s', '#ffffff'], ['in the NBA...', '#ffd36a'], ['right now', '#ffffff'], ['she\'d be okay?"', '#ff8aa0']].map(([tx, col], i) => { const q = label(tx, { w: 2.2, h: 0.42, bg: '#14101e', fg: col, glow: 1.1, font: F }); put(s, q, 0, 1.6 - i * 0.48, 0); return q; });
    const who = label('— KANYE WEST, ROSES', { w: 1.6, h: 0.2, bg: '#14101e', fg: '#c89aff', glow: 0.9 }); put(s, who, 0, -0.95, 0);
    const bl = ball(); put(s, bl, 0, 2.45, 0);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { [0, 0.5, 1.2, 2.9, 3.5].forEach((at, i) => qs[i].scale.setScalar(ease((t - at) / 0.2))); who.scale.setScalar(ease((t - 4.0) / 0.25)); bl.rotation.y = t * 2; bl.position.y = 2.45 + Math.abs(Math.sin(t * 4)) * 0.15; look(c, [0, 0.7, 8.6], [0, 0.7, 0], 1); } };
  }],
  // 19. "Rich people get the best care": a golden VIP door swings open to a line of doctors.
  [57.1, 59.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a2010'); lights(s, { hemi: 0.8, keyI: 1.0, key: '#ffd890' }); room(s, '#4a3a1a', '#5a4a2a');
    const door = new THREE.Group(); put(s, door, -0.7, 0, -3.8); put(door, B(1.4, 2.6, 0.12, '#d6a03a', { metalness: 0.7, roughness: 0.3 }), 0.7, 1.3, 0);
    const vip = label('VIP', { w: 0.9, h: 0.35, bg: '#1d1d22', fg: '#ffd36a', glow: 1.3 }); put(s, vip, 0, 2.95, -3.75);
    const glow = new THREE.PointLight('#ffe7a0', 0, 8, 1.2); glow.position.set(0, 1.6, -4.4); s.add(glow);
    const d = char(s, KC.DOCTOR, 0, -4.6, 0, 'smile');
    const c = cam(34);
    return { scene: s, camera: c, update(t) { door.rotation.y = 1.4 * ease(t / 0.5); glow.intensity = 24 * ease(t / 0.5); d.position.z = -4.6 + ease((t - 0.4) / 1.6) * 1.6; look(c, [0, 2.2, 3.4], [0, 1.8, -3], 1); } };
  }],
  // 20. "Everyone else... waits.": a long queue under a ticket counter stuck on 'NOW SERVING 12 — YOU: 99'; the clock spins.
  [59.7, 61.9, () => {
    const s = new THREE.Scene(); hosp(s, true);
    const ns = label('NOW SERVING 12', { w: 1.8, h: 0.4, bg: '#111', fg: '#ff3a3a', glow: 1.4, font: 'bold 130px Courier New, monospace' }); put(s, ns, 0, 3.6, -3.8);
    const tk = label('YOU: 99', { w: 1.0, h: 0.32, bg: '#f4ecd8', fg: '#1d1d22', glow: 0.5 }); put(s, tk, 0, 3.05, -3.8);
    const line = [AUNTIE, COUSIN, UNCLE, { ...AUNTIE, topColor: '#d6a03a' }, K].map((sp, i) => char(s, sp, 0.3 * Math.sin(i), -2.6 + i * 1.1, Math.PI, 'sad'));
    const c = cam(36);
    return { scene: s, camera: c, update(t) { line.forEach((p, i) => { p.userData.parts.head.rotation.x = 0.3; }); look(c, [5.4, 2.8, 2.4], [0, 1.8, -0.6], 1); } };
  }],
  // 21. "He called the song Roses": a bouquet of roses beside Grandma's bed; petals fall; the title blooms.
  [61.9, 68.4, () => {
    const s = new THREE.Scene(); hosp(s, true); bed(s, 0.5, 0);
    const g = char(s, GRANDMA, 0.5, 0, 0, 'smile'); g.rotation.x = -Math.PI / 2; g.position.set(0.5, 0.95, 1.0);
    put(s, B(0.6, 0.9, 0.6, '#d8d8e0'), -0.6, 0.45, -0.6); put(s, mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.35, 8), '#9fd0ee', { transparent: true, opacity: 0.7 }), -0.6, 1.07, -0.6);
    const rs = []; for (let i = 0; i < 7; i++) { const r = rose(); r.position.set(-0.6 + (rnd(i) - 0.5) * 0.25, 0.95, -0.6 + (rnd(i + 3) - 0.5) * 0.2); r.rotation.z = (rnd(i + 5) - 0.5) * 0.6; r.scale.setScalar(0.001); s.add(r); rs.push(r); }
    const petals = []; for (let i = 0; i < 16; i++) { const p = B(0.06, 0.01, 0.05, '#c8102a'); s.add(p); petals.push(p); }
    const tt = label('ROSES', { w: 2.0, h: 0.6, bg: '#1a2630', fg: '#ff4a6a', glow: 1.5, font: 'italic bold 170px Georgia, serif' }); put(s, tt, 0, 3.3, -1.4);
    const warm = new THREE.PointLight('#ffb0b0', 0, 6, 1.4); warm.position.set(-0.4, 2.4, 0.6); s.add(warm);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { rs.forEach((r, i) => r.scale.setScalar(Math.max(0.001, ease((t - 0.3 - i * 0.15) / 0.3)))); petals.forEach((p, i) => { const k = (t * 0.25 + rnd(i)) % 1; p.position.set(-0.6 + (rnd(i + 7) - 0.5) * 1.6, 2.6 - k * 2.4, -0.4 + (rnd(i + 9) - 0.5)); p.rotation.set(t * 2 + i, t, i); p.visible = t > 1.5; }); tt.scale.setScalar(ease((t - 0.4) / 0.3)); warm.intensity = 10 * ease((t - 1) / 2); look(c, lerp3([1.6, 3.0, 5.4], [1.0, 2.7, 4.4], ease(t / 6.5)), [0, 2.0, -0.6], 1.2); } };
  }],
  // 22. Outro: Kanye with Grandma and the family, together.
  [68.4, DURATION, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a1e16'); lights(s, { hemi: 0.9, keyI: 1.4, sky: '#ffe9c8', ground: '#2a1a10' }); room(s, '#3a2a1e', '#5a3e28');
    const cs = [char(s, AUNTIE, -1.8, -0.3, 0.3, 'smile'), char(s, GRANDMA, -0.6, 0.3, 0.15, 'smile'), char(s, K, 0.6, 0.3, -0.15, 'smile'), char(s, UNCLE, 1.8, -0.3, -0.3, 'smile')];
    const rs = rose(); put(s, rs, -0.25, 0.8, 0.9);
    const c = cam(36);
    return { scene: s, camera: c, update(t) { cs.forEach((ch, i) => { ch.position.y = Math.max(0, Math.sin(t * 5 - i * 0.7)) * 0.12 * (t < 1.5); }); look(c, lerp3([0, 2.4, 9.6], [0, 2.1, 8.2], ease(t / 3.5)), [0, 1.5, 0], 1); } };
  }],
];
