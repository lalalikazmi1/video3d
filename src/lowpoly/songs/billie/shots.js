import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const BE = { skin: '#f0d0b8', hair: 'long', hairColor: '#3ad06a', top: 'hoodie', topColor: '#3a3a44', pants: '#3a3a44', shoes: '#e8e2d4' };
const FIN = { skin: '#f0d0b8', hair: 'fade', hairColor: '#3a2a1a', top: 'tee', topColor: '#c8a060', pants: '#2a2a34', shoes: '#e8e2d4' };
const L = [
  [S[0], K.prop({ kind: 'grammy', n: 4, scale: 0.55, caps: [['EVERY MAJOR GRAMMY 🏆'], ['MADE IN A BEDROOM', { fg: K.GOLD, at: 1.8 }]] })],
  [S[1], K.scene({ set: 'street', who: [{ spec: BE }], caps: [['BILLIE EILISH • LOS ANGELES']] })],
  [S[2], K.scene({ set: 'room', bg: '#c8b8a8', who: [BE, FIN], caps: [['A SMALL HOUSE 🏠']] })],
  [S[3], K.scene({ set: 'room', bg: '#c8b8a8', who: [{ spec: BE, face: 'smile' }, { spec: FIN, face: 'smile' }], caps: [['HOMESCHOOLED WITH HER BROTHER'], ['PHINEAS AND FERB', { fg: K.GOLD, at: 1.6 }]] })],
  [S[4], K.scene({ set: 'room', bg: '#8a7a9a', who: [{ spec: FIN, face: 'smile' }, { spec: BE, talk: true }], caps: [['HE PRODUCED • SHE SANG']] })],
  [S[4] + 3.2, K.scene({ set: 'room', bg: '#6a5a7a', who: [{ spec: BE, talk: true }], caps: [['IN HIS TINY BEDROOM 🛏']] })],
  [S[5], K.prop({ kind: 'laptop', bg: '#2a2a3a', caps: [['NO STUDIO.'], ['LAPTOP • MIC • BED', { fg: K.GOLD }]] })],
  [S[6], K.phone({ head: '2015', body: '"OCEAN EYES"', views: 10000000, caps: [['UPLOADED ONLINE']] })],
  [S[8], K.prop({ kind: 'record', bg: '#1a2a1a', caps: [['2019: DEBUT ALBUM'], ['ALL MADE IN THAT BEDROOM', { fg: K.GOLD }]] })],
  [S[10], K.chart({ entry: '"BAD GUY" — BILLIE EILISH', rank: 1 })],
  [S[11], K.scene({ set: 'stage', who: [{ spec: BE, face: 'shocked' }], caps: [['2020 GRAMMYS']] })],
  [S[11] + 2.6, K.title({ lines: [['ALBUM ✓', K.GOLD], ['RECORD ✓', K.GOLD], ['SONG ✓', K.GOLD], ['BEST NEW ARTIST ✓', K.GOLD]] })],
  [S[12], K.prop({ kind: 'grammy', n: 4, scale: 0.55, caps: [['ALL FOUR • AGE 18', { fg: K.GOLD }]] })],
  [S[13], K.title({ lines: [['FIRST TIME IN', '#ffffff'], ['ALMOST 40 YEARS', K.GOLD]], sparks: true })],
  [S[14], K.title({ lines: [['DO YOU EVEN NEED', '#ffffff'], ['A REAL STUDIO?', K.GOLD]] })],
  [S[15], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
