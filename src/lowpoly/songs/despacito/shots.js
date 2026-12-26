import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const FON = { skin: '#c89070', hair: 'fade', hairColor: '#2a1a0a', beard: true, top: 'jacket', topColor: '#e8e2d4', inner: '#3a8fd6', pants: '#2a2a30', shoes: '#e8e2d4' };
const DY = { skin: '#a8724a', hair: 'fade', hairColor: '#1a120c', beard: true, top: 'jacket', topColor: '#141418', inner: '#e0b13a', pants: '#141418', shoes: '#141418' };
const JB = { skin: '#e8c4a4', hair: 'fade', hairColor: '#c8a060', top: 'hoodie', topColor: '#e8e2d4', pants: '#3a3a4a', shoes: '#e8e2d4' };
const L = [
  [S[0], K.counter({ to: 3000000000, title: 'MOST-WATCHED VIDEO', sub: 'IN A LANGUAGE MOST COULDN\'T SPEAK', col: K.GOLD })],
  [S[1], K.scene({ set: 'street', who: [{ spec: FON, face: 'smile' }, { spec: DY, face: 'smile' }], caps: [['JAN 2017 • PUERTO RICO'], ['LUIS FONSI + DADDY YANKEE', { fg: K.GOLD }]] })],
  [S[2], K.title({ lines: [['"DESPACITO"', K.GOLD, 0.9]], sparks: true })],
  [S[3], K.title({ lines: [['= "SLOWLY"', '#ffffff', 0.8]], bg: '#1a2a3a' })],
  [S[4], K.scene({ set: 'party', crowd: 12, who: [{ spec: FON, pose: 'cheer' }], caps: [['HUGE IN LATIN AMERICA']] })],
  [S[5], K.scene({ set: 'party', who: [{ spec: JB, face: 'shocked' }], caps: [['JUSTIN BEAVER HEARD IT', { fg: K.GOLD }], ['IN A CLUB IN COLOMBIA']] })],
  [S[6], K.scene({ set: 'studio', who: [{ spec: JB, talk: true, face: 'smile' }], caps: [['THE REMIX 🎤'], ['SINGING IN SPANISH', { fg: K.GOLD }]] })],
  [S[7], K.chart({ entry: 'DESPACITO (REMIX)', rank: 1, sub: '16 WEEKS AT #1' })],
  [S[8], K.phone({ head: '▶ DESPACITO', body: 'VIDEO', views: 3000000000, caps: [['THE VIDEO KEPT CLIMBING']] })],
  [S[9], K.title({ lines: [['1 BILLION', K.GOLD, 0.9]] })],
  [S[10], K.title({ lines: [['2 BILLION', K.GOLD, 0.9]], shake: 0.06 })],
  [S[11], K.title({ lines: [['FIRST EVER', '#ffffff'], ['3 BILLION', K.GOLD, 0.9]], sparks: true })],
  [S[12], K.scene({ set: 'stadium', crowd: 12, who: [{ spec: FON, pose: 'cheer' }, { spec: DY, pose: 'cheer' }], caps: [['MOST-WATCHED ON THE PLANET 🌍']] })],
  [S[13], K.title({ lines: [['BIGGEST SONG', '#ffffff'], ['OF ALL TIME?', K.GOLD]] })],
  [S[14], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
