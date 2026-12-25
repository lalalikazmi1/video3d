// Original "brain rot" cast — absurd low-poly characters. Each builder returns a THREE.Group standing on y=0, facing +z.
import * as THREE from 'three';

const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.8, ...o });
const add = (p, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m; };
const box = (p, w, h, d, c, x, y, z, o) => add(p, new THREE.BoxGeometry(w, h, d), M(c, o), x, y, z);
const ico = (p, r, c, x, y, z, det = 0, o) => add(p, new THREE.IcosahedronGeometry(r, det), M(c, o), x, y, z);
const cyl = (p, rt, rb, h, c, x, y, z, seg = 8, o) => add(p, new THREE.CylinderGeometry(rt, rb, h, seg), M(c, o), x, y, z);

// big googly eye; returns the pupil so it can wobble
export function googly(p, x, y, z, r = 0.18) {
  const g = new THREE.Group(); g.position.set(x, y, z); p.add(g);
  add(g, new THREE.SphereGeometry(r, 12, 10), M('#ffffff', { roughness: 0.3 }));
  const pupil = add(g, new THREE.SphereGeometry(r * 0.5, 10, 8), M('#111111', { roughness: 0.2 }), 0, 0, r * 0.62);
  g.userData.pupil = pupil; return g;
}
function wobble(eyes, t, amt = 1) { eyes.forEach((e, i) => { e.userData.pupil.position.x = Math.sin(t * 7 + i * 2.1) * 0.05 * amt; e.userData.pupil.position.y = Math.cos(t * 5.3 + i) * 0.04 * amt; }); }
function mouth(p, x, y, z, w = 0.3, c = '#3a1010') { return box(p, w, 0.06, 0.04, c, x, y, z); }

// 1. SIR TOASTALOT — a chrome toaster on two shark legs. Only says "BREAD."
export function sirToastalot() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body); body.position.y = 1.15;
  box(body, 1.3, 0.95, 0.8, '#d8dce4', 0, 0, 0, { metalness: 0.35, roughness: 0.35 });
  for (const x of [-0.28, 0.28]) box(body, 0.42, 0.05, 0.5, '#1a1a1a', x, 0.48, 0);
  const toast = [-0.28, 0.28].map((x) => box(body, 0.38, 0.5, 0.14, '#d69a4a', x, 0.55, 0));
  box(body, 0.1, 0.3, 0.1, '#2a2a2a', 0.7, 0.05, 0.1); // lever
  const eyes = [googly(body, -0.28, 0.12, 0.42, 0.17), googly(body, 0.28, 0.12, 0.42, 0.17)];
  const m = mouth(body, 0, -0.22, 0.41, 0.36);
  const legs = [-0.35, 0.35].map((x) => { const l = new THREE.Group(); l.position.set(x, 0.65, 0); g.add(l);
    const s = add(l, new THREE.ConeGeometry(0.2, 0.75, 6), M('#7a8a9a'), 0, -0.3, 0); s.rotation.x = Math.PI;
    box(l, 0.04, 0.22, 0.18, '#6a7a8a', 0, -0.2, -0.16); // dorsal fin
    add(l, new THREE.ConeGeometry(0.16, 0.25, 4), M('#6a7a8a'), 0, -0.72, 0.12).rotation.x = Math.PI / 2; // tail fin = foot
    ico(l, 0.035, '#111', 0.09, -0.35, 0.15); return l; });
  g.userData = { body, eyes, mouth: m, toast, legs, label: 'Sir Toastalot', bio: 'Says only "BREAD."',
    animate(t) { wobble(eyes, t); legs.forEach((l, i) => l.rotation.x = Math.sin(t * 6 + i * Math.PI) * 0.35); toast.forEach((tt, i) => tt.position.y = 0.55 + Math.max(0, Math.sin(t * 3 + i)) * 0.35); body.position.y = 1.15 + Math.abs(Math.sin(t * 6)) * 0.05; } };
  return g;
}

// 2. GERALD THE INFINITE PIGEON — grows one pixel every time someone blinks.
export function gerald() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body); body.position.y = 0.95;
  const b = ico(body, 0.6, '#8a8e9a', 0, 0, 0, 1); b.scale.set(1, 0.9, 1.25);
  const neck = ico(body, 0.36, '#5a8a7a', 0, 0.45, 0.35, 1, { metalness: 0.3, roughness: 0.4, emissive: '#3a5a6a', emissiveIntensity: 0.2 });
  const head = new THREE.Group(); head.position.set(0, 0.85, 0.5); body.add(head);
  ico(head, 0.3, '#7a7e8a', 0, 0, 0, 1);
  add(head, new THREE.ConeGeometry(0.08, 0.28, 5), M('#e0b13a'), 0, -0.05, 0.32).rotation.x = Math.PI / 2;
  const eyes = [googly(head, -0.16, 0.1, 0.2, 0.15), googly(head, 0.16, 0.1, 0.2, 0.15)];
  const wings = [-1, 1].map((s) => { const w = new THREE.Group(); w.position.set(s * 0.55, 0.1, 0); body.add(w); const m = box(w, 0.16, 0.5, 0.8, '#6a6e7a', s * 0.05, -0.05, -0.05); m.rotation.z = s * 0.2; return w; });
  box(body, 0.6, 0.12, 0.5, '#5a5e6a', 0, 0, -0.75).rotation.x = 0.3; // tail
  const legs = [-0.2, 0.2].map((x) => { const l = new THREE.Group(); l.position.set(x, 0.35, 0.1); g.add(l); box(l, 0.06, 0.38, 0.06, '#e07a4a', 0, -0.17, 0); for (const r of [-0.4, 0, 0.4]) { const t = box(l, 0.04, 0.03, 0.18, '#e07a4a', 0, -0.36, 0.07); t.rotation.y = r; } return l; });
  g.userData = { body, head, eyes, wings, legs, label: 'Gerald the Infinite Pigeon', bio: 'Grows 1 pixel per blink.',
    animate(t) { wobble(eyes, t, 1.4); head.position.z = 0.5 + Math.max(0, Math.sin(t * 9)) * 0.12; wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * Math.abs(Math.sin(t * 4)) * 0.25); } };
  return g;
}

// 3. SPAGHETTI BOSS — a bowl of sentient spaghetti in a business suit. Runs a bank on the Moon.
export function spaghettiBoss() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body); body.position.y = 0;
  // suit torso + legs
  for (const x of [-0.2, 0.2]) { box(body, 0.24, 0.7, 0.26, '#22242c', x, 0.35, 0); box(body, 0.28, 0.1, 0.36, '#111', x, 0.04, 0.05); }
  box(body, 0.85, 0.8, 0.5, '#22242c', 0, 1.1, 0); box(body, 0.22, 0.75, 0.05, '#f2f2f2', 0, 1.12, 0.26); box(body, 0.09, 0.55, 0.06, '#c8282a', 0, 1.15, 0.29);
  const arms = [-1, 1].map((s) => { const a = new THREE.Group(); a.position.set(s * 0.52, 1.42, 0); body.add(a); box(a, 0.2, 0.7, 0.22, '#22242c', 0, -0.35, 0); ico(a, 0.1, '#e8c070', 0, -0.75, 0); return a; });
  const brief = new THREE.Group(); arms[1].add(brief); brief.position.set(0, -0.95, 0.05); box(brief, 0.5, 0.36, 0.12, '#5a3a22'); box(brief, 0.18, 0.05, 0.04, '#d6a03a', 0, 0.2, 0);
  // the bowl head
  const head = new THREE.Group(); head.position.y = 1.85; body.add(head);
  add(head, new THREE.CylinderGeometry(0.6, 0.38, 0.45, 12), M('#f4f0e6', { roughness: 0.4 }), 0, 0, 0);
  box(head, 1.0, 0.06, 0.06, '#3a6ad0', 0, 0.12, 0.5); // bowl stripe
  const noodles = []; for (let i = 0; i < 16; i++) { const n = add(head, new THREE.TorusGeometry(0.16 + (i % 4) * 0.05, 0.035, 4, 10), M('#f0d070'), Math.sin(i * 2.4) * 0.3, 0.3 + (i % 3) * 0.08, Math.cos(i * 2.4) * 0.25); n.rotation.set(i, i * 0.7, i * 1.3); noodles.push(n); }
  for (let i = 0; i < 3; i++) ico(head, 0.11, '#8a3a22', -0.2 + i * 0.2, 0.42, 0.05 - i * 0.05, 0); // meatballs
  const eyes = [googly(head, -0.2, 0.0, 0.45, 0.16), googly(head, 0.2, 0.0, 0.45, 0.16)];
  const m = mouth(head, 0, -0.14, 0.43, 0.26); box(head, 0.32, 0.05, 0.05, '#3a2a1a', 0, -0.07, 0.45); // moustache
  g.userData = { body, head, eyes, arms, noodles, mouth: m, label: 'Spaghetti Boss', bio: 'CEO, Bank of the Moon.',
    animate(t) { wobble(eyes, t); noodles.forEach((n, i) => n.rotation.z = i + t * (i % 2 ? 1 : -1)); arms[0].rotation.x = -0.6 + Math.sin(t * 3) * 0.3; head.rotation.z = Math.sin(t * 2) * 0.08; } };
  return g;
}

// 4. LIL FRIDGE — tiny fridge, enormous voice. Somehow the hero.
export function lilFridge() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body); body.position.y = 0.75;
  box(body, 0.9, 1.3, 0.7, '#9fd0ee', 0, 0, 0, { roughness: 0.4 });
  box(body, 0.92, 0.04, 0.72, '#7ab0d0', 0, 0.25, 0);
  box(body, 0.05, 0.3, 0.06, '#e8e8ec', 0.36, 0.48, 0.37, { metalness: 0.7 }); box(body, 0.05, 0.4, 0.06, '#e8e8ec', 0.36, -0.1, 0.37, { metalness: 0.7 });
  for (const [x, y, c] of [[-0.25, 0.5, '#ff3a8a'], [-0.1, -0.35, '#ffd36a'], [0.15, -0.45, '#3a9e5a']]) ico(body, 0.06, c, x, y, 0.37, 0);
  const eyes = [googly(body, -0.18, 0.05, 0.38, 0.15), googly(body, 0.18, 0.05, 0.38, 0.15)];
  const brows = [-0.18, 0.18].map((x, i) => { const b = box(body, 0.22, 0.05, 0.04, '#1a2a3a', x, 0.24, 0.39); b.rotation.z = i ? -0.35 : 0.35; return b; });
  const m = mouth(body, 0, -0.18, 0.37, 0.3);
  const cape = box(body, 0.9, 1.1, 0.04, '#c8282a', 0, -0.05, -0.38);
  const arms = [-1, 1].map((s) => { const a = new THREE.Group(); a.position.set(s * 0.48, 0.1, 0); body.add(a); box(a, 0.08, 0.35, 0.08, '#7ab0d0', 0, -0.17, 0); ico(a, 0.07, '#7ab0d0', 0, -0.37, 0); return a; });
  for (const x of [-0.25, 0.25]) box(g, 0.12, 0.12, 0.12, '#3a3a40', x, 0.06, 0);
  g.userData = { body, eyes, mouth: m, cape, arms, label: 'Lil Fridge', bio: 'Tiny. LOUD. The hero.',
    animate(t) { wobble(eyes, t); cape.rotation.x = -0.15 - Math.abs(Math.sin(t * 5)) * 0.2; arms.forEach((a, i) => a.rotation.z = (i ? -1 : 1) * (0.3 + Math.abs(Math.sin(t * 4 + i)) * 0.6)); m.scale.set(1, 1 + Math.abs(Math.sin(t * 12)) * 3, 1); } };
  return g;
}

// 5. MIKE ROWAVE — the villain. An evil microwave that hums ominously and reheats things wrong.
export function mikeRowave() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body); body.position.y = 0.95;
  box(body, 1.5, 0.95, 0.9, '#2a2a30', 0, 0, 0, { metalness: 0.5, roughness: 0.4 });
  const win = box(body, 0.95, 0.7, 0.04, '#3a2a10', -0.2, 0, 0.46, { emissive: '#ffb030', emissiveIntensity: 0.6 });
  box(body, 0.32, 0.7, 0.05, '#1a1a1e', 0.52, 0, 0.46); for (let i = 0; i < 6; i++) box(body, 0.08, 0.06, 0.03, '#3aff6a', 0.45 + (i % 2) * 0.13, 0.25 - Math.floor(i / 2) * 0.13, 0.49, { emissive: '#3aff6a', emissiveIntensity: 1.2 });
  const plate = add(body, new THREE.CylinderGeometry(0.3, 0.3, 0.04, 12), M('#f4f0e6'), -0.2, -0.3, 0.1);
  const eyes = [googly(body, -0.42, 0.08, 0.5, 0.14), googly(body, 0.02, 0.08, 0.5, 0.14)];
  const brows = [-0.42, 0.02].map((x, i) => { const b = box(body, 0.22, 0.05, 0.04, '#111', x, 0.27, 0.5); b.rotation.z = i ? 0.45 : -0.45; return b; });
  const m = mouth(body, -0.2, -0.17, 0.5, 0.3, '#111'); const hat = new THREE.Group(); body.add(hat); hat.position.set(0, 0.48, 0); cyl(hat, 0.38, 0.38, 0.45, '#111', 0, 0.22, 0, 10); cyl(hat, 0.6, 0.6, 0.05, '#111', 0, 0.0, 0, 12); box(hat, 0.77, 0.08, 0.05, '#8a2a8a', 0, 0.06, 0.37);
  for (const x of [-0.55, 0.55]) box(g, 0.14, 0.48, 0.14, '#1a1a1e', x, 0.24, 0);
  g.userData = { body, eyes, mouth: m, win, plate, label: 'Mike Rowave', bio: 'Villain. Reheats things wrong.',
    animate(t) { wobble(eyes, t, 0.6); plate.rotation.y = t * 2; win.material.emissiveIntensity = 0.5 + 0.3 * Math.sin(t * 6); body.position.y = 0.95 + Math.sin(t * 30) * 0.008; } };
  return g;
}

export const BRAINROT_CAST = [sirToastalot, gerald, spaghettiBoss, lilFridge, mikeRowave];
