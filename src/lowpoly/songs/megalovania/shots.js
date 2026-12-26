import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const SANS = { skin: '#f4f4f4', hair: 'fade', hairColor: '#f4f4f4', top: 'hoodie', topColor: '#3a5ac8', pants: '#141418', shoes: '#ff5ab8' };
const KIDY = { ...K.P.kid, topColor: '#3a8fd6' };
const L = [
  [S[0], K.scene({ set: 'room', who: [{ spec: KIDY, face: 'smile', talk: true }, { spec: { ...KIDY, topColor: '#d6503a' }, face: 'smile' }], caps: [['MILLIONS OF KIDS KNOW THIS SONG'], ['NEVER PLAYED THE GAME 🎮', { fg: K.GOLD, at: 1.8 }]] })],
  [S[1], K.title({ lines: [['"MEGALOVANIA"', K.CYAN, 0.9]], bg: '#0a0a1a', sparks: true })],
  [S[2], K.scene({ set: 'studio', who: [{ spec: K.P.man, face: 'smile' }], caps: [['MADE BY TOBY FAX', { fg: K.GOLD }], ['YOUNG AMERICAN COMPOSER']] })],
  [S[3], K.prop({ kind: 'laptop', bg: '#0a0a1a', caps: [['EARLY VERSIONS: YEARS BEFORE'], ['FOR FAN PROJECTS ONLINE']] })],
  [S[4], K.title({ lines: [['2015', K.GOLD], ['UNDERTALE', '#ffffff']], bg: '#000000' })],
  [S[4] + 2.8, K.title({ lines: [['YOU DON\'T HAVE', '#ffffff'], ['TO FIGHT ANYONE', K.GOLD]], bg: '#000000' })],
  [S[5], K.title({ lines: [['SPARE EVERY MONSTER 💛', K.GOLD]], bg: '#000000' })],
  [S[5] + 2.6, K.scene({ set: 'void', bg: '#000000', who: [{ spec: SANS, face: 'smile' }], caps: [['HURT EVERYONE...', { fg: K.RED }], ['A SKELETON STOPS YOU', { at: 1.6 }]] })],
  [S[5] + 5.5, K.scene({ set: 'void', bg: '#000000', who: [{ spec: SANS, face: 'smile' }], caps: [['♪ MEGALOVANIA STARTS ♪', { fg: K.CYAN }]], cam: [0, 2.2, 5.5], shake: 0.1 })],
  [S[6], K.title({ lines: [['ONE OF THE HARDEST', '#ffffff'], ['BOSS FIGHTS EVER', K.RED]], bg: '#000000', shake: 0.08 })],
  [S[7], K.title({ lines: [['GAME OVER', K.RED, 0.9], ['TRY AGAIN?', '#9a94a6']], bg: '#000000' })],
  [S[8], K.phone({ head: 'MEGALOVANIA', tiles: 9, caps: [['IT ESCAPED THE GAME']] })],
  [S[9], K.title({ lines: [['MEMES', '#ffffff'], ['REMIXES', K.CYAN], ['SMASH BROS', K.GOLD]] })],
  [S[10], K.scene({ set: 'room', bg: '#c8d8a8', who: [{ spec: KIDY, talk: true, face: 'smile' }], caps: [['KIDS HUM IT IN SCHOOL 🎵']] })],
  [S[11], K.scene({ set: 'void', bg: '#000000', who: [{ spec: SANS, face: 'smile' }], caps: [['GREATEST GAME SONG EVER?', { fg: K.CYAN }]] })],
  [S[12], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
