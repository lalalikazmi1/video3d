import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const JA = { skin: '#7a4a2e', hair: 'fade', hairColor: '#141010', top: 'tee', topColor: '#f4f4f4', pants: '#3a3a4a', shoes: '#e8e2d4', chain: '#e0b13a' };
const FIFTY = { skin: '#5e3a24', hair: 'fade', hairColor: '#141010', top: 'hoodie', topColor: '#2a2a30', pants: '#3b4a7a', shoes: '#e8e2d4' };
const L = [
  [S[0], K.scene({ set: 'stage', who: [{ spec: JA, pose: 'cheer' }], caps: [['2002: JA RULE ON TOP 👑', { fg: K.GOLD }]] })],
  [S[1], K.scene({ set: 'void', who: [{ spec: JA, face: 'sad' }], caps: [['3 YEARS LATER: NO HITS']] })],
  [S[2], K.chart({ entry: 'JA RULE FT. ASHANTI', rank: 1, sub: 'NUMBER ONES WITH J.LO & ASHANTI' })],
  [S[2] + 4.5, K.vs({ a: FIFTY, b: JA, la: '50 CENT', lb: 'JA RULE', ca: '#2a2a3a', cb: '#c8282a' })],
  [S[3], K.scene({ set: 'street', who: [FIFTY, JA], caps: [['THE FEUD STARTED IN NEW YORK']] })],
  [S[4], K.prop({ kind: 'record', bg: '#1a1a22', caps: [['2003: 50\'S DEBUT ALBUM', { fg: K.GOLD }]] })],
  [S[5], K.title({ lines: [['ONE OF THE BEST-SELLING', '#ffffff'], ['RAP ALBUMS EVER', K.GOLD]] })],
  [S[5] + 3.4, K.scene({ set: 'stage', who: [{ spec: FIFTY, talk: true, face: 'smile' }], caps: [['HE MOCKED JA RULE 😂']] })],
  [S[6], K.title({ lines: [['HIS SINGING', '#ffffff'], ['HIS STYLE', '#ffffff'], ['HIS TOUGHNESS', K.RED]] })],
  [S[7], K.scene({ set: 'stadium', crowd: 12, caps: [['FANS TURNED ON JA']] })],
  [S[8], K.title({ lines: [['BEING LAUGHED AT', '#ffffff'], ['> ANY DISS TRACK', K.RED]] })],
  [S[9], K.title({ lines: [['JA\'S NEXT ALBUMS', '#ffffff'], ['SOLD FAR LESS 📉', K.RED]] })],
  [S[10], K.scene({ set: 'street', bg: '#7ab8e8', who: [{ spec: JA, face: 'shocked' }], caps: [['FYRE FESTIVAL 🔥⛺'], ['(DISASTER)', { fg: K.RED }]] })],
  [S[11], K.phone({ head: '50 CENT', body: '😂😂😂', caps: [['50 STILL LAUGHING ONLINE'], ['AKA CURTIS JACKMAN', { fg: K.GOLD, at: 2.2 }]] })],
  [S[12], K.vs({ a: FIFTY, b: JA, la: '50 CENT', lb: 'JA RULE', ca: '#2a2a3a', cb: '#c8282a', caps: ['CAN ONE RAPPER END ANOTHER?'] })],
  [S[13], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
