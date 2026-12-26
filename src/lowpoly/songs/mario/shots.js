import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const MAR = { skin: '#f0c8a0', hair: 'fade', hairColor: '#3a2a1a', beard: true, top: 'tee', topColor: '#e02a2a', pants: '#2a4ac8', shoes: '#5a3a1a' };
const KK = { skin: '#f0d0b8', hair: 'fade', hairColor: '#141010', top: 'jacket', topColor: '#3a3a44', inner: '#e8e8ea', pants: '#2a2a34', shoes: '#141414' };
const L = [
  [S[0], K.scene({ set: 'pixel', who: [{ spec: MAR, hat: '#e02a2a' }], caps: [['THE MOST FAMOUS GAME TUNE'], ['WAS FIRST TOO SLOW 🐢', { fg: K.GOLD, at: 1.8 }]] })],
  [S[1], K.calendar({ top: '1985', big: 'NES', col: '#e02a2a', caps: [['SUPER MARIO BROS.']] })],
  [S[2], K.scene({ set: 'studio', who: [{ spec: KK, face: 'smile' }], caps: [['COMPOSER: KOJI KONDO', { fg: K.GOLD }]] })],
  [S[3], K.prop({ kind: 'keyboard', bg: '#1a1a22', caps: [['A TINY KEYBOARD 🎹'], ['AND A BIG PROBLEM', { fg: K.RED }]] })],
  [S[4], K.title({ lines: [['ONLY A FEW NOTES', '#ffffff'], ['AT A TIME', K.RED]] })],
  [S[5], K.title({ lines: [['VERSION 1:', '#ffffff'], ['SLOW & RELAXED 😴', '#8ad0f4']] })],
  [S[6], K.scene({ set: 'room', who: [{ spec: KK, face: 'sad' }], caps: [['IT DIDN\'T FIT ❌']] })],
  [S[7], K.scene({ set: 'pixel', who: [{ spec: MAR, hat: '#e02a2a', pose: 'walk' }], caps: [['MARIO RUNS. JUMPS. FAST.']], extra: (s, cs) => ({ update: (t) => (cs[0].position.y = Math.abs(Math.sin(t * 4)) * 1.2) }) })],
  [S[8], K.title({ lines: [['SO HE', '#ffffff'], ['REWROTE IT ✏', K.GOLD]] })],
  [S[9], K.scene({ set: 'pixel', who: [{ spec: MAR, hat: '#e02a2a', pose: 'cheer' }], caps: [['BOUNCY • QUICK • EVERY JUMP']], extra: (s, cs) => ({ update: (t) => (cs[0].position.y = Math.abs(Math.sin(t * 5)) * 1.0) }) })],
  [S[10], K.title({ lines: [['THE RESULT?', '#ffffff']] })],
  [S[11], K.title({ lines: [['♪ DA-DA DA ♪', K.GOLD]], bg: '#5c94fc', shake: 0.08 })],
  [S[12], K.counter({ to: 40000000, title: 'COPIES SOLD (APPROX.)', sub: 'ONE OF THE BEST-SELLING GAMES' })],
  [S[14], K.scene({ set: 'pixel', who: [{ spec: MAR, hat: '#e02a2a', face: 'smile' }, { spec: { skin: '#f4dcc8', hair: 'long', hairColor: '#f0d050', dress: true, topColor: '#ff8ac8', shoes: '#ff8ac8' }, face: 'smile' }], caps: [['SAVING PRINCESS PEAR 🍐', { fg: K.PINK }]] })],
  [S[15], K.title({ lines: [['2023: US LIBRARY', '#ffffff'], ['OF CONGRESS 🏛', K.GOLD]] })],
  [S[16], K.title({ lines: [['FIRST VIDEO GAME', '#ffffff'], ['SONG EVER CHOSEN', K.GOLD]], sparks: true })],
  [S[17], K.scene({ set: 'pixel', who: [{ spec: MAR, hat: '#e02a2a', pose: 'cheer' }], caps: [['ONE OF THE MOST KNOWN SONGS ON EARTH']] })],
  [S[18], K.title({ lines: [['GREATEST GAME', '#ffffff'], ['SONG EVER?', K.GOLD]] })],
  [S[19], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
