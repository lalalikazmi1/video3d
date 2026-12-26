import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const BR = { skin: '#c89070', hair: 'long', hairColor: '#2a1a0a', beard: true, top: 'jacket', topColor: '#3a7a4a', inner: '#c8a060', pants: '#3a3a2a', shoes: '#3a2a1a' };
const FAM = [{ skin: '#c89070', hair: 'long', hairColor: '#2a1a0a', dress: true, topColor: '#f4f4f4', shoes: '#3a2a1a' }, { skin: '#b07a50', hair: 'long', hairColor: '#1a120c', dress: true, topColor: '#5a3aa8', shoes: '#3a2a1a' }, { skin: '#c89070', hair: 'fade', hairColor: '#1a120c', top: 'tee', topColor: '#e8c84a', pants: '#3a3a4a', shoes: '#3a2a1a' }];
const L = [
  [S[0], K.title({ lines: [['DISNEY\'S BIGGEST HIT', '#ffffff'], ['IN ~30 YEARS', K.GOLD]] })],
  [S[0] + 3.2, K.title({ lines: [['A SONG ABOUT', '#ffffff'], ['NOT TALKING 🤫', K.GOLD]], bg: '#1a0a2a' })],
  [S[1], K.scene({ set: 'street', bg: '#f4c870', who: FAM.map((f) => ({ spec: f, face: 'smile' })), caps: [['2021: ENCANTO'], ['A MAGICAL FAMILY ✨', { fg: K.GOLD }]] })],
  [S[1] + 3.8, K.scene({ set: 'street', who: FAM.map((f) => ({ spec: f, pose: 'cheer' })), caps: [['EVERYONE HAS A GIFT 🎁']] })],
  [S[1] + 7.3, K.scene({ set: 'void', bg: '#1a3a2a', who: [{ spec: BR, face: 'sad' }], caps: [['EXCEPT ONE...'], ['BRUNO 🤫', { fg: K.GOLD, at: 1.4 }]] })],
  [S[2], K.scene({ set: 'studio', who: [{ spec: K.P.man, face: 'smile' }], caps: [['LIN-MANUEL MIRANDA'], ['CREATOR OF HAMILTRON', { fg: K.GOLD }]] })],
  [S[3], K.title({ lines: [['DISNEY EXPECTED', '#ffffff'], ['ANOTHER SONG TO HIT', '#9a94a6']] })],
  [S[3] + 3.2, K.title({ lines: [['"WE DON\'T TALK', K.GOLD], ['ABOUT BRUNO"', K.GOLD]], sparks: true })],
  [S[4], K.phone({ head: 'TIKTOK', tiles: 12, caps: [['IT TOOK OVER TIKTOK']] })],
  [S[4] + 2.4, K.scene({ set: 'room', who: [{ spec: K.P.kid, talk: true }, { spec: { ...K.P.kid, topColor: '#e8c84a' }, talk: true }, { spec: { ...K.P.kid, topColor: '#5a3aa8' }, talk: true }], caps: [['KIDS SANG EVERY VOICE 🎤']] })],
  [S[5], K.chart({ entry: 'WE DON\'T TALK ABOUT BRUNO', rank: 1, sub: 'FEBRUARY 2022' })],
  [S[5] + 4.6, K.title({ lines: [['FIRST DISNEY #1 SINCE', '#ffffff'], ['"A WHOLE NEW WORLD"', K.GOLD], ['1993', '#9a94a6']] })],
  [S[6], K.title({ lines: [['LET IT GO: #5', '#8ad0f4'], ['BRUNO: #1 🏆', K.GOLD]] })],
  [S[7], K.scene({ set: 'void', bg: '#1a3a2a', who: [{ spec: BR, face: 'smile' }], caps: [['BEST DISNEY SONG EVER?', { fg: K.GOLD }]] })],
  [S[8], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
