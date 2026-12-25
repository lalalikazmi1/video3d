// Shared helpers for song-story shots: poses, characters, cameras.
import * as THREE from 'three';
import { buildCharacter, setFace, CAST } from './characters.js';
import { phone } from './sets.js';

// ---- poses ----
export function pose(c, kind, t = 0) {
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

export function char(scene, key, x = 0, z = 0, ry = 0, face = 'neutral') {
  const c = buildCharacter(typeof key === 'string' ? CAST[key] : key);
  c.position.set(x, 0, z); c.rotation.y = ry; setFace(c, face); scene.add(c);
  return c;
}

export function handPhone(c, R = true) {
  const ph = phone(); const arm = R ? c.userData.parts.armR : c.userData.parts.armL;
  ph.position.set(0, -0.9, 0.08); ph.rotation.x = Math.PI; arm.add(ph);
  return ph;
}

export const cam = (fov = 35) => new THREE.PerspectiveCamera(fov, globalThis.ASPECT || 1080 / 1920, 0.1, 200);
export const DIST = 1.45; // pull every camera back for the 9:16 frame
export const look = (c, p, t, d = DIST) => { c.position.set(t[0] + (p[0] - t[0]) * d, t[1] + (p[1] - t[1]) * d, t[2] + (p[2] - t[2]) * d); c.lookAt(...t); };
export const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);


// Glowing text sign (canvas texture on a thin box).
export function label(text, { w = 4, h = 1, bg = '#c8282a', fg = '#fff4d0', font = 'bold 150px Arial Black, Arial', glow = 1.2 } = {}) {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = Math.round(1024 * h / w);
  const g = cv.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, cv.width, cv.height);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = font;
  let fs = parseInt(font.match(/(\d+)px/)[1]); while (g.measureText(text).width > cv.width * 0.9 && fs > 20) { fs -= 6; g.font = font.replace(/\d+px/, fs + 'px'); }
  g.fillText(text, cv.width / 2, cv.height / 2 + 6);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: glow, flatShading: true }));
  return m;
}

