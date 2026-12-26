import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const L = [
  [S[0], K.counter({ to: 15000000000, title: 'MOST-WATCHED VIDEO EVER', sub: 'NOT A POP STAR...', col: K.GOLD })],
  [S[1], K.prop({ kind: 'shark', bg: '#3a8fd6', caps: [['...A FAMILY OF SHARKS 🦈', { fg: K.INK, bg: K.GOLD }]] })],
  [S[2], K.scene({ set: 'night', who: [K.P.kid, K.P.fan, K.P.woman], caps: [['STARTED AS A CAMPFIRE SONG 🔥']] })],
  [S[3], K.title({ lines: [['WHO WROTE IT?', '#ffffff'], ['NOBODY KNOWS 🤷', K.GOLD]] })],
  [S[4], K.title({ lines: [['2016', K.GOLD], ['PINKFONG', '#ff6ab8'], ['(KOREAN KIDS\' COMPANY)', '#9a94a6', 0.4]], bg: '#2a1030' })],
  [S[5], K.scene({ set: 'void', bg: '#ff8ac8', who: [{ spec: K.P.kid, pose: 'cheer', face: 'smile' }, { spec: { ...K.P.kid, topColor: '#ffd84a' }, pose: 'cheer', face: 'smile' }], caps: [['BRIGHT COLOURS • HAND DANCE']] })],
  [S[6], K.phone({ head: '▶ BABY SHARK', body: 'x1', caps: [['KIDS WATCHED IT']] })],
  [S[7], K.phone({ head: '▶ BABY SHARK', body: 'x10', tiles: 6, caps: [['AGAIN']] })],
  [S[8], K.phone({ head: '▶ BABY SHARK', body: 'x1,000', tiles: 12, caps: [['AND AGAIN. AND AGAIN.', { fg: K.GOLD }]] })],
  [S[9], K.chart({ entry: 'BABY SHARK 🦈', rank: 5, from: 6, sub: 'ENTERED THE HOT 100 (2019)' })],
  [S[10], K.bars({ title: 'MOST-VIEWED (NOV 2020)', items: [['DESPACITO', 7, '#7a7a9a'], ['BABY SHARK', 7.1, K.GOLD]], sub: 'BY LUIS FONSI & DADDY DONKEY' })],
  [S[11], K.counter({ to: 10000000000, title: 'FIRST VIDEO EVER', sub: '2022' })],
  [S[12], K.bars({ title: 'VIEWS vs PEOPLE ON EARTH', items: [['PEOPLE', 8, '#7a7a9a'], ['VIEWS', 10, K.GOLD]], sub: 'BILLIONS' })],
  [S[13], K.scene({ set: 'room', who: [{ spec: K.P.man, face: 'sad' }, { spec: K.P.woman, face: 'sad' }], caps: [['PARENTS KNOW EVERY WORD 😩']] })],
  [S[14], K.prop({ kind: 'shark', bg: '#2a1030', caps: [['MASTERPIECE? 🏆', { fg: K.GOLD }], ['OR MOST ANNOYING? 😵', { at: 1.6 }]] })],
  [S[15], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
