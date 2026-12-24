// "How Much a Dollar Cost" story Short: the gas station, the stranger, the dollar.
import * as THREE from 'three';
import { buildCharacter, setFace, CAST } from '../../characters.js';
import { B, put, mesh, lights, spot, car, clamp, ease, rnd } from '../../sets.js';
import { pose, char, cam, look, lerp3, label } from '../../kit.js';

export const DURATION = 43.2;

const K = CAST.KENDRICK;
const MAN = { skin: '#4e2e1c', hair: 'long', hairColor: '#8a8478', beard: true, top: 'jacket', topColor: '#5a4a3a', inner: '#7a6a50', pants: '#3a3a30', shoes: '#2a2620' };

function dollar() {
  const g = new THREE.Group();
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 220;
  const x = cv.getContext('2d'); x.fillStyle = '#9fc48a'; x.fillRect(0, 0, 512, 220);
  x.strokeStyle = '#3a5a2a'; x.lineWidth = 10; x.strokeRect(14, 14, 484, 192);
  x.fillStyle = '#3a5a2a'; x.beginPath(); x.ellipse(256, 110, 62, 74, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#9fc48a'; x.font = 'bold 90px Arial Black, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('$', 256, 114);
  x.fillStyle = '#3a5a2a'; x.font = 'bold 64px Arial Black'; x.fillText('1', 60, 60); x.fillText('1', 452, 160);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.0, 0.02), new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.25, flatShading: true }));
  m.castShadow = true; g.add(m); g.userData.mat = m.material;
  return g;
}

// Gas station at dusk: canopy, pumps, sign, road, distant hills.
function station(s, { dusk = true } = {}) {
  s.background = new THREE.Color(dusk ? '#e08a5a' : '#0b0d18');
  lights(s, { hemi: 0.8, keyI: 1.3, key: '#ffb070', sky: '#ffc8a0', ground: '#3a2418', keyPos: [-8, 5, 4], fog: [dusk ? '#e0906a' : '#0b0d18', 18, 50] });
  put(s, B(60, 0.1, 40, '#5a5048'), 0, -0.05, 0);
  put(s, B(60, 0.12, 6, '#2b2b33'), 0, 0, 9);
  for (let i = 0; i < 12; i++) put(s, mesh(new THREE.ConeGeometry(4 + rnd(i) * 3, 3 + rnd(i + 5) * 3, 5), '#7a4a3a'), -30 + i * 5.5, 1.5, -22 - rnd(i + 2) * 4);
  put(s, B(9, 0.4, 5, '#e8e2d4'), 0, 4.2, 0); put(s, B(9.1, 0.25, 5.1, '#c8282a'), 0, 3.95, 0);
  for (const x of [-3.8, 3.8]) for (const z of [-2, 2]) put(s, B(0.3, 4, 0.3, '#e8e2d4'), x, 2, z);
  for (let i = 0; i < 3; i++) { const p = new THREE.PointLight('#fff0d0', 5, 7, 1.5); p.position.set(-3 + i * 3, 3.7, 0); s.add(p); put(s, B(1.2, 0.05, 0.6, '#fff8e0', { emissive: '#fff0c0', emissiveIntensity: 1.5 }), -3 + i * 3, 3.75, 0); }
  const pump = new THREE.Group(); put(s, pump, -1.4, 0, -0.3);
  put(pump, B(0.9, 0.3, 0.7, '#555'), 0, 0.15, 0); put(pump, B(0.8, 1.8, 0.55, '#e8e2d4'), 0, 1.2, 0); put(pump, B(0.82, 0.35, 0.57, '#c8282a'), 0, 2.0, 0);
  put(pump, B(0.5, 0.3, 0.02, '#1a2a1a', { emissive: '#3aff6a', emissiveIntensity: 0.6 }), 0, 1.55, 0.29);
  const sign = label('GAS • 24H', { w: 2.4, h: 0.8, bg: '#c8282a' }); put(s, sign, 6.5, 5.6, -1); put(s, B(0.25, 5.2, 0.25, '#444'), 6.5, 2.6, -1);
  return { pump, sign };
}

function nozzle() { const g = new THREE.Group(); put(g, B(0.08, 0.22, 0.08, '#222'), 0, 0, 0); put(g, B(0.05, 0.05, 0.25, '#333'), 0, -0.08, 0.15); return g; }

export const SHOTS = [
  // 1. A single dollar bill tumbles down through the frame.
  [0, 2.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#14201a');
    lights(s, { hemi: 0.9, keyI: 1.2, sky: '#c8ffd0' });
    const d = dollar(); s.add(d);
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      d.position.set(Math.sin(t * 2) * 0.5, 2.6 - t * 1.3, 0); d.rotation.set(Math.sin(t * 3) * 0.6, t * 2, Math.sin(t * 2.4) * 0.4);
      look(c, [0, 0.5, 6], [0, 0.6, 0], 1);
    } };
  }],
  // 2. "Obama's favourite song of 2015": a year-end list, number one lights up gold.
  [2.6, 6.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#121a2e');
    lights(s, { hemi: 0.8, keyI: 1.0 });
    const L = new THREE.Group(); s.add(L); L.scale.setScalar(0.62); const head = label('FAVOURITE SONGS OF 2015', { w: 3.4, h: 0.5, bg: '#121a2e', fg: '#e8e2d4', glow: 0.9 }); put(L, head, 0, 2.6, 0);
    const rows = []; for (let i = 0; i < 5; i++) { const r = label(i === 0 ? '#1  HOW MUCH A DOLLAR COST' : `#${i + 1}  ●●●●●● ●●●●`, { w: 3.2, h: 0.48, bg: i === 0 ? '#d6a03a' : '#22304e', fg: i === 0 ? '#1d1d22' : '#6a7aa0', glow: i === 0 ? 0.9 : 0.6 }); put(L, r, 0, 1.8 - i * 0.62, 0); rows.push(r); }
    const star = mesh(new THREE.OctahedronGeometry(0.22, 0), '#ffd36a', { emissive: '#ffb020', emissiveIntensity: 1.2 }); put(L, star, 1.85, 1.8, 0.2);
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      rows.forEach((r, i) => { const k = ease((t - 0.1 - (4 - i) * 0.12) / 0.3); r.position.x = (1 - k) * -6; });
      const pop = ease((t - 1.0) / 0.25); rows[0].scale.setScalar(1 + 0.12 * pop * Math.max(0, 1 - (t - 1.25) * 2) + 0.04 * pop);
      star.rotation.y = t * 3; star.scale.setScalar(pop);
      look(c, lerp3([0, 0.8, 7.4], [0.15, 0.9, 6.6], ease(t / 3.4)), [0, 0.75, 0], 1.0);
    } };
  }],
  // 3. "Here's the story": a gas station at dusk, sign flickers on.
  [6.0, 7.5, () => {
    const s = new THREE.Scene(); const st = station(s);
    const c = cam(38);
    return { scene: s, camera: c, update(t) {
      st.sign.material.emissiveIntensity = t > 0.3 || (t > 0.12 && t < 0.18) ? 1.2 : 0.05;
      look(c, lerp3([-4, 3, 16], [-2, 2.6, 13], ease(t / 1.5)), [1, 2.5, 0], 1);
    } };
  }],
  // 4. Kendrick pumps gas into his car.
  [7.5, 10.1, () => {
    const s = new THREE.Scene(); station(s);
    const cr = car('#2a3a5a'); put(s, cr, 0.6, 0, 1.4);
    const k = char(s, K, -0.6, 0.4, 0.4, 'neutral'); pose(k, 'none');
    const nz = nozzle(); k.userData.parts.armR.add(nz); nz.position.set(0, -0.9, 0.1);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      k.userData.parts.armR.rotation.x = -1.0; k.userData.parts.head.rotation.y = Math.sin(t * 0.8) * 0.3;
      look(c, lerp3([-4.2, 2.2, 5.5], [-3, 2, 4.2], ease(t / 2.6)), [-0.4, 1.4, 0.6]);
    } };
  }],
  // 5. A homeless man shuffles up and holds out his hand; a dollar sign pops above it.
  [10.1, 13.7, () => {
    const s = new THREE.Scene(); station(s);
    const cr = car('#2a3a5a'); put(s, cr, 0.6, 0, 1.4);
    const k = char(s, K, -0.6, 0.4, -0.6, 'neutral');
    const m = char(s, MAN, -5, 1.2, Math.PI / 2, 'sad');
    const bub = label('$1?', { w: 0.9, h: 0.55, bg: '#f4ecd8', fg: '#3a5a2a', glow: 0.7 }); s.add(bub);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      const kk = clamp(t / 1.8); m.position.x = -5 + kk * 2.9; pose(m, kk < 1 ? 'walk' : 'none', t * 0.7);
      if (kk >= 1) m.userData.parts.armR.rotation.x = -1.3 * ease((t - 1.8) / 0.3);
      const bp = ease((t - 2.2) / 0.2); bub.scale.setScalar(bp); bub.position.set(m.position.x + 0.3, 2.9 + Math.sin(t * 4) * 0.05, 1.3);
      look(c, lerp3([1.2, 2.2, 7.4], [0.8, 2.1, 6.2], ease(t / 3.6)), [-1.4, 1.6, 0.8]);
    } };
  }],
  // 6. "Kendrick says no": close on him, head shakes.
  [13.7, 15.2, () => {
    const s = new THREE.Scene(); station(s);
    const k = char(s, K, 0, 0, 0.3, 'angry');
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      k.userData.parts.head.rotation.y = Math.sin(t * 14) * 0.35 * clamp(1.2 - t);
      k.userData.parts.armL.rotation.z = 0.15; k.userData.parts.armR.rotation.set(-0.8, 0, -0.5);
      look(c, [0.9, 2.5, 3.2], [0, 2.3, 0], 1.25);
    } };
  }],
  // 7. "He's sure it'll go on drugs": the dollar darkens and crumbles into smoke.
  [15.2, 17.8, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1212');
    lights(s, { hemi: 0.6, keyI: 1.0 });
    const d = dollar(); s.add(d);
    const puffs = []; for (let i = 0; i < 14; i++) { const p = mesh(new THREE.IcosahedronGeometry(0.2 + rnd(i) * 0.2, 0), '#3a3438'); p.material.transparent = true; s.add(p); puffs.push(p); }
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      const k = clamp((t - 0.6) / 1.2);
      d.userData.mat.color.setRGB(1 - k * 0.8, 1 - k * 0.85, 1 - k * 0.8); d.scale.set(1 - k * 0.7, 1 - k * 0.9, 1); d.rotation.set(0, Math.sin(t) * 0.3, k * 0.6);
      puffs.forEach((p, i) => { const pk = clamp((t - 0.9 - i * 0.04) / 1.2); p.visible = pk > 0; p.position.set((rnd(i + 3) - 0.5) * 2.5 * pk, pk * (1 + rnd(i) * 1.5), 0.3); p.scale.setScalar(0.5 + pk); p.material.opacity = 1 - pk * 0.8; });
      look(c, [0, 0.3, 5.5 - t * 0.4], [0, 0.4, 0], 1);
    } };
  }],
  // 8. The man won't leave: over-shoulder push on his stare.
  [17.8, 22.4, () => {
    const s = new THREE.Scene(); station(s);
    const k = char(s, K, 0.75, 2.2, -Math.PI / 2 + 0.3, 'neutral');
    const m = char(s, MAN, -0.75, 2.2, Math.PI / 2 - 0.3, 'neutral'); m.userData.parts.armR.rotation.x = -1.2;
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      look(c, lerp3([0, 2.4, 11], [0, 2.3, 9.4], ease(t / 4.6)), [0, 1.8, 2.2], 1); if (t > 2.3) setFace(k, 'sad');
      m.userData.parts.head.rotation.z = Math.sin(t * 0.7) * 0.04;
    } };
  }],
  // 9. Kendrick snaps, pointing away: "get a job". Red tint, shake.
  [22.4, 26.1, () => {
    const s = new THREE.Scene(); station(s); s.background = new THREE.Color('#c8503a');
    const k = char(s, K, 0.5, 0.4, -1.1, 'angry');
    const m = char(s, MAN, -1.0, 0.2, 1.3, 'sad');
    const red = new THREE.PointLight('#ff2a2a', 10, 8, 1.2); red.position.set(1.5, 3, 3); s.add(red);
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      const ka = ease((t - 0.4) / 0.25); k.userData.parts.armR.rotation.set(0, 0, -1.55 * ka); k.rotation.y = -1.1 + 0.6 * ka;
      const sh = t > 0.4 && t < 1.2 ? 0.06 : 0;
      look(c, [0 + Math.sin(t * 50) * sh, 2.1 + Math.cos(t * 43) * sh, 6.2], [-0.2, 1.7, 0.3], 1);
      m.userData.parts.head.rotation.x = 0.3;
    } };
  }],
  // 10. The man lifts a glowing book: scripture.
  [26.1, 28.4, () => {
    const s = new THREE.Scene(); station(s); s.background = new THREE.Color('#5a3a5a');
    const m = char(s, MAN, 0, 0, 0, 'neutral'); pose(m, 'hold');
    const book = new THREE.Group(); put(s, book, 0, 1.6, 0.75);
    for (const sg of [-1, 1]) { const p = B(0.45, 0.6, 0.04, '#f4ecd8', { emissive: '#ffe7a0', emissiveIntensity: 0.6 }); p.position.x = sg * 0.24; p.rotation.y = -sg * 0.3; book.add(p); }
    const glow = new THREE.PointLight('#ffe7a0', 0, 6, 1.2); glow.position.set(0, 1.8, 1.3); s.add(glow);
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      const k = ease(t / 0.6); book.position.y = 1.3 + k * 0.6; glow.intensity = 14 * k;
      look(c, lerp3([0, 1.7, 5], [0, 1.9, 3.8], ease(t / 2.3)), [0, 1.9, 0], 1.1);
    } };
  }],
  // 11. "Look in the mirror": Kendrick faces a tall mirror; his reflection looks back.
  [28.4, 30.8, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#141018');
    lights(s, { hemi: 0.6, keyI: 0.9, key: '#d0c8ff' });
    put(s, B(20, 0.1, 20, '#2a2430'), 0, 0, 0);
    for (const [w, h, x, y] of [[2.2, 0.15, 0, 3.62], [2.2, 0.15, 0, 0.18], [0.15, 3.6, -1.03, 1.9], [0.15, 3.6, 1.03, 1.9]]) put(s, B(w, h, 0.15, '#d6a03a'), x, y, -1.4); 
    const k = char(s, K, 0, 1.0, Math.PI, 'sad');
    const r = char(s, K, 0, -3.8, 0, 'sad'); // reflection behind the glass, seen through it
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.3), new THREE.MeshBasicMaterial({ color: '#b8c8e8', transparent: true, opacity: 0.2 })); glass.position.set(0, 1.9, -1.36); s.add(glass);
    s.children.filter((o) => o.geometry && o.geometry.parameters && o.geometry.parameters.depth === 0.05).forEach((o) => { o.material.transparent = true; o.material.opacity = 0.25; });
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      const lean = Math.sin(t * 1.4) * 0.08; k.rotation.z = lean; r.rotation.z = -lean;
      look(c, lerp3([1.0, 2.6, 3.6], [0.8, 2.5, 3.0], ease(t / 2.4)), [0, 2.1, -3.8], 1);
    } };
  }],
  // 12. The reveal: the man glows, light rays burst, Kendrick staggers back.
  [30.8, 34.4, () => {
    const s = new THREE.Scene(); station(s); s.background = new THREE.Color('#fff0c8');
    const m = char(s, MAN, 0, 0, 0, 'neutral');
    const k = char(s, K, 1.4, 1.8, -2.4, 'shocked');
    const halo = mesh(new THREE.TorusGeometry(0.42, 0.05, 4, 16), '#ffd36a', { emissive: '#ffc040', emissiveIntensity: 2 }); halo.rotation.x = Math.PI / 2; put(s, halo, 0, 3.1, 0);
    const rays = new THREE.Group(); put(s, rays, 0, 1.6, -0.6);
    for (let i = 0; i < 12; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.18, 6, 0.02), new THREE.MeshBasicMaterial({ color: '#fff2c0', transparent: true, opacity: 0.45 })); r.rotation.z = i / 12 * Math.PI * 2; r.position.set(Math.sin(r.rotation.z) * -3, Math.cos(r.rotation.z) * 3, 0); rays.add(r); }
    const glow = new THREE.PointLight('#fff0c0', 0, 12, 1); glow.position.set(0, 2, 1); s.add(glow);
    m.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.emissive = new THREE.Color('#ffd890'); } });
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      const k2 = ease(t / 1.0);
      m.traverse((o) => { if (o.material) o.material.emissiveIntensity = 0.5 * k2; });
      halo.scale.setScalar(k2); rays.rotation.z = t * 0.3; rays.scale.setScalar(0.2 + k2); glow.intensity = 30 * k2;
      k.position.z = 1.8 + ease((t - 0.4) / 0.6) * 0.6; m.position.y = k2 * 0.25;
      look(c, lerp3([-2.6, 1.3, 6.0], [-2.0, 1.5, 5.0], ease(t / 3.6)), [0.5, 2.0, 0.6], 1.1);
    } };
  }],
  // 13. "You just lost your spot in heaven": golden gates in the clouds swing shut.
  [34.4, 38.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#bcd4f0');
    lights(s, { hemi: 1.2, keyI: 1.4, sky: '#ffffff', ground: '#c8d8f0' });
    for (let i = 0; i < 30; i++) put(s, mesh(new THREE.IcosahedronGeometry(0.8 + rnd(i) * 0.9, 0), '#ffffff'), (rnd(i + 1) - 0.5) * 16, rnd(i + 2) * 0.8 - 0.4, (rnd(i + 3) - 0.5) * 8 - 1);
    const gl = new THREE.Group(), gr = new THREE.Group(); put(s, gl, -1.6, 0.4, 0); put(s, gr, 1.6, 0.4, 0);
    for (const [g, sg] of [[gl, 1], [gr, -1]]) { for (let i = 0; i < 6; i++) put(g, B(0.08, 3.4, 0.08, '#d6a03a', { metalness: 0.7, roughness: 0.3, emissive: '#7a5a10', emissiveIntensity: 0.4 }), sg * (0.15 + i * 0.27), 1.7, 0); put(g, B(1.6, 0.1, 0.1, '#d6a03a', { metalness: 0.7 }), sg * 0.8, 3.3, 0); put(g, B(1.6, 0.1, 0.1, '#d6a03a', { metalness: 0.7 }), sg * 0.8, 0.4, 0); }
    put(s, B(0.3, 4.4, 0.3, '#e8e2d4'), -1.7, 2.2, 0); put(s, B(0.3, 4.4, 0.3, '#e8e2d4'), 1.7, 2.2, 0);
    const glow = new THREE.PointLight('#fff4c0', 18, 10, 1); glow.position.set(0, 2, -2); s.add(glow);
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      const k = ease((t - 0.5) / 1.4); gl.rotation.y = -1.2 * (1 - k); gr.rotation.y = 1.2 * (1 - k);
      glow.intensity = 18 * (1 - k * 0.8);
      look(c, lerp3([0, 2.2, 9], [0, 2.2, 7], ease(t / 3.6)), [0, 2, 0], 1);
    } };
  }],
  // 14. "All for one dollar": the bill drifts onto the forecourt, alone in a spotlight.
  [38.0, 40.0, () => {
    const s = new THREE.Scene(); station(s, { dusk: false });
    const d = dollar(); s.add(d); d.scale.setScalar(0.35);
    spot(s, '#fff4d0', 80, [0, 7, 1], [0, 0, 1], 0.25);
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      const k = clamp(t / 1.3); d.position.set(Math.sin(t * 3) * 0.3 * (1 - k), 2.4 - 2.37 * ease(k), 1); d.rotation.set(-Math.PI / 2 * ease(k) + Math.sin(t * 4) * 0.4 * (1 - k), t * (1 - k), 0);
      look(c, lerp3([0, 2.0, 4.6], [0, 1.4, 3.4], ease(t / 2)), [0, 0.4, 1], 1);
    } };
  }],
  // 15. Outro: Kendrick hands the man a dollar this time, under the canopy lights.
  [40.0, DURATION, () => {
    const s = new THREE.Scene(); station(s);
    const k = char(s, K, 0.6, 0.6, -1.2, 'smile');
    const m = char(s, MAN, -0.6, 0.6, 1.2, 'smile');
    const d = dollar(); s.add(d); d.scale.setScalar(0.18);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      const ka = ease(t / 0.5); k.userData.parts.armR.rotation.x = -1.3 * ka; m.userData.parts.armL.rotation.x = -1.3 * ka;
      d.position.set(0, 1.55, 1.05); d.rotation.set(-0.3, 0, 0); d.visible = t > 0.3;
      look(c, lerp3([0, 2.2, 6.5], [0, 2.0, 5.2], ease(t / 3.2)), [0, 1.6, 0.6], 1.1);
    } };
  }],
];

export const flash = (t) => (t >= 30.8 && t < 31.2 ? 0.9 * (1 - (t - 30.8) / 0.4) : 0);
