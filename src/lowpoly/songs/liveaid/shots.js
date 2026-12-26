import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const FM = { skin: '#d8a888', hair: 'fade', hairColor: '#141010', beard: true, top: 'tee', topColor: '#f4f4f4', pants: '#8a9ab8', shoes: '#f4f4f4' };
const L = [
  [S[0], K.counter({ to: 20, title: 'MINUTES', col: K.GOLD })],
  [S[1], K.title({ lines: [['QUEEN\'S', '#ffffff'], ['GREATEST LIVE SHOW', K.GOLD], ['EVER?', '#ffffff']] })],
  [S[2], K.calendar({ top: 'JULY 13', big: '1985', col: K.RED })],
  [S[3], K.scene({ set: 'stadium', caps: [['WEMBLEY STADIUM, LONDON']], cam: [0, 9, 16] })],
  [S[4], K.title({ lines: [['LIVE AID', K.GOLD]], sparks: true, sub: 'CHARITY FOR FAMINE IN ETHIOPIA' })],
  [S[6], K.scene({ set: 'stage', who: [K.P.man, K.P.woman, K.P.fan], caps: [['THE BIGGEST STARS ON EARTH']] })],
  [S[7], K.counter({ to: 1500000000, title: 'WATCHING (EST.)', col: K.GOLD })],
  [S[8], K.title({ lines: [['QUEEN\'S BEST DAYS', '#ffffff'], ['BEHIND THEM?', '#ff8a8a']] })],
  [S[9], K.counter({ to: 20, title: 'MINUTES ON STAGE', sub: 'THAT\'S ALL THEY GOT' })],
  [S[10], K.scene({ set: 'stadium', who: [{ spec: FM, pose: 'cheer' }], caps: [['FREDDIE MERCURIO', { fg: K.GOLD }], ['OWNED THE STADIUM', { at: 1.6 }]] })],
  [S[11], K.scene({ set: 'stage', who: [{ spec: FM, talk: true }], caps: [['HE SANG 🎤']] })],
  [S[12], K.scene({ set: 'stage', who: [{ spec: FM, pose: 'walk' }], caps: [['HE RAN 🏃']] })],
  [S[13], K.scene({ set: 'stadium', crowd: 18, caps: [['72,000 CLAPPING IN TIME 👏']] })],
  [S[14], K.scene({ set: 'stadium', who: [{ spec: FM, pose: 'cheer' }], caps: [['THEN CAME THE MOMENT...']] })],
  [S[14] + 1.6, K.title({ lines: [['"AY-OH!"', K.GOLD, 0.9]], shake: 0.1 })],
  [S[15], K.scene({ set: 'stadium', crowd: 18, caps: [['72,000 SANG IT BACK', { fg: K.GOLD }]], cam: [0, 5, 12] })],
  [S[16], K.title({ lines: [['BOHEMIAN RHAPSODY', '#ffffff']] })],
  [S[17], K.title({ lines: [['RADIO GA GA', K.GOLD]] })],
  [S[18], K.title({ lines: [['WE WILL ROCK YOU', '#ffffff'], ['WE ARE THE CHAMPIONS', K.GOLD]] })],
  [S[19], K.scene({ set: 'stadium', who: [{ spec: FM, pose: 'cheer' }], crowd: 12, caps: [['A CHARITY GIG → HISTORY']] })],
  [S[20], K.title({ lines: [['GREATEST LIVE', '#ffffff'], ['SHOW EVER?', K.GOLD]] })],
  [S[21], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
