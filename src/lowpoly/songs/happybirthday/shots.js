import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const HS = [{ skin: '#f0d0b8', hair: 'bun', hairColor: '#5a3a2a', dress: true, topColor: '#7a5a8a', shoes: '#2a1a1a' }, { skin: '#f0d0b8', hair: 'bun', hairColor: '#3a2a1a', dress: true, topColor: '#5a7a8a', shoes: '#2a1a1a' }];
const MM = { skin: '#f4dcc8', hair: 'long', hairColor: '#f8e8a8', dress: true, topColor: '#f0e0c8', shoes: '#f0e0c8' };
const L = [
  [S[0], K.prop({ kind: 'cake', bg: '#2a1020', caps: [['SINGING HAPPY BIRTHDAY 🎂'], ['IN A MOVIE COST $$$', { fg: K.GOLD, at: 1.8 }]] })],
  [S[1], K.scene({ set: 'room', bg: '#c8b898', who: HS, caps: [['1893 • KENTUCKY'], ['MILDRED & PATTY HILL', { fg: K.GOLD }]] })],
  [S[2], K.title({ lines: [['"GOOD MORNING', K.GOLD], ['TO ALL"', K.GOLD]], sub: 'A SONG FOR CHILDREN' })],
  [S[3], K.title({ lines: [['NEW WORDS:', '#ffffff'], ['"HAPPY BIRTHDAY"', K.PINK]] })],
  [S[4], K.title({ lines: [['A COMPANY CLAIMED', '#ffffff'], ['IT OWNED IT ©', K.RED]] })],
  [S[5], K.prop({ kind: 'money', bg: '#1a1a22', caps: [['PAID EVERY TIME IT WAS USED'], ['FILMS • TV • ADVERTS', { fg: K.GOLD }]] })],
  [S[5] + 4.2, K.counter({ to: 2000000, title: '$ PER YEAR (APPROX.)', col: K.GREEN })],
  [S[6], K.scene({ set: 'party', who: [{ spec: K.P.man, talk: true }, { spec: K.P.woman, talk: true }], caps: [['WHY RESTAURANTS SING'], ['WEIRD BIRTHDAY SONGS 🎉', { fg: K.GOLD }]] })],
  [S[7], K.scene({ set: 'stage', who: [{ spec: MM, talk: true }], caps: [['MARILYN MONROE SANG IT'], ['TO PRESIDENT JOHN F. KENNY', { fg: K.GOLD, at: 1.4 }]] })],
  [S[8], K.title({ lines: [['...STILL "OWNED"', K.RED]] })],
  [S[9], K.prop({ kind: 'gavel', bg: '#1a1410', caps: [['2013: A FILMMAKER SUED ⚖']] })],
  [S[10], K.prop({ kind: 'gavel', bg: '#1a1410', caps: [['2015: CLAIM NOT VALID', { fg: K.GREEN }]] })],
  [S[10] + 3.4, K.prop({ kind: 'cake', bg: '#2a1020', caps: [['HAPPY BIRTHDAY IS FREE 🎉', { fg: K.GOLD }]] })],
  [S[11], K.title({ lines: [['SHOULD OLD SONGS', '#ffffff'], ['BELONG TO EVERYONE?', K.GOLD]] })],
  [S[12], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
