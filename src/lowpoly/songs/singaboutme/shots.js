// "Sing About Me" (verse 1) story Short: shot list timed to the narration.
import * as THREE from 'three';
import { buildCharacter, setFace, CAST } from '../../characters.js';
import { B, put, mesh, lights, spot, street, phone, payphone, car, bedroom, stage, rain, swing, clamp, ease, rnd } from '../../sets.js';

export const DURATION = 44.6;

const KID = { ...CAST.DAVES_BROTHER, hair: 'fade', top: 'tee', topColor: '#6a8fd6', pants: '#6a8fd6', shoes: '#e8e2d4', height: 0.62 };

// ---- poses ----
function pose(c, kind, t = 0) {
  const p = c.userData.parts;
  for (const k of ['armL', 'armR', 'legL', 'legR', 'head']) p[k].rotation.set(0, 0, 0);
  p.body.position.y = 0; p.body.rotation.set(0, 0, 0);
  if (kind === 'phoneR' || kind === 'phoneL') {
    const R = kind === 'phoneR';
    (R ? p.armR : p.armL).rotation.set(-0.35, 0, R ? -2.75 : 2.75);
    p.head.rotation.z = R ? -0.1 : 0.1;
  }
  if (kind === 'run' || kind === 'walk') {
    const f = kind === 'run' ? 13 : 7, a = kind === 'run' ? 0.9 : 0.45, s = Math.sin(t * f);
    p.legL.rotation.x = s * a; p.legR.rotation.x = -s * a;
    p.armL.rotation.x = -s * a; p.armR.rotation.x = s * a;
    p.body.position.y = Math.abs(Math.cos(t * f)) * (kind === 'run' ? 0.12 : 0.04);
    if (kind === 'run') p.body.rotation.x = 0.18;
  }
  if (kind === 'kneel') {
    p.body.position.y = -0.55; p.legL.rotation.x = -1.4; p.legR.rotation.x = 0.2;
    p.armL.rotation.x = -1.1; p.armR.rotation.x = -1.1; p.head.rotation.x = 0.35;
  }
  if (kind === 'sit') {
    p.body.position.y = -0.5; p.legL.rotation.x = -1.5; p.legR.rotation.x = -1.5;
    p.armL.rotation.x = -0.6; p.armR.rotation.x = -0.6; p.head.rotation.x = 0.55;
  }
  if (kind === 'headdown') { p.head.rotation.x = 0.5; p.armL.rotation.z = 0.1; p.armR.rotation.z = -0.1; }
  if (kind === 'cheer') { p.armL.rotation.z = 2.6; p.armR.rotation.z = -2.6; }
  if (kind === 'hold') { p.armL.rotation.x = -1.3; p.armR.rotation.x = -1.3; }
  if (kind === 'drive') { p.body.position.y = -0.5; p.legL.rotation.x = -1.5; p.legR.rotation.x = -1.5; p.armL.rotation.x = -1.2; p.armR.rotation.x = -1.2; }
}

function char(scene, key, x = 0, z = 0, ry = 0, face = 'neutral') {
  const c = buildCharacter(typeof key === 'string' ? CAST[key] : key);
  c.position.set(x, 0, z); c.rotation.y = ry; setFace(c, face); scene.add(c);
  return c;
}

function handPhone(c, R = true) {
  const ph = phone(); const arm = R ? c.userData.parts.armR : c.userData.parts.armL;
  ph.position.set(0, -0.9, 0.08); ph.rotation.x = Math.PI; arm.add(ph);
  return ph;
}

const cam = (fov = 35) => new THREE.PerspectiveCamera(fov, 1080 / 1920, 0.1, 200);
const DIST = 1.45; // pull every camera back for the 9:16 frame
const look = (c, p, t, d = DIST) => { c.position.set(t[0] + (p[0] - t[0]) * d, t[1] + (p[1] - t[1]) * d, t[2] + (p[2] - t[2]) * d); c.lookAt(...t); };
const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

// Each shot: [start, end, build()] — build returns { scene, camera, update(lt, dur) }.
export const SHOTS = [
  // 1. A phone lights up on a nightstand. "Kendrick wrote this verse as a phone call."
  [0, 2.75, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0e0c14');
    lights(s, { hemi: 0.35, keyI: 0.4 });
    put(s, B(3, 1.2, 1.6, '#4a3020'), 0, 0.6, 0);
    put(s, B(20, 0.1, 20, '#2a1c14'), 0, 0, 0);
    put(s, B(20, 10, 0.2, '#1c1a2a'), 0, 5, -2);
    const ph = phone(); ph.rotation.x = -Math.PI / 2; ph.scale.setScalar(3); put(s, ph, 0, 1.23, 0.2);
    const glow = new THREE.PointLight('#7ab8ff', 0, 4, 1.5); glow.position.set(0, 1.6, 0.3); s.add(glow);
    const lampMesh = put(s, mesh(new THREE.ConeGeometry(0.45, 0.6, 6), '#d6a03a', { emissive: '#d6a03a', emissiveIntensity: 0.4 }), -0.9, 1.9, -0.2);
    put(s, B(0.08, 0.5, 0.08, '#333'), -0.9, 1.45, -0.2); lampMesh;
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      const ring = Math.sin(t * 40) * (Math.sin(t * 6) > 0 ? 1 : 0);
      ph.position.x = ring * 0.02; ph.rotation.z = ring * 0.08;
      glow.intensity = 3 + 2 * Math.abs(Math.sin(t * 6));
      look(c, lerp3([0, 4.2, 4.2], [0, 2.2, 1.5], ease(t / 2.75)), [0, 1.2, 0.1]);
    } };
  }],
  // 2. Dave's brother at a payphone, a memory of Dave glowing beside him.
  [2.75, 5.85, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b0d18');
    lights(s, { hemi: 0.45, keyI: 0.5, fog: ['#0b0d18', 10, 30] });
    street(s, { seed: 3 });
    const pp = payphone(); put(s, pp, 0, 0, 0.6);
    const bro = char(s, 'DAVES_BROTHER', 0.25, 0.9, -0.3, 'sad'); pose(bro, 'phoneR'); handPhone(bro);
    const dave = char(s, 'DAVE', 2.2, 0.4, -0.4, 'smile');
    dave.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0; o.material.emissive = new THREE.Color('#ffd27a'); o.material.emissiveIntensity = 0.35; } });
    const r = rain(s, { center: [0, 0, 1] });
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      r.userData.update(t);
      const k = ease((t - 1.2) / 0.8);
      dave.traverse((o) => { if (o.material) o.material.opacity = 0.7 * k; });
      dave.position.y = 0.1 * Math.sin(t * 2);
      look(c, lerp3([-1.5, 2.2, 6.5], [0.6, 2.1, 5.2], ease(t / 3.1)), [0.8, 1.7, 0.6]);
    } };
  }],
  // 3. Kendrick bursts out of a door and runs right (camera tracks).
  [5.85, 8.3, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b0d18');
    lights(s, { hemi: 0.5, keyI: 0.6, fog: ['#0b0d18', 12, 32] });
    street(s, { seed: 8, len: 60 });
    const door = put(s, B(1.2, 2.2, 0.15, '#6a3a22'), -6, 1.1, -2.9);
    const light = new THREE.PointLight('#ffcf80', 8, 6, 1.5); light.position.set(-6, 1.6, -2); s.add(light);
    const k = char(s, 'KENDRICK', -6, -2, Math.PI / 2, 'shocked');
    const r = rain(s, { center: [0, 0, 1], area: [40, 14, 12] });
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      r.userData.update(t);
      door.rotation.y = -1.4 * ease(t / 0.3);
      const x = -6 + Math.max(0, t - 0.25) * 6.5; const z = -2 + clamp((t - 0.25) * 2) * 3;
      k.position.set(x, 0, z); pose(k, 'run', t);
      look(c, [x - 2.5, 2.4, z + 6], [x + 1, 1.4, z]);
    } };
  }],
  // 4. He kneels, holding Dave, police lights flashing.
  [8.3, 10.55, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#07080f');
    lights(s, { hemi: 0.35, keyI: 0.35, fog: ['#07080f', 8, 25] });
    street(s, { seed: 11 });
    const k = char(s, 'KENDRICK', 0.4, 1.8, -0.5, 'sad'); pose(k, 'kneel');
    const d = char(s, 'DAVE', -0.5, 2.2, 0, 'neutral'); d.rotation.z = -Math.PI / 2; d.position.set(-1.9, 0.3, 2.1);
    d.userData.parts.eyes.forEach((e) => e.scale.set(1, 0.15, 1));
    const red = new THREE.PointLight('#ff2a2a', 0, 14, 1.2); red.position.set(-5, 2, 4); s.add(red);
    const blue = new THREE.PointLight('#2a6aff', 0, 14, 1.2); blue.position.set(5, 2, 4); s.add(blue);
    const r = rain(s, { center: [0, 0, 2] });
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      r.userData.update(t);
      const f = Math.floor(t * 5) % 2; red.intensity = f ? 14 : 2; blue.intensity = f ? 2 : 14;
      look(c, lerp3([3.5, 3.5, 7.5], [1.4, 1.6, 5.2], ease(t / 2.25)), [0, 0.8, 2]);
    } };
  }],
  // 5. Close on the brother: thoughts spin around his head, camera wobbles.
  [10.55, 12.75, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#120a14');
    lights(s, { hemi: 0.6, keyI: 0.9, key: '#ffb0a0' });
    const bro = char(s, 'DAVES_BROTHER', 0, 0, 0, 'angry');
    const orbit = new THREE.Group(); put(s, orbit, 0, 3.35, 0);
    const cols = ['#c84a3a', '#d6a03a', '#3a8fd6', '#8a5ad6', '#3a9e5a', '#ffffff'];
    for (let i = 0; i < 9; i++) { const m = mesh(new THREE.IcosahedronGeometry(0.13 + rnd(i) * 0.1, 0), cols[i % 6], { emissive: cols[i % 6], emissiveIntensity: 0.4 }); const a = i / 9 * Math.PI * 2; put(orbit, m, Math.cos(a) * 1.35, rnd(i + 4) * 0.5 - 0.2, Math.sin(a) * 1.35); }
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      orbit.rotation.y = t * 3.5; orbit.rotation.z = Math.sin(t * 2) * 0.25;
      bro.userData.parts.head.rotation.z = Math.sin(t * 5) * 0.08;
      look(c, [Math.sin(t * 3) * 0.3, 2.6 + Math.sin(t * 4) * 0.08, 3.4 - t * 0.25], [0, 2.4, 0]);
      c.rotation.z += Math.sin(t * 2.5) * 0.05;
    } };
  }],
  // 6. Empty swings sway in a dark, run-down block.
  [12.75, 15.2, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#151a24');
    lights(s, { hemi: 0.55, keyI: 0.5, key: '#c8d0ff', fog: ['#151a24', 10, 34] });
    street(s, { seed: 21, night: false });
    put(s, B(30, 0.12, 10, '#3a3a2e'), 0, 0.02, 6);
    const sw = swing(s, 0, 4);
    const sw2 = swing(s, 2.6, 4.2);
    for (let i = 0; i < 6; i++) put(s, B(0.08, 1.2, 0.08, '#6a6a70'), -6 + i * 2.4, 0.6, 7.5);
    put(s, B(14, 0.06, 0.06, '#6a6a70'), 0, 1.1, 7.5);
    const c = cam(38);
    return { scene: s, camera: c, update(t) {
      sw.userData.seat.rotation.x = Math.sin(t * 2.2) * 0.35;
      sw2.userData.seat.rotation.x = Math.sin(t * 2.2 + 1.2) * 0.25;
      look(c, lerp3([-3, 2.5, 13], [1.5, 2.2, 11], ease(t / 2.45)), [1, 1.6, 4]);
    } };
  }],
  // 7. He walks down the street; a dark shadow follows behind him.
  [15.2, 17.5, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b0d18');
    lights(s, { hemi: 0.45, keyI: 0.5, fog: ['#0b0d18', 10, 30] });
    street(s, { seed: 31, len: 60 });
    const bro = char(s, 'DAVES_BROTHER', 0, 1, Math.PI / 2, 'sad');
    const shade = new THREE.Group(); s.add(shade);
    const sm = new THREE.MeshStandardMaterial({ color: '#05040a', flatShading: true, transparent: true, opacity: 0.85 });
    for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5 + rnd(i) * 0.4, 0), sm); m.position.set(-rnd(i + 2) * 0.8, 1.2 + rnd(i + 5) * 1.6, (rnd(i + 8) - 0.5) * 0.6); shade.add(m); }
    for (const z of [-0.2, 0.2]) { const e = new THREE.Mesh(new THREE.IcosahedronGeometry(0.08, 0), new THREE.MeshBasicMaterial({ color: '#ff3a2a' })); e.position.set(0.25, 2.3, z); shade.add(e); }
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      const x = -3 + t * 2.4; bro.position.x = x; pose(bro, 'walk', t);
      shade.position.set(x - 1.6 + Math.sin(t * 3) * 0.1, Math.sin(t * 4) * 0.1, 1);
      shade.children.forEach((m, i) => m.rotation.set(t * (i + 1) * 0.5, t * 0.7, 0));
      look(c, [x + 3.5, 2.2, 6.5], [x - 0.4, 1.6, 1]);
    } };
  }],
  // 8. Night drive: car rolls in with headlights, red glow inside.
  [17.5, 20.55, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#08070d');
    lights(s, { hemi: 0.3, keyI: 0.3, fog: ['#08070d', 10, 28] });
    street(s, { seed: 41, len: 70 });
    const cr = car(); put(s, cr, -10, 0, 3);
    const bro = char(s, 'DAVES_BROTHER', 0, 0, Math.PI / 2, 'angry'); pose(bro, 'drive'); bro.scale.setScalar(0.85);
    cr.add(bro); bro.position.set(-0.2, 0.55, 0.35);
    const glow = new THREE.PointLight('#ff2a2a', 6, 3, 1.5); glow.position.set(0, 1.5, 0); cr.add(glow);
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      cr.position.x = -10 + ease(t / 2.6) * 10;
      look(c, lerp3([6, 1.6, 9], [4, 1.4, 6.5], ease(t / 3)), [cr.position.x, 1.1, 3]);
    } };
  }],
  // 9. "And he found it." Flash through the car window, then white.
  [20.55, 21.85, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#08070d');
    lights(s, { hemi: 0.3, keyI: 0.3 });
    street(s, { seed: 51 });
    const cr = car(); put(s, cr, 0, 0, 3); cr.rotation.y = -0.4;
    const flash = new THREE.PointLight('#fff2c0', 0, 20, 1); flash.position.set(0.4, 1.4, 4.2); s.add(flash);
    const burst = put(s, mesh(new THREE.IcosahedronGeometry(0.4, 0), '#fff2a0', { emissive: '#ffe070', emissiveIntensity: 3 }), 0.4, 1.4, 4.1);
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      const f = t > 0.45 && t < 0.62 ? 1 : 0;
      flash.intensity = f * 120; burst.scale.setScalar(f ? 1.8 : 0.001);
      look(c, [3 - t * 0.6, 1.6, 9], [0, 1.2, 3]);
    } };
  }],
  // 10. It didn't fix anything: sitting on the curb in the rain.
  [21.85, 23.95, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0a0c14');
    lights(s, { hemi: 0.4, keyI: 0.45, key: '#9fb8ff', fog: ['#0a0c14', 8, 26] });
    street(s, { seed: 61 });
    put(s, B(6, 0.35, 0.8, '#6a6670'), 0, 0.17, 0.2); const bro = char(s, 'DAVES_BROTHER', 0, 0.2, 0.9, 'sad'); pose(bro, 'sit'); bro.position.y = 0.4;
    const r = rain(s, { center: [0, 0, 1.5] });
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      r.userData.update(t);
      look(c, lerp3([2.5, 3.5, 6.5], [2, 2.2, 4.6], ease(t / 2.1)), [0, 1.1, 0.4]);
    } };
  }],
  // 11. Flashback: the kid in pyjamas, warm bedroom, storm outside.
  [23.95, 26.7, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#1a1420');
    lights(s, { hemi: 0.7, keyI: 1.0, key: '#ffd9a0', keyPos: [3, 7, 5] });
    const room = bedroom(s);
    const kid = char(s, KID, 0.6, 0.2, 0.3, 'smile');
    const brother = char(s, { ...CAST.DAVE, height: 0.75, topColor: '#d6a03a', pants: '#d6a03a' }, -0.6, 0.4, -0.3, 'smile');
    const c = cam(34);
    return { scene: s, camera: c, update(t) {
      pose(kid, 'cheer'); kid.position.y = Math.abs(Math.sin(t * 6)) * 0.35;
      const fl = (t > 1.2 && t < 1.3) || (t > 1.42 && t < 1.5);
      room.userData.win.material.emissiveIntensity = fl ? 4 : 0.5;
      look(c, lerp3([0, 2.2, 7.5], [0, 1.6, 5.2], ease(t / 2.75)), [0, 1, 0]);
    } };
  }],
  // 12. "Before colors meant anything": a red and a blue cap fall and land apart.
  [26.7, 28.75, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0d0c12');
    lights(s, { hemi: 0.5, keyI: 1.2 });
    put(s, B(20, 0.1, 20, '#2b2b33'), 0, 0, 0);
    const cap = (col) => { const g = new THREE.Group(); put(g, mesh(new THREE.SphereGeometry(0.45, 7, 4, 0, Math.PI * 2, 0, Math.PI / 2), col)); put(g, B(0.5, 0.05, 0.4, col), 0, 0.02, 0.45); return g; };
    const red = cap('#c8282a'); s.add(red); const blue = cap('#2a4ac8'); s.add(blue);
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      const y1 = Math.max(0.05, 4 - t * t * 6), y2 = Math.max(0.05, 4.6 - (t - 0.2) * (t - 0.2) * 6);
      red.position.set(-0.7 - clamp(t - 0.9) * 0.6, y1, 0); red.rotation.set(t * 2 * (y1 > 0.05), t, 0);
      blue.position.set(0.7 + clamp(t - 1) * 0.6, t < 0.2 ? 5 : y2, 0.2); blue.rotation.set(-t * 2 * (y2 > 0.05), -t, 0);
      look(c, [0, 2.4 - t * 0.3, 5.5 - t * 0.5], [0, 0.6, 0]);
    } };
  }],
  // 13. He asks for one thing: close-up, phone to ear, payphone light.
  [28.75, 31.45, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b0d18');
    lights(s, { hemi: 0.4, keyI: 0.4 });
    street(s, { seed: 3 });
    const pp = payphone(); put(s, pp, 0, 0, 0.6);
    const bro = char(s, 'DAVES_BROTHER', 0.25, 0.9, -0.2, 'sad'); pose(bro, 'phoneR'); handPhone(bro);
    const c = cam(26);
    return { scene: s, camera: c, update(t) {
      look(c, lerp3([1.5, 2.6, 4.5], [0.9, 2.55, 3.2], ease(t / 2.7)), [0.25, 2.4, 0.9]);
    } };
  }],
  // 14. "When you make it big": Kendrick on a spotlit stage, crowd below, camera rises.
  [31.45, 35.0, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#06050a');
    lights(s, { hemi: 0.25, keyI: 0.2 });
    stage(s);
    const k = char(s, 'KENDRICK', 0, 0, 0, 'neutral'); k.position.y = 0.8;
    const sp = spot(s, '#fff1d0', 160, [0, 12, 3], [0, 0.8, 0], 0.32);
    const beams = []; for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.ConeGeometry(1.4, 12, 6, 1, true), new THREE.MeshBasicMaterial({ color: ['#8a5ad6', '#d6a03a', '#3a8fd6', '#c84a3a'][i], transparent: true, opacity: 0.12, side: THREE.DoubleSide })); b.position.set(-6 + i * 4, 6, -3); s.add(b); beams.push(b); }
    const c = cam(36);
    return { scene: s, camera: c, update(t) {
      pose(k, t > 2.2 ? 'cheer' : 'hold'); sp.intensity = 120 + 40 * Math.sin(t * 3);
      beams.forEach((b, i) => { b.rotation.z = Math.sin(t * 1.5 + i) * 0.4; });
      look(c, lerp3([0, 1.8, 12], [0, 5, 9], ease(t / 3.55)), [0, 2.2, 0]);
    } };
  }],
  // 15. Back at the payphone, mid-sentence; the light flickers.
  [35.0, 37.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b0d18');
    lights(s, { hemi: 0.35, keyI: 0.35, fog: ['#0b0d18', 8, 26] });
    street(s, { seed: 3 });
    const pp = payphone(); put(s, pp, 0, 0, 0.6);
    const bro = char(s, 'DAVES_BROTHER', 0.25, 0.9, -0.3, 'neutral'); pose(bro, 'phoneR'); handPhone(bro);
    const lights2 = new THREE.PointLight('#fff4c0', 0, 16, 1.2); lights2.position.set(8, 1.2, 5); s.add(lights2);
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      const fl = rnd(Math.floor(t * 14)) > 0.75; pp.userData.light.material.emissiveIntensity = fl ? 0.1 : 1.2; pp.userData.pl.intensity = fl ? 0.3 : 5;
      lights2.intensity = clamp((t - 1.4) * 2) * 40; // headlights approaching
      if (t > 1.8) setFace(bro, 'shocked');
      look(c, lerp3([-2.5, 2.2, 6], [-1.2, 2.1, 4.4], ease(t / 2.6)), [0.4, 1.8, 0.8]);
    } };
  }],
  // 16. The line goes silent: the handset swings on its cord, light dies.
  [37.6, 39.6, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#050509');
    lights(s, { hemi: 0.25, keyI: 0.2 });
    street(s, { seed: 3 });
    const pp = payphone(); put(s, pp, 0, 0, 0.6);
    const hs = new THREE.Group(); put(s, hs, 0.12, 1.85, 0.3);
    put(hs, B(0.02, 0.9, 0.02, '#111'), 0, -0.45, 0); put(hs, B(0.1, 0.34, 0.12, '#111'), 0, -0.95, 0);
    pp.userData.handset.visible = false;
    const c = cam(30);
    return { scene: s, camera: c, update(t) {
      hs.rotation.z = Math.sin(t * 3.2) * 0.6 * Math.exp(-t * 0.6);
      const dim = 1 - clamp((t - 0.8) / 0.9); pp.userData.light.material.emissiveIntensity = 1.2 * dim; pp.userData.pl.intensity = 5 * dim;
      look(c, [0.8, 1.6, 3.6 - t * 0.3], [0.1, 1.2, 0.3]);
    } };
  }],
  // 17. Kendrick kept that promise: golden record rises on the stage.
  [39.6, 41.8, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#07060b');
    lights(s, { hemi: 0.3, keyI: 0.3 });
    stage(s, { crowd: false });
    const k = char(s, 'KENDRICK', -0.9, 0, 0.3, 'neutral'); k.position.y = 0.8; pose(k, 'hold');
    const rec = new THREE.Group(); put(s, rec, 0.7, 2.4, 0.4);
    const disc = mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.05, 16), '#d6a03a', { metalness: 0.7, roughness: 0.3, emissive: '#7a5a10', emissiveIntensity: 0.6 }); disc.rotation.x = Math.PI / 2; rec.add(disc);
    const lab = mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.06, 12), '#c84a3a'); lab.rotation.x = Math.PI / 2; rec.add(lab);
    spot(s, '#ffe7b0', 140, [0, 10, 4], [0, 1.5, 0], 0.35);
    const c = cam(32);
    return { scene: s, camera: c, update(t) {
      rec.rotation.z = t * 2; rec.position.y = 2.2 + ease(t / 1) * 0.5;
      look(c, lerp3([0, 2.4, 8], [0, 2.4, 6], ease(t / 2.2)), [0, 2, 0]);
    } };
  }],
  // 18. Outro: the cast stands together under warm light.
  [41.8, DURATION, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#2a1e16');
    lights(s, { hemi: 0.9, keyI: 1.6, sky: '#ffe9c8', ground: '#2a1a10' });
    put(s, B(30, 0.1, 20, '#5a3e28'), 0, 0, 0);
    put(s, B(30, 12, 0.2, '#3a2a1e'), 0, 6, -3);
    const ks = ['ELDER', 'KEISHA', 'DAVES_BROTHER', 'KENDRICK', 'DAVE', 'KEISHAS_SISTER', 'HOMIE'];
    const cs = ks.map((k, i) => char(s, k, (i - 3) * 1.25, i === 3 ? 0.6 : 0, (i - 3) * -0.08, 'smile'));
    const c = cam(38);
    return { scene: s, camera: c, update(t) {
      cs.forEach((ch, i) => { ch.position.y = Math.max(0, Math.sin(t * 5 - i * 0.6)) * 0.15 * (t < 1.6); });
      look(c, lerp3([0, 2.6, 9], [0, 2, 7.5], ease(t / 2.8)), [0, 1.5, 0], 1.9);
    } };
  }],
];

export const flash = (t) => (t > 21.0 && t < 21.17 ? 0.85 : t >= 21.85 && t < 22.0 ? 1 - (t - 21.85) / 0.15 : 0);
