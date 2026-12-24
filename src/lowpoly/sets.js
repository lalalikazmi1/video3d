// Low-poly sets and props shared by the song-story Shorts.
import * as THREE from 'three';

export const M = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.9, ...extra });
export const mesh = (geo, color, extra) => { const m = new THREE.Mesh(geo, M(color, extra)); m.castShadow = m.receiveShadow = true; return m; };
export const B = (w, h, d, c, extra) => mesh(new THREE.BoxGeometry(w, h, d), c, extra);
export const put = (parent, m, x = 0, y = 0, z = 0) => { m.position.set(x, y, z); parent.add(m); return m; };

// deterministic pseudo-random
export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };

export function lights(scene, { sky = '#2a3550', ground = '#140c08', hemi = 0.7, key = '#ffe2b0', keyI = 1.6, keyPos = [4, 9, 6], fog } = {}) {
  scene.add(new THREE.HemisphereLight(sky, ground, hemi * 2.2));
  const d = new THREE.DirectionalLight(key, keyI * 1.8);
  d.position.set(...keyPos); d.castShadow = true; d.shadow.mapSize.set(1024, 1024);
  Object.assign(d.shadow.camera, { left: -12, right: 12, top: 12, bottom: -4, far: 40 });
  scene.add(d);
  if (fog) scene.fog = new THREE.Fog(fog[0], fog[1], fog[2]);
  return d;
}

export function spot(scene, color, intensity, pos, target, angle = 0.5) {
  const s = new THREE.SpotLight(color, intensity, 30, angle, 0.5, 1.2);
  s.position.set(...pos); s.target.position.set(...target); s.castShadow = true;
  s.shadow.mapSize.set(1024, 1024);
  scene.add(s); scene.add(s.target);
  return s;
}

// Night street: road, sidewalk, row of buildings with lit windows, street lamps.
export function street(scene, { len = 40, seed = 1, night = true } = {}) {
  const g = new THREE.Group(); scene.add(g);
  put(g, B(len, 0.2, 8, '#2b2b33'), 0, -0.1, 3);
  put(g, B(len, 0.3, 3, '#5a5660'), 0, 0.05, -1.5);
  for (let i = 0; i < len / 2; i++) put(g, B(0.9, 0.02, 0.15, '#c9b66a'), -len / 2 + i * 2 + 1, 0.01, 3.5);
  let x = -len / 2;
  let k = 0;
  while (x < len / 2) {
    const w = 2.2 + rnd(seed + k) * 1.8, h = 4 + rnd(seed + k + 9) * 5;
    const col = ['#4a3a34', '#3a3444', '#52403a', '#3e4a4a'][k % 4];
    put(g, B(w, h, 3, col), x + w / 2, h / 2, -4.5);
    for (let r = 0; r < Math.floor(h / 1.4); r++) for (let c = 0; c < Math.floor(w / 0.9); c++) {
      const lit = rnd(seed * 7 + k * 31 + r * 5 + c) > 0.55;
      put(g, B(0.42, 0.55, 0.05, lit ? '#ffcf73' : '#1b1a22', lit ? { emissive: '#ffb347', emissiveIntensity: night ? 0.9 : 0 } : {}), x + 0.5 + c * 0.9, 0.9 + r * 1.4, -2.98);
    }
    x += w + 0.05; k++;
  }
  for (let i = -len / 2 + 3; i < len / 2; i += 8) lamp(g, i, -0.6, night);
  return g;
}

export function lamp(parent, x, z, on = true) {
  put(parent, B(0.12, 3.6, 0.12, '#24242a'), x, 1.8, z);
  put(parent, B(0.8, 0.1, 0.12, '#24242a'), x + 0.35, 3.6, z);
  put(parent, B(0.35, 0.18, 0.3, '#fff1c0', { emissive: '#ffd27a', emissiveIntensity: on ? 1.5 : 0 }), x + 0.7, 3.5, z);
  if (on) { const p = new THREE.PointLight('#ffc977', 6, 7, 1.6); p.position.set(x + 0.7, 3.3, z + 0.3); parent.add(p); }
}

export function phone(color = '#151518') {
  const g = new THREE.Group();
  put(g, B(0.1, 0.22, 0.03, color));
  put(g, B(0.085, 0.18, 0.005, '#7ab8ff', { emissive: '#7ab8ff', emissiveIntensity: 0.8 }), 0, 0, 0.018);
  return g;
}

export function payphone() {
  const g = new THREE.Group();
  put(g, B(1.3, 0.12, 1.3, '#3a3a40'), 0, 2.7, 0);
  put(g, B(0.1, 2.7, 0.1, '#55555c'), -0.6, 1.35, -0.6);
  put(g, B(0.1, 2.7, 0.1, '#55555c'), 0.6, 1.35, -0.6);
  put(g, B(1.2, 1.4, 0.06, '#9fd8ff', { transparent: true, opacity: 0.25 }), 0, 1.6, -0.6);
  put(g, B(0.4, 0.6, 0.18, '#2c3a8a'), 0, 1.7, -0.5);
  const handset = put(g, B(0.08, 0.32, 0.1, '#111'), 0.12, 1.75, -0.38);
  const light = put(g, B(1.1, 0.06, 1.1, '#fff4d0', { emissive: '#ffe7a0', emissiveIntensity: 1.2 }), 0, 2.62, 0);
  const pl = new THREE.PointLight('#ffe2a0', 5, 5, 1.5); pl.position.set(0, 2.4, 0.2); g.add(pl);
  g.userData = { handset, light, pl };
  return g;
}

export function car(color = '#5a1e22') {
  const g = new THREE.Group();
  put(g, B(3.6, 0.7, 1.7, color), 0, 0.65, 0);
  put(g, B(2.0, 0.6, 1.5, color), -0.2, 1.3, 0);
  put(g, B(1.9, 0.45, 1.52, '#9fc3d8', { transparent: true, opacity: 0.5 }), -0.2, 1.32, 0);
  for (const [x, z] of [[-1.15, 0.85], [1.15, 0.85], [-1.15, -0.85], [1.15, -0.85]]) {
    const w = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.25, 8), '#111'); w.rotation.x = Math.PI / 2; put(g, w, x, 0.34, z);
  }
  for (const z of [-0.55, 0.55]) put(g, B(0.05, 0.18, 0.35, '#fff6d0', { emissive: '#fff0b0', emissiveIntensity: 2 }), 1.81, 0.75, z);
  for (const z of [-0.6, 0.6]) put(g, B(0.05, 0.14, 0.3, '#ff2a2a', { emissive: '#ff2a2a', emissiveIntensity: 1.5 }), -1.81, 0.75, z);
  const head = new THREE.SpotLight('#fff3c8', 25, 25, 0.45, 0.6, 1); head.position.set(1.9, 0.8, 0); head.target.position.set(10, 0, 0);
  g.add(head); g.add(head.target);
  return g;
}

export function bedroom(scene, { kid = true } = {}) {
  const g = new THREE.Group(); scene.add(g);
  put(g, B(14, 0.2, 10, '#6a4a30'), 0, -0.1, 0);
  put(g, B(14, 8, 0.2, kid ? '#3d5a8a' : '#4a3a5a'), 0, 4, -3);
  put(g, B(0.2, 8, 10, '#36507a'), -4.5, 4, 0);
  put(g, B(2.6, 0.6, 1.6, '#e8e2d4'), 1.5, 0.5, -1.8);
  put(g, B(2.6, 0.25, 1.6, '#7a2a3a'), 1.5, 0.9, -1.6);
  put(g, B(0.7, 0.25, 0.9, '#f4efe6'), 0.5, 1.0, -2.1);
  const win = put(g, B(2, 2.2, 0.1, '#1a2236', { emissive: '#22305a', emissiveIntensity: 0.5 }), -1.8, 3.4, -2.88);
  put(g, B(2.2, 0.12, 0.2, '#e8e2d4'), -1.8, 2.26, -2.8);
  put(g, B(0.1, 2.2, 0.12, '#e8e2d4'), -1.8, 3.4, -2.82);
  put(g, B(2.0, 0.1, 0.12, '#e8e2d4'), -1.8, 3.4, -2.82);
  g.userData.win = win;
  return g;
}

export function stage(scene, { crowd = true } = {}) {
  const g = new THREE.Group(); scene.add(g);
  put(g, B(16, 0.8, 7, '#1c1820'), 0, 0.4, -1);
  put(g, B(30, 0.2, 30, '#0c0a10'), 0, -0.1, 0);
  put(g, B(16, 12, 0.3, '#120e18'), 0, 6, -4.5);
  if (crowd) for (let i = 0; i < 40; i++) {
    const x = -9 + (i % 20) * 0.95 + rnd(i) * 0.3, z = 4 + Math.floor(i / 20) * 1.1;
    put(g, mesh(new THREE.IcosahedronGeometry(0.32, 0), '#0a0810'), x, 1.6 + rnd(i + 3) * 0.2, z);
    put(g, B(0.7, 1.2, 0.5, '#0a0810'), x, 0.7, z);
  }
  return g;
}

// rain streaks, deterministic in t
export function rain(scene, { n = 500, area = [24, 14, 12], center = [0, 0, 2], color = '#9fb8d8' } = {}) {
  const geo = new THREE.BoxGeometry(0.015, 0.45, 0.015);
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55 });
  const im = new THREE.InstancedMesh(geo, mat, n); scene.add(im);
  const m4 = new THREE.Matrix4();
  im.userData.update = (t) => {
    for (let i = 0; i < n; i++) {
      const x = center[0] + (rnd(i) - 0.5) * area[0];
      const z = center[2] + (rnd(i + 999) - 0.5) * area[2];
      const y = area[1] - ((t * 14 + rnd(i + 77) * area[1]) % area[1]);
      m4.makeTranslation(x, y, z); im.setMatrixAt(i, m4);
    }
    im.instanceMatrix.needsUpdate = true;
  };
  return im;
}

export function swing(parent, x, z) {
  const g = new THREE.Group(); put(parent, g, x, 0, z);
  put(g, B(0.12, 3, 0.12, '#5a5a62'), -1, 1.5, 0); put(g, B(0.12, 3, 0.12, '#5a5a62'), 1, 1.5, 0);
  put(g, B(2.3, 0.12, 0.12, '#5a5a62'), 0, 3, 0);
  const seat = new THREE.Group(); put(g, seat, 0, 3, 0);
  put(seat, B(0.03, 2.1, 0.03, '#888'), -0.3, -1.05, 0); put(seat, B(0.03, 2.1, 0.03, '#888'), 0.3, -1.05, 0);
  put(seat, B(0.8, 0.08, 0.35, '#7a2a2a'), 0, -2.1, 0);
  g.userData.seat = seat;
  return g;
}
