import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const PSY = { skin: '#e8c4a4', hair: 'fade', hairColor: '#141010', top: 'jacket', topColor: '#3a8fd6', inner: '#f4f4f4', pants: '#3a8fd6', shoes: '#141414', shades: 'dark' };
const L = [
  [S[0], K.counter({ to: 2147483647, title: 'YOUTUBE\'S MAX COUNTER', sub: 'A DANCE VIDEO HIT IT', col: K.RED })],
  [S[1], K.scene({ set: 'street', who: [{ spec: PSY, face: 'smile', pose: 'cheer' }], caps: [['JULY 2012 • SOUTH KOREA'], ['PSY: "GANGNAM STYLE"', { fg: K.GOLD }]] })],
  [S[2], K.scene({ set: 'street', caps: [['GANGNAM = RICH AREA OF SEOUL']] })],
  [S[3], K.scene({ set: 'party', who: [{ spec: PSY, face: 'smile' }], caps: [['MAKING FUN OF SHOW-OFFS 😎']] })],
  [S[4], K.title({ lines: [['THEN CAME', '#ffffff'], ['THE DANCE', K.GOLD, 0.9]] })],
  [S[5], K.scene({ set: 'void', bg: '#3a8fd6', who: [{ spec: PSY, pose: 'walk', face: 'smile' }], caps: [['RIDE AN INVISIBLE HORSE 🐎']] })],
  [S[6], K.scene({ set: 'void', bg: '#ff8a3a', who: [{ spec: PSY, pose: 'cheer', face: 'smile' }], caps: [['...AND BOUNCE!', { fg: K.INK, bg: K.GOLD }]], shake: 0.1 })],
  [S[7], K.scene({ set: 'stadium', crowd: 18, caps: [['EVERYONE WAS DOING IT']] })],
  [S[8], K.scene({ set: 'party', who: [{ spec: K.P.man, pose: 'cheer' }, { spec: K.P.woman, pose: 'cheer' }, { spec: K.P.kid, pose: 'cheer' }], caps: [['SCHOOLS • WEDDINGS • LEADERS']] })],
  [S[9], K.quote({ lines: ['"A force for', 'world peace"'], who: '— BAN KI-MOO, UNITED NATIONS' })],
  [S[10], K.counter({ to: 1000000000, title: 'FIRST VIDEO EVER', sub: 'DECEMBER 2012' })],
  [S[11], K.title({ lines: [['BUT IT', '#ffffff'], ['DIDN\'T STOP', K.GOLD]] })],
  [S[12], K.title({ lines: [['YOUTUBE\'S COUNTER', '#ffffff'], ['HAD A LIMIT', K.RED]] })],
  [S[13], K.counter({ to: 2147483647, title: 'THE LIMIT', col: K.RED })],
  [S[14], K.title({ lines: [['GANGNAM STYLE', '#ffffff'], ['HIT IT 💥', K.RED, 0.9]], shake: 0.2 })],
  [S[15], K.prop({ kind: 'laptop', bg: '#141018', caps: [['YOUTUBE UPGRADED', { fg: K.CYAN }], ['ITS WHOLE SYSTEM']] })],
  [S[16], K.scene({ set: 'stadium', who: [{ spec: PSY, pose: 'cheer' }], caps: [['ONE DANCE BROKE YOUTUBE']] })],
  [S[17], K.scene({ set: 'void', bg: '#3a8fd6', who: [{ spec: PSY, pose: 'walk' }], caps: [['MOST ICONIC DANCE EVER?', { fg: K.GOLD }]] })],
  [S[18], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
