import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const JB = { skin: '#f0d0b8', hair: 'fade', hairColor: '#8a5a2a', top: 'hoodie', topColor: '#7a2a8a', pants: '#3b4a7a', shoes: '#e8e2d4', height: 0.7 };
const SB = { skin: '#e8c4a4', hair: 'fade', hairColor: '#4a3a2a', beard: true, top: 'jacket', topColor: '#2a2a34', inner: '#e8e8ea', pants: '#2a2a34', shoes: '#141414' };
const USH = { skin: '#6a4028', hair: 'fade', hairColor: '#141010', top: 'jacket', topColor: '#e8e2d4', inner: '#141418', pants: '#141418', shoes: '#e8e2d4' };
const JT = { skin: '#e8c4a4', hair: 'fade', hairColor: '#a07a4a', beard: true, top: 'jacket', topColor: '#3a3a44', inner: '#e8e8ea', pants: '#2a2a34', shoes: '#141414' };
const L = [
  [S[0], K.prop({ kind: 'laptop', bg: '#141018', caps: [['DISCOVERED BECAUSE OF'], ['A WRONG CLICK 🖱', { fg: K.GOLD, at: 1.6 }]] })],
  [S[1], K.scene({ set: 'snow', who: [{ spec: JB, face: 'smile' }], caps: [['2007 • SMALL TOWN, CANADA'], ['JUSTIN, AGE 12', { fg: K.GOLD }]] })],
  [S[2], K.scene({ set: 'stage', who: [{ spec: JB, talk: true }], caps: [['LOCAL SINGING CONTEST 🎤']] })],
  [S[3], K.title({ lines: [['RESULT:', '#ffffff'], ['2ND PLACE 🥈', '#c8c8d8']] })],
  [S[4], K.phone({ head: 'YOUTUBE', body: 'JUSTIN SINGING', caps: [['MUM UPLOADED HIS VIDEOS']] })],
  [S[5], K.phone({ head: 'YOUTUBE', body: 'JUSTIN SINGING', views: 1000000, caps: [['STRANGERS STARTED WATCHING']] })],
  [S[6], K.scene({ set: 'room', who: [{ spec: SB }], caps: [['2008 • SCOOTER BRAUN']] })],
  [S[6] + 3.4, K.prop({ kind: 'laptop', bg: '#141018', caps: [['CLICKED JUSTIN\'S VIDEO'], ['BY MISTAKE 😳', { fg: K.GOLD }]] })],
  [S[7], K.scene({ set: 'street', who: [SB, JB], caps: [['FLEW THEM TO ATLANTA ✈']] })],
  [S[8], K.title({ lines: [['TWO SUPERSTARS', '#ffffff'], ['WANTED HIM', K.GOLD]] })],
  [S[9], K.vs({ a: USH, b: JT, la: 'USHER', lb: 'J. TIMBERLAND', ca: '#2a2a3a', cb: '#3a5a8a' })],
  [S[10], K.scene({ set: 'studio', who: [{ spec: USH, face: 'smile' }, { spec: JB, face: 'smile' }], caps: [['USHER WON 🏆']] })],
  [S[11], K.prop({ kind: 'record', bg: '#2a1030', caps: [['2010: "BABY"', { fg: K.GOLD }]] })],
  [S[12], K.phone({ head: '▶ BABY', views: 2000000000, caps: [['ONE OF THE MOST VIEWED']] })],
  [S[13], K.title({ lines: [['...AND ONE OF THE', '#ffffff'], ['MOST DISLIKED 👎', K.RED]] })],
  [S[14], K.scene({ set: 'stadium', crowd: 18, who: [{ spec: { ...JB, height: 1 }, pose: 'cheer' }], caps: [['A KID ON A PHONE → SUPERSTAR']] })],
  [S[15], K.title({ lines: [['FAMOUS WITHOUT', '#ffffff'], ['YOUTUBE?', K.GOLD]] })],
  [S[16], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
