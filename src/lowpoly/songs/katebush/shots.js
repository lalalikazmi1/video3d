import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const KATE = { skin: '#e8c4a4', hair: 'long', hairColor: '#5a2a1a', dress: true, topColor: '#c8282a', shoes: '#c8282a' };
const MAX = { skin: '#e8c4a4', hair: 'long', hairColor: '#c8502a', top: 'jacket', topColor: '#3a5a8a', inner: '#e8e2d4', pants: '#3b4a7a', shoes: '#e8e2d4', height: 0.8 };
const L = [
  [S[0], K.title({ lines: [['#1 IN BRITAIN', K.GOLD], ['2022', '#ffffff'], ['RELEASED: 1985', '#ff8a8a']] })],
  [S[1], K.scene({ set: 'stage', who: [{ spec: KATE, pose: 'cheer' }], caps: [['1985 • KATE BUSH'], ['"RUNNING UP THAT HILL"', { fg: K.GOLD }]] })],
  [S[2], K.chart({ title: 'UK SINGLES CHART • 1985', entry: 'RUNNING UP THAT HILL', rank: 3 })],
  [S[4], K.calendar({ top: 'THE 80s', big: '→', col: '#5a5a7a', caps: [['THEN THE WORLD MOVED ON']] })],
  [S[5], K.prop({ kind: 'tv', bg: '#2a0a0e', caps: [['37 YEARS LATER...'], ['STRANGER THINGS • S4', { fg: K.RED }]] })],
  [S[6], K.scene({ set: 'upside', who: [{ spec: MAX, face: 'shocked' }], caps: [['MAX MAYFLOWER', { fg: K.GOLD }], ['HUNTED BY A MONSTER']] })],
  [S[7], K.scene({ set: 'upside', who: [{ spec: MAX, face: 'sad' }], caps: [['ONLY ONE THING CAN SAVE HER...']] })],
  [S[8], K.title({ lines: [['HER FAVOURITE SONG', '#ffffff'], ['🎧', K.GOLD]], bg: '#2a0a0e' })],
  [S[9], K.scene({ set: 'upside', who: [{ spec: MAX, pose: 'walk', face: 'angry' }], caps: [['SHE RUNS BACK TO HER FRIENDS']], extra: (s, cs) => ({ update: (t) => (cs[0].position.y = t * 0.6) }) })],
  [S[10], K.phone({ head: 'SEARCH', body: 'running up that hill', tiles: 9, caps: [['THE WORLD WENT LOOKING']] })],
  [S[11], K.chart({ title: 'UK SINGLES CHART • 2022', entry: 'RUNNING UP THAT HILL', rank: 1, sub: '37 YEARS LATER' })],
  [S[12], K.bars({ title: 'US CHART PEAK', items: [['1985', 30, '#7a7a9a'], ['2022', 95, K.GOLD]], sub: 'TOP 5 IN 2022' })],
  [S[13], K.scene({ set: 'room', who: [{ spec: K.P.man }, { spec: K.P.kid, face: 'smile' }], caps: [['A NEW GENERATION FELL IN LOVE']] })],
  [S[14], K.title({ lines: [['OLD SONGS', K.GOLD], ['BETTER THAN NEW?', '#ffffff']] })],
  [S[15], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
