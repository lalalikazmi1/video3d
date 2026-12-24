// "Through the Wire" story Short: the crash, the wired jaw, the first single.
import * as THREE from 'three';
import { setFace, KANYE_CAST as KC } from '../../characters.js';
import { B, put, mesh, lights, spot, street, car, stage, rain, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3, label } from '../../kit.js';

export const DURATION = 66.8;
const K = KC.KANYE_2003;

function room(s, col = '#1a1420', floor = '#2a2026') { put(s, B(30, 0.1, 30, floor), 0, 0, 0); put(s, B(30, 12, 0.2, col), 0, 6, -4); }
function wire(c) { // metal wires over the mouth
  const h = c.userData.parts.head; c.userData.parts.mouth.visible = false;
  for (let i = 0; i < 4; i++) put(h, B(0.03, 0.14, 0.03, '#c8d0d8', { metalness: 0.8, roughness: 0.2 }), -0.09 + i * 0.06, -0.18, 0.39);
  put(h, B(0.24, 0.02, 0.03, '#c8d0d8', { metalness: 0.8, roughness: 0.2 }), 0, -0.14, 0.395); put(h, B(0.24, 0.02, 0.03, '#c8d0d8', { metalness: 0.8 }), 0, -0.22, 0.395);
}
function sampler() { // drum machine with 16 pads
  const g = new THREE.Group(); put(g, B(1.4, 0.18, 1.0, '#3a3a40'));
  const pads = []; for (let i = 0; i < 16; i++) { const p = B(0.22, 0.05, 0.18, '#5a5a62', { emissive: '#c8282a', emissiveIntensity: 0 }); put(g, p, -0.45 + (i % 4) * 0.3, 0.11, -0.3 + Math.floor(i / 4) * 0.22); pads.push(p); }
  g.userData.pads = pads; return g;
}
function studio(s) {
  s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.6, keyI: 0.8, key: '#ffd9a0' }); room(s, '#22181e', '#3a2a22');
  put(s, B(4, 0.9, 1.4, '#1d1d22'), 0, 0.45, -1);
  for (const x of [-2.4, 2.4]) { put(s, B(0.8, 1.4, 0.7, '#111'), x, 1.6, -1.2); put(s, mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.05, 10), '#333'), x, 1.7, -0.84).rotation.x = Math.PI / 2; }
  const smp = sampler(); put(s, smp, 0, 0.99, -0.8); return smp;
}
function hospital(s) {
  s.background = new THREE.Color('#2a3a44'); lights(s, { hemi: 1.0, keyI: 1.0, key: '#e0f0ff', sky: '#e0f0ff' }); room(s, '#c8d8e0', '#a8b8c0');
  put(s, B(1.2, 0.6, 2.6, '#e8e8f0'), 0, 0.5, 0); put(s, B(1.1, 0.2, 0.5, '#ffffff'), 0, 0.9, -1.0); put(s, B(1.25, 1.0, 0.1, '#8a9aa8'), 0, 0.9, -1.32);
  put(s, B(0.08, 2, 0.08, '#888'), 1.1, 1, -1); put(s, B(0.3, 0.4, 0.1, '#d8f0ff', { transparent: true, opacity: 0.6 }), 1.1, 1.9, -1);
  const mon = B(0.6, 0.45, 0.1, '#111', { emissive: '#1a3a1a', emissiveIntensity: 0.5 }); put(s, mon, -1.1, 1.6, -1.1);
  const line = B(0.04, 0.02, 0.01, '#3aff6a', { emissive: '#3aff6a', emissiveIntensity: 1.5 }); put(s, line, -1.1, 1.6, -1.04); s.userData.ecg = line;
}

export const SHOTS = [
  // 1. "In 2002, Kanye West was a producer": pads on a drum machine light up under his hands.
  [0, 2.4, () => {
    const s = new THREE.Scene(); const smp = studio(s);
    const k = char(s, K, 0, -0.1, 0, 'smile'); k.userData.parts.armL.rotation.x = k.userData.parts.armR.rotation.x = -1.0;
    const yr = label('2002', { w: 1.2, h: 0.5, bg: '#141018', fg: '#ffd36a', glow: 1.2 }); put(s, yr, 1.2, 3.2, -1);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      smp.userData.pads.forEach((p, i) => { p.material.emissiveIntensity = ((Math.floor(t * 8) + i * 5) % 7 === 0) ? 1.5 : 0; });
      k.userData.parts.armR.rotation.x = -1.0 - Math.abs(Math.sin(t * 8)) * 0.15;
      look(c, lerp3([0.6, 2.6, 4.2], [0.3, 2.2, 3.2], ease(t / 2.4)), [0, 1.6, -0.6], 1.6);
    } };
  }],
  // 2. "A good one": gold records slam onto the wall, one after another.
  [2.4, 4.8, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.7, keyI: 1 }); room(s, '#22181e');
    const recs = []; for (let i = 0; i < 6; i++) { const g = new THREE.Group(); put(g, B(1.1, 1.1, 0.06, '#0e0c12')); const d = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 16), '#d6a03a', { metalness: 0.7, roughness: 0.3, emissive: '#7a5a10', emissiveIntensity: 0.5 }); d.rotation.x = Math.PI / 2; d.position.z = 0.05; g.add(d); put(s, g, -1.3 + (i % 3) * 1.3, 3.2 - Math.floor(i / 3) * 1.3, -3.85); recs.push(g); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      recs.forEach((g, i) => { const k = ease((t - 0.2 - i * 0.25) / 0.15); g.position.z = -3.85 + (1 - k) * 3; g.visible = k > 0; });
      look(c, [0, 2.6, 5.4], [0, 2.6, -3.8], 1);
    } };
  }],
  // 3. "He made beats for Jay-Z": a CD case labelled PRODUCED BY KANYE WEST spins up.
  [4.8, 6.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1028'); lights(s, { hemi: 0.9, keyI: 1.1 });
    const cd = new THREE.Group(); s.add(cd); put(cd, B(1.9, 1.7, 0.1, '#b8c0c8', { transparent: true, opacity: 0.9 }));
    const lab = label('PRODUCED BY KANYE WEST', { w: 1.7, h: 0.3, bg: '#1d1d22', fg: '#ffd36a', glow: 1 }); put(cd, lab, 0, -0.55, 0.07);
    const disc = mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.02, 20), '#e0e4ea', { emissive: '#a8b8d8', emissiveIntensity: 0.6, roughness: 0.3 }); disc.rotation.x = Math.PI / 2; put(cd, disc, 0, 0.2, 0.06);
    const c = cam(32);
    return { scene: s, camera: c, update(t) { cd.rotation.y = (1 - ease(t / 0.7)) * Math.PI * 2 + Math.sin(t) * 0.2; disc.rotation.y = t * 4; look(c, [0, 0.1, 5.4], [0, 0, 0], 1); } };
  }],
  // 4. "But whenever he asked to rap...": Kanye in front of a label exec's desk; the exec shakes his head.
  [6.9, 11.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a22'); lights(s, { hemi: 0.7, keyI: 1.0 }); room(s, '#2a2a34', '#3a3a44');
    put(s, B(2.6, 0.1, 1.2, '#3a2a1e'), 0, 1.0, -1.2); put(s, B(2.5, 1.0, 0.1, '#2a1e16'), 0, 0.5, -0.65);
    const ex = char(s, KC.LABEL_EXEC, 0, -1.9, 0, 'neutral');
    const k = char(s, K, 0.4, 0.9, Math.PI, 'smile');
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      if (t > 1.8) { ex.userData.parts.head.rotation.y = Math.sin((t - 1.8) * 10) * 0.35 * clamp(3.6 - t); setFace(k, 'sad'); }
      k.userData.parts.armR.rotation.x = t < 1.8 ? -0.9 : -0.2;
      look(c, lerp3([-2.6, 2.6, 4.4], [-1.8, 2.5, 3.6], ease(t / 4.1)), [0, 1.9, -1.0], 1.35);
    } };
  }],
  // 5. "You're not a rapper.": a red REJECTED stamp slams onto a demo tape.
  [11.0, 13.2, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1212'); lights(s, { hemi: 0.8, keyI: 1.1 });
    put(s, B(8, 0.1, 6, '#3a2a1e'), 0, -0.05, 0);
    const tape = new THREE.Group(); s.add(tape); put(tape, B(1.8, 0.18, 1.1, '#1d1d22'), 0, 0.09, 0);
    const tl = label('DEMO — K. WEST', { w: 1.4, h: 0.4, bg: '#f4ecd8', fg: '#1d1d22', glow: 0.3 }); tl.rotation.x = -Math.PI / 2; put(tape, tl, 0, 0.2, -0.2);
    const st = label('REJECTED', { w: 1.9, h: 0.6, bg: '#00000000', fg: '#e02a2a', glow: 0.6 }); st.material.transparent = true; st.rotation.set(-Math.PI / 2, 0, 0.25); s.add(st);
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      const k = clamp((t - 0.5) / 0.12); st.position.set(0, 0.25 + (1 - k) * 2.5, 0.1); st.scale.setScalar(k >= 1 ? 1 + 0.1 * Math.max(0, 1 - (t - 0.62) * 6) : 1.4);
      look(c, [0, 5.6 + (k >= 1 && t < 0.8 ? Math.sin(t * 80) * 0.04 : 0), 1.6], [0, 0, 0.1], 1);
    } };
  }],
  // 6. "One night in October... a studio in Los Angeles": palm trees, studio door, Kanye walks to his car.
  [13.2, 17.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b0d1e'); lights(s, { hemi: 0.5, keyI: 0.5, fog: ['#0b0d1e', 12, 36] }); street(s, { seed: 44, len: 50 });
    for (const x of [-6, 4, 9]) { put(s, B(0.25, 6, 0.25, '#5a4030'), x, 3, -1.6); for (let i = 0; i < 6; i++) { const f = B(1.6, 0.08, 0.35, '#2a5a3a'); f.rotation.y = i; f.rotation.z = -0.35; put(s, f, x + Math.cos(i) * 0.7, 6, -1.6 + Math.sin(i) * 0.7); } }
    const sg = label('STUDIO', { w: 1.8, h: 0.5, bg: '#120e18', fg: '#ff6aa0', glow: 1.4 }); put(s, sg, -2, 3.4, -2.95);
    const cr = car('#3a3a42'); put(s, cr, 3, 0, 2.6);
    const k = char(s, K, -2, -1.4, 0.6, 'neutral');
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      const kk = clamp(t / 3.4); k.position.set(-2 + kk * 3.6, 0, -1.4 + kk * 3.0); k.rotation.y = 0.85; pose(k, kk < 1 ? 'walk' : 'none', t);
      look(c, lerp3([-3.5, 2.4, 9], [-1.5, 2.2, 8], ease(t / 4.2)), [0.5, 1.8, 0.4]);
    } };
  }],
  // 7. "At three in the morning": the dashboard clock glows 3:00 AM.
  [17.4, 19.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#05060c'); lights(s, { hemi: 0.2, keyI: 0.1 });
    put(s, B(4, 0.8, 1, '#141418'), 0, 0, 0);
    const clk = label('3:00 AM', { w: 1.8, h: 0.6, bg: '#05080a', fg: '#3affb0', glow: 1.6, font: 'bold 150px Courier New, monospace' }); put(s, clk, 0, 0.1, 0.52);
    const c = cam(30);
    return { scene: s, camera: c, update(t) { clk.material.emissiveIntensity = (Math.floor(t * 1.5) % 2 === 0 || t > 1.2) ? 1.6 : 0.6; look(c, [0.3, 0.5, 4.4 - t * 0.3], [0, 0.1, 0.5], 1); } };
  }],
  // 8. "He fell asleep at the wheel": inside the car, his eyes slowly close; the road drifts.
  [19.4, 22.2, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#05060c'); lights(s, { hemi: 0.3, keyI: 0.2, key: '#7a9aff' });
    const k = char(s, K, 0, 0, Math.PI, 'neutral'); pose(k, 'drive'); k.position.y = 0.2;
    put(s, B(0.9, 0.9, 0.08, '#111'), 0, 1.2, -0.9).rotation.x = 0.5;
    const glow = new THREE.PointLight('#3affb0', 3, 3, 1.5); glow.position.set(0, 1.4, -0.8); s.add(glow);
    const lamps = []; for (let i = 0; i < 6; i++) { const l = B(0.3, 0.1, 0.1, '#fff0c0', { emissive: '#ffd27a', emissiveIntensity: 2 }); s.add(l); lamps.push(l); }
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      const close = ease((t - 0.6) / 1.4); k.userData.parts.eyes.forEach((e) => e.scale.set(1, 1 - close * 0.9, 1)); k.userData.parts.head.rotation.x = close * 0.45;
      lamps.forEach((l, i) => { l.position.set(-3 + ((i * 2 + t * 8) % 12), 4, -6 + Math.sin(t) * close); });
      look(c, [0.2 + Math.sin(t * 2) * close * 0.15, 2.7, -2.4], [0, 2.4, 0], 1);
      c.rotation.z += Math.sin(t * 1.5) * close * 0.08;
    } };
  }],
  // 9. "Head-on collision": headlights rush straight at the camera — white flash.
  [22.2, 24.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#05060c'); lights(s, { hemi: 0.3, keyI: 0.3, fog: ['#05060c', 6, 30] }); street(s, { seed: 9, len: 60 });
    const cr = car('#5a5a62'); put(s, cr, -22, 0, 3.4);
    const c = cam(36);
    return { scene: s, camera: c, update(t) { cr.position.x = -24 + ease(t / 0.75) * 22; look(c, [4.5, 1.3, 3.6], [-8, 1.1, 3.4], 1); } };
  }],
  // 10. "His jaw was shattered in three places": an X-ray jaw; three cracks flash on.
  [24.0, 26.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06142a'); lights(s, { hemi: 0.8, keyI: 0.6, sky: '#7ab8ff' });
    const sk = new THREE.Group(); s.add(sk);
    const bm = { emissive: '#9ad0ff', emissiveIntensity: 0.6, transparent: true, opacity: 0.85 };
    put(sk, mesh(new THREE.IcosahedronGeometry(1, 1), '#cfe8ff', bm), 0, 1.0, 0).scale.set(1, 1.05, 0.95);
    for (const x of [-0.35, 0.35]) put(sk, mesh(new THREE.IcosahedronGeometry(0.22, 0), '#06142a'), x, 0.95, 0.82);
    const jaw = put(sk, B(1.3, 0.35, 0.9, '#cfe8ff', bm), 0, -0.05, 0.25);
    for (let i = 0; i < 8; i++) put(sk, B(0.1, 0.14, 0.06, '#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.6 }), -0.42 + i * 0.12, 0.17, 0.72);
    const cracks = [[-0.45, 0.4], [0.05, -0.5], [0.5, 0.6]].map(([x, r]) => { const c2 = B(0.04, 0.5, 0.05, '#ff3a3a', { emissive: '#ff2a2a', emissiveIntensity: 2 }); c2.rotation.z = r; put(sk, c2, x, -0.05, 0.71); c2.visible = false; return c2; });
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      cracks.forEach((c2, i) => { c2.visible = t > 0.6 + i * 0.45; });
      sk.rotation.y = 0.35 + Math.sin(t * 0.6) * 0.15; jaw;
      const shake = [0.6, 1.05, 1.5].some((x) => t > x && t < x + 0.12) ? 0.05 : 0;
      look(c, [Math.sin(t * 90) * shake, 0.6, 7.2], [0, 0.5, 0], 1);
    } };
  }],
  // 11. "Doctors wired it shut": hospital bed, doctor leans in, wires on his mouth.
  [26.9, 28.9, () => {
    const s = new THREE.Scene(); hospital(s);
    const k = char(s, { ...K, top: 'tee', topColor: '#bcd4e8', polo: undefined, backpack: undefined }, 0, 0, 0, 'sad'); k.rotation.x = -Math.PI / 2; k.position.set(0, 0.95, 1.0); wire(k);
    const d = char(s, KC.DOCTOR, 1.1, 0.4, -1.2, 'neutral'); d.userData.parts.armR.rotation.x = -1.2;
    const c = cam(34);
    return { scene: s, camera: c, update(t) { s.userData.ecg.position.x = -1.35 + ((t * 0.5) % 0.5); look(c, lerp3([-1.6, 3.2, 3.2], [-1.2, 2.8, 2.4], ease(t / 2)), [0.2, 1.2, -0.3], 1.1); } };
  }],
  // 12. "He could barely speak... let alone rap": close-up, wired mouth, a grey '...' bubble fizzles out.
  [28.9, 32.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a22'); lights(s, { hemi: 0.6, keyI: 0.8 }); room(s, '#22222a');
    const k = char(s, K, 0, 0, 0, 'sad'); wire(k);
    const b = label('. . .', { w: 0.9, h: 0.5, bg: '#5a5a62', fg: '#c8c8d0', glow: 0.5 }); s.add(b);
    const c = cam(28);
    return { scene: s, camera: c, update(t) {
      const k2 = ease((t - 0.6) / 0.25) * (1 - ease((t - 2.4) / 0.4)); b.scale.setScalar(Math.max(0.001, k2)); b.position.set(0.75, 3.15, 0.2);
      look(c, [0, 2.45, 3.4 - t * 0.25], [0, 2.4, 0], 1);
    } };
  }],
  // 13. "Most people would have rested": lights dim over the hospital bed.
  [32.3, 34.3, () => {
    const s = new THREE.Scene(); hospital(s);
    const k = char(s, { ...K, top: 'tee', topColor: '#bcd4e8', polo: undefined, backpack: undefined }, 0, 0, 0, 'sad'); k.rotation.x = -Math.PI / 2; k.position.set(0, 0.95, 1.0); wire(k);
    k.userData.parts.eyes.forEach((e) => e.scale.set(1, 0.15, 1));
    const amb = s.children.find((o) => o.isHemisphereLight); const key = s.children.find((o) => o.isDirectionalLight);
    const c = cam(36);
    return { scene: s, camera: c, update(t) { const d = 1 - 0.75 * ease(t / 1.6); amb.intensity = 2.2 * d; key.intensity = 1.8 * d; look(c, [2.6, 3.4, 4.2], [0, 0.9, 0], 1); } };
  }],
  // 14. "Kanye went back to the studio": the door bursts open; lights snap on.
  [34.3, 36.7, () => {
    const s = new THREE.Scene(); const smp = studio(s);
    const door = put(s, B(1.2, 2.3, 0.1, '#5a3a22'), 2.6, 1.15, 1.2);
    const k = char(s, K, 3.2, 1.8, -2.2, 'angry'); wire(k);
    const amb = s.children.find((o) => o.isHemisphereLight);
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      door.rotation.y = -1.6 * ease(t / 0.25); amb.intensity = t < 0.3 ? 0.3 : 1.3;
      const kk = clamp((t - 0.2) / 1.6); k.position.set(3.2 - kk * 2.6, 0, 1.8 - kk * 1.8); pose(k, kk < 1 ? 'walk' : 'none', t);
      smp.userData.pads.forEach((p, i) => { p.material.emissiveIntensity = t > 0.3 ? 0.6 : 0; });
      look(c, [-2.6, 2.4, 5.4], [0.8, 1.6, 0.4], 1);
    } };
  }],
  // 15. "Two weeks later, wires still holding his mouth closed": calendar days flip, then a close-up at the mic.
  [36.7, 41.2, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141018'); lights(s, { hemi: 0.6, keyI: 0.8 }); room(s);
    const days = []; for (let d = 1; d <= 14; d++) { const l = label('DAY ' + d, { w: 1.6, h: 0.7, bg: '#f4ecd8', fg: '#c8282a', glow: 0.5 }); put(s, l, 0, 2.5, 0); l.visible = false; days.push(l); }
    const k = char(s, K, 0, -0.5, 0, 'neutral'); wire(k); k.visible = false;
    const mc = new THREE.Group(); put(s, mc, 0.1, 0, 0.2); put(mc, B(0.05, 2.0, 0.05, '#333'), 0.45, 1.0, 0); put(mc, mesh(new THREE.IcosahedronGeometry(0.13, 0), '#888', { metalness: 0.6 }), 0.32, 2.15, 0.05); mc.visible = false;
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      const idx = Math.floor(clamp(t / 1.8) * 13.99); days.forEach((l, i) => { l.visible = t < 2.0 && i === idx; });
      const on = t >= 2.0; k.visible = mc.visible = on;
      if (on) look(c, lerp3([0.8, 2.6, 3.2], [0.4, 2.45, 2.2], ease((t - 2) / 2.5)), [0, 2.3, -0.5], 1); else look(c, [0, 2.5, 4], [0, 2.5, 0], 1);
    } };
  }],
  // 16. "He recorded a song about the crash": booth, red REC light, waveform bars.
  [41.2, 44.1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0e0a12'); lights(s, { hemi: 0.4, keyI: 0.4 }); room(s, '#1a141e');
    const k = char(s, K, -0.6, 0, 0.4, 'neutral'); wire(k); k.userData.parts.armR.rotation.set(-0.4, 0, -2.3);
    const rec = label('● REC', { w: 1.2, h: 0.45, bg: '#1a0a0a', fg: '#ff2a2a', glow: 1.6 }); put(s, rec, 1.2, 3.6, -3.8);
    const bars = []; for (let i = 0; i < 12; i++) { const b = B(0.12, 1, 0.12, '#ff6aa0', { emissive: '#ff6aa0', emissiveIntensity: 1 }); put(s, b, 0.4 + i * 0.18, 2.2, -3.6); bars.push(b); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      rec.material.emissiveIntensity = Math.floor(t * 2) % 2 ? 0.3 : 1.6;
      bars.forEach((b, i) => { b.scale.y = 0.2 + Math.abs(Math.sin(t * 9 + i)) * 1.4; });
      look(c, lerp3([0.2, 2.4, 6.2], [0.4, 2.4, 5.2], ease(t / 2.9)), [0.0, 2.3, -1.5], 1.15);
    } };
  }],
  // 17. QUOTE: "I drink a Boost for breakfast... and an Ensure for dessert." Big lyric card, two drinks pop up.
  [44.1, 48.4, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a0e24'); lights(s, { hemi: 0.9, keyI: 1.0, sky: '#c8a8ff' });
    const F = 'italic bold 120px Georgia, serif';
    const qs = [['"I drink a Boost', '#ffffff'], ['for breakfast...', '#ffffff'], ['...and an Ensure', '#ffd36a'], ['for dessert."', '#ffd36a']].map(([tx, col], i) => { const q = label(tx, { w: 2.2, h: 0.45, bg: '#1a0e24', fg: col, glow: 1.1, font: F }); put(s, q, 0, 1.55 - i * 0.52, 0); return q; });
    const who = label('— KANYE WEST, THROUGH THE WIRE', { w: 2.0, h: 0.2, bg: '#1a0e24', fg: '#c89aff', glow: 0.9 }); put(s, who, 0, -0.6, 0);
    const can = (col) => { const g = new THREE.Group(); put(g, mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.75, 10), col, { metalness: 0.4, roughness: 0.4 })); put(g, mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 10), '#d8d8d8', { metalness: 0.7 }), 0, 0.4, 0); return g; };
    const a = can('#e0b13a'); put(s, a, -0.6, 2.55, 0); const b = can('#7ab8ff'); put(s, b, 0.6, 2.55, 0);
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      qs[0].scale.setScalar(ease((t - 0.05) / 0.2)); qs[1].scale.setScalar(ease((t - 0.6) / 0.2)); a.scale.setScalar(ease((t - 0.4) / 0.2)); a.rotation.y = t * 1.5;
      qs[2].scale.setScalar(ease((t - 1.75) / 0.2)); qs[3].scale.setScalar(ease((t - 2.35) / 0.2)); b.scale.setScalar(ease((t - 2.1) / 0.2)); b.rotation.y = -t * 1.5;
      who.scale.setScalar(ease((t - 2.6) / 0.25));
      look(c, lerp3([0, 1.0, 8.4], [0, 1.0, 7.8], ease(t / 4.3)), [0, 1.0, 0], 1);
    } };
  }],
  // 18. "He called it Through the Wire": neon title wrapped in sparking wire.
  [48.4, 50.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0a0810'); lights(s, { hemi: 0.4, keyI: 0.4 }); room(s, '#120e18');
    const t1 = label('THROUGH THE', { w: 2.2, h: 0.6, bg: '#0a0810', fg: '#ff6aa0', glow: 1.6 }); put(s, t1, 0, 2.9, -3.8);
    const t2 = label('WIRE', { w: 2.2, h: 0.9, bg: '#0a0810', fg: '#c8d0d8', glow: 1.6 }); put(s, t2, 0, 2.1, -3.8);
    const wires = []; for (let i = 0; i < 3; i++) { const w = B(3.4, 0.03, 0.03, '#c8d0d8', { metalness: 0.8, emissive: '#7ab8ff', emissiveIntensity: 0.4 }); put(s, w, 0, 1.6 + i * 0.75, -3.7); w.rotation.z = (i - 1) * 0.08; wires.push(w); }
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      t1.material.emissiveIntensity = t > 0.15 ? 1.6 : 0.02; t2.material.emissiveIntensity = t > 0.4 || (t > 0.28 && t < 0.33) ? 1.6 : 0.02;
      wires.forEach((w, i) => { w.material.emissiveIntensity = rnd(Math.floor(t * 12) + i * 7) > 0.8 ? 2 : 0.3; });
      look(c, lerp3([0, 2.4, 5.2], [0, 2.4, 4.4], ease(t / 2.3)), [0, 2.4, -3.8], 1);
    } };
  }],
  // 19. "It became his first single": a boombox on a stoop blasts; notes fly out.
  [50.7, 52.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#e0905a'); lights(s, { hemi: 1.0, keyI: 1.4, key: '#ffd0a0' });
    put(s, B(10, 0.1, 10, '#8a6a5a'), 0, 0, 0); put(s, B(3, 0.4, 1.2, '#a88a7a'), 0, 0.2, -0.5);
    const bb = new THREE.Group(); put(s, bb, 0, 0.4, -0.5); put(bb, B(1.6, 0.8, 0.45, '#2a2a30'), 0, 0.4, 0); put(bb, B(1.2, 0.08, 0.08, '#888'), 0, 0.95, 0);
    const spk = [-0.45, 0.45].map((x) => { const sp = mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 10), '#111'); sp.rotation.x = Math.PI / 2; put(bb, sp, x, 0.4, 0.24); return sp; });
    const notes = []; for (let i = 0; i < 8; i++) { const n = new THREE.Group(); put(n, mesh(new THREE.IcosahedronGeometry(0.1, 0), '#1d1d22'), 0, 0, 0); put(n, B(0.03, 0.32, 0.03, '#1d1d22'), 0.08, 0.16, 0); put(n, B(0.14, 0.04, 0.03, '#1d1d22'), 0.14, 0.31, 0); s.add(n); notes.push(n); }
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      spk.forEach((sp) => sp.scale.setScalar(1 + Math.abs(Math.sin(t * 12)) * 0.15));
      notes.forEach((n, i) => { const k = (t * 0.8 + i / 8) % 1; n.position.set((rnd(i) - 0.5) * 2.6 * k, 1.4 + k * 2.4, -0.3); n.scale.setScalar(Math.sin(k * Math.PI)); });
      look(c, [0, 2.0, 8.4], [0, 1.6, -0.4], 1);
    } };
  }],
  // 20. "...the producer nobody wanted to sign": the exec stares at a TV playing Kanye, jaw dropping.
  [52.9, 55.9, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1a22'); lights(s, { hemi: 0.5, keyI: 0.5 }); room(s, '#2a2a34', '#3a3a44');
    const ex = char(s, KC.LABEL_EXEC, -0.7, 1.2, 2.6, 'neutral');
    const tv = new THREE.Group(); put(s, tv, 0.8, 1.5, -0.6); put(tv, B(1.6, 1.0, 0.2, '#111')); const scr = B(1.4, 0.85, 0.02, '#ff6aa0', { emissive: '#ff6aa0', emissiveIntensity: 1 }); put(tv, scr, 0, 0, 0.11);
    const glow = new THREE.PointLight('#ff6aa0', 8, 5, 1.5); glow.position.set(0.6, 1.5, 0.4); s.add(glow);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      scr.material.emissiveIntensity = 0.7 + 0.5 * Math.abs(Math.sin(t * 7)); if (t > 1.1) setFace(ex, 'shocked');
      look(c, lerp3([1.3, 2.1, -1.0], [1.1, 2.1, -0.7], ease(t / 3)), [-0.7, 2.3, 1.2], 1.35);
    } };
  }],
  // 21. "...released The College Dropout": a gold-bordered album sleeve drops onto a spinning record.
  [55.9, 58.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a1a10'); lights(s, { hemi: 0.9, keyI: 1.2, key: '#ffd9a0' });
    const sl = new THREE.Group(); s.add(sl); put(sl, B(2.4, 2.4, 0.06, '#d6a03a', { metalness: 0.4 })); put(sl, B(2.1, 2.1, 0.07, '#6a3a22'));
    const tt = label('THE COLLEGE DROPOUT', { w: 1.9, h: 0.32, bg: '#6a3a22', fg: '#ffe7b0', glow: 0.8 }); put(sl, tt, 0, 0.75, 0.05);
    const yr = label('2004', { w: 0.8, h: 0.32, bg: '#6a3a22', fg: '#ffd36a', glow: 0.8 }); put(sl, yr, 0, -0.75, 0.05);
    const bk = put(sl, B(0.7, 0.8, 0.3, '#c8282a'), 0, -0.05, 0.12); // the backpack
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      sl.position.y = 3 * (1 - ease(t / 0.5)); sl.rotation.z = (1 - ease(t / 0.5)) * 0.5; sl.rotation.y = Math.sin(t) * 0.15; bk;
      look(c, lerp3([0, 0.2, 6.6], [0, 0.1, 5.6], ease(t / 2.7)), [0, 0, 0], 1);
    } };
  }],
  // 22. "Sometimes your worst night... is where your story starts": night road turns to sunrise as he walks toward it.
  [58.6, 63.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b0d1e'); const key = lights(s, { hemi: 0.4, keyI: 0.3, fog: ['#0b0d1e', 14, 44] }); street(s, { seed: 31, len: 70 });
    const sun = mesh(new THREE.CircleGeometry(3, 14), '#ffb050', { emissive: '#ff9a40', emissiveIntensity: 1.2 }); put(s, sun, 0, -2, -16);
    const k = char(s, KC.KANYE_2007, 0, 3, Math.PI, 'smile');
    const amb = s.children.find((o) => o.isHemisphereLight); const bgc = new THREE.Color();
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      const d = ease((t - 0.6) / 3.2); sun.position.y = -2.5 + d * 5; bgc.set('#0b0d1e').lerp(new THREE.Color('#f0a070'), d); s.background = bgc; s.fog.color.copy(bgc);
      amb.intensity = 0.9 + d * 1.4; key.intensity = 0.5 + d * 2; key.color.set('#ffb070');
      k.position.z = 3 - t * 0.9; pose(k, 'walk', t);
      look(c, [0.6, 1.8, k.position.z + 6], [0, 1.8, k.position.z - 6], 1);
    } };
  }],
  // 23. Outro: the four Kanye eras, side by side.
  [63.5, DURATION, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a1e16'); lights(s, { hemi: 0.9, keyI: 1.6, sky: '#ffe9c8', ground: '#2a1a10' }); room(s, '#3a2a1e', '#5a3e28');
    const ks = ['KANYE_2003', 'KANYE_2007', 'KANYE_2010', 'KANYE_2013'];
    const cs = ks.map((k, i) => char(s, KC[k], (i - 1.5) * 1.25, 0, (i - 1.5) * -0.1, 'smile'));
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      cs.forEach((ch, i) => { ch.position.y = Math.max(0, Math.sin(t * 5 - i * 0.7)) * 0.15 * (t < 1.5); });
      look(c, lerp3([0, 2.6, 13.5], [0, 2.3, 12.0], ease(t / 3.3)), [0, 1.5, 0], 1);
    } };
  }],
];

export const flash = (t) => (t >= 22.95 && t < 24.0 ? (t < 23.2 ? 1 : 1 - (t - 23.2) / 0.8) : 0);
