// Low-poly character kit for the lyric-visual Shorts.
// Flat-shaded, chunky proportions, big round eyes. Plain Three.js so it works
// both in a standalone preview page and inside Remotion's <ThreeCanvas>.
import * as THREE from 'three';

const mat = (color, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.85, metalness: 0, ...extra });

const box = (w, h, d, color) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
const ico = (r, color, detail = 1) => new THREE.Mesh(new THREE.IcosahedronGeometry(r, detail), mat(color));
const cyl = (rt, rb, h, color, seg = 7) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat(color));

function add(parent, mesh, x = 0, y = 0, z = 0) {
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function eye(parent, x, y, z, s = 1) {
  const g = new THREE.Group();
  add(g, ico(0.11 * s, '#f4efe6', 1));
  add(g, ico(0.06 * s, '#16100c', 1), 0, 0, 0.07 * s);
  add(g, ico(0.018 * s, '#ffffff', 0), 0.02 * s, 0.025 * s, 0.12 * s);
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

function hair(head, kind, color) {
  switch (kind) {
    case 'beanie': {
      const b = add(head, cyl(0.38, 0.42, 0.3, color, 8), 0, 0.34, -0.02);
      add(head, cyl(0.43, 0.43, 0.12, color, 8), 0, 0.2, -0.02);
      add(head, ico(0.35, color, 1), 0, 0.47, -0.02).scale.set(1, 0.5, 1);
      return b;
    }
    case 'braids': {
      add(head, ico(0.4, color, 1), 0, 0.1, -0.04).scale.set(1, 0.75, 1);
      for (let i = 0; i < 5; i++) add(head, box(0.05, 0.04, 0.5, '#2c2018'), -0.24 + i * 0.12, 0.33, 0.02); // cornrow lines
      for (let i = 0; i < 11; i++) {
        const a = -1.5 + i * 0.3;
        const br = add(head, box(0.07, 0.62, 0.07, color), Math.sin(a) * 0.4, -0.22, -Math.cos(a) * 0.34 - 0.02);
        br.rotation.z = Math.sin(a) * 0.12;
      }
      return;
    }
    case 'long': {
      add(head, ico(0.43, color, 1), 0, 0.1, -0.05).scale.set(1, 0.82, 1);
      add(head, box(0.86, 0.85, 0.34, color), 0, -0.3, -0.18);
      add(head, box(0.14, 0.75, 0.3, color), -0.42, -0.2, 0.08);
      add(head, box(0.14, 0.75, 0.3, color), 0.42, -0.2, 0.08);
      return;
    }
    case 'puffs': {
      add(head, ico(0.4, color, 1), 0, 0.1, -0.04).scale.set(1, 0.75, 1);
      add(head, ico(0.2, color, 1), -0.3, 0.32, -0.05);
      add(head, ico(0.2, color, 1), 0.3, 0.32, -0.05);
      return;
    }
    case 'bun': {
      add(head, ico(0.4, color, 1), 0, 0.1, -0.05).scale.set(1, 0.72, 1);
      add(head, ico(0.17, color, 1), 0, 0.38, -0.18);
      return;
    }
    case 'fade': {
      add(head, ico(0.39, color, 1), 0, 0.14, -0.04).scale.set(1, 0.6, 1);
      return;
    }
    default:
      return;
  }
}

/**
 * spec: { skin, hair, hairColor, top, topColor, inner, pants, shoes,
 *         beard, glasses, scarf, dress, height,
 *         shades ('shutter'|'dark'), chain, backpack, mask, polo }
 * Returns a THREE.Group with named parts: head, eyes, armL, armR, legL, legR.
 * Feet stand on y = 0, facing +z.
 */
export function buildCharacter(spec) {
  const s = { skin: '#7a4a2e', hairColor: '#17110d', topColor: '#2f4a3a', inner: '#e8e2d4', pants: '#23263a', shoes: '#141414', height: 1, ...spec };
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.scale.setScalar(s.height);
  root.add(body);

  // legs
  const legL = new THREE.Group(); legL.position.set(-0.17, 0.95, 0); body.add(legL);
  const legR = new THREE.Group(); legR.position.set(0.17, 0.95, 0); body.add(legR);
  for (const leg of [legL, legR]) {
    add(leg, box(0.24, 0.9, 0.26, s.dress ? s.skin : s.pants), 0, -0.45, 0);
    add(leg, box(0.28, 0.14, 0.4, s.shoes), 0, -0.88, 0.06);
  }

  // torso
  const torsoY = 1.45;
  if (s.dress) {
    add(body, cyl(0.36, 0.56, 0.95, s.topColor, 8), 0, torsoY - 0.05, 0);
  } else {
    add(body, box(0.74, 0.95, 0.42, s.topColor), 0, torsoY, 0);
    if (s.top === 'jacket') {
      add(body, box(0.26, 0.9, 0.05, s.inner), 0, torsoY, 0.22);
      add(body, box(0.03, 0.9, 0.06, '#0e0e0e'), -0.15, torsoY, 0.23);
      add(body, box(0.03, 0.9, 0.06, '#0e0e0e'), 0.15, torsoY, 0.23);
    }
    if (s.top === 'hoodie') {
      add(body, box(0.6, 0.2, 0.3, s.topColor), 0, torsoY + 0.5, -0.1);
      add(body, box(0.4, 0.18, 0.05, '#111114'), 0, torsoY - 0.2, 0.22);
    }
    if (s.top === 'tee') {
      add(body, box(0.3, 0.06, 0.05, s.skin), 0, torsoY + 0.45, 0.2);
    }
  }
  if (s.scarf) add(body, cyl(0.24, 0.3, 0.14, s.scarf, 8), 0, torsoY + 0.5, 0);
  if (s.polo) { add(body, box(0.5, 0.1, 0.46, s.polo), 0, torsoY + 0.47, 0); add(body, box(0.08, 0.25, 0.05, s.polo), 0, torsoY + 0.3, 0.22); }
  if (s.chain) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 4, 12), mat(s.chain)); c.rotation.x = 1.3; add(body, c, 0, torsoY + 0.3, 0.17); add(body, box(0.12, 0.14, 0.05, s.chain), 0, torsoY + 0.12, 0.24); }
  if (s.backpack) { add(body, box(0.56, 0.7, 0.26, s.backpack), 0, torsoY, -0.34); for (const x of [-0.24, 0.24]) add(body, box(0.07, 0.6, 0.04, s.backpack), x, torsoY + 0.1, 0.22); }

  // arms (pivot at shoulder)
  const armL = new THREE.Group(); armL.position.set(-0.47, torsoY + 0.4, 0); body.add(armL);
  const armR = new THREE.Group(); armR.position.set(0.47, torsoY + 0.4, 0); body.add(armR);
  for (const arm of [armL, armR]) {
    const sleeve = s.top === 'tee' ? 0.34 : 0.72;
    add(arm, box(0.2, sleeve, 0.22, s.topColor), 0, -sleeve / 2, 0);
    if (s.top === 'tee') add(arm, box(0.16, 0.42, 0.18, s.skin), 0, -0.55, 0);
    add(arm, ico(0.11, s.skin, 0), 0, -0.82, 0);
  }

  // neck + head
  add(body, cyl(0.12, 0.14, 0.16, s.skin, 6), 0, torsoY + 0.55, 0);
  const head = new THREE.Group(); head.position.set(0, torsoY + 0.95, 0); body.add(head);
  add(head, ico(0.4, s.skin, 1)).scale.set(1, 1.05, 0.95);
  add(head, ico(0.08, s.skin, 0), -0.4, 0, 0); // ears
  add(head, ico(0.08, s.skin, 0), 0.4, 0, 0);
  add(head, box(0.1, 0.12, 0.08, s.skin), 0, -0.04, 0.38); // nose
  const eyes = [eye(head, -0.15, 0.06, 0.32), eye(head, 0.15, 0.06, 0.32)];
  const mouth = add(head, box(0.12, 0.03, 0.04, '#3a1a12'), 0, -0.18, 0.36);
  const browL = add(head, box(0.14, 0.035, 0.04, s.hairColor), -0.15, 0.2, 0.36);
  const browR = add(head, box(0.14, 0.035, 0.04, s.hairColor), 0.15, 0.2, 0.36);
  browL.rotation.z = 0.08; browR.rotation.z = -0.08;
  if (s.beard) {
    add(head, box(0.56, 0.18, 0.2, s.hairColor), 0, -0.3, 0.2);
    add(head, box(0.22, 0.05, 0.05, s.hairColor), 0, -0.12, 0.38);
  }
  if (s.glasses) {
    for (const x of [-0.15, 0.15]) {
      const r = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.018, 4, 8), mat('#2a2420'));
      add(head, r, x, 0.06, 0.42);
    }
    add(head, box(0.08, 0.02, 0.02, '#2a2420'), 0, 0.08, 0.43);
  }
  if (s.shades === 'shutter') {
    add(head, box(0.62, 0.2, 0.03, s.shadeColor || '#f2f2f2'), 0, 0.06, 0.42);
    for (let i = 0; i < 4; i++) add(head, box(0.6, 0.02, 0.04, '#111'), 0, 0.0 + i * 0.045 - 0.01, 0.44);
  }
  if (s.shades === 'dark') { for (const x of [-0.15, 0.15]) add(head, box(0.24, 0.13, 0.03, '#0a0a0c'), x, 0.06, 0.42); add(head, box(0.1, 0.02, 0.02, '#0a0a0c'), 0, 0.08, 0.43); }
  if (s.mask) {
    [...eyes, mouth, browL, browR].forEach((o) => { if (o.traverse) o.traverse((q) => { q.visible = false; }); else o.visible = false; });
    add(head, ico(0.43, s.mask, 1)).scale.set(1, 1.08, 0.98);
    for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 1.6 - 0.8 * Math.PI, y = ((i * 7) % 9) / 9 - 0.45; add(head, ico(0.035, '#e8f4ff', 0), Math.sin(a) * 0.42 * Math.cos(y), y * 0.8, Math.cos(a) * 0.42 * Math.cos(y)); }
  }
  hair(head, s.hair, s.hairColor);

  root.userData.parts = { body, head, eyes, armL, armR, legL, legR, mouth, browL, browR };
  return root;
}

// Cast for "Sing About Me, I'm Dying of Thirst" (Kendrick Lamar).
// Stylised fan-art figures, not likenesses.
export const CAST = {
  KENDRICK: { label: 'Kendrick (narrator)', skin: '#6b3f27', hair: 'braids', hairColor: '#120d0a', beard: true, top: 'tee', topColor: '#ece7dc', pants: '#3a3f55', shoes: '#ece7dc' },
  DAVES_BROTHER: { label: "Dave's brother (verse 1)", skin: '#5a3420', hair: 'beanie', hairColor: '#8a1e1e', top: 'hoodie', topColor: '#1d1d22', pants: '#2a2c36', shoes: '#b02a2a' },
  DAVE: { label: 'Dave (memory)', skin: '#7a4a2e', hair: 'fade', top: 'tee', topColor: '#f2f2f2', pants: '#3b4a7a', shoes: '#f2f2f2' },
  KEISHAS_SISTER: { label: "Keisha's sister (verse 2)", skin: '#8a5634', hair: 'long', hairColor: '#1a120c', top: 'jacket', topColor: '#5b3d8a', inner: '#e6d7b8', pants: '#24222e', shoes: '#141414' },
  KEISHA: { label: 'Keisha (memory)', skin: '#9a6440', hair: 'puffs', hairColor: '#1a120c', dress: true, topColor: '#e0b13a', shoes: '#e0b13a', height: 0.95 },
  ELDER: { label: 'The elder (prayer)', skin: '#5e3824', hair: 'bun', hairColor: '#d8d4cc', glasses: true, dress: true, topColor: '#7a2a3a', scarf: '#e8e2d4', shoes: '#2a1a14', height: 0.92 },
  HOMIE: { label: 'The homies', skin: '#6e4228', hair: 'fade', top: 'jacket', topColor: '#2f4a3a', inner: '#d9d2c2', pants: '#1f2230', shoes: '#141414' },
};

// Facial expression: 'neutral' | 'sad' | 'angry' | 'shocked' | 'smile'
export function setFace(c, kind) {
  const { mouth, browL, browR } = c.userData.parts;
  const B = { neutral: [0.08, 0], sad: [-0.35, 0.03], angry: [0.45, -0.03], shocked: [0.05, 0.06], smile: [0.1, 0.02] }[kind] || [0.08, 0];
  browL.rotation.z = B[0]; browR.rotation.z = -B[0]; browL.position.y = browR.position.y = 0.2 + B[1];
  mouth.scale.set(1, 1, 1); mouth.rotation.z = 0;
  if (kind === 'shocked') mouth.scale.set(0.7, 3.2, 1);
  if (kind === 'sad') mouth.scale.set(0.9, 1, 1);
  if (kind === 'smile') mouth.scale.set(1.5, 1.6, 1);
}

// Cast for the Kanye West stories. Stylised fan-art figures (era outfits), not likenesses.
export const KANYE_CAST = {
  KANYE_2003: { label: 'Kanye (Dropout era)', skin: '#6a3f26', hair: 'fade', hairColor: '#120d0a', top: 'tee', topColor: '#f2a0b8', polo: '#f2a0b8', backpack: '#c8282a', pants: '#3b4a7a', shoes: '#f2f2f2' },
  KANYE_2007: { label: 'Kanye (Graduation era)', skin: '#6a3f26', hair: 'fade', hairColor: '#120d0a', top: 'jacket', topColor: '#7a2a8a', inner: '#f2f2f2', shades: 'shutter', chain: '#e0b13a', pants: '#2a2c36', shoes: '#f2f2f2' },
  KANYE_2010: { label: 'Kanye (Twisted Fantasy era)', skin: '#6a3f26', hair: 'fade', hairColor: '#120d0a', beard: true, top: 'jacket', topColor: '#7a1a1e', inner: '#141414', chain: '#e0b13a', pants: '#141414', shoes: '#141414' },
  KANYE_2013: { label: 'Kanye (Yeezus era)', skin: '#6a3f26', hair: 'fade', top: 'jacket', topColor: '#1a1a1e', inner: '#2a2a2e', mask: '#b8c8d8', pants: '#1a1a1e', shoes: '#c8c0b0' },
  DONDA: { label: 'Donda West (his mother)', skin: '#7a4a2e', hair: 'bun', hairColor: '#d8d4cc', glasses: true, dress: true, topColor: '#c8a050', scarf: '#f2ece0', shoes: '#3a2a20', height: 0.93 },
  YOUNG_KANYE: { label: 'Young Kanye (Chicago kid)', skin: '#6a3f26', hair: 'fade', top: 'tee', topColor: '#3a8fd6', pants: '#3b4a7a', shoes: '#f2f2f2', height: 0.62 },
  DOCTOR: { label: 'The doctor', skin: '#e0b896', hair: 'fade', hairColor: '#5a3a20', glasses: true, top: 'jacket', topColor: '#f2f2f2', inner: '#7ab8d8', pants: '#7ab8d8', shoes: '#f2f2f2' },
  LABEL_EXEC: { label: 'The record label', skin: '#c89070', hair: 'fade', hairColor: '#3a2a20', top: 'jacket', topColor: '#22242c', inner: '#f2f2f2', shades: 'dark', pants: '#22242c', shoes: '#141414' },
};
