import * as K from '../../storykit.js';
import { S, DURATION } from './times.js';
export { DURATION };
const BEA = (c, h) => ({ skin: '#f0d0b8', hair: 'long', hairColor: h, beard: true, top: 'jacket', topColor: c, inner: '#e8e2d4', pants: '#2a2a34', shoes: '#141414' });
const BAND = [BEA('#3a3a44', '#4a3020'), BEA('#7a5a3a', '#2a1a0a'), BEA('#141418', '#3a2a1a'), BEA('#c8a060', '#5a3a1a')];
const roof = (o) => K.scene({ set: 'roof', who: BAND.map((b) => ({ spec: b, pose: o.pose })), ...o });
const L = [
  [S[0], roof({ caps: [['THE BEATLES\' LAST CONCERT'], ['WAS ON A ROOF 🏢', { fg: K.GOLD }]] })],
  [S[0] + 3.2, K.title({ lines: [['...AND THE POLICE', '#ffffff'], ['SHUT IT DOWN 🚓', K.RED]] })],
  [S[1], K.title({ lines: [['1969', K.GOLD], ['BIGGEST BAND', '#ffffff'], ['IN HISTORY', '#ffffff']] })],
  [S[1] + 3.4, K.calendar({ top: 'LAST LIVE SHOW', big: '2+ YRS', col: '#5a5a7a' })],
  [S[2], K.scene({ set: 'studio', who: BAND.map((b, i) => ({ spec: b, face: i % 2 ? 'angry' : 'sad' })), caps: [['TIRED • ARGUING • BREAKING UP']] })],
  [S[3], K.title({ lines: [['THEN SOMEONE', '#ffffff'], ['HAD AN IDEA 💡', K.GOLD]] })],
  [S[4], K.scene({ set: 'street', caps: [['PLAY ON THEIR OWN ROOF?'], ['CENTRAL LONDON', { fg: K.GOLD }]] })],
  [S[4] + 3.6, K.calendar({ top: 'JANUARY 30', big: '1969', col: K.RED, caps: [['LUNCHTIME • FREEZING ❄']] })],
  [S[6], roof({ pose: 'cheer', caps: [['PAUL McCARTHY, JOHN,'], ['GEORGE & RINGO 🎸', { fg: K.GOLD }]] })],
  [S[7], K.scene({ set: 'street', crowd: 12, caps: [['PEOPLE STOPPED IN THE STREET']] })],
  [S[8], roof({ pose: 'cheer', caps: [['OFFICE WORKERS ON ROOFTOPS']], cam: [6, 4, 9] })],
  [S[9], K.scene({ set: 'roof', who: [{ spec: { ...K.P.man, topColor: '#1a2a5a', inner: '#1a2a5a' }, face: 'angry' }, { spec: { ...K.P.man, topColor: '#1a2a5a', inner: '#1a2a5a' }, face: 'angry' }], caps: [['THE POLICE ARRIVED 🚓', { fg: K.BLUE }], ['NOISE COMPLAINTS', { at: 1.6 }]] })],
  [S[11], K.counter({ to: 42, title: 'MINUTES PLAYED', sub: 'THEN THEY STOPPED' })],
  [S[12], K.quote({ lines: ['"I hope we passed', 'the audition."'], who: '— JOHN LENNON' })],
  [S[14], roof({ caps: [['THEY NEVER PLAYED LIVE'], ['TOGETHER AGAIN', { fg: K.GOLD }]] })],
  [S[15], K.title({ lines: [['STILL THE', '#ffffff'], ['GREATEST BAND?', K.GOLD]] })],
  [S[16], K.title({ lines: [['WHAT DO YOU THINK?', K.GOLD], ['COMMENT BELOW ↓', '#ffffff']] })],
];
export const SHOTS = K.build(L, DURATION);
