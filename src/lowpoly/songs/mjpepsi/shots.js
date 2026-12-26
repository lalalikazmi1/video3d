import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const MJ = { skin: '#7a4a2e', hair: 'fade', hairColor: '#141010', top: 'jacket', topColor: '#141418', inner: '#f4f4f4', pants: '#141418', shoes: '#141418' };
const L = [
  [S[0], K.prop({ kind: 'fire', bg: '#1a0a06', caps: [['1984: MICHAEL JACKSON\'S'], ['HAIR CAUGHT FIRE 🔥', { fg: '#ff8a3a' }]] })],
  [S[1], K.scene({ set: 'stage', who: [{ spec: MJ, pose: 'cheer' }], caps: [['BIGGEST STAR ON EARTH ⭐']] })],
  [S[2], K.prop({ kind: 'record', bg: '#1a1a22', caps: [['THRILLER', { fg: K.RED }], ['BEST-SELLING ALBUM EVER']] })],
  [S[3], K.prop({ kind: 'can', bg: '#0a1a4a', caps: [['PEPSI PAID MILLIONS 💰'], ['TO "THE JACKSON 6"', { fg: K.GOLD }]] })],
  [S[4], K.calendar({ top: 'JAN 27', big: '1984', col: '#1a3aa8', caps: [['LOS ANGELES • LIVE CROWD']] })],
  [S[5], K.title({ lines: [['THE PLAN', '#ffffff'], ['WAS SIMPLE', K.GOLD]] })],
  [S[6], K.scene({ set: 'stage', who: [{ spec: MJ, pose: 'walk' }], caps: [['WALK DOWN THE STAIRS...'], ['FIREWORKS BEHIND HIM 🎆', { fg: K.GOLD, at: 1.4 }]] })],
  [S[7], K.title({ lines: [['TAKE 4', '#ffffff'], ['TAKE 5', '#9a94a6'], ['TAKE 6...', '#5a5470']] })],
  [S[8], K.title({ lines: [['THE FIREWORKS', '#ffffff'], ['WENT OFF TOO EARLY', K.RED]], shake: 0.2 })],
  [S[9], K.prop({ kind: 'fire', bg: '#1a0a06', caps: [['SPARKS IN HIS HAIR']] })],
  [S[10], K.scene({ set: 'stage', who: [{ spec: MJ, pose: 'cheer' }], caps: [['HE KEPT DANCING...'], ['NOT KNOWING 😨', { fg: K.RED, at: 1.6 }]] })],
  [S[11], K.scene({ set: 'room', bg: '#d8e8f0', who: [{ spec: MJ, face: 'sad' }], caps: [['RUSHED TO HOSPITAL 🏥'], ['BURNS TO HIS SCALP']] })],
  [S[12], K.counter({ to: 1500000, title: 'PEPSI PAID HIM ($)', col: K.GOLD })],
  [S[13], K.title({ lines: [['HE GAVE ALL OF IT', '#ffffff'], ['TO A BURN CENTRE ❤', K.GOLD]] })],
  [S[14], K.title({ lines: [['LATER NAMED', '#ffffff'], ['AFTER HIM', K.GOLD]], sparks: true })],
  [S[15], K.prop({ kind: 'money', bg: '#1a1a22', caps: [['MILLIONS FOR ADVERTS?'], ['FAIR OR NOT? 🤔', { fg: K.GOLD }]] })],
  [S[16], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
