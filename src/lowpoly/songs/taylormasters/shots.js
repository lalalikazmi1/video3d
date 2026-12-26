import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const TS = { skin: '#f0d0b8', hair: 'long', hairColor: '#e8c878', dress: true, topColor: '#c8282a', shoes: '#c8282a' };
const SB = { skin: '#e8c4a4', hair: 'fade', hairColor: '#4a3a2a', beard: true, top: 'jacket', topColor: '#2a2a34', inner: '#e8e8ea', pants: '#2a2a34', shoes: '#141414' };
const L = [
  [S[0], K.scene({ set: 'studio', who: [{ spec: TS, face: 'sad' }], caps: [['SHE LOST HER OWN SONGS'], ['SO SHE RECORDED THEM AGAIN', { fg: K.GOLD, at: 2.0 }]] })],
  [S[1], K.scene({ set: 'room', who: [{ spec: { ...TS, height: 0.8 }, face: 'smile' }], caps: [['TEEN TAYLOR SIGNS WITH BIG MACHINE']] })],
  [S[2], K.prop({ kind: 'record', n: 3, scale: 0.6, bg: '#1a1a22', caps: [['THE LABEL OWNED HER'], ['FIRST 6 ALBUMS', { fg: K.RED }]] })],
  [S[3], K.calendar({ top: '2019', big: 'SOLD', col: K.RED })],
  [S[4], K.scene({ set: 'room', bg: '#4a4a5a', who: [{ spec: SB, face: 'smile' }], caps: [['NEW OWNER: SCOOTER BRAUN'], ['(MANAGER OF JUSTIN BEAVER)', { fg: K.GOLD, at: 1.8 }]] })],
  [S[5], K.quote({ lines: ['"Never given a fair', 'chance to buy it"'], who: '— TAYLOR\'S CLAIM' })],
  [S[6], K.scene({ set: 'studio', who: [{ spec: TS, face: 'angry', talk: true }], caps: [['THE PLAN: RE-RECORD 🎙']] })],
  [S[7], K.title({ lines: [['NEW VERSIONS', '#ffffff'], ['SAME SONGS', '#9a94a6'], ['OWNED BY HER', K.GOLD]] })],
  [S[8], K.title({ lines: [['"TAYLOR\'S', K.GOLD], ['VERSION"', K.GOLD]], sparks: true })],
  [S[9], K.scene({ set: 'stadium', crowd: 18, who: [{ spec: TS, pose: 'cheer' }], caps: [['FANS SWITCHED BY THE MILLIONS']] })],
  [S[10], K.prop({ kind: 'money', bg: '#1a1a22', caps: [['BRAUN SOLD THE OLD MASTERS']] })],
  [S[11], K.calendar({ top: '2025', big: '✓', col: '#2a8a3a', caps: [['TAYLOR BOUGHT THEM BACK']] })],
  [S[12], K.scene({ set: 'stage', who: [{ spec: TS, pose: 'cheer', face: 'smile' }], caps: [['SHE OWNS ALL OF THEM NOW 👑', { fg: K.GOLD }]] })],
  [S[13], K.title({ lines: [['SHOULD ARTISTS', '#ffffff'], ['OWN THEIR MUSIC?', K.GOLD]] })],
  [S[14], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
