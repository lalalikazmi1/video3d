import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const ELSA = { skin: '#f4dcc8', hair: 'long', hairColor: '#f0ecdc', dress: true, topColor: '#8ad0f4', shoes: '#c8e8f8' };
const ELSAV = { ...ELSA, topColor: '#2a3a5a', hairColor: '#d8d8e8' };
const SW = [{ skin: '#f0d0b8', hair: 'long', hairColor: '#3a2a1a', dress: true, topColor: '#c8b8d8', shoes: '#c8b8d8' }, { skin: '#f0d0b8', hair: 'fade', hairColor: '#3a2a1a', beard: true, top: 'jacket', topColor: '#3a3a44', inner: '#e8e8ea', pants: '#2a2a34', shoes: '#141414' }];
const L = [
  [S[0], K.scene({ set: 'snow', bg: '#2a3a5a', who: [{ spec: ELSAV, face: 'angry' }], caps: [['ELSA WAS MEANT TO BE', { fg: '#ffffff' }], ['THE VILLAIN 😈', { fg: K.RED }]] })],
  [S[1], K.title({ lines: [['ONE SONG', '#ffffff'], ['CHANGED THAT', K.CYAN]], bg: '#0a1a2a' })],
  [S[2], K.scene({ set: 'snow', bg: '#1a2a3a', who: [{ spec: ELSAV, face: 'angry' }], caps: [['EARLY FROZEN: ELSA = EVIL'], ['A SCARY SNOW QUEEN ❄', { fg: K.CYAN }]] })],
  [S[3], K.scene({ set: 'studio', who: SW.map((x) => ({ spec: x, face: 'smile' })), caps: [['THE SONGWRITERS'], ['KRISTEN ANDERSON-LOPEZ', { fg: K.GOLD, at: 1.4 }], ['& ROBERT LOPEZ', { fg: K.GOLD, at: 2.0 }]] })],
  [S[4], K.prop({ kind: 'piano', bg: '#1a1a2a', caps: [['A SONG FOR ELSA 🎹']] })],
  [S[5], K.scene({ set: 'snow', who: [{ spec: ELSA, face: 'sad' }], caps: [['SHE STOPS HIDING WHO SHE IS']] })],
  [S[6], K.title({ lines: [['"LET IT GO"', K.CYAN]], bg: '#0a1a2a', sparks: true })],
  [S[7], K.scene({ set: 'studio', who: SW.map((x) => ({ spec: x, face: 'shocked' })), caps: [['THE FILMMAKERS REALISED...']] })],
  [S[8], K.scene({ set: 'snow', who: [{ spec: ELSA, face: 'sad' }], caps: [['SHE WASN\'T EVIL. SHE WAS SCARED.', { fg: K.CYAN }]] })],
  [S[9], K.title({ lines: [['THEY REWROTE', '#ffffff'], ['THE STORY ✏', K.GOLD]] })],
  [S[10], K.scene({ set: 'snow', who: [{ spec: ELSA, face: 'smile', pose: 'cheer' }], caps: [['ELSA BECAME A HERO 💙', { fg: K.CYAN }]] })],
  [S[11], K.scene({ set: 'stage', who: [{ spec: SW[0], talk: true }], caps: [['SUNG BY IDINA PRETZEL', { fg: K.GOLD }]] })],
  [S[12], K.prop({ kind: 'oscar', bg: '#1a140a', caps: [['OSCAR: BEST ORIGINAL SONG 🏆']] })],
  [S[12] + 2.6, K.scene({ set: 'room', who: [{ spec: K.P.kid, talk: true }, { spec: { ...K.P.kid, topColor: '#8ad0f4' }, talk: true }], caps: [['EVERY KID KNEW IT BY HEART']] })],
  [S[13], K.scene({ set: 'snow', who: [{ spec: ELSA, pose: 'cheer' }], caps: [['VILLAIN → MOST FAMOUS QUEEN 👑']] })],
  [S[14], K.title({ lines: [['BEST DISNEY', '#ffffff'], ['SONG EVER?', K.CYAN]], bg: '#0a1a2a' })],
  [S[15], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
