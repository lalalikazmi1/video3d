import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const RICK = { skin: '#e8c0a0', hair: 'fade', hairColor: '#b8743a', top: 'jacket', topColor: '#3a3a40', inner: '#e8e2d4', pants: '#2a2a30', shoes: '#141414' };
const L = [
  [S[0], K.scene({ set: 'void', bg: '#141018', who: [{ spec: RICK, face: 'smile', pose: 'cheer' }], caps: [['YOU\'VE BEEN TRICKED BY HIM'], ['...DO YOU KNOW HIS NAME?', { fg: K.GOLD, at: 2.0 }]] })],
  [S[1], K.prop({ kind: 'record', bg: '#2a1a3a', caps: [['1987'], ['"NEVER GONNA GIVE YOU UP"', { fg: K.GOLD }]] })],
  [S[2], K.counter({ to: 25, title: '#1 IN COUNTRIES', sub: 'MORE THAN 20', suffix: '' })],
  [S[3], K.scene({ set: 'stage', who: [{ spec: RICK, face: 'smile', pose: 'cheer' }], caps: [['RICK ASHLEY', { fg: K.GOLD }]] })],
  [S[4], K.calendar({ top: 'THE 80s', big: 'END', col: '#5a5a7a', caps: [['THE SONG FADED AWAY']] })],
  [S[5], K.phone({ head: 'FORUM • 2007', body: 'CLICK HERE!!', caps: [['FAKE LINKS 🔗']] })],
  [S[6], K.phone({ head: 'YOU CLICKED...', body: '♪ RICK ♪', caps: [['...AND GOT THIS 😂', { fg: K.GOLD }]] })],
  [S[7], K.title({ lines: [['"RICKROLLING"', K.GOLD, 0.9]], sparks: true })],
  [S[8], K.phone({ head: 'SHARED', tiles: 12, caps: [['IT SPREAD EVERYWHERE']] })],
  [S[9], K.prop({ kind: 'tv', bg: '#141018', caps: [['2008: YOUTUBE RICKROLLED', { fg: K.RED }], ['ITS OWN HOMEPAGE']] })],
  [S[10], K.scene({ set: 'street', who: [{ spec: RICK, pose: 'cheer', face: 'smile' }], crowd: 12, caps: [['RICK ROLLED A LIVE PARADE 🎈', { fg: K.GOLD }]] })],
  [S[11], K.counter({ to: 1000000000, title: 'YOUTUBE VIEWS', sub: '2021' })],
  [S[12], K.title({ lines: [['1987 SONG', '#ffffff'], ['= INTERNET\'S', '#9a94a6'], ['LONGEST JOKE', K.GOLD]] })],
  [S[13], K.scene({ set: 'void', bg: '#141018', who: [{ spec: RICK, face: 'smile' }], caps: [['STILL FUNNY? 😂', { fg: K.GOLD }], ['OR TIME TO LET IT GO?', { at: 1.6 }]] })],
  [S[14], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
