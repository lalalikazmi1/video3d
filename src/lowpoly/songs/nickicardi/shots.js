import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const NM = { skin: '#8a5a3a', hair: 'long', hairColor: '#ff5ab8', dress: true, topColor: '#ff5ab8', shoes: '#ff5ab8' };
const CB = { skin: '#a8724a', hair: 'long', hairColor: '#e0b13a', dress: true, topColor: '#e8e2d4', shoes: '#e02a5a' };
const L = [
  [S[0], K.vs({ a: NM, b: CB, la: 'NICKI', lb: 'CARDI', ca: '#c83a8a', cb: '#c8902a', caps: ['NOT A DISS TRACK...'] })],
  [S[1], K.prop({ kind: 'shoe', bg: '#1a0a20', caps: [['IT WAS A SHOE 👠', { fg: K.PINK }]] })],
  [S[2], K.scene({ set: 'stage', who: [{ spec: NM, pose: 'cheer' }], caps: [['NICKI: QUEEN OF RAP 👑'], ['(SIGNED BY LIL PAYNE)', { fg: K.GOLD, at: 2.0 }]] })],
  [S[3], K.chart({ entry: '"BODAK YELLOW" — CARDI B', rank: 1, sub: '2017' })],
  [S[4], K.vs({ a: NM, b: CB, la: 'NICKI', lb: 'CARDI', ca: '#c83a8a', cb: '#c8902a', caps: ['FANS PITTED THEM AGAINST EACH OTHER'] })],
  [S[5], K.title({ lines: [['RUMOURS', '#ffffff'], ['SHADY COMMENTS', '#ff8a8a'], ['SNEAKY LYRICS', K.PINK]] })],
  [S[6], K.scene({ set: 'party', who: [NM, CB], caps: [['SEPT 2018 • FASHION WEEK PARTY']] })],
  [S[7], K.quote({ lines: ['"She talked about', 'my parenting"'], who: '— CARDI\'S CLAIM • NICKI DENIED IT' })],
  [S[9], K.scene({ set: 'party', who: [{ spec: NM, face: 'shocked' }, { spec: CB, face: 'angry', pose: 'walk' }], caps: [['CARDI THREW HER SHOE 👠', { fg: K.PINK }]], shake: 0.12 })],
  [S[10], K.prop({ kind: 'shoe', bg: '#1a0a20', caps: [['IT DIDN\'T EVEN HIT HER'], ['THE PHOTOS WENT GLOBAL 📸', { fg: K.GOLD }]] })],
  [S[11], K.scene({ set: 'street', who: [{ spec: CB, face: 'angry' }], caps: [['A BUMP ON HER HEAD + ONE SHOE']] })],
  [S[12], K.phone({ head: 'STILL FEUDING', body: '👀', tiles: 6, caps: [['YEARS LATER...']] })],
  [S[13], K.vs({ a: NM, b: CB, la: 'NICKI', lb: 'CARDI', ca: '#c83a8a', cb: '#c8902a', caps: ['WHO IS THE REAL QUEEN?'] })],
  [S[14], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
