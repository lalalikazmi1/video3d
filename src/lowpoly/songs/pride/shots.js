// "PRIDE." story Short: the confession hiding right before HUMBLE.
import * as THREE from 'three';
import { setFace, CAST } from '../../characters.js';
import { B, put, mesh, lights, spot, stage, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3, label } from '../../kit.js';

export const DURATION = 79.0;
const K = CAST.KENDRICK;
const K_RED = { ...CAST.KENDRICK, topColor: '#c8282a', pants: '#2a1416', shoes: '#c8282a' };
const PRODUCER = { skin: '#8a5634', hair: 'long', hairColor: '#2a1a10', top: 'tee', topColor: '#e0b13a', pants: '#3a4a7a', shoes: '#f2f2f2', height: 0.95 };
const RED = '#d0202a';

function room(s, col = '#1a1420', floor = '#2a2026') { put(s, B(30, 0.1, 30, floor), 0, 0, 0); put(s, B(30, 12, 0.2, col), 0, 6, -4); }
function brick(s) { put(s, B(30, 12, 0.2, '#e8e4dc'), 0, 6, -4); for (let r = 0; r < 26; r++) for (let c = -12; c < 12; c++) put(s, B(0.9, 0.04, 0.02, '#c8c0b0'), c * 1.0 + (r % 2) * 0.5, r * 0.45, -3.88); put(s, B(30, 0.1, 30, '#3a3a40'), 0, 0, 0); }
function crown() { const g = new THREE.Group(); put(g, mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.16, 8, 1, true), '#e0b13a', { metalness: 0.7, roughness: 0.3, emissive: '#7a5a10', emissiveIntensity: 0.6, side: THREE.DoubleSide })); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; put(g, mesh(new THREE.ConeGeometry(0.06, 0.18, 4), '#e0b13a', { metalness: 0.7, emissive: '#7a5a10', emissiveIntensity: 0.6 }), Math.cos(a) * 0.28, 0.16, Math.sin(a) * 0.28); } return g; }
function track(n, name, col = '#ffffff', bg = '#1a1a1e', w = 2.2) { return label(`${n}   ${name}`, { w, h: 0.42, bg, fg: col, glow: 1.0 }); }
const TRACKS = ['BLOOD.', 'DNA.', 'YAH.', 'ELEMENT.', 'FEEL.', 'LOYALTY.', 'PRIDE.', 'HUMBLE.', 'LUST.', 'LOVE.'];

export const SHOTS = [
  // 1. HOOK: two Kendricks back to back — one red, one white — under the words HIS BIGGEST HIT HAS A SECRET TWIN.
  [0, 2.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0a0c'); lights(s, { hemi: 0.5, keyI: 0.6 }); room(s, '#140e10', '#1c1416');
    const a = char(s, K, -0.62, 0, -0.5, 'neutral'); const b = char(s, K_RED, 0.62, 0, 0.5, 'angry');
    spot(s, '#ffffff', 70, [-1.2, 7, 2], [-0.4, 1, 0], 0.3); spot(s, '#ff4040', 80, [1.2, 7, 2], [0.4, 1, 0], 0.3);
    const t = ['HIS BIGGEST HIT', 'HAS A', 'SECRET TWIN'].map((tx, i) => { const l = label(tx, { w: 2.2, h: 0.42, bg: '#0c0a0c', fg: i === 2 ? '#ff3a3a' : '#ffffff', glow: 1.3 }); put(s, l, 0, 4.3 - i * 0.5, 0.4); return l; });
    const c = cam(34);
    return { scene: s, camera: c, update(tt) { t.forEach((l, i) => l.scale.setScalar(ease((tt - 0.05 - i * 0.22) / 0.15))); a.rotation.y = -0.5 - ease(tt / 2.9) * 0.3; b.rotation.y = 0.5 + ease(tt / 2.9) * 0.3; look(c, [0, 2.6, 8.8 - tt * 0.3], [0, 2.6, 0], 1); } };
  }],
  // 2. "...and it's hiding right before it": a tracklist; '8 HUMBLE.' glows, the row above it is a blurred '???'.
  [2.9, 5.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0e0c0e'); lights(s, { hemi: 0.8, keyI: 1.0 });
    const r7 = track(7, '? ? ?', '#ff5a5a', '#2a0e10'); put(s, r7, 0, 0.4, 0); const r8 = track(8, 'HUMBLE.', '#ffffff', RED); put(s, r8, 0, -0.15, 0);
    const r6 = track(6, '●●●●●', '#5a5060'); put(s, r6, 0, 0.95, 0); const r9 = track(9, '●●●●●', '#5a5060'); put(s, r9, 0, -0.7, 0);
    const arrow = mesh(new THREE.ConeGeometry(0.12, 0.25, 3), '#ff3a3a', { emissive: '#ff3a3a', emissiveIntensity: 1 }); arrow.rotation.z = -Math.PI / 2; put(s, arrow, -1.35, 0.4, 0.1);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { r7.position.x = Math.sin(t * 30) * 0.015; arrow.position.x = -1.35 + Math.sin(t * 6) * 0.06; arrow.visible = t > 0.8; look(c, [0, 0.2, 7.6 - t * 0.3], [0, 0.2, 0], 1); } };
  }],
  // 3. "In 2017, Kendrick released DAMN.": Kendrick against a white brick wall, giant red DAMN. stamped above.
  [5.6, 9.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#e8e4dc'); lights(s, { hemi: 1.0, keyI: 1.2 }); brick(s);
    const k = char(s, K, 0, -2.6, 0, 'neutral');
    const dm = label('DAMN.', { w: 2.6, h: 0.85, bg: '#e8e4dc', fg: RED, glow: 0.4, font: 'bold 190px Arial Black, Arial' }); put(s, dm, 0, 4.0, -3.7);
    const yr = label('2017', { w: 0.8, h: 0.3, bg: '#e8e4dc', fg: '#1d1d22', glow: 0.2 }); put(s, yr, 0, 3.35, -3.7);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { dm.scale.setScalar(ease((t - 0.3) / 0.12) * (1 + 0.12 * Math.max(0, 1 - (t - 0.42) * 5))); yr.scale.setScalar(ease((t - 0.8) / 0.2)); look(c, lerp3([0, 2.6, 5.6], [0, 2.8, 4.6], ease(t / 3.9)), [0, 2.8, -3], 1); } };
  }],
  // 4. "Every song title is one word": titles flip past, one after another, each ending in a full stop.
  [9.5, 13.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#e8e4dc'); lights(s, { hemi: 1.0, keyI: 1.0 });
    const ws = ['BLOOD.', 'DNA.', 'YAH.', 'ELEMENT.', 'LOYALTY.'].map((w) => { const l = label(w, { w: 2.4, h: 0.7, bg: '#e8e4dc', fg: RED, glow: 0.4, font: 'bold 170px Arial Black, Arial' }); s.add(l); return l; });
    const c = cam(32);
    return { scene: s, camera: c, update(t) { const i = Math.min(4, Math.floor(t / 0.68)); ws.forEach((l, j) => { l.visible = j === i; const k = (t - j * 0.68) / 0.15; l.rotation.x = (1 - ease(k)) * -1.4; }); look(c, [0, 0, 5.2], [0, 0, 0], 1); } };
  }],
  // 5. "Every word... is a feeling. Fear. Lust. Love.": three words pop, each with its own colour.
  [13.0, 17.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141014'); lights(s, { hemi: 0.9, keyI: 1.0 });
    const ws = [['FEAR.', '#7a9aff'], ['LUST.', '#ff4aa0'], ['LOVE.', '#ff3a3a']].map(([w, col], i) => { const l = label(w, { w: 2.0, h: 0.65, bg: '#141014', fg: col, glow: 1.4, font: 'bold 170px Arial Black, Arial' }); put(s, l, 0, 1.0 - i * 0.85, 0); return l; });
    const c = cam(32);
    return { scene: s, camera: c, update(t) { [1.0, 1.9, 2.7].forEach((at, i) => { ws[i].scale.setScalar(ease((t - at) / 0.15)); ws[i].position.x = Math.sin(t * 2 + i) * 0.05; }); look(c, [0, 0.1, 6.6], [0, 0.1, 0], 1); } };
  }],
  // 6. "Track seven is called PRIDE.": a giant golden '7' turns, then PRIDE. slams under it.
  [17.3, 19.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a0a0c'); lights(s, { hemi: 0.8, keyI: 1.0 });
    const n = label('7', { w: 1.0, h: 1.0, bg: '#1a0a0c', fg: '#ffd36a', glow: 1.4, font: 'bold 800px Arial Black' }); put(s, n, 0, 0.9, 0);
    const p = label('PRIDE.', { w: 2.4, h: 0.8, bg: '#1a0a0c', fg: '#ff3a3a', glow: 1.6, font: 'bold 190px Arial Black, Arial' }); put(s, p, 0, -0.3, 0.1);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { n.rotation.y = (1 - ease(t / 0.5)) * Math.PI; p.scale.setScalar(ease((t - 0.6) / 0.12) * (1 + 0.12 * Math.max(0, 1 - (t - 0.72) * 5))); look(c, [0, 0.3, 5.6], [0, 0.3, 0], 1); } };
  }],
  // 7. "The beat is slow. Warped. Almost dizzy.": the world tilts and sways; a purple wave ripples behind him.
  [19.7, 23.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a0e2a'); lights(s, { hemi: 0.8, keyI: 0.8, sky: '#c89aff' });
    const k = char(s, K, 0, 0, 0, 'neutral');
    const wave = []; for (let i = 0; i < 30; i++) { const b = B(0.16, 0.16, 0.16, '#a86aff', { emissive: '#a86aff', emissiveIntensity: 1.1 }); s.add(b); wave.push(b); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) { wave.forEach((b, i) => b.position.set(-2.4 + i * 0.165, 2.2 + Math.sin(t * 1.5 + i * 0.35) * 0.5, -1.2)); k.rotation.z = Math.sin(t * 1.2) * 0.12; k.position.y = 0.3 + Math.sin(t * 1.5) * 0.15; look(c, [Math.sin(t) * 0.6, 2.2, 6.2], [0, 1.8, 0], 1); c.rotation.z += Math.sin(t * 0.9) * 0.12; } };
  }],
  // 8. "A young producer named STEVE LAZY (slip) made it... on his iPhone": he taps a beat out on a glowing phone.
  [23.4, 27.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141820'); lights(s, { hemi: 0.8, keyI: 1.0 }); room(s, '#20242e', '#2a2e38');
    const p = char(s, PRODUCER, -0.6, 0, 0.4, 'smile'); pose(p, 'sit'); p.position.y = 0.85; put(s, B(1.4, 0.85, 0.8, '#5a3a4a'), -0.6, 0.43, -0.1);
    const ph = new THREE.Group(); put(s, ph, 0.7, 2.1, 0.6); put(ph, B(0.9, 1.7, 0.08, '#111')); const scr = B(0.8, 1.55, 0.02, '#f08a2a', { emissive: '#f08a2a', emissiveIntensity: 0.5 }); put(ph, scr, 0, 0, 0.05);
    const keys = []; for (let i = 0; i < 12; i++) { const k = B(0.16, 0.16, 0.02, '#ffffff', { emissive: '#ffffff', emissiveIntensity: 0 }); put(ph, k, -0.27 + (i % 4) * 0.18, -0.45 + Math.floor(i / 4) * 0.2, 0.07); keys.push(k); }
    const nm = label('STEVE LAZY', { w: 1.8, h: 0.4, bg: '#141820', fg: '#e0b13a', glow: 1.3 }); put(s, nm, -0.2, 3.7, -0.6);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { keys.forEach((k, i) => { k.material.emissiveIntensity = ((Math.floor(t * 6) + i * 5) % 7 === 0) ? 1.6 : 0; }); nm.scale.setScalar(ease((t - 0.3) / 0.2)); p.userData.parts.armR.rotation.x = -1.1 - Math.abs(Math.sin(t * 6)) * 0.15; look(c, lerp3([0.2, 2.6, 9.4], [0.1, 2.5, 8.4], ease(t / 3.6)), [0, 2.1, 0], 1); } };
  }],
  // 9. "Kendrick admits something most rappers never would": alone on a stool, one cold light, head down.
  [27.0, 31.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#08070a'); lights(s, { hemi: 0.15, keyI: 0.1 }); room(s, '#0e0c10', '#141016');
    const k = char(s, K, 0, 0, 0, 'sad'); pose(k, 'sit'); k.position.y = 0.9; put(s, B(0.6, 0.88, 0.6, '#3a2a2a'), 0, 0.44, -0.1);
    spot(s, '#e8e8ff', 70, [0, 7, 1], [0, 1, 0], 0.28);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { look(c, lerp3([0, 2.2, 7.4], [0, 2.3, 5.6], ease(t / 4)), [0, 1.8, 0], 1); } };
  }],
  // 10. "He doesn't trust people. He keeps everyone at a distance.": glass walls rise around him as people approach.
  [31.0, 34.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141418'); lights(s, { hemi: 0.7, keyI: 0.8 }); room(s, '#1e1e24', '#26262c');
    const k = char(s, K, 0, 0, 0, 'angry');
    const walls = [[0, 1.1, 1.0, 2.2, 0.05], [0, -1.1, 2.2, 0.05, 0], [1.1, 0, 0.05, 2.2, 0], [-1.1, 0, 0.05, 2.2, 0]].map(([x, z, w, d]) => { const m = B(w || 0.05, 3, d || 0.05, '#9fd0ee', { transparent: true, opacity: 0.35, emissive: '#9fd0ee', emissiveIntensity: 0.3 }); put(s, m, x, -1.5, z); return m; });
    walls[0].scale.set(1, 1, 1);
    const ppl = [-2.6, 2.6, -2.0].map((x, i) => char(s, [CAST.HOMIE, CAST.KEISHAS_SISTER, CAST.DAVE][i], x, 2.0, x > 0 ? -2.2 : 2.2, 'smile'));
    const c = cam(36);
    return { scene: s, camera: c, update(t) { walls.forEach((w, i) => { w.position.y = -1.5 + 3 * ease((t - 0.8 - i * 0.15) / 0.5); }); ppl.forEach((p, i) => { const k2 = clamp(t / 1.6); p.position.x = [-2.6, 2.6, -2.0][i] * (1 - k2 * 0.45); pose(p, k2 < 1 ? 'walk' : 'none', t); if (t > 1.8) setFace(p, 'sad'); }); look(c, lerp3([0, 3.2, 8], [0, 3.0, 7], ease(t / 3.6)), [0, 1.4, 0.5], 1); } };
  }],
  // 11. "And when they needed him... maybe he wasn't there": a family dinner with one empty chair; his phone rings, unanswered.
  [34.6, 37.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a1e16'); lights(s, { hemi: 0.8, keyI: 1.0, key: '#ffd9a0' }); room(s, '#3a2a1e', '#4a3424');
    put(s, B(2.6, 0.1, 1.2, '#6a3a22'), 0, 0.9, 0); for (const [x, z] of [[-1.2, -0.5], [1.2, -0.5], [-1.2, 0.5], [1.2, 0.5]]) put(s, B(0.08, 0.9, 0.08, '#4a2a1a'), x, 0.45, z);
    const ppl = [[CAST.ELDER, -0.9, -1.0, 0], [CAST.KEISHA, 0, -1.0, 0], [CAST.DAVE, 0.9, -1.0, 0]].map(([sp, x, z, r]) => { const p = char(s, sp, x, z, r, 'sad'); pose(p, 'sit'); p.position.y = 0.75; return p; });
    const ch = new THREE.Group(); put(s, ch, 0, 0, 1.1); put(ch, B(0.6, 0.08, 0.6, '#5a3a22'), 0, 0.65, 0); put(ch, B(0.6, 0.8, 0.08, '#5a3a22'), 0, 1.05, 0.28);
    const ph = new THREE.Group(); put(s, ph, 0.9, 0.97, 0.3); put(ph, B(0.18, 0.02, 0.32, '#111')); const scr = B(0.15, 0.01, 0.28, '#3a8fd6', { emissive: '#3a8fd6', emissiveIntensity: 1 }); put(ph, scr, 0, 0.015, 0);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { const r = Math.sin(t * 50) * (Math.sin(t * 5) > 0 ? 1 : 0); ph.rotation.y = r * 0.08; scr.material.emissiveIntensity = Math.sin(t * 5) > 0 ? 1.2 : 0.3; look(c, lerp3([0, 3.4, 7.8], [0, 3.2, 7.0], ease(t / 3.1)), [0, 1.2, 0], 1); } };
  }],
  // 12. "The song opens with a warning.": a red warning sign flashes.
  [37.7, 40.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0808'); lights(s, { hemi: 0.4, keyI: 0.4 });
    const tri = mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.1, 3), '#ffd02a', { emissive: '#ffb020', emissiveIntensity: 0.6 }); tri.rotation.x = Math.PI / 2; s.add(tri);
    const ex = label('!', { w: 0.6, h: 0.9, bg: '#ffd02a', fg: '#1d1d22', glow: 0.5, font: 'bold 700px Arial Black' }); put(s, ex, 0, -0.1, 0.08);
    const red = new THREE.PointLight('#ff2a2a', 0, 8, 1.2); red.position.set(0, 0, 2); s.add(red);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { const on = Math.floor(t * 3) % 2 === 0; red.intensity = on ? 20 : 0; tri.rotation.y = Math.sin(t * 2) * 0.2; look(c, [0, 0, 7.4], [0, 0, 0], 1); } };
  }],
  // 13. QUOTE (the warning): "Love's gonna get you killed... but pride's gonna be the death of you."
  [40.1, 44.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#140a0c'); lights(s, { hemi: 0.9, keyI: 1.0 });
    const F = 'italic bold 120px Georgia, serif';
    const qs = [['"Love\'s gonna', '#ffffff'], ['get you killed...', '#ffffff'], ["but pride's gonna", '#ff5a5a'], ['be the death of you."', '#ff5a5a']].map(([tx, col], i) => { const q = label(tx, { w: 2.2, h: 0.45, bg: '#140a0c', fg: col, glow: 1.1, font: F }); put(s, q, 0, 1.3 - i * 0.52, 0); return q; });
    const who = label('— KENDRICK LAMAR, PRIDE.', { w: 1.9, h: 0.2, bg: '#140a0c', fg: '#c8a0a0', glow: 0.9 }); put(s, who, 0, -0.85, 0);
    const cr = crown(); put(s, cr, 0, 2.2, 0);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { [0, 0.5, 1.7, 2.3].forEach((at, i) => qs[i].scale.setScalar(ease((t - at) / 0.2))); who.scale.setScalar(ease((t - 2.9) / 0.25)); cr.rotation.y = t; look(c, [0, 0.7, 8.4], [0, 0.7, 0], 1); } };
  }],
  // 14. "Then he dreams. In a perfect world, he'd share everything.": golden clouds; he hands out glowing gifts.
  [44.0, 48.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#f0c890'); lights(s, { hemi: 1.2, keyI: 1.4, key: '#ffe0a0', sky: '#fff0d0' });
    for (let i = 0; i < 26; i++) put(s, mesh(new THREE.IcosahedronGeometry(0.7 + rnd(i) * 0.8, 0), '#fff4e0'), (rnd(i + 1) - 0.5) * 14, -0.4 + rnd(i + 2) * 0.5, (rnd(i + 3) - 0.5) * 6 - 1);
    const k = char(s, K, 0, 0, 0, 'smile'); k.position.y = 0.4;
    const ppl = [-1.6, 1.6, -2.8, 2.8].map((x, i) => char(s, [CAST.KEISHA, CAST.ELDER, CAST.HOMIE, CAST.DAVE][i], x, 0.6, x > 0 ? -0.5 : 0.5, 'smile'));
    ppl.forEach((p) => { p.position.y = 0.4; });
    const gifts = ppl.map(() => { const g = mesh(new THREE.OctahedronGeometry(0.16, 0), '#ffd36a', { emissive: '#ffb020', emissiveIntensity: 1.2 }); s.add(g); return g; });
    const c = cam(36);
    return { scene: s, camera: c, update(t) { gifts.forEach((g, i) => { const k2 = clamp((t - 0.6 - i * 0.6) / 0.6); const tx = ppl[i].position.x; g.position.set(tx * k2, 2.0 + Math.sin(k2 * Math.PI) * 0.8, 0.4); g.rotation.y = t * 3; g.visible = t > 0.6 + i * 0.6; }); pose(k, 'hold'); look(c, lerp3([0, 2.8, 9.6], [0, 2.6, 8.4], ease(t / 4.6)), [0, 1.8, 0], 1); } };
  }],
  // 15. "No walls. No ego.": the glass walls around him fall flat.
  [48.6, 50.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#f0c890'); lights(s, { hemi: 1.2, keyI: 1.4, key: '#ffe0a0', sky: '#fff0d0' }); put(s, B(30, 0.1, 30, '#f4e4c8'), 0, 0, 0);
    const k = char(s, K, 0, 0, 0, 'smile');
    const walls = [0, 1, 2, 3].map((i) => { const g = new THREE.Group(); const a = i * Math.PI / 2; put(s, g, Math.sin(a) * 1.1, 0, Math.cos(a) * 1.1); g.rotation.y = a; put(g, B(2.2, 3, 0.05, '#9fd0ee', { transparent: true, opacity: 0.4 }), 0, 1.5, 0); return g; });
    const c = cam(36);
    return { scene: s, camera: c, update(t) { walls.forEach((w, i) => { w.rotation.x = (Math.PI / 2) * ease((t - 0.2 - i * 0.12) / 0.4); }); look(c, [3, 3.6, 6.4], [0, 1.4, 0], 1); } };
  }],
  // 16. "But he knows that world doesn't exist": the golden dream cracks and drops into grey.
  [50.7, 53.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#f0c890'); lights(s, { hemi: 1.2, keyI: 1.4, key: '#ffe0a0' });
    const shards = []; for (let i = 0; i < 40; i++) { const sh = mesh(new THREE.TetrahedronGeometry(0.3 + rnd(i) * 0.3, 0), '#ffe0a0', { emissive: '#ffb050', emissiveIntensity: 0.6 }); sh.position.set((rnd(i + 1) - 0.5) * 6, (rnd(i + 2) - 0.2) * 6, -1 - rnd(i + 3) * 2); s.add(sh); shards.push(sh); }
    const k = char(s, K, 0, 0.8, 0, 'sad');
    const bg = new THREE.Color(), A = new THREE.Color('#f0c890'), Bc = new THREE.Color('#2a2a2e');
    const c = cam(34);
    return { scene: s, camera: c, update(t) { const k2 = ease((t - 0.5) / 1.2); bg.copy(A).lerp(Bc, k2); s.background = bg; shards.forEach((sh, i) => { sh.position.y -= k2 * 0.04 * (1 + rnd(i)); sh.rotation.set(t * (1 + rnd(i)), t, 0); sh.material.emissiveIntensity = 0.6 * (1 - k2); }); look(c, [0, 2.2, 6.6], [0, 1.9, 0], 1); } };
  }],
  // 17. "Not even inside himself.": a golden crown floats down onto his head; he can't take it off.
  [53.4, 55.2, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1214'); lights(s, { hemi: 0.5, keyI: 0.7 }); room(s, '#22181a', '#2a2022');
    const k = char(s, K, 0, 0, 0, 'sad'); const cr = crown(); s.add(cr);
    spot(s, '#ffd36a', 60, [0, 6, 1.5], [0, 2.5, 0], 0.25);
    const c = cam(30);
    return { scene: s, camera: c, update(t) { cr.position.set(0, 3.15 + 1.2 * (1 - ease(t / 0.8)), 0); cr.rotation.y = t * 1.2; k.userData.parts.armR.rotation.set(-0.3, 0, -2.6 * ease((t - 0.9) / 0.3)); look(c, [0, 2.7, 6.2 - t * 0.3], [0, 2.6, 0], 1); } };
  }],
  // 18. "And here's the part most people miss.": the tracklist rushes back toward the camera.
  [55.2, 57.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0e0c0e'); lights(s, { hemi: 0.8, keyI: 1.0 });
    const L = new THREE.Group(); s.add(L); TRACKS.forEach((nm, i) => { const r = track(i + 1, nm, i === 6 ? '#ff5a5a' : '#8a8090', i === 6 ? '#2a0e10' : '#1a1a1e'); put(L, r, 0, -i * 0.5, 0); });
    const c = cam(32);
    return { scene: s, camera: c, update(t) { L.position.y = 3.0 * ease(t / 2.4) - 0.2; L.rotation.x = -0.6 * (1 - ease(t / 1.2)); look(c, [0, 0, 8.6 - t * 1.0], [0, 0, 0], 1); } };
  }],
  // 19. "The very next song on the album... the one the whole world knows...": the highlight slides from 7 down to 8.
  [57.7, 61.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0e0c0e'); lights(s, { hemi: 0.8, keyI: 1.0 });
    const r7 = track(7, 'PRIDE.', '#ff5a5a', '#2a0e10'); put(s, r7, 0, 0.3, 0); const r8 = track(8, '● ● ● ● ●', '#8a8090'); put(s, r8, 0, -0.25, 0);
    const box = B(2.35, 0.5, 0.02, '#ffd36a', { transparent: true, opacity: 0.35, emissive: '#ffd36a', emissiveIntensity: 0.8 }); put(s, box, 0, 0.3, 0.06);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { box.position.y = 0.3 - 0.55 * ease((t - 1.4) / 0.6); look(c, [0, 0, 7.6 - t * 0.3], [0, 0, 0], 1); } };
  }],
  // 20. "...is called HUMBLE.": HUMBLE. slams onto a white wall in red, the camera kicks.
  [61.6, 63.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#e8e4dc'); lights(s, { hemi: 1.0, keyI: 1.2 }); brick(s);
    const h = label('HUMBLE.', { w: 2.6, h: 0.85, bg: '#e8e4dc', fg: RED, glow: 0.4, font: 'bold 190px Arial Black, Arial' }); put(s, h, 0, 2.6, -3.7);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { const k = ease(t / 0.1); h.scale.setScalar(k * (1 + 0.2 * Math.max(0, 1 - (t - 0.1) * 4))); const kick = t > 0.1 && t < 0.3 ? 0.08 : 0; look(c, [Math.sin(t * 90) * kick, 2.6, 3.6 - t * 0.2], [0, 2.6, -3.7], 1); } };
  }],
  // 21. "Kendrick confesses his pride...": kneeling, the crown heavy on his head.
  [63.3, 65.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1214'); lights(s, { hemi: 0.5, keyI: 0.6 }); room(s, '#22181a', '#2a2022');
    const k = char(s, K_RED, 0, 0, 0, 'sad'); pose(k, 'kneel'); const cr = crown(); k.userData.parts.head.add(cr); cr.position.set(0, 0.48, 0);
    spot(s, '#ff6a6a', 60, [0, 6, 1.5], [0, 1, 0], 0.3);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { look(c, lerp3([1.6, 2.4, 7.0], [1.1, 2.2, 6.0], ease(t / 2.2)), [0, 1.5, 0], 1); } };
  }],
  // 22. "...then tells everyone else to sit down.": he stands on stage; the crowd sits in a wave, row by row.
  [65.5, 70.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06050a'); lights(s, { hemi: 0.4, keyI: 0.3 }); stage(s, { crowd: false });
    const k = char(s, K, 0, 0, 0, 'angry'); k.position.y = 0.8; spot(s, '#ff3a3a', 150, [0, 12, 3], [0, 0.8, 0], 0.3);
    const crowd = []; for (let i = 0; i < 36; i++) { const g = new THREE.Group(); put(g, mesh(new THREE.IcosahedronGeometry(0.3, 0), '#2a1a20'), 0, 1.6, 0); put(g, B(0.66, 1.2, 0.48, '#2a1a20'), 0, 0.7, 0); put(s, g, -6 + (i % 12) * 1.05 + rnd(i) * 0.2, 0, 3.6 + Math.floor(i / 12) * 1.2); g.userData.row = Math.floor(i / 12); crowd.push(g); }
    const c = cam(38);
    return { scene: s, camera: c, update(t) { k.userData.parts.armR.rotation.set(0, 0, -2.0 + 1.6 * ease((t - 0.4) / 0.4)); crowd.forEach((g) => { const k2 = ease((t - 0.9 - g.userData.row * 0.35) / 0.3); g.scale.y = 1 - 0.45 * k2; }); look(c, lerp3([0, 4.4, 13], [0, 4.0, 11.6], ease(t / 4.5)), [0, 1.6, 1.5], 1); } };
  }],
  // 23. "A year later, DAMN. won a Pulitzer Prize. The first rap album in history.": a gold medal spins up.
  [70.0, 75.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a140a'); lights(s, { hemi: 0.9, keyI: 1.2, key: '#ffe0a0' });
    const md = new THREE.Group(); s.add(md); const disc = mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.12, 24), '#e0b13a', { metalness: 0.8, roughness: 0.25, emissive: '#7a5a10', emissiveIntensity: 0.5 }); disc.rotation.x = Math.PI / 2; md.add(disc);
    const t1 = label('PULITZER PRIZE', { w: 1.5, h: 0.3, bg: '#e0b13a', fg: '#3a2a0a', glow: 0.4 }); put(md, t1, 0, 0.2, 0.07); const t2 = label('2018', { w: 0.7, h: 0.26, bg: '#e0b13a', fg: '#3a2a0a', glow: 0.4 }); put(md, t2, 0, -0.2, 0.07);
    put(s, B(0.5, 1.6, 0.04, '#c8282a'), -0.3, 1.6, -0.1).rotation.z = 0.35; put(s, B(0.5, 1.6, 0.04, '#c8282a'), 0.3, 1.6, -0.1).rotation.z = -0.35;
    const f = label('FIRST RAP ALBUM EVER', { w: 2.2, h: 0.38, bg: '#1a140a', fg: '#ffd36a', glow: 1.2 }); put(s, f, 0, -1.6, 0.2);
    const sp = []; for (let i = 0; i < 24; i++) { const p = mesh(new THREE.OctahedronGeometry(0.04, 0), '#fff4c0', { emissive: '#ffe0a0', emissiveIntensity: 1.5 }); s.add(p); sp.push(p); }
    const c = cam(32);
    return { scene: s, camera: c, update(t) { md.rotation.y = (1 - ease(t / 1.2)) * Math.PI * 3 + Math.sin(t) * 0.15; md.scale.setScalar(ease(t / 0.4)); f.scale.setScalar(ease((t - 2.2) / 0.25)); sp.forEach((p, i) => { const a = t * 0.8 + i / 24 * Math.PI * 2; p.position.set(Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0.2); }); look(c, [0, 0, 7.2 - t * 0.2], [0, -0.1, 0], 1); } };
  }],
  // 24. Outro: the twins — red PRIDE. Kendrick and white HUMBLE. Kendrick — side by side.
  [75.4, DURATION, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#e8e4dc'); lights(s, { hemi: 1.0, keyI: 1.2 }); brick(s);
    const a = char(s, K_RED, -0.6, -1.6, 0.2, 'neutral'); const b = char(s, K, 0.6, -1.6, -0.2, 'smile');
    const la = label('PRIDE.', { w: 1.1, h: 0.36, bg: '#e8e4dc', fg: RED, glow: 0.4, font: 'bold 170px Arial Black' }); put(s, la, -0.6, 3.5, -3.7);
    const lb = label('HUMBLE.', { w: 1.1, h: 0.36, bg: '#e8e4dc', fg: '#1d1d22', glow: 0.3, font: 'bold 170px Arial Black' }); put(s, lb, 0.6, 3.5, -3.7);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { look(c, lerp3([0, 2.4, 6.4], [0, 2.3, 5.4], ease(t / 3.6)), [0, 2.1, -2], 1); } };
  }],
];
