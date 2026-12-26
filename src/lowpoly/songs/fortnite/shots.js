import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const TRAV = { skin: '#6a4028', hair: 'fade', hairColor: '#141010', beard: true, top: 'hoodie', topColor: '#8a6a3a', pants: '#3a3a2a', shoes: '#e8e2d4' };
const G = (spec) => ({ spec, scale: 3.2, z: -3, pose: 'walk' });
const L = [
  [S[0], K.scene({ set: 'stadium', caps: [['THE BIGGEST CONCERT OF 2020'], ['WASN\'T IN A STADIUM', { fg: K.GOLD }]] })],
  [S[1], K.scene({ set: 'game', who: [{ ...G(TRAV) }], caps: [['IT WAS IN A VIDEO GAME 🎮', { fg: K.CYAN }]], cam: [0, 5, 17], tgt: [0, 5.5, -3] })],
  [S[2], K.scene({ set: 'game', who: [{ spec: TRAV, scale: 6, z: -6, pose: 'walk' }, { spec: K.P.kid, x: -1.2, z: 2 }, { spec: K.P.fan, x: 1.2, z: 2, scale: 0.6 }], caps: [['TALLER THAN A SKYSCRAPER'], ], cam: [0, 5, 20], tgt: [0, 8.5, -6] })],
  [S[3], K.calendar({ top: 'APRIL', big: '2020', col: K.BLUE, caps: [['THE WORLD WAS STUCK AT HOME']] })],
  [S[4], K.title({ lines: [['CONCERTS:', '#ffffff'], ['CANCELLED ❌', K.RED, 0.9]] })],
  [S[5], K.scene({ set: 'studio', who: [{ spec: TRAV, face: 'smile' }], caps: [['TRAVIS SCOTT'], ['HAD AN IDEA 💡', { fg: K.GOLD }]] })],
  [S[6], K.prop({ kind: 'controller', bg: '#2a0a5a', caps: [['HE PERFORMED IN FORTNITE', { fg: K.CYAN }]] })],
  [S[7], K.title({ lines: [['ASTRONOMICAL', K.CYAN, 0.9]], bg: '#1a0a3a', sparks: true, sub: 'APRIL 2020' })],
  [S[8], K.scene({ set: 'game', who: [{ spec: TRAV, scale: 5, z: -5, pose: 'walk' }, ...[-2, -1, 0, 1, 2].map((x) => ({ spec: K.P.kid, x, z: 2.5, ry: Math.PI, pose: 'cheer' }))], caps: [['A GIANT TRAVIS STOMPED IN']], cam: [0, 5, 19], tgt: [0, 7.5, -5] })],
  [S[9], K.scene({ set: 'night', who: [{ spec: TRAV, scale: 2.5, pose: 'cheer' }], caps: [['THE SKY TURNED INTO SPACE 🌌', { fg: K.CYAN }]], cam: [0, 3, 14], tgt: [0, 4.5, 0] })],
  [S[10], K.scene({ set: 'night', who: [{ spec: K.P.kid, pose: 'cheer' }, { spec: K.P.fan, pose: 'cheer' }], caps: [['PLAYERS FLEW 🕊']], extra: (s, cs) => ({ update: (t) => cs.forEach((c, i) => c.position.y = 1 + t * 0.8 + i * 0.3) }) })],
  [S[11], K.scene({ set: 'void', bg: '#0a3a6a', who: [{ spec: K.P.kid, pose: 'walk' }], caps: [['THEY SWAM UNDERWATER 🌊']] })],
  [S[12], K.scene({ set: 'game', who: [{ spec: TRAV, scale: 3, pose: 'cheer' }], caps: [['THE MAP CHANGED EVERY SONG']], orbit: 0.4, cam: [0, 4.5, 15], tgt: [0, 5, 0] })],
  [S[13], K.prop({ kind: 'record', bg: '#1a0a3a', caps: [['NEW SONG: "THE SCOTTS"', { fg: K.GOLD }], ['FT. KID RUDI']] })],
  [S[14], K.counter({ to: 12300000, title: 'WATCHING AT ONCE', sub: 'FIRST SHOW ALONE' })],
  [S[15], K.counter({ to: 27700000, title: 'DIFFERENT PEOPLE', sub: 'ACROSS 5 SHOWS', col: K.CYAN })],
  [S[16], K.bars({ title: 'FANS IN ONE PLACE', items: [['BIGGEST STADIUM', 150000, '#7a7a9a'], ['FORTNITE SHOW', 12300000, K.CYAN]] })],
  [S[17], K.scene({ set: 'game', who: [{ spec: TRAV, pose: 'cheer' }], caps: [['GAMES = THE NEW STAGE']] })],
  [S[18], K.scene({ set: 'game', who: [K.P.man, TRAV, K.P.woman], caps: [['OTHER STARS FOLLOWED']] })],
  [S[19], K.scene({ set: 'game', who: [{ spec: TRAV, scale: 3, pose: 'walk' }], caps: [['GAME CONCERTS = THE FUTURE?', { fg: K.CYAN }]], cam: [0, 4.5, 15], tgt: [0, 5, 0] })],
  [S[20], K.scene({ set: 'stadium', crowd: 12, caps: [['OR IS REAL LIFE BETTER?', { fg: K.GOLD }]] })],
  [S[21], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
