// Character lineup for the original brain rot cast.
import * as THREE from 'three';
import { BRAINROT_CAST } from '../../brainrot/cast.js';
import { lights } from '../../sets.js';
import { cam, look, label } from '../../kit.js';
export const DURATION = 6;
export const SHOTS = [[0, DURATION, () => {
  const s = new THREE.Scene(); s.background = new THREE.Color('#ffd84a'); lights(s, { hemi: 1.1, keyI: 1.1 });
  const fl = new THREE.Mesh(new THREE.CircleGeometry(9, 24), new THREE.MeshStandardMaterial({ color: '#ff7ab8', flatShading: true })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; s.add(fl);
  const pos = [[-4.4, 0, 0], [-2.1, 0, 0], [0, 0, 0], [2.0, 0, 0], [4.3, 0, 0]];
  const cs = BRAINROT_CAST.map((f, i) => { const c = f(); c.position.set(...pos[i]); s.add(c);
    const l = label(c.userData.label.toUpperCase(), { w: 1.9, h: 0.3, bg: '#141218', fg: '#ffffff', glow: 0.3, font: 'bold 120px Arial Black, Arial' }); l.position.set(pos[i][0], 0.3, 1.1); s.add(l); return c; });
  const t1 = label('THE BRAIN ROT CAST', { w: 2.6, h: 0.5, bg: '#141218', fg: '#ffd84a', glow: 0.6, font: 'bold 150px Arial Black, Arial' }); t1.position.set(0, 3.6, -1); s.add(t1);
  const c = cam(40); return { scene: s, camera: c, update(t) { cs.forEach((ch) => ch.userData.animate(t)); look(c, [0, 2.2, 9.4], [0, 1.6, 0], 1); } };
}]];
