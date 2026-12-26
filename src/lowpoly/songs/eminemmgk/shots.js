import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const EM = { skin: '#e8c4a4', hair: 'fade', hairColor: '#d8c8a8', top: 'hoodie', topColor: '#2a2a30', pants: '#3a3a4a', shoes: '#e8e2d4' };
const MGK = { skin: '#f0d0b8', hair: 'fade', hairColor: '#e8d8a8', top: 'jacket', topColor: '#141418', inner: '#c8282a', pants: '#141418', shoes: '#141418' };
const L = [
  [S[0], K.phone({ head: '1 TWEET', body: '🐦', caps: [['ONE TWEET'], ['WAITED 6 YEARS TO EXPLODE', { fg: K.RED, at: 1.6 }]] })],
  [S[1], K.phone({ head: '2012', body: 'MGK TWEET', caps: [['ABOUT EMINEM\'S DAUGHTER']] })],
  [S[2], K.title({ lines: [['SHE WAS 16', K.RED, 0.8]] })],
  [S[4], K.scene({ set: 'studio', who: [{ spec: EM, face: 'neutral' }], caps: [['EMINEM SAID NOTHING 🤐'], ['(DISCOVERED BY DR. DREE)', { fg: K.GOLD, at: 1.8 }]] })],
  [S[6], K.prop({ kind: 'record', bg: '#1a1a22', caps: [['2018: SURPRISE ALBUM', { fg: K.GOLD }]] })],
  [S[7], K.vs({ a: EM, b: MGK, la: 'EMINEM', lb: 'MGK', ca: '#5a5a6a', cb: '#c8282a' })],
  [S[8], K.scene({ set: 'studio', who: [{ spec: MGK, face: 'angry', talk: true }], caps: [['3 DAYS LATER: "RAP DEVIL"', { fg: K.RED }]] })],
  [S[10], K.title({ lines: [['WOULD EMINEM', '#ffffff'], ['RESPOND?', K.GOLD]] })],
  [S[11], K.calendar({ top: '11 DAYS LATER', big: '💥', col: K.RED })],
  [S[12], K.title({ lines: [['"KILLSHOT"', K.RED, 0.9]], shake: 0.25 })],
  [S[13], K.counter({ to: 38000000, title: 'VIEWS IN 24 HOURS', sub: 'HIP-HOP YOUTUBE RECORD', col: K.RED })],
  [S[14], K.scene({ set: 'stage', who: [{ spec: { ...MGK, topColor: '#ff5ab8' }, pose: 'cheer' }], caps: [['MGK MOVED TO ROCK 🎸']] })],
  [S[15], K.scene({ set: 'void', who: [{ spec: MGK, face: 'sad' }], caps: [['"NEVER RECOVERED" — FANS']] })],
  [S[16], K.vs({ a: EM, b: MGK, la: 'EMINEM', lb: 'MGK', ca: '#5a5a6a', cb: '#c8282a', caps: ['WHO WON?'] })],
  [S[17], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
