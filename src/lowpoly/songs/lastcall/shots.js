// "Last Call" story Short: rapped cold open -> the 12-minute song -> how Kanye got signed.
import * as THREE from 'three';
import { setFace, KANYE_CAST as KC } from '../../characters.js';
import { B, put, mesh, lights, spot, street, car, stage, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3, label } from '../../kit.js';

export const DURATION = 78.8;
const K = KC.KANYE_2003, EX = KC.LABEL_EXEC;
const BIGRAP = { skin: '#5a3420', hair: 'fade', top: 'jacket', topColor: '#1d1d22', inner: '#1d1d22', chain: '#e0b13a', pants: '#3a3a44', shoes: '#c8c0b0', height: 1.05 };
const MAYO = '#f2ead0';

function room(s, col = '#1a1420', floor = '#2a2026') { put(s, B(30, 0.1, 30, floor), 0, 0, 0); put(s, B(30, 12, 0.2, col), 0, 6, -4); }
function stool(s, x = 0, z = 0) { put(s, B(0.6, 0.88, 0.6, '#3a2a22'), x, 0.44, z - 0.1); }
function boombox() { const g = new THREE.Group(); put(g, B(0.9, 0.5, 0.28, '#2a2a30')); put(g, B(0.7, 0.05, 0.05, '#888'), 0, 0.32, 0); const sp = [-0.25, 0.25].map((x) => { const m = mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 10), '#111'); m.rotation.x = Math.PI / 2; put(g, m, x, 0, 0.15); return m; }); g.userData.sp = sp; return g; }
function contract(head = 'CAPITOL RECORDS') { const g = new THREE.Group(); put(g, B(1.1, 1.4, 0.01, '#f4ecd8')); const h = label(head, { w: 0.95, h: 0.18, bg: '#f4ecd8', fg: '#1d1d22', glow: 0.3 }); put(g, h, 0, 0.52, 0.01); for (let i = 0; i < 6; i++) put(g, B(0.8, 0.02, 0.012, '#9a9aa0'), 0, 0.25 - i * 0.12, 0.008); put(g, B(0.5, 0.02, 0.012, '#1d1d22'), 0.15, -0.5, 0.008); return g; }

const RAP = [['MAYONNAISE-', 0.24, 0.8], ['COLOURED BENZ', 0.8, 1.96], ['I PUSH', 2.16, 2.55], ['MIRACLE WHIPS', 2.64, 3.76], ['AND I AM.', 3.92, 5.2]];

export const SHOTS = [
  // 1. COLD OPEN: Kanye leans on a cream "mayonnaise-coloured" Benz at golden hour, nodding on the beat, rapping the line; karaoke strip below.
  [0, 5.45, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#f0a870'); lights(s, { hemi: 1.0, keyI: 1.4, key: '#ffc080', keyPos: [-6, 5, 6], fog: ['#f0a870', 14, 40] }); street(s, { seed: 22, len: 60, night: false });
    const cr = car(MAYO); put(s, cr, 0.9, 0, 1.2); cr.rotation.y = -0.25;
    const k = char(s, K, -1.0, 2.2, 0.35, 'smile'); k.userData.parts.eyes.forEach((e) => e.scale.set(1, 0.6, 1));
    const words = RAP.map(([w]) => { const l = label(w, { w: 1.7, h: 0.45, bg: '#1d1d22', fg: '#f2ead0', glow: 1.0 }); put(s, l, 0, 0.55, 4.6); l.visible = false; return l; });
    const c = cam(36); let froze = false;
    return { scene: s, camera: c, update(t) {
      const tt = Math.min(t, 5.2); const beat = (tt * 1.5) % 1; const nod = Math.pow(1 - beat, 3);
      k.userData.parts.head.rotation.x = 0.25 * nod - 0.05; k.userData.parts.body.position.y = -0.04 * nod;
      k.userData.parts.armR.rotation.set(-0.9 - 0.3 * Math.sin(tt * 3), 0, -0.4 + 0.25 * Math.sin(tt * 4.7)); k.userData.parts.armL.rotation.set(-0.2, 0, 0.5);
      const wi = RAP.findIndex(([, a, b]) => tt >= a && tt < b + 0.1); k.userData.parts.mouth.scale.set(1.2, wi >= 0 ? 1 + Math.abs(Math.sin(tt * 14)) * 2.2 : 1, 1);
      words.forEach((l, i) => { l.visible = i === wi; if (i === wi) l.scale.setScalar(1 + 0.1 * Math.max(0, 1 - (tt - RAP[i][1]) * 7)); });
      if (tt > 3.95) { k.userData.parts.armR.rotation.set(-0.2, 0, -2.4); k.userData.parts.armL.rotation.set(-0.2, 0, 2.4); setFace(k, 'smile'); }
      look(c, [Math.sin(tt * 0.8) * 0.6 - 0.4, 2.4, 12.4 - tt * 0.5], [0, 1.6, 1.6], 1);
      if (t >= 5.2 && !froze) { froze = true; s.traverse((o) => { if (o.material && o.material.color) { const cc = o.material.color; const v = cc.r * 0.3 + cc.g * 0.59 + cc.b * 0.11; o.material = o.material.clone(); o.material.color.setRGB(v, v, v); if (o.material.emissive) o.material.emissive.setRGB(0, 0, 0); } }); s.background = new THREE.Color('#8a8a8c'); s.fog.color.set('#8a8a8c'); }
    } };
  }],
  // 2. "Okay... that line comes from...": the frozen frame on a TV with PAUSE, then it fast-forwards.
  [5.45, 9.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141016'); lights(s, { hemi: 0.6, keyI: 0.7 }); room(s, '#1e1820', '#2a2228');
    const tv = new THREE.Group(); put(s, tv, 0, 2.2, -1); put(tv, B(2.4, 1.6, 0.25, '#111')); put(tv, B(2.2, 1.4, 0.02, '#8a8a8c', { emissive: '#4a4a4c', emissiveIntensity: 0.6 }), 0, 0, 0.13);
    const mini = char(s, { ...K, topColor: '#9a9a9a', polo: '#9a9a9a', backpack: '#6a6a6a', skin: '#6a6a6a', pants: '#3a3a3a', shoes: '#cacaca' }, 0, -0.85, 0, 'neutral'); mini.scale.setScalar(0.3); mini.position.set(-0.3, 1.55, -0.85);
    const pz = label('❚❚ PAUSE', { w: 1.2, h: 0.3, bg: '#111', fg: '#ffffff', glow: 1 }); put(s, pz, -0.4, 2.75, -0.82);
    const ff = label('▶▶ LAST SONG', { w: 1.6, h: 0.34, bg: '#111', fg: '#f2ead0', glow: 1.2 }); put(s, ff, 0, 1.75, -0.82); ff.visible = false;
    const c = cam(34);
    return { scene: s, camera: c, update(t) { look(c, [0, 2.2, -0.2 + ease(t / 0.8) * 4.6], [0, 2.2, -1], 1); const f = t > 2.2; ff.visible = f; pz.visible = !f; mini.position.x = f ? -0.3 + ((t * 2) % 0.6) : -0.3; } };
  }],
  // 3. "...the last song on Kanye's first album. And that song... is twelve minutes long.": tracklist scrolls to LAST CALL; a timer races to 12:40.
  [9.6, 13.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a1a10'); lights(s, { hemi: 0.9, keyI: 1.0, key: '#ffd9a0' });
    const L = new THREE.Group(); s.add(L); const rows = []; for (let i = 0; i < 10; i++) { const last = i === 9; const r = label(last ? 'LAST CALL' : '●●●●● ●●●', { w: 2.2, h: 0.42, bg: last ? '#c8282a' : '#3a2418', fg: last ? '#ffffff' : '#8a6a5a', glow: last ? 1.1 : 0.5 }); put(L, r, 0, -i * 0.52, 0); rows.push(r); }
    const tm = label('0:00', { w: 1.6, h: 0.6, bg: '#2a1a10', fg: '#ffd36a', glow: 1.4, font: 'bold 160px Courier New, monospace' }); put(s, tm, 0, -1.1, 0.1);
    const c = cam(32);
    let last = '';
    return { scene: s, camera: c, update(t) { L.position.y = ease((t - 0.2) / 1.6) * 4.68 + 0.6; const sec = Math.floor(clamp((t - 1.6) / 1.8) * 760); const txt = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; if (txt !== last) { last = txt; const nl = label(txt, { w: 1.6, h: 0.6, bg: '#2a1a10', fg: sec >= 760 ? '#ff5a5a' : '#ffd36a', glow: 1.4, font: 'bold 160px Courier New, monospace' }); tm.material = nl.material; } tm.visible = t > 1.5; look(c, [0, -0.1, 7.2], [0, -0.1, 0], 1); } };
  }],
  // 4. "Most of it... isn't even music.": music notes fall and pop, replaced by one big speech bubble.
  [13.4, 15.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1428'); lights(s, { hemi: 0.9, keyI: 1.0 });
    const notes = []; for (let i = 0; i < 10; i++) { const n = new THREE.Group(); put(n, mesh(new THREE.IcosahedronGeometry(0.12, 0), '#ffd36a', { emissive: '#ffb020', emissiveIntensity: 1 })); put(n, B(0.035, 0.4, 0.035, '#ffd36a', { emissive: '#ffb020', emissiveIntensity: 1 }), 0.1, 0.2, 0); n.position.set((rnd(i) - 0.5) * 3, 1.5 + rnd(i + 2) * 2, 0); s.add(n); notes.push(n); }
    const bub = label('blah blah blah...', { w: 2.0, h: 0.7, bg: '#ffffff', fg: '#1d1d22', glow: 0.6, font: 'italic bold 110px Georgia' }); put(s, bub, 0, 0.9, 0.2);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { notes.forEach((n, i) => { const k = clamp((t - 0.3 - i * 0.06) / 0.4); n.scale.setScalar(Math.max(0.001, 1 - k)); n.position.y -= 0.01; n.rotation.z = t * 3 + i; }); bub.scale.setScalar(ease((t - 1.0) / 0.25)); look(c, [0, 1.4, 6.2], [0, 1.4, 0], 1); } };
  }],
  // 5. "It's called Last Call.": a neon LAST CALL sign buzzes on over a bar at closing time.
  [15.6, 17.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0c0810'); lights(s, { hemi: 0.4, keyI: 0.4 }); room(s, '#1a1218', '#241a20');
    put(s, B(5, 1.1, 0.8, '#4a2a1a'), 0, 0.55, -1.6); put(s, B(5.1, 0.08, 0.9, '#6a3a22'), 0, 1.12, -1.6);
    for (let i = 0; i < 6; i++) put(s, mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.5, 6), ['#3a8a4a', '#8a5a2a', '#c8c8d0'][i % 3], { transparent: true, opacity: 0.8 }), -1.5 + i * 0.6, 2.2, -3.8);
    const sg = label('LAST CALL', { w: 2.4, h: 0.7, bg: '#0c0810', fg: '#ff4a8a', glow: 1.8 }); put(s, sg, 0, 3.4, -3.8);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { sg.material.emissiveIntensity = t > 0.4 || (t > 0.15 && t < 0.22) ? 1.8 : 0.03; look(c, lerp3([0, 2.4, 4.6], [0, 2.6, 3.6], ease(t / 2.1)), [0, 2.6, -3.8], 1); } };
  }],
  // 6. "It starts like any other rap song. Kanye flexing. Cars. Clothes. Confidence.": he poses by the cream Benz as words pop.
  [17.7, 23.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#f0a870'); lights(s, { hemi: 1.0, keyI: 1.4, key: '#ffc080', keyPos: [-6, 5, 6] }); street(s, { seed: 22, len: 60, night: false });
    const cr = car(MAYO); put(s, cr, 1.0, 0, 1.0); cr.rotation.y = -0.3;
    const k = char(s, K, -0.9, 2.2, 0.3, 'smile');
    const ws = [['CARS', '#f2ead0'], ['CLOTHES', '#f2a0b8'], ['CONFIDENCE', '#ffd36a']].map(([w, col], i) => { const l = label(w, { w: 1.8, h: 0.45, bg: '#1d1d22', fg: col, glow: 1.2 }); put(s, l, -0.2, 3.9 - i * 0.55, 1.5); return l; });
    const c = cam(36);
    return { scene: s, camera: c, update(t) { [2.2, 3.1, 3.9].forEach((at, i) => ws[i].scale.setScalar(ease((t - at) / 0.15))); k.userData.parts.armR.rotation.z = t > 3.9 ? -2.6 : -0.3; k.userData.parts.head.rotation.x = 0.15 * Math.pow(1 - ((t * 1.5) % 1), 3); look(c, lerp3([-1.4, 2.6, 11], [-0.8, 2.5, 9.6], ease(t / 6)), [0, 2.2, 1.2], 1); } };
  }],
  // 7. "Then the beat drops out... and Kanye just starts talking.": bars fall flat; he sits on a stool and talks into the mic.
  [23.7, 27.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.5, keyI: 0.6 }); room(s, '#1e1820', '#2a2228');
    const bars = []; for (let i = 0; i < 9; i++) { const b = B(0.22, 1, 0.22, '#f2a0b8', { emissive: '#f2a0b8', emissiveIntensity: 0.9 }); put(s, b, -1.6 + i * 0.4, 0, -3.6); bars.push(b); }
    const k = char(s, K, 0, 0, 0, 'neutral'); pose(k, 'sit'); k.position.y = 0.9; stool(s); const m = new THREE.Group(); put(s, m, 0.05, 0, 0.6); put(m, B(0.05, 2.2, 0.05, '#333'), 0, 1.1, 0); put(m, mesh(new THREE.IcosahedronGeometry(0.12, 0), '#999', { metalness: 0.6 }), 0, 2.25, 0);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { const f = 1 - ease(t / 1.0); bars.forEach((b, i) => { const h = 0.05 + (0.4 + Math.abs(Math.sin(t * 7 + i)) * 1.8) * f; b.scale.y = h; b.position.y = 2.2 + h / 2; }); k.userData.parts.mouth.scale.set(1, t > 1.2 ? 1 + Math.abs(Math.sin(t * 11)) * 1.5 : 1, 1); k.userData.parts.armR.rotation.set(-1.0, 0, -0.4 * Math.sin(t * 2)); look(c, lerp3([0, 2.4, 7], [0, 2.3, 5.8], ease(t / 3.3)), [0, 2.0, 0], 1); } };
  }],
  // 8. "For eight minutes, he tells the story of how he got here.": a clock races to 8:00 while speech bubbles pop around him.
  [27.0, 31.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.6, keyI: 0.7 }); room(s, '#1e1820', '#2a2228');
    const k = char(s, K, 0, 0, 0, 'smile'); pose(k, 'sit'); k.position.y = 0.9; stool(s);
    const bub = []; for (let i = 0; i < 6; i++) { const l = label(['...so then', 'and Jay said', 'true story', 'I swear', 'look', 'and THEN'][i], { w: 1.1, h: 0.34, bg: '#ffffff', fg: '#1d1d22', glow: 0.6 }); put(s, l, (i % 2 ? 1 : -1) * (0.9 + rnd(i) * 0.3), 2.8 + Math.floor(i / 2) * 0.5, 0.2); l.scale.setScalar(0.001); bub.push(l); }
    const ck = label('8:00', { w: 1.2, h: 0.5, bg: '#141018', fg: '#ffd36a', glow: 1.4, font: 'bold 150px Courier New, monospace' }); put(s, ck, 0, 4.6, -1);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { bub.forEach((l, i) => l.scale.setScalar(Math.max(0.001, ease((t - 0.3 - i * 0.5) / 0.15)))); k.userData.parts.mouth.scale.set(1, 1 + Math.abs(Math.sin(t * 11)) * 1.5, 1); k.userData.parts.armR.rotation.set(-0.8, 0, -0.6 * Math.abs(Math.sin(t * 2.5))); k.userData.parts.armL.rotation.set(-0.8, 0, 0.6 * Math.abs(Math.sin(t * 2.1 + 1))); ck.scale.setScalar(ease((t - 0.1) / 0.2)); look(c, [0, 2.8, 8.4], [0, 2.6, 0], 1); } };
  }],
  // 9. "He was a producer. He made hits for JAY-Y (slip) and his label, Roc-A-Fella.": drum pads light up under neon names.
  [31.0, 35.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.6, keyI: 0.8, key: '#ffd9a0' }); room(s, '#22181e', '#3a2a22');
    put(s, B(3.4, 0.9, 1.2, '#1d1d22'), 0, 0.45, -1.0); const pads = []; for (let i = 0; i < 16; i++) { const p = B(0.22, 0.05, 0.18, '#5a5a62', { emissive: '#c8282a', emissiveIntensity: 0 }); put(s, p, -0.45 + (i % 4) * 0.3, 0.95, -1.15 + Math.floor(i / 4) * 0.22); pads.push(p); }
    const k = char(s, K, 0, -2.1, 0, 'smile'); k.userData.parts.armL.rotation.x = k.userData.parts.armR.rotation.x = -1.0;
    const j = label('JAY-Y', { w: 1.4, h: 0.45, bg: '#141018', fg: '#ffd36a', glow: 1.5 }); put(s, j, -0.6, 3.9, -3.8);
    const r = label('ROC-A-FELLA', { w: 1.9, h: 0.4, bg: '#141018', fg: '#ff6a6a', glow: 1.5 }); put(s, r, 0.3, 3.3, -3.8);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { pads.forEach((p, i) => { p.material.emissiveIntensity = ((Math.floor(t * 8) + i * 5) % 7 === 0) ? 1.5 : 0; }); j.scale.setScalar(ease((t - 0.9) / 0.2)); r.scale.setScalar(ease((t - 2.4) / 0.2)); look(c, lerp3([0.6, 2.8, 4.6], [0.3, 2.7, 3.8], ease(t / 4.5)), [0, 2.1, -1.6], 1); } };
  }],
  // 10. "But when he asked to rap... nobody took him seriously.": he grips a mic; the exec across the desk laughs.
  [35.5, 38.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a22'); lights(s, { hemi: 0.7, keyI: 0.9 }); room(s, '#2a2a34', '#3a3a44');
    put(s, B(2.6, 0.1, 1.2, '#3a2a1e'), 0, 1.0, -1.2); put(s, B(2.5, 1.0, 0.1, '#2a1e16'), 0, 0.5, -0.65);
    const ex = char(s, EX, 0, -1.9, 0, 'smile'); const k = char(s, K, 0.5, 0.9, Math.PI + 0.3, 'smile');
    const ha = label('HA HA HA', { w: 1.4, h: 0.35, bg: '#ffffff', fg: '#c8282a', glow: 0.7 }); put(s, ha, -0.3, 3.6, -1.6);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { if (t > 0.6) { ex.userData.parts.head.rotation.x = -0.3 + Math.sin(t * 16) * 0.08; ex.userData.parts.mouth.scale.set(1.5, 2.5, 1); setFace(k, 'sad'); } ha.scale.setScalar(ease((t - 0.7) / 0.15)); ha.position.y = 3.6 + Math.abs(Math.sin(t * 10)) * 0.08; k.userData.parts.armR.rotation.set(-1.4, 0, 0); look(c, lerp3([-2.4, 2.6, 4.4], [-1.8, 2.5, 3.6], ease(t / 3.2)), [0, 2.0, -1.0], 1.2); } };
  }],
  // 11. "Pink polos. Backpacks. He didn't look like a rapper.": Kanye in his pink polo between two rappers in black jackets and chains.
  [38.7, 42.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a1e'); lights(s, { hemi: 0.7, keyI: 0.9 }); room(s, '#26262c', '#2e2e34');
    const a = char(s, BIGRAP, -1.2, 0, 0.3, 'angry'); const b = char(s, { ...BIGRAP, skin: '#7a4a2e' }, 1.2, 0, -0.3, 'angry'); const k = char(s, K, 0, 0.4, 0, 'smile');
    a.userData.parts.armL.rotation.z = 0.25; a.userData.parts.armR.rotation.z = -0.25; b.userData.parts.armL.rotation.z = 0.25; b.userData.parts.armR.rotation.z = -0.25;
    const tags = [['PINK POLO', '#f2a0b8', 0.25], ['BACKPACK', '#ff6a6a', 1.2]].map(([w, col, at]) => { const l = label(w, { w: 1.3, h: 0.32, bg: '#1d1d22', fg: col, glow: 1.2 }); put(s, l, 0, 3.55 - at * 0.4, 0.6); l.userData.at = at; return l; });
    spot(s, '#f2a0b8', 70, [0, 7, 2], [0, 1, 0.4], 0.22);
    const c = cam(36);
    return { scene: s, camera: c, update(t) { tags.forEach((l) => l.scale.setScalar(ease((t - l.userData.at) / 0.15))); k.position.y = Math.abs(Math.sin(t * 4)) * 0.05; if (t > 2.6) { a.rotation.y = 0.3 + 0.4 * ease((t - 2.6) / 0.3); b.rotation.y = -0.3 - 0.4 * ease((t - 2.6) / 0.3); } look(c, lerp3([0, 2.4, 8.6], [0, 2.3, 7.6], ease(t / 4)), [0, 1.8, 0], 1); } };
  }],
  // 12. "Capitol Records almost signed him. Then the deal fell apart.": a contract slides in... and tears in two.
  [42.7, 46.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a22'); lights(s, { hemi: 0.8, keyI: 1.0 });
    const L = contract(); const R = contract(); s.add(L); s.add(R); L.scale.x = 0.5; L.children.forEach((ch) => { ch.position.x *= 1; });
    const pen = new THREE.Group(); s.add(pen); put(pen, B(0.06, 0.06, 0.8, '#1d1d22')); pen.rotation.set(-0.6, 0.5, 0);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { const inK = ease(t / 0.5); const tear = ease((t - 2.2) / 0.4); L.position.set(-0.28 - tear * 0.6, (1 - inK) * -3, 0); R.position.set(0.28 + tear * 0.6, (1 - inK) * -3, 0); L.scale.set(0.5, 1, 1); R.scale.set(0.5, 1, 1); L.rotation.z = tear * 0.25; R.rotation.z = -tear * 0.25; pen.position.set(0.3, -0.3 + Math.sin(t * 8) * 0.02, 0.4); pen.visible = t > 0.8 && t < 2.2; look(c, [0, 0, 4.2], [0, 0, 0], 1); } };
  }],
  // 13. "So he played his songs for anyone who would listen.": boombox on an office desk; heads turn away.
  [46.5, 49.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a3040'); lights(s, { hemi: 0.9, keyI: 1.0 }); room(s, '#3a4050', '#4a4e58');
    put(s, B(2.2, 0.1, 1.0, '#6a5a4a'), 0, 1.0, -1.0); const bb = boombox(); put(s, bb, 0, 1.3, -1.0);
    const ex = char(s, EX, -0.4, -2.2, 0.3, 'neutral'); const k = char(s, K, 0.9, 0.2, -0.5, 'smile');
    const notes = []; for (let i = 0; i < 6; i++) { const n = new THREE.Group(); put(n, mesh(new THREE.IcosahedronGeometry(0.07, 0), '#ffd36a', { emissive: '#ffb020', emissiveIntensity: 1 })); put(n, B(0.025, 0.24, 0.025, '#ffd36a'), 0.06, 0.12, 0); s.add(n); notes.push(n); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) { bb.userData.sp.forEach((m) => m.scale.setScalar(1 + Math.abs(Math.sin(t * 12)) * 0.2)); notes.forEach((n, i) => { const q = (t * 0.8 + i / 6) % 1; n.position.set((rnd(i) - 0.5) * 1.6, 1.6 + q * 1.6, -0.9); n.scale.setScalar(Math.sin(q * Math.PI)); }); ex.rotation.y = 0.3 + Math.PI * ease((t - 1.4) / 0.5); look(c, lerp3([0, 2.6, 5.4], [0, 2.5, 4.6], ease(t / 3)), [0, 1.8, -0.8], 1); } };
  }],
  // 14. "In offices. In hallways. Everywhere.": he walks a long hallway with the boombox; doors slam shut one after another.
  [49.5, 52.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a3040'); lights(s, { hemi: 0.9, keyI: 0.8 });
    put(s, B(3, 0.1, 30, '#4a4e58'), 0, 0, -10); for (const x of [-1.5, 1.5]) put(s, B(0.1, 3.4, 30, '#5a6070'), x, 1.7, -10);
    const doors = []; for (let i = 0; i < 6; i++) { const d = new THREE.Group(); const side = i % 2 ? 1 : -1; put(s, d, side * 1.45, 0, -2 - i * 2.4); put(d, B(0.08, 2.2, 1.0, '#7a5a3a'), 0, 1.1, 0.5 * -side * 0); doors.push([d, side]); }
    const k = char(s, K, 0, -1, Math.PI, 'neutral'); const bb = boombox(); bb.scale.setScalar(0.6); k.userData.parts.armR.add(bb); bb.position.set(0, -0.9, 0.1);
    const c = cam(40);
    return { scene: s, camera: c, update(t) { k.position.z = -1 - t * 1.6; pose(k, 'walk', t); k.userData.parts.armR.rotation.x = -0.4; doors.forEach(([d, side], i) => { const close = ease((t - 0.3 - i * 0.35) / 0.12); d.rotation.y = side * (1.3 * (1 - close)); }); look(c, [0.5, 2.2, k.position.z + 4.8], [0, 1.6, k.position.z - 4], 1); } };
  }],
  // 15. "And finally, Roc-A-Fella signed him.": a handshake over a contract under the ROC-A-FELLA sign.
  [52.3, 54.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1418'); lights(s, { hemi: 0.8, keyI: 1.0, key: '#ffd9a0' }); room(s, '#2a1e24', '#3a2a30');
    const sg = label('ROC-A-FELLA', { w: 2.0, h: 0.45, bg: '#1a1418', fg: '#ff6a6a', glow: 1.5 }); put(s, sg, 0, 3.7, -3.8);
    put(s, B(2.2, 0.1, 1.0, '#5a3e28'), 0, 1.0, 0); const ct = contract('ROC-A-FELLA RECORDS'); ct.rotation.x = -Math.PI / 2; ct.scale.setScalar(0.5); put(s, ct, 0, 1.06, 0);
    const ex = char(s, EX, -0.8, -0.2, 0.9, 'smile'); const k = char(s, K, 0.8, -0.2, -0.9, 'smile');
    const c = cam(34);
    return { scene: s, camera: c, update(t) { const h = ease((t - 0.4) / 0.3); ex.userData.parts.armR.rotation.x = -1.3 * h; k.userData.parts.armL.rotation.x = -1.3 * h; const shake = t > 0.8 ? Math.sin(t * 14) * 0.15 : 0; ex.userData.parts.armR.rotation.z = shake; k.userData.parts.armL.rotation.z = shake; look(c, lerp3([0, 2.6, 5.6], [0, 2.4, 4.6], ease(t / 2.4)), [0, 1.9, -0.4], 1); } };
  }],
  // 16. "Not because they believed in him... but because they didn't want anyone else to have him.": rival execs reach for him; Roc pulls him in and slams the door.
  [54.7, 59.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a22'); lights(s, { hemi: 0.7, keyI: 0.9 }); room(s, '#2a2a34', '#3a3a44');
    const k = char(s, K, 0, 0.6, 0, 'shocked');
    const rivals = [-2.0, 2.0, -1.4].map((x, i) => char(s, { ...EX, topColor: ['#3a5a8a', '#5a3a6a', '#3a6a4a'][i] }, x, 1.6 - i * 0.3, x > 0 ? -1.2 : 1.2, 'smile'));
    const ex = char(s, EX, 0, -1.6, 0, 'smile');
    const door = new THREE.Group(); put(s, door, -0.7, 0, -0.4); put(door, B(1.4, 2.6, 0.1, '#5a3a22'), 0.7, 1.3, 0); door.visible = false;
    const tk = label('TAKEN.', { w: 1.3, h: 0.4, bg: '#c8282a', fg: '#ffffff', glow: 1.2 }); put(s, tk, 0, 3.3, -0.3);
    const c = cam(36);
    return { scene: s, camera: c, update(t) { rivals.forEach((r, i) => { r.userData.parts.armR.rotation.x = -1.4 * ease((t - 0.3 - i * 0.2) / 0.3); r.position.x *= 0.999; }); const pull = ease((t - 2.0) / 0.5); k.position.z = 0.6 - pull * 2.0; ex.userData.parts.armR.rotation.x = -1.3 * ease((t - 1.6) / 0.3); door.visible = t > 2.6; door.rotation.y = 1.4 * (1 - ease((t - 2.6) / 0.15)); tk.visible = t > 2.8; tk.scale.setScalar(ease((t - 2.8) / 0.12)); rivals.forEach((r) => { if (t > 2.8) setFace(r, 'angry'); }); look(c, lerp3([0, 3.0, 8.2], [0, 2.8, 7.2], ease(t / 4.8)), [0, 1.6, 0], 1); } };
  }],
  // 17. "Then came the car crash. The wired jaw. Through the Wire.": headlights flash -> X-ray jaw -> neon THROUGH THE WIRE.
  [59.5, 63.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#05060c'); lights(s, { hemi: 0.5, keyI: 0.5 });
    const hl = [-0.5, 0.5].map((x) => { const m = mesh(new THREE.CircleGeometry(0.3, 10), '#fff6d0', { emissive: '#fff6d0', emissiveIntensity: 2.5 }); put(s, m, x, 0, 0); return m; });
    const sk = new THREE.Group(); s.add(sk); const bm = { emissive: '#9ad0ff', emissiveIntensity: 0.6, transparent: true, opacity: 0.85 }; put(sk, mesh(new THREE.IcosahedronGeometry(0.8, 1), '#cfe8ff', bm), 0, 0.3, 0); put(sk, B(1.0, 0.28, 0.7, '#cfe8ff', bm), 0, -0.45, 0.2); for (let i = 0; i < 4; i++) put(sk, B(0.03, 0.2, 0.03, '#c8d0d8', { metalness: 0.8 }), -0.15 + i * 0.1, -0.3, 0.56);
    const tw = label('THROUGH THE WIRE', { w: 1.9, h: 0.5, bg: '#05060c', fg: '#ff6aa0', glow: 1.6 }); s.add(tw);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { const ph = t < 1.4 ? 0 : t < 2.8 ? 1 : 2; hl.forEach((m) => { m.visible = ph === 0; m.scale.setScalar(1 + t * 1.5); }); s.background.set(ph === 1 ? '#06142a' : '#05060c'); sk.visible = ph === 1; sk.rotation.y = t; tw.visible = ph === 2; tw.material.emissiveIntensity = ph === 2 && rnd(Math.floor(t * 12)) > 0.85 ? 0.3 : 1.6; look(c, [0, 0, 5.8], [0, 0, 0], 1); } };
  }],
  // 18. "And on the very last song... Kanye looks back at all of it... and laughs.": on his stool, memories float around him; he throws his head back laughing.
  [63.9, 68.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1214'); lights(s, { hemi: 0.6, keyI: 0.8, key: '#ffd9a0' }); room(s, '#22181a', '#2a2022');
    const k = char(s, K, 0, 0, 0, 'smile'); pose(k, 'sit'); k.position.y = 0.9; stool(s);
    const mem = ['DEMO', 'CAPITOL ✕', 'HA HA HA', 'ROC-A-FELLA', 'THE CRASH'].map((w, i) => { const l = label(w, { w: 1.1, h: 0.36, bg: '#f4ecd8', fg: '#3a2a20', glow: 0.5 }); s.add(l); return l; });
    const c = cam(34);
    return { scene: s, camera: c, update(t) { mem.forEach((l, i) => { const a = t * 0.5 + i / 5 * Math.PI * 2; l.position.set(Math.cos(a) * 1.6, 2.3 + Math.sin(a * 2) * 0.3 + (i % 2) * 0.3, Math.sin(a) * 0.8); l.rotation.y = -a + Math.PI / 2; }); if (t > 3.0) { k.userData.parts.head.rotation.x = -0.35 + Math.sin(t * 18) * 0.05; k.userData.parts.mouth.scale.set(1.6, 2.8, 1); k.userData.parts.eyes.forEach((e) => e.scale.set(1, 0.2, 1)); } look(c, lerp3([0, 2.4, 7], [0, 2.3, 6], ease(t / 4.2)), [0, 2.0, 0], 1); } };
  }],
  // 19. "The guy nobody would sign...": the exec who laughed watches Kanye on TV, jaw dropping.
  [68.1, 71.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a22'); lights(s, { hemi: 0.5, keyI: 0.5 }); room(s, '#2a2a34', '#3a3a44');
    const ex = char(s, EX, -0.7, 1.2, 2.6, 'neutral');
    const tv = new THREE.Group(); put(s, tv, 0.8, 1.5, -0.6); put(tv, B(1.6, 1.0, 0.2, '#111')); const scr = B(1.4, 0.85, 0.02, '#f2a0b8', { emissive: '#f2a0b8', emissiveIntensity: 1 }); put(tv, scr, 0, 0, 0.11);
    const glow = new THREE.PointLight('#f2a0b8', 8, 5, 1.5); glow.position.set(0.6, 1.5, 0.4); s.add(glow);
    const c = cam(34);
    return { scene: s, camera: c, update(t) { scr.material.emissiveIntensity = 0.7 + 0.5 * Math.abs(Math.sin(t * 7)); if (t > 0.9) setFace(ex, 'shocked'); look(c, lerp3([1.3, 2.1, -1.0], [1.1, 2.1, -0.7], ease(t / 3)), [-0.7, 2.3, 1.2], 1.35); } };
  }],
  // 20. "...ended his first album by telling everyone exactly how wrong they were.": confetti, gold records, the College Dropout sleeve held high.
  [71.1, 75.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06050a'); lights(s, { hemi: 0.35, keyI: 0.3 }); stage(s);
    const k = char(s, K, 0, 0, 0, 'smile'); k.position.y = 0.8; spot(s, '#fff1d0', 160, [0, 12, 3], [0, 0.8, 0], 0.3);
    const sl = new THREE.Group(); k.userData.parts.armR.add(sl); sl.position.set(0, -1.1, 0.1); put(sl, B(0.6, 0.6, 0.04, '#d6a03a')); put(sl, B(0.5, 0.5, 0.05, '#6a3a22'));
    const conf = []; for (let i = 0; i < 70; i++) { const p = B(0.08, 0.02, 0.05, ['#ffd36a', '#f2a0b8', '#f2ead0', '#c8282a'][i % 4]); s.add(p); conf.push(p); }
    const c = cam(36);
    return { scene: s, camera: c, update(t) { k.userData.parts.armR.rotation.set(0, 0, -2.8); k.userData.parts.armL.rotation.z = 2.2; conf.forEach((p, i) => { p.position.set((rnd(i) - 0.5) * 9, 9 - ((t * 1.8 + rnd(i + 3) * 9) % 9), (rnd(i + 7) - 0.5) * 5); p.rotation.set(t * 4 + i, t * 3, i); }); look(c, lerp3([0, 2.0, 11], [0, 2.8, 8.6], ease(t / 4.4)), [0, 2.6, 0]); } };
  }],
  // 21. Outro: back at the cream Benz, Kanye gives a thumbs up.
  [75.5, DURATION, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#f0a870'); lights(s, { hemi: 1.0, keyI: 1.4, key: '#ffc080', keyPos: [-6, 5, 6] }); street(s, { seed: 22, len: 60, night: false });
    const cr = car(MAYO); put(s, cr, 1.0, 0, 1.0); cr.rotation.y = -0.3; const k = char(s, K, -0.9, 2.2, 0.3, 'smile');
    const c = cam(36);
    return { scene: s, camera: c, update(t) { k.userData.parts.armR.rotation.set(-1.4, 0, -0.2); k.position.y = Math.abs(Math.sin(t * 4)) * 0.05 * (t < 1.2); look(c, lerp3([-1.0, 2.6, 11.4], [-0.6, 2.4, 10.0], ease(t / 3.3)), [0, 2.0, 1.2], 1); } };
  }],
];

export const flash = (t) => (t >= 5.2 && t < 5.65 ? 0.6 * (1 - (t - 5.2) / 0.45) : (t >= 59.5 && t < 59.75 ? 0.9 : 0));
