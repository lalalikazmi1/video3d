import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const STEVE = { skin: '#c8906a', hair: 'fade', hairColor: '#3a2a1a', beard: true, top: 'tee', topColor: '#3ab8c8', pants: '#3a3aa8', shoes: '#5a5a5a' };
const NOTCH = { skin: '#e8c4a4', hair: 'fade', hairColor: '#5a3a1a', beard: true, top: 'tee', topColor: '#141418', pants: '#3a3a4a', shoes: '#141414' };
const C418 = { skin: '#f0d0b8', hair: 'fade', hairColor: '#3a2a1a', top: 'hoodie', topColor: '#5a5a6a', pants: '#2a2a34', shoes: '#e8e2d4' };
const L = [
  [S[0], K.scene({ set: 'game', bg: '#7ab8e8', who: [{ spec: STEVE }], caps: [['THE CALMEST MUSIC IN GAMING'], ['MADE BY ONE PERSON', { fg: K.GOLD, at: 1.6 }]] })],
  [S[1], K.title({ lines: [['FOR A TINY GAME', '#ffffff'], ['NOBODY KNEW', '#9a94a6']] })],
  [S[2], K.scene({ set: 'room', who: [{ spec: NOTCH, talk: true }], caps: [['2009 • NOTCH (SWEDEN)'], ['BUILDING "MINECRAFT"', { fg: K.GREEN }]] })],
  [S[3], K.title({ lines: [['HE NEEDED', '#ffffff'], ['MUSIC 🎵', K.GOLD]] })],
  [S[4], K.scene({ set: 'studio', who: [{ spec: C418, face: 'smile' }], caps: [['DANIEL ROSENFELD (GERMANY)']] })],
  [S[5], K.title({ lines: [['ONLINE NAME:', '#ffffff'], ['C418', K.GREEN]] })],
  [S[6], K.title({ lines: [['NO LOUD', '#9a94a6'], ['ACTION MUSIC ❌', K.RED]] })],
  [S[7], K.scene({ set: 'game', bg: '#e8a06a', who: [{ spec: STEVE }], caps: [['QUIET • LONELY • PEACEFUL']] })],
  [S[8], K.prop({ kind: 'piano', bg: '#1a2a1a', caps: [['SOFT PIANO SONGS 🎹']] })],
  [S[9], K.title({ lines: [['"SWEDEN"', K.GREEN], ['"WET HANDS"', '#ffffff'], ['"MICE ON VENUS"', K.GOLD]] })],
  [S[10], K.scene({ set: 'game', bg: '#5a8ac8', who: [{ spec: STEVE, pose: 'walk' }], caps: [['THE MUSIC DOESN\'T ALWAYS PLAY']] })],
  [S[11], K.scene({ set: 'night', who: [{ spec: STEVE }], caps: [['IT FADES IN... THEN VANISHES ✨']] })],
  [S[12], K.title({ lines: [['BEST-SELLING', '#ffffff'], ['GAME OF ALL TIME', K.GREEN]], sparks: true })],
  [S[13], K.scene({ set: 'room', who: [{ spec: K.P.kid, face: 'smile' }, { spec: { ...K.P.kid, topColor: '#3ad06a' }, face: 'smile' }], caps: [['SOUNDTRACK OF MILLIONS'], ['OF CHILDHOODS', { fg: K.GOLD }]] })],
  [S[14], K.scene({ set: 'room', who: [{ spec: K.P.man, face: 'sad' }], caps: [['HEAR "SWEDEN" → FEEL 10 AGAIN']] })],
  [S[15], K.title({ lines: [['MOST NOSTALGIC', '#ffffff'], ['MUSIC EVER?', K.GREEN]] })],
  [S[16], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
