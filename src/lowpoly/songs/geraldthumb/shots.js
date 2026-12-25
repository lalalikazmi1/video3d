// Thumbnail for Brain Rot Ep.1: giant glowing Gerald over a dark town.
import * as THREE from 'three';
import * as K from '../../brainrot/kit.js';
export const DURATION = 2;
export const SHOTS = [[0, DURATION, () => {
  const s = K.scene('#0a0a24', 0.4, 0.3); K.grass(s, '#1a3a2a'); K.stars(s, 300);
  for (let i = 0; i < 11; i++) { const h = K.house(['#f2a0c0', '#a0d8f2', '#f2e0a0', '#c0f2a0'][i % 4]); h.userData.win.material.emissiveIntensity = 1.4; K.put(s, h, -15 + i * 3, 0, 3 + (i % 2) * 1.5); const l = K.streetlight(); l.userData.bulb.material.emissiveIntensity = 2.5; K.put(s, l, -13.5 + i * 3, 0, 5); }
  const g = K.CHAR.gerald(); g.scale.setScalar(8); K.put(s, g, 4, 0, -10); g.rotation.y = -0.35;
  const m = g.userData.body.children[0].material; m.emissive = new THREE.Color('#ffaa00'); m.emissiveIntensity = 0.35;
  const sb = K.sunBall(3); sb.scale.setScalar(0.22); g.userData.body.add(sb);
  const gl = new THREE.PointLight('#ffb000', 250, 80, 1.2); gl.position.set(4, 10, -3); s.add(gl);
  const t1 = K.caption('HE ATE IT', { w: 7.5, h: 2.0, bg: '#ff0033', fg: '#ffffff' }); K.put(s, t1, -4.6, 9.6, 6); t1.rotation.z = 0.06;
  const t2 = K.caption('THE SUN ☀', { w: 5.4, h: 1.3, bg: '#000000', fg: '#ffd23a' }); K.put(s, t2, -5.0, 7.5, 6); t2.rotation.z = -0.04;
  [t1, t2].forEach((c) => c.traverse((x) => { if (x.material) x.material.depthTest = false; x.renderOrder = 999; }));
  const c = K.camera(55);
  return { scene: s, camera: c, update(t) { g.userData.animate(0.4); K.aim(c, [0, 3, 18], [0, 7.5, -4], 0); } };
}]];
