// YouTube thumbnails (16:9) for the long-form music docs. t<1: DAMN.  t>=1: 808s & Heartbreak.
import * as THREE from 'three';
import { CAST } from '../../characters.js';
import { B, put, mesh, lights, spot } from '../../sets.js';
import { char, cam, look, label } from '../../kit.js';
import { heart, KAN08 } from '../eightoh8s/scenes.js';
export const DURATION = 2;
const top = (l) => { l.traverse((m) => { if (m.material) { m.material.depthTest = false; } m.renderOrder = 999; }); return l; };
const T = (s, o) => top(label(s, { glow: 0.5, font: 'bold 170px Impact, Arial Black, Arial', ...o }));
export const SHOTS = [
  [0, 1, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#ece6da'); lights(s, { hemi: 1.0, keyI: 1.2 });
    put(s, B(40, 20, 0.2, '#ece6da'), 0, 5, -3); for (let r = 0; r < 24; r++) for (let c = -14; c < 14; c++) put(s, B(0.9, 0.04, 0.02, '#d8cfbe'), c + (r % 2) * 0.5, r * 0.45, -2.88);
    const k = char(s, { ...CAST.KENDRICK, topColor: '#f4f4f4' }, -2.6, 0, 0.35, 'shocked'); k.scale.setScalar(1.9);
    const md = new THREE.Group(); put(s, md, 2.6, 2.2, 0.5); const d = mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.14, 28), '#e0b13a', { metalness: 0.8, roughness: 0.25, emissive: '#7a5a10', emissiveIntensity: 0.6 }); d.rotation.x = Math.PI / 2; md.add(d); put(md, label('PULITZER', { w: 1.6, h: 0.32, bg: '#e0b13a', fg: '#3a2a0a', glow: 0.3 }), 0, 0.1, 0.08); put(md, B(0.5, 1.6, 0.04, '#d0202a'), -0.3, 1.5, -0.1).rotation.z = 0.35; put(md, B(0.5, 1.6, 0.04, '#d0202a'), 0.3, 1.5, -0.1).rotation.z = -0.35; md.rotation.y = -0.35;
    const gl = new THREE.PointLight('#ffd36a', 30, 6); gl.position.set(2.6, 2.4, 2); s.add(gl);
    const t1 = T('DAMN.', { w: 3.6, h: 1.3, bg: '#ece6da', fg: '#d0202a', font: 'bold 260px Arial Black, Arial' }); put(s, t1, 1.9, 4.5, 1.5);
    const t2 = T('A RAP ALBUM WON THIS?!', { w: 5.2, h: 0.85, bg: '#141218', fg: '#ffd36a' }); put(s, t2, 0.6, 0.35, 2.2); t2.rotation.z = -0.03;
    const c = cam(40); return { scene: s, camera: c, update() { look(c, [0, 2.9, 11], [0, 2.8, 0], 1); } };
  }],
  [1, 2, () => {
    const s = new THREE.Scene(); s.background = new THREE.Color('#7a7a82'); lights(s, { hemi: 0.9, keyI: 1.0 });
    put(s, B(40, 0.1, 20, '#5a5a62'), 0, 0, 0);
    const k = char(s, KAN08, 2.6, 0, -0.35, 'sad'); k.scale.setScalar(1.9); spot(s, '#c8d8ff', 160, [2.6, 9, 4], [2.6, 2, 0], 0.35);
    const h = heart(); h.scale.setScalar(1.5); put(s, h, -2.4, 3.0, 0.6); h.rotation.y = 0.3;
    const tr = put(s, B(0.12, 2.2, 0.12, '#ff6a9a', { emissive: '#ff3a7a', emissiveIntensity: 1 }), -2.2, 3.0, 1.3); tr.rotation.z = 0.5;
    const t1 = T('808s', { w: 2.4, h: 1.1, bg: '#141218', fg: '#ff8ab0', font: 'bold 240px Arial Black, Arial' }); put(s, t1, -2.6, 4.9, 1.5);
    const t2 = T('THE ALBUM THAT BROKE KANYE', { w: 5.6, h: 0.8, bg: '#141218', fg: '#ffffff' }); put(s, t2, -0.2, 0.4, 2.2); t2.rotation.z = 0.025;
    const c = cam(40); return { scene: s, camera: c, update() { look(c, [0, 2.8, 10], [0, 2.7, 0], 1); } };
  }],
];
