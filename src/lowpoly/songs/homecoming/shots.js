// "Homecoming" story Short: Windy, the girl who was really a city.
import * as THREE from 'three';
import { buildCharacter, setFace, KANYE_CAST as KC } from '../../characters.js';
import { B, put, mesh, lights, spot, street, car, stage, rain, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3, label } from '../../kit.js';

export const DURATION = 66.0;
// Windy wears the Chicago flag: light blue with a red star.
const WINDY = { skin: '#8a5634', hair: 'long', hairColor: '#1a120c', dress: true, topColor: '#9fd0ee', shoes: '#c8282a', height: 0.96 };
const WINDY_KID = { ...WINDY, hair: 'puffs', height: 0.5 };
const KID_K = { ...KC.YOUNG_KANYE, height: 0.5 };

function room(s, col = '#1a1420', floor = '#2a2026') { put(s, B(30, 0.1, 30, floor), 0, 0, 0); put(s, B(30, 12, 0.2, col), 0, 6, -4); }
function star(col = '#e02a2a', r = 0.12) { const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const p = B(r * 2.2, r * 0.6, 0.04, col, { emissive: col, emissiveIntensity: 0.6 }); p.rotation.z = i * Math.PI / 3; g.add(p); } return g; }
function windy(s, spec = WINDY, x = 0, z = 0, ry = 0, face = 'smile') { const w = char(s, spec, x, z, ry, face); const st = star(); put(w.userData.parts.body, st, 0, 1.5, 0.48); return w; }
function leaves(s, n = 30, col = '#d6a03a') { const L = []; for (let i = 0; i < n; i++) { const l = B(0.12, 0.02, 0.08, ['#d6a03a', '#c8602a', '#9fd0ee'][i % 3]); s.add(l); L.push(l); } return (t, cx = 0, cy = 1.5, rad = 2.5) => L.forEach((l, i) => { const a = t * (1.5 + rnd(i)) + i; l.position.set(cx + Math.cos(a) * rad * (0.4 + rnd(i + 2)), cy + Math.sin(t * 2 + i) * 0.8 + rnd(i + 5) * 1.5, Math.sin(a) * rad * 0.6); l.rotation.set(t * 3 + i, t * 2, i); }); }
function heart(col = '#ff6aa0') { const g = new THREE.Group(); for (const x of [-0.18, 0.18]) put(g, mesh(new THREE.IcosahedronGeometry(0.26, 0), col, { emissive: col, emissiveIntensity: 0.6 }), x, 0.1, 0); const v = mesh(new THREE.ConeGeometry(0.4, 0.55, 4), col, { emissive: col, emissiveIntensity: 0.6 }); v.rotation.z = Math.PI; put(g, v, 0, -0.25, 0); return g; }
function skyline(s, { z = -8, night = true } = {}) {
  const g = new THREE.Group(); put(s, g, 0, 0, z); const towers = [];
  const spec = [[-6, 3.5], [-5, 5], [-4, 4], [-3, 7], [-2, 4.5], [-1, 9.5], [0.2, 6], [1.2, 11], [2.4, 5.5], [3.4, 8], [4.5, 4.5], [5.5, 6.5], [6.5, 3.8]];
  spec.forEach(([x, h], i) => { const tw = new THREE.Group(); put(g, tw, x, 0, (i % 2) * -0.8);
    const col = i === 7 ? '#1a1a1e' : ['#3a4258', '#4a5068', '#2e3448'][i % 3]; put(tw, B(0.9, h, 0.9, col), 0, h / 2, 0);
    if (i === 7) { put(tw, B(0.06, 1.6, 0.06, '#ddd'), -0.2, h + 0.8, 0); put(tw, B(0.06, 1.6, 0.06, '#ddd'), 0.2, h + 0.8, 0); }
    for (let r = 0; r < h / 0.6 - 1; r++) for (const cx of [-0.22, 0.22]) if (rnd(i * 31 + r * 3 + cx * 9) > 0.45) put(tw, B(0.18, 0.22, 0.02, '#ffd27a', { emissive: '#ffb347', emissiveIntensity: night ? 1 : 0.1 }), cx, 0.5 + r * 0.6, 0.46);
    towers.push(tw); });
  put(g, B(30, 0.05, 6, '#2a4a6a', { metalness: 0.3, roughness: 0.3 }), 0, 0.02, 4); // the lake
  return towers;
}
function flag(s, y = 5.5) { const g = new THREE.Group(); put(s, g, 0, y, -3);
  put(g, B(4, 2.4, 0.04, '#f4f4f4')); for (const yy of [0.55, -0.55]) put(g, B(4, 0.36, 0.05, '#9fd0ee'), 0, yy, 0.01);
  for (let i = 0; i < 4; i++) put(g, star('#e02a2a', 0.16), -0.9 + i * 0.6, 0, 0.04); return g; }

export const SHOTS = [
  // 1. "In 2007, Kanye released Homecoming": neon title flickers on above Kanye.
  [0, 3.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0a0810'); lights(s, { hemi: 0.5, keyI: 0.5 }); room(s, '#120e18');
    const t1 = label('HOMECOMING', { w: 2.4, h: 0.6, bg: '#0a0810', fg: '#9fd0ee', glow: 1.6 }); put(s, t1, 0, 3.6, -3.8);
    const yr = label('2007', { w: 0.9, h: 0.35, bg: '#0a0810', fg: '#ff6a6a', glow: 1.4 }); put(s, yr, 0, 3.0, -3.8);
    const k = char(s, KC.KANYE_2007, 0, -1.5, 0, 'smile');
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      t1.material.emissiveIntensity = t > 0.3 || (t > 0.15 && t < 0.2) ? 1.6 : 0.02; yr.material.emissiveIntensity = t > 0.6 ? 1.4 : 0.02;
      look(c, lerp3([0, 2.4, 6.4], [0, 2.6, 5.4], ease(t / 3.5)), [0, 2.6, -2], 1);
    } };
  }],
  // 2. "With Chris Martin from Coldplay on the piano": piano keys press down in a wave.
  [3.5, 6.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0e0c14'); lights(s, { hemi: 0.6, keyI: 1.0, key: '#ffe7c0' });
    put(s, B(4, 0.5, 1.6, '#111114', { roughness: 0.3 }), 0, 0.75, -0.6);
    const keys = []; for (let i = 0; i < 22; i++) { const k = B(0.16, 0.08, 0.7, '#f4f2ec'); put(s, k, -1.75 + i * 0.167, 1.0, 0.25); keys.push(k); }
    for (let i = 0; i < 22; i++) if ([1, 2, 4, 5, 6].includes(i % 7)) put(s, B(0.09, 0.1, 0.42, '#111'), -1.75 + i * 0.167 - 0.083, 1.07, 0.1);
    spot(s, '#ffe7c0', 50, [0, 5, 2], [0, 1, 0], 0.4);
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      keys.forEach((k, i) => { const p = Math.max(0, Math.sin(t * 5 - i * 0.5)); k.position.y = 1.0 - (p > 0.8 ? 0.05 : 0); });
      look(c, lerp3([-1.6, 1.8, 2.2], [1.0, 1.7, 2.0], ease(t / 3.4)), [0, 1.0, 0.2], 1);
    } };
  }],
  // 3. "At first... it sounds like a love story": two figures on a bench under a streetlight; a heart floats up.
  [6.9, 10.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1030'); lights(s, { hemi: 0.5, keyI: 0.5, sky: '#c89aff', fog: ['#1a1030', 10, 30] });
    put(s, B(30, 0.1, 30, '#2a2438'), 0, 0, 0); put(s, B(2.6, 0.12, 0.7, '#5a3e28'), 0, 0.8, 0); for (const x of [-1.1, 1.1]) put(s, B(0.1, 0.8, 0.6, '#333'), x, 0.4, 0);
    const k = char(s, KC.KANYE_2007, -0.5, 0, Math.PI, 'smile'); pose(k, 'sit'); k.position.y = 0.85;
    const w = windy(s, WINDY, 0.5, 0, Math.PI, 'smile'); pose(w, 'sit'); w.position.y = 0.85;
    put(s, B(0.12, 4, 0.12, '#24242a'), 1.8, 2, -0.3); put(s, B(0.4, 0.2, 0.3, '#fff1c0', { emissive: '#ffd27a', emissiveIntensity: 1.6 }), 1.6, 4, -0.3);
    const pl = new THREE.PointLight('#ffc977', 10, 8, 1.4); pl.position.set(1.5, 3.8, 0); s.add(pl);
    const h = heart(); s.add(h);
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      const k2 = ease((t - 1.2) / 0.4); h.scale.setScalar(k2 * 0.8); h.position.set(0, 3.2 + t * 0.15, 0); h.rotation.y = t * 1.5;
      look(c, lerp3([0, 2.2, -6.6], [0, 2.4, -5.6], ease(t / 3.7)), [0, 1.8, 0], 1);
    } };
  }],
  // 4. "A girl he met when he was three years old": two tiny kids meet in a playground; leaves blow by.
  [10.6, 14.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#9ac0e0'); lights(s, { hemi: 1.1, keyI: 1.4 }); put(s, B(30, 0.1, 30, '#6a9a4a'), 0, 0, 0);
    for (const x of [-3, 3]) { put(s, B(0.3, 2.4, 0.3, '#5a3e28'), x, 1.2, -2); put(s, mesh(new THREE.IcosahedronGeometry(1.2, 0), '#4a8a3a'), x, 3, -2); }
    const k = char(s, KID_K, -0.4, 0.3, 0.9, 'smile'); const w = windy(s, WINDY_KID, 0.4, 0.3, -0.9, 'smile');
    const lv = leaves(s, 24);
    const yr = label('AGE 3', { w: 1.0, h: 0.35, bg: '#9ac0e0', fg: '#1d1d22', glow: 0.3 }); put(s, yr, 0, 2.4, -1);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      lv(t, 0, 0.8, 2.2); const wave = t > 1.2 ? Math.sin(t * 10) * 0.4 : 0; k.userData.parts.armR.rotation.z = -2.4 + wave;
      look(c, lerp3([0, 1.3, 5.0], [0, 1.1, 4.2], ease(t / 3.7)), [0, 0.7, 0], 1);
    } };
  }],
  // 5. "She had so much soul": the little girl twirls; music notes and a warm glow spin around her.
  [14.3, 18.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#3a1a30'); lights(s, { hemi: 0.8, keyI: 1.1, key: '#ffb0d0' }); put(s, B(30, 0.1, 30, '#4a2a3a'), 0, 0, 0);
    const w = windy(s, WINDY_KID, 0, 0, 0, 'smile');
    const notes = []; for (let i = 0; i < 9; i++) { const n = new THREE.Group(); put(n, mesh(new THREE.IcosahedronGeometry(0.07, 0), '#ffd36a', { emissive: '#ffb020', emissiveIntensity: 1 })); put(n, B(0.025, 0.24, 0.025, '#ffd36a', { emissive: '#ffb020', emissiveIntensity: 1 }), 0.06, 0.12, 0); s.add(n); notes.push(n); }
    spot(s, '#ffd0e0', 60, [0, 5, 2], [0, 0.5, 0], 0.4);
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      w.rotation.y = t * 4; w.userData.parts.armL.rotation.z = 1.4; w.userData.parts.armR.rotation.z = -1.4; w.position.y = Math.abs(Math.sin(t * 4)) * 0.1;
      notes.forEach((n, i) => { const a = t * 2 + i / 9 * Math.PI * 2; n.position.set(Math.cos(a) * 0.9, 0.6 + Math.sin(t * 3 + i) * 0.3 + (i % 3) * 0.2, Math.sin(a) * 0.9); });
      look(c, [0, 1.0, 3.8], [0, 0.6, 0], 1);
    } };
  }],
  // 6. "They grew up together": side by side, the kids grow into adults.
  [18.0, 19.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#9ac0e0'); lights(s, { hemi: 1.1, keyI: 1.4 }); put(s, B(30, 0.1, 30, '#6a9a4a'), 0, 0, 0);
    const k = char(s, KC.KANYE_2003, -0.6, 0, 0.2, 'smile'); const w = windy(s, WINDY, 0.6, 0, -0.2, 'smile');
    const c = cam(34);
    return { scene: s, camera: c, update(t) { const g = 0.5 + 0.5 * ease(t / 1.1); k.scale.setScalar(g); w.scale.setScalar(g); look(c, [0, 1.6, 5.6], [0, 1.2, 0], 1); } };
  }],
  // 7. "His first rhymes": a pen writes lines into a notebook.
  [19.6, 21.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a1e16'); lights(s, { hemi: 0.8, keyI: 1.2, key: '#ffd9a0' }); put(s, B(8, 0.1, 6, '#5a3e28'), 0, -0.05, 0);
    put(s, B(2.2, 0.06, 1.5, '#f4ecd8'), 0, 0.03, 0);
    const lines = []; for (let i = 0; i < 6; i++) { const l = B(1.6, 0.012, 0.03, '#3a3a8a'); put(s, l, 0, 0.07, -0.55 + i * 0.2); l.scale.x = 0.001; lines.push(l); }
    const pen = new THREE.Group(); s.add(pen); put(pen, B(0.06, 0.06, 0.9, '#1d1d22'), 0, 0, 0); pen.rotation.x = -0.9;
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      const prog = t / 1.6 * 6; lines.forEach((l, i) => { const k = clamp(prog - i); l.scale.x = Math.max(0.001, k); l.position.x = -0.8 + 0.8 * k; });
      const li = Math.min(5, Math.floor(prog)), k = clamp(prog - li); pen.position.set(-0.8 + 1.6 * k, 0.4, -0.55 + li * 0.2 + 0.35);
      look(c, [0.3, 2.6, 1.6], [0, 0, 0], 1);
    } };
  }],
  // 8. "His first heartbreak": a heart cracks in two.
  [21.5, 23.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a0e14'); lights(s, { hemi: 0.6, keyI: 0.8 });
    const L = heart('#e02a5a'), R = heart('#e02a5a'); s.add(L); s.add(R);
    const c = cam(30);
    return { scene: s, camera: c, update(t) { const k = ease((t - 0.5) / 0.4); L.position.set(-0.4 * k, 0, 0); R.position.set(0.4 * k, 0, 0); L.rotation.z = 0.3 * k; R.rotation.z = -0.3 * k; look(c, [0, 0, 3.6], [0, 0, 0], 1); } };
  }],
  // 9. "His first big dreams": teen Kanye on a rooftop, looking up at the stars.
  [23.1, 25.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b0d24'); lights(s, { hemi: 0.5, keyI: 0.4, key: '#9fb8ff' }); put(s, B(20, 0.2, 20, '#2a2a34'), 0, -0.1, 0);
    for (let i = 0; i < 60; i++) put(s, mesh(new THREE.OctahedronGeometry(0.03 + rnd(i) * 0.05, 0), '#ffffff', { emissive: '#ffffff', emissiveIntensity: 1.5 }), (rnd(i + 1) - 0.5) * 20, 4 + rnd(i + 2) * 8, -6 - rnd(i) * 4);
    const k = char(s, KC.KANYE_2003, 0, 0, Math.PI, 'smile'); k.userData.parts.head.rotation.x = -0.5; const rim = new THREE.PointLight('#9fb8ff', 14, 8, 1.2); rim.position.set(3, 3, 1); s.add(rim);
    const c = cam(36);
    return { scene: s, camera: c, update(t) { look(c, lerp3([6.0, 1.8, 1.6], [5.4, 1.9, 1.2], ease(t / 2.2)), [0, 2.4, 0], 1); } };
  }],
  // 10. "Her name... was Windy": close on her; wind lifts her hair, leaves swirl; her name appears.
  [25.3, 27.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a3a5a'); lights(s, { hemi: 0.9, keyI: 1.2, key: '#d0e0ff' }); put(s, B(30, 0.1, 30, '#3a4a5a'), 0, 0, 0);
    const w = windy(s, WINDY, 0, 0, 0, 'smile'); const lv = leaves(s, 26);
    const nm = label('WINDY', { w: 1.6, h: 0.45, bg: '#2a3a5a', fg: '#9fd0ee', glow: 1.2, font: 'italic bold 150px Georgia, serif' }); put(s, nm, 0, 3.4, -0.4);
    const c = cam(30);
    return { scene: s, camera: c, update(t) { lv(t, 0, 2.2, 1.6); w.userData.parts.head.rotation.z = Math.sin(t * 3) * 0.06; nm.scale.setScalar(ease((t - 0.3) / 0.3)); look(c, [0.4, 2.7, 4.2], [0, 2.6, 0], 1); } };
  }],
  // 11. "As Kanye got older, he wanted more": he stares at a poster of a giant stage.
  [27.4, 30.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a22'); lights(s, { hemi: 0.6, keyI: 0.8 }); room(s, '#3a3040', '#2a2430');
    const po = label('THE WORLD STAGE', { w: 1.8, h: 2.4, bg: '#8a5ad6', fg: '#ffd36a', glow: 0.8, font: 'bold 110px Arial Black' }); put(s, po, 0, 2.6, -3.85);
    const k = char(s, KC.KANYE_2003, 0.2, -1.2, Math.PI, 'neutral');
    const c = cam(34);
    return { scene: s, camera: c, update(t) { look(c, lerp3([5.6, 2.4, 1.6], [5.0, 2.4, 1.2], ease(t / 2.9)), [0, 2.3, -2.4], 1); } };
  }],
  // 12. "Bigger stages. Brighter lights.": a stage blasts on in beams of colour.
  [30.3, 33.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06050a'); lights(s, { hemi: 0.25, keyI: 0.2 }); stage(s);
    const k = char(s, KC.KANYE_2007, 0, 0, 0, 'smile'); k.position.y = 0.8;
    const sps = [-5, -2.5, 0, 2.5, 5].map((x, i) => spot(s, ['#8a5ad6', '#d6a03a', '#fff1d0', '#3a8fd6', '#c84a3a'][i], 0, [x, 11, 3], [x * 0.2, 0.8, 0], 0.28));
    const c = cam(36);
    return { scene: s, camera: c, update(t) { sps.forEach((sp, i) => { sp.intensity = t > 0.15 + i * 0.18 ? 130 : 0; }); pose(k, t > 1.2 ? 'cheer' : 'hold'); look(c, lerp3([0, 2, 11], [0, 3, 9], ease(t / 3)), [0, 2.2, 0]); } };
  }],
  // 13. "So he left her": his car pulls away down the street; she stands on the sidewalk.
  [33.3, 37.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#e0905a'); lights(s, { hemi: 0.9, keyI: 1.2, key: '#ffb070', fog: ['#e0905a', 12, 40] }); street(s, { seed: 60, len: 70, night: false });
    const w = windy(s, WINDY, 0, -0.6, 0.4, 'sad');
    const cr = car('#3a3a42'); put(s, cr, -1, 0, 2.6);
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      cr.position.x = -1 + Math.max(0, t - 0.6) ** 1.6 * 3; w.userData.parts.armR.rotation.z = t > 1.5 ? -2.4 + Math.sin(t * 8) * 0.3 : 0; w.rotation.y = 0.4 + clamp((t - 0.6) / 2) * 0.9;
      look(c, lerp3([1.0, 2.0, 9.5], [1.4, 2.0, 8.5], ease(t / 4.2)), [0.6, 1.3, 1.0], 1);
    } };
  }],
  // 14. "And she felt it": close on Windy; rain begins.
  [37.5, 38.8, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a3040'); lights(s, { hemi: 0.6, keyI: 0.6, key: '#9fb8ff' }); put(s, B(30, 0.1, 30, '#2a2a34'), 0, 0, 0);
    const w = windy(s, WINDY, 0, 0, 0, 'sad'); const r = rain(s, { center: [0, 0, 1], area: [8, 8, 6] });
    const c = cam(28);
    return { scene: s, camera: c, update(t) { r.userData.update(t); look(c, [0, 2.6, 3.6 - t * 0.3], [0, 2.5, 0], 1); } };
  }],
  // 15. "Every time he made it bigger...": she watches him on TV through her window, night after night.
  [38.8, 43.2, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.4, keyI: 0.4 }); room(s, '#2a2430', '#3a2e30');
    const w = windy(s, WINDY, -0.8, 1.0, 2.5, 'sad'); pose(w, 'sit'); w.position.y = 0.85; put(s, B(1.2, 0.85, 0.8, '#5a3a4a'), -0.8, 0.43, 1.1);
    const tv = new THREE.Group(); put(s, tv, 0.8, 1.4, -1.2); put(tv, B(1.6, 1.0, 0.2, '#111')); const scr = B(1.4, 0.85, 0.02, '#8a5ad6', { emissive: '#8a5ad6', emissiveIntensity: 1 }); put(tv, scr, 0, 0, 0.11);
    const mini = char(s, KC.KANYE_2007, 0.8, -1.05, 0, 'smile'); mini.scale.setScalar(0.25); mini.position.y = 1.0;
    const glow = new THREE.PointLight('#8a5ad6', 8, 5, 1.5); glow.position.set(0.6, 1.5, -0.2); s.add(glow);
    const heads = ['SOLD OUT', 'NO. 1', 'GRAMMY']; const hl = heads.map((h) => { const l = label(h, { w: 1.2, h: 0.3, bg: '#111', fg: '#ffd36a', glow: 1.2 }); put(s, l, 0.8, 1.75, -1.05); return l; });
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      const i = Math.min(2, Math.floor(t / 1.4)); hl.forEach((l, j) => { l.visible = j === i; }); scr.material.emissiveIntensity = 0.7 + 0.4 * Math.abs(Math.sin(t * 5));
      pose(mini, 'cheer');
      look(c, lerp3([-3.0, 3.6, 7.4], [-2.6, 3.4, 6.6], ease(t / 4.4)), [0.6, 1.4, -1.2], 1);
    } };
  }],
  // 16. "Then, at the very end of the song... he tells us who she really is": she stands by the lake at night, back to us; camera circles.
  [43.2, 48.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b0d24'); lights(s, { hemi: 0.5, keyI: 0.4, key: '#9fb8ff', fog: ['#0b0d24', 10, 40] });
    put(s, B(30, 0.1, 6, '#3a3a44'), 0, 0, 2); put(s, B(30, 0.05, 30, '#1a2a44', { metalness: 0.4, roughness: 0.3 }), 0, -0.05, -14);
    const w = windy(s, WINDY, 0, 0, Math.PI, 'neutral'); const lv = leaves(s, 20);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { lv(t * 0.7, 0, 1.8, 2); const a = Math.PI + 0.6 - t * 0.25; look(c, [Math.sin(a) * 5, 2.2, Math.cos(a) * -5], [0, 1.8, 0], 1); } };
  }],
  // 17. QUOTE (the reveal line): "If you don't know by now... I'm talking 'bout Chi-Town."
  [48.3, 52.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0e1422'); lights(s, { hemi: 0.9, keyI: 1.0, sky: '#9fd0ee' });
    const F = 'italic bold 120px Georgia, serif';
    const qs = [['"If you don\'t', '#ffffff'], ['know by now...', '#ffffff'], ["I'm talking", '#9fd0ee'], ["'bout Chi-Town.\"", '#9fd0ee']].map(([tx, col], i) => { const q = label(tx, { w: 2.2, h: 0.45, bg: '#0e1422', fg: col, glow: 1.1, font: F }); put(s, q, 0, 1.55 - i * 0.52, 0); return q; });
    const who = label('— KANYE WEST, HOMECOMING', { w: 1.8, h: 0.2, bg: '#0e1422', fg: '#ff8a8a', glow: 0.9 }); put(s, who, 0, -0.6, 0);
    const stars = [0, 1, 2, 3].map((i) => { const st = star('#e02a2a', 0.13); put(s, st, -0.66 + i * 0.44, 2.45, 0); return st; });
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      [0, 0.55, 1.5, 2.1].forEach((at, i) => qs[i].scale.setScalar(ease((t - at) / 0.2))); who.scale.setScalar(ease((t - 2.6) / 0.25));
      stars.forEach((st, i) => { st.scale.setScalar(ease((t - 2.2 - i * 0.12) / 0.2)); st.rotation.z = t * 1.5; });
      look(c, lerp3([0, 1.0, 8.4], [0, 1.0, 7.8], ease(t / 3.7)), [0, 1.0, 0], 1);
    } };
  }],
  // 18. "Windy... was never a girl": she blows apart into a whirl of leaves and wind.
  [52.0, 54.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b0d24'); lights(s, { hemi: 0.6, keyI: 0.5, key: '#9fb8ff' }); put(s, B(30, 0.1, 30, '#2a2a34'), 0, 0, 0);
    const w = windy(s, WINDY, 0, 0, 0, 'smile'); w.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; } });
    const bits = []; for (let i = 0; i < 70; i++) { const b = B(0.1, 0.02, 0.07, ['#9fd0ee', '#ffffff', '#e02a2a', '#d6a03a'][i % 4]); b.visible = false; s.add(b); bits.push(b); }
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      const k = ease((t - 0.4) / 1.0); w.traverse((o) => { if (o.material) o.material.opacity = 1 - k; });
      bits.forEach((b, i) => { b.visible = t > 0.4; const r = 0.3 + k * (1.5 + rnd(i) * 2), a = t * 3 + i; b.position.set(Math.cos(a) * r, 0.4 + rnd(i + 3) * 2.4 + k * 1.5, Math.sin(a) * r * 0.6); b.rotation.set(t * 5 + i, t * 4, i); });
      look(c, [0, 2.0, 6], [0, 1.8, 0], 1);
    } };
  }],
  // 19. "She was the Windy City. Chicago.": the skyline rises out of the lake shore, the Chicago flag behind it.
  [54.3, 58.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141a3a'); lights(s, { hemi: 0.8, keyI: 0.7, key: '#ffd0a0' });
    put(s, B(40, 0.1, 40, '#2a2a34'), 0, -0.05, 0);
    const towers = skyline(s, { z: -6 }); const fl = flag(s, 8.5); fl.position.z = -16; fl.scale.setScalar(2.6);
    const nm = label('CHICAGO', { w: 3.2, h: 0.8, bg: '#141a3a', fg: '#9fd0ee', glow: 1.4 }); put(s, nm, 0, 1.4, 1);
    const c = cam(40);
    return { scene: s, camera: c, update(t) {
      towers.forEach((tw, i) => { const k = ease((t - Math.abs(i - 7) * 0.08) / 0.6); tw.scale.y = Math.max(0.001, k); });
      fl.visible = t > 0.9; nm.scale.setScalar(ease((t - 1.9) / 0.3));
      look(c, lerp3([0, 2.2, 11], [0, 2.8, 9.5], ease(t / 3.7)), [0, 4.0, -6], 1);
    } };
  }],
  // 20. "Kanye's love letter, to the city that raised him": he stands on a rooftop facing the skyline at sunset.
  [58.0, 62.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#e0805a'); lights(s, { hemi: 0.9, keyI: 1.4, key: '#ffb070', keyPos: [-6, 4, -8] });
    put(s, B(6, 0.3, 4, '#3a3a44'), 0, -0.15, 2); skyline(s, { z: -9, night: false });
    const k = char(s, KC.KANYE_2007, 0, 2.6, Math.PI, 'smile'); const lv = leaves(s, 14);
    const c = cam(36);
    return { scene: s, camera: c, update(t) { lv(t, 0, 2.6, 2); look(c, lerp3([1.4, 2.4, 7.6], [0.8, 2.6, 6.2], ease(t / 4.7)), [0, 3.2, -4], 1); } };
  }],
  // 21. Outro: Kanye, young Kanye and Windy together, the skyline lit behind them.
  [62.7, DURATION, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141a3a'); lights(s, { hemi: 0.9, keyI: 1.2, key: '#ffd0a0' });
    put(s, B(40, 0.1, 40, '#2a2a34'), 0, -0.05, 0); skyline(s, { z: -8 });
    const cs = [char(s, KC.YOUNG_KANYE, -1.2, 0.4, 0.25, 'smile'), char(s, KC.KANYE_2007, 0, 0.6, 0, 'smile'), windy(s, WINDY, 1.2, 0.4, -0.25, 'smile')];
    const c = cam(38);
    return { scene: s, camera: c, update(t) { cs.forEach((ch, i) => { ch.position.y = Math.max(0, Math.sin(t * 5 - i * 0.7)) * 0.15 * (t < 1.5); }); look(c, lerp3([0, 2.6, 9.4], [0, 2.3, 8.0], ease(t / 3.3)), [0, 2.2, 0], 1); } };
  }],
];
