import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const EM = { skin: '#e8c4a4', hair: 'fade', hairColor: '#d8c8a8', top: 'hoodie', topColor: '#2a2a30', pants: '#3a3a4a', shoes: '#e8e2d4' };
const L = [
  [S[0], K.counter({ to: 97, title: 'WORDS IN 15 SECONDS', sub: 'TRY IT 👀', col: K.RED })],
  [S[1], K.scene({ set: 'studio', who: [{ spec: EM, talk: true }], caps: [['EMINEM DID IT... IN A SONG']] })],
  [S[2], K.prop({ kind: 'record', bg: '#1a1a22', caps: [['2013: "RAP GOD"', { fg: K.GOLD }]] })],
  [S[3], K.title({ lines: [['6+ MINUTES', '#ffffff'], ['1,500+ WORDS', K.GOLD]] })],
  [S[4], K.scene({ set: 'stage', who: [{ spec: EM, talk: true, face: 'angry' }], caps: [['"THE BEST RAPPER ALIVE"']] })],
  [S[5], K.title({ lines: [['BUT ONE PART', '#ffffff'], ['MADE EVERYONE STOP', K.RED]] })],
  [S[6], K.scene({ set: 'studio', who: [{ spec: EM, talk: true }], caps: [['4 MINUTES IN... FASTER']], shake: 0.05 })],
  [S[6] + 3.3, K.counter({ to: 97, title: 'WORDS', sub: 'IN ~15 SECONDS', col: K.RED })],
  [S[7], K.title({ lines: [['6+ WORDS', K.RED, 0.9], ['EVERY SECOND', '#ffffff']], shake: 0.15 })],
  [S[8], K.scene({ set: 'room', who: [{ spec: K.P.kid, talk: true }, { spec: K.P.fan, talk: true }], caps: [['PEOPLE TRIED TO RAP ALONG']] })],
  [S[9], K.scene({ set: 'room', who: [{ spec: K.P.kid, face: 'shocked' }, { spec: K.P.fan, face: 'sad' }], caps: [['ALMOST NOBODY COULD 😵']] })],
  [S[10], K.title({ lines: [['GUINNESS RECORD 🏆', K.GOLD], ['MOST WORDS IN', '#ffffff'], ['A HIT SINGLE', '#ffffff']] })],
  [S[11], K.scene({ set: 'stage', who: [{ spec: EM, pose: 'cheer' }], caps: [['SLIM SHABBY DID IT AGAIN', { fg: K.GOLD }]] })],
  [S[12], K.phone({ head: 'RAP GOD CHALLENGE', tiles: 9, caps: [['KIDS STILL TRY... AND FAIL']] })],
  [S[13], K.title({ lines: [['GREATEST RAPPER', '#ffffff'], ['OF ALL TIME?', K.GOLD]] })],
  [S[14], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
