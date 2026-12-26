// 808s & Heartbreak — The Full Story (16:9, ~5.4 min). Shots are [start, builder]; each ends where the next starts.
import * as T from '../damn/templates.js';
import * as S from './scenes.js';
const { CREAM, INK, GOLD } = T;
const { PINK, GREY, ICE, KAN08, KAN07 } = S;
const RED = '#c8283a', BIG = 'bold 230px Arial Black, Arial';
export const DURATION = 324.5;

const L = [
  // ---------- HOOK ----------
  [0.0, () => S.tourStage({ caption: '2008', era: KAN07, mood: 'neutral' })],
  [2.6, () => T.title({ lines: [['THE BIGGEST RAPPER IN THE WORLD', '#ffffff', 0.05, 7, 0.8], ['STOPPED RAPPING.', PINK, 0.9, 7, 1.0]], bg: INK })],
  [4.8, () => S.studio({ caption: 'HE SANG INSTEAD', mood: 'pink' })],
  [6.62, () => S.autotune({ caption: 'A ROBOT VOICE' })],
  [8.22, () => S.drum808({ caption: 'A DRUM MACHINE FROM 1980' })],
  [10.88, () => S.reviews({ items: [['CONFUSED', RED, -2.2, 0.8, 0.05, 0.1], ['"WHAT IS THIS?"', INK, 2.0, 0.4, -0.06, 0.5]] })],
  [12.98, () => T.pairs({ list: [['LOVED IT', 'HATED IT', 'VS', 0.1]], sub: 'FANS WERE SPLIT' })],
  [14.5, () => S.lineup({ names: ['?', '?', '?', '?', '?'], title: 'EVERY RAPPER WHO CAME AFTER...', perAt: 0.25 })],
  [17.32, () => T.title({ lines: [['...COPIED IT.', PINK, 0.05, 6, 1.1, BIG]], bg: INK })],
  [18.78, () => S.cover({ sub: '808s & HEARTBREAK' })],
  [22.0, () => T.agenda({ items: [['1', 'WHERE IT CAME FROM', 0.1], ['2', 'MADE IN ~3 WEEKS', 1.4], ['3', 'HOW IT CHANGED HIP-HOP', 3.6]] })],
  // ---------- BEFORE ----------
  [28.6, () => T.calendar({ pages: [['2008', '←'], ['2007', '']], flipEvery: 0.6, accent: '#7a2a8a' })],
  [30.44, () => S.tourStage({ caption: 'ON TOP OF THE WORLD', era: KAN07, mood: 'smile' })],
  [33.18, () => T.albumSleeve({ name: 'THE COLLEGE DROPOUT', col: '#8a5a2a', fg: '#ffe7b0', tags: ['2004'] })],
  [35.0, () => T.albumSleeve({ name: 'LATE REGISTRATION', col: '#5a3a2a', fg: '#ffd36a', tags: ['2005'] })],
  [36.8, () => T.albumSleeve({ name: 'GRADUATION', col: '#a83ac8', fg: '#ffffff', tags: ['2007'] })],
  [38.68, () => S.salesBattle()],
  [44.52, () => T.credits({ head: 'ENGAGED', names: ['ALEXIS PHIFER', 'DESIGNER'], fig: S.ALEXIS })],
  [47.5, () => S.tourStage({ caption: 'SOLD-OUT ARENAS', era: KAN07, mood: 'smile' })],
  [49.52, () => T.title({ lines: [['EVERYTHING WAS WORKING.', '#ffffff', 0.05, 7, 0.9]], bg: '#1a1a24' })],
  // ---------- DONDA ----------
  [51.58, () => T.calendar({ pages: [['NOVEMBER', '10'], ['2007', '']], flipEvery: 2.0, accent: '#3a3a4a' })],
  [54.0, () => S.memorial({ lines: ['DONDA WEST', '1949 – 2007'] })],
  [57.9, () => S.memorial({ lines: ['DONDA WEST', 'AGE 58'], sub: 'COMPLICATIONS AFTER COSMETIC SURGERY' })],
  [63.44, () => T.credits({ head: 'DONDA WEST', names: ['FORMER ENGLISH PROFESSOR'], fig: S.DONDA })],
  [67.82, () => T.credits({ head: 'DONDA WEST', names: ['FORMER ENGLISH PROFESSOR', 'RAISED HIM ON HER OWN'], fig: S.DONDA })],
  [69.66, () => T.credits({ head: 'DONDA WEST', names: ['FORMER ENGLISH PROFESSOR', 'RAISED HIM ON HER OWN', 'MANAGED HIS EARLY CAREER'], fig: S.DONDA })],
  [71.9, () => T.title({ lines: [['HIS BIGGEST', '#ffffff', 0.05, 6, 0.9], ['BELIEVER', GOLD, 0.6, 6, 1.1]], bg: '#1a1410' })],
  [74.34, () => S.tourStage({ caption: 'STILL ON TOUR', era: KAN07, mood: 'sad' })],
  [77.88, () => S.tourStage({ caption: '"HEY MAMA"', era: KAN07, mood: 'sad', crowdLights: true })],
  // ---------- HEARTBREAK ----------
  [83.78, () => S.apart({ caption: 'APRIL 2008', sub: 'ENGAGEMENT ENDS' })],
  [90.72, () => T.pairs({ list: [['NOV 2007', 'HIS MOTHER', '—', 0.1], ['APR 2008', 'HIS FIANCÉE', '—', 1.0]], sub: 'LESS THAN SIX MONTHS' })],
  [95.8, () => S.tourStage({ caption: 'NOTHING TO BRAG ABOUT', era: KAN07, mood: 'sad', crowdLights: false })],
  [101.44, () => T.quote({ lines: [['"I couldn\'t rap about it."', 0.1]], who: 'TOO BIG FOR RAPS', acc: PINK })],
  [104.12, () => T.title({ lines: [['TOO BIG', '#ffffff', 0.05, 6, 1.0], ['FOR RAPS', '#9a94a6', 0.6, 6, 0.9]], bg: INK })],
  [106.62, () => T.title({ lines: [['HE NEEDED TO SING.', PINK, 0.05, 7, 1.0]], bg: INK })],
  // ---------- HAWAII ----------
  [108.08, () => S.hawaii({})],
  [112.54, () => S.hawaii({ caption: 'AVEX RECORDING STUDIO', sub: '+ BURBANK, CALIFORNIA' })],
  [116.0, () => S.studio({ caption: 'HONOLULU SESSIONS', mood: 'blue' })],
  [118.32, () => T.title({ lines: [['A YOUNG RAPPER', '#ffffff', 0.05, 6, 0.8], ['FROM CLEVELAND', '#9a94a6', 0.6, 6, 0.8]], bg: '#141a24' })],
  [123.08, () => T.credits({ head: 'NEWLY SIGNED', names: ['KID CUDI'], fig: S.CUDI })],
  [124.54, () => S.studio({ caption: 'CUDI FLIES TO HAWAII', cudi: true })],
  [126.44, () => S.studio({ caption: 'HIS MELODIES. HIS HUMMING.', cudi: true, mood: 'pink' })],
  [130.44, () => T.credits({ head: 'CO-WRITTEN WITH CUDI', names: ['HEARTLESS', 'PARANOID', 'WELCOME TO HEARTBREAK'], fig: S.CUDI })],
  [134.72, () => T.calendar({ pages: [['WEEK', '1'], ['WEEK', '2'], ['WEEK', '3'], ['DONE', '✓']], flipEvery: 0.8, accent: '#2a7ab0' })],
  // ---------- THE SOUND ----------
  [138.76, () => T.pairs({ list: [['TR-808', 'AUTO-TUNE', '+', 0.2]], sub: 'THE TWO INGREDIENTS' })],
  [141.6, () => S.drum808({ caption: 'ROLAND TR-808 • 1980' })],
  [146.7, () => S.drum808({ zoom: true })],
  [149.54, () => T.title({ lines: [['808s', '#ff8a5a', 0.05, 5, 1.6, BIG], ['& HEARTBREAK', PINK, 0.8, 6, 0.9]], bg: '#141418' })],
  [151.8, () => S.autotune({ caption: 'AUTO-TUNE', sub: 'BUILT TO HIDE WRONG NOTES' })],
  [157.62, () => S.autotune({ caption: 'HE DID THE OPPOSITE', sub: 'TURNED ALL THE WAY UP' })],
  [159.52, () => S.studio({ caption: 'ROBOTIC. LONELY. ON PURPOSE.', mood: 'blue' })],
  [165.28, () => T.title({ lines: [['NO SOUL SAMPLES', '#9a94a6', 0.05, 6, 0.75], ['NO BIG RAP VERSES', '#9a94a6', 0.9, 6, 0.75], ['A MAN AND A MACHINE', PINK, 2.6, 6.5, 0.9]], bg: INK })],
  [169.8, () => S.studio({ caption: null, mood: 'pink' })],
  // ---------- VMAs + SINGLES ----------
  [174.34, () => T.calendar({ pages: [['SEPTEMBER', '7'], ['2008', 'VMAs']], flipEvery: 2.0, accent: '#2a2a7a' })],
  [179.72, () => S.taiko({})],
  [187.44, () => S.reviews({ items: [['KANYE...', INK, -2.2, 0.6, 0.05, 0.1], ['...SINGING?', RED, 2.0, 0.2, -0.06, 2.6]] })],
  [192.18, () => T.chart({ entry: 'LOVE LOCKDOWN — PEAKED AT #3', from: 6, finalAt: 1.0, to: 3 })],
  [196.98, () => T.trackCard({ name: 'HEARTLESS', sub: 'A LOVER TURNED COLD', bg: '#141820', fg: ICE })],
  [202.0, () => T.chart({ entry: 'HEARTLESS — PEAKED AT #2', from: 7, finalAt: 1.0, to: 2 })],
  // ---------- RELEASE ----------
  [206.56, () => T.calendar({ pages: [['NOVEMBER', '24'], ['2008', 'OUT NOW']], flipEvery: 2.2, accent: PINK })],
  [211.7, () => S.cover({})],
  [216.0, () => S.cover({ sub: 'DEFLATED. EMPTY.' })],
  [219.92, () => T.title({ lines: [['THE STORY OF', '#ffffff', 0.05, 6, 0.8], ['THE YEAR HE\'D HAD', PINK, 0.6, 6.5, 0.9]], bg: INK })],
  [223.42, () => T.trackCard({ name: 'SAY YOU WILL', sub: 'TRACK 1', bg: GREY, fg: INK })],
  [226.0, () => S.drum808({ zoom: true, caption: 'MINUTES OF LONELY BEEPS' })],
  [229.04, () => T.trackCard({ name: 'WELCOME TO HEARTBREAK', sub: 'FRIENDS BUILD FAMILIES... HE COLLECTS CARS', bg: '#1a1a24', fg: PINK })],
  [235.3, () => T.trackCard({ name: 'COLDEST WINTER', sub: 'FOR HIS MOTHER', bg: '#0e141c', fg: ICE })],
  [237.46, () => S.memorial({ lines: ['DONDA WEST', '1949 – 2007'] })],
  [240.76, () => T.quote({ lines: [['"Goodbye, my friend.', 0.1], ['Will I ever love again?"', 1.6]], who: 'COLDEST WINTER', acc: ICE })],
  [244.34, () => S.memorial({ lines: ['THE WINTER', 'SHE DIED'] })],
  // ---------- RECEPTION ----------
  [247.66, () => T.chart({ title: 'BILLBOARD 200', entry: '808s & HEARTBREAK', from: 4, finalAt: 0.8 })],
  [251.0, () => T.counter({ to: 450000, title: 'FIRST-WEEK COPIES (APPROX.)', sub: 'DEBUTED AT #1' })],
  [255.04, () => S.reviews({ items: [['DIVIDED', INK, 0, 1.4, 0, 0.1]] })],
  [257.12, () => S.reviews({ items: [['"BRAVE"', '#2a8a3a', -2.1, 0.5, 0.06, 0.1], ['"SELF-PITYING"', RED, 2.0, -0.3, -0.05, 2.0]] })],
  [261.38, () => T.title({ lines: [['"BRING BACK', '#ffffff', 0.05, 6, 0.8], ['THE OLD KANYE"', '#9a94a6', 0.5, 6, 0.8]], bg: INK })],
  // ---------- LEGACY ----------
  [264.24, () => T.title({ lines: [['BUT THEN...', PINK, 0.05, 6, 1.1, BIG]], bg: INK })],
  [267.08, () => S.lineup({ names: ['?', '?', '?', '?', '?', '?'], title: 'A NEW GENERATION', perAt: 0.3 })],
  [270.94, () => S.drum808({ caption: 'THEY SOUNDED LIKE 808s' })],
  [273.5, () => T.albumSleeve({ name: 'MAN ON THE MOON', col: '#1a2a4a', fg: '#c8d8ff', tags: ['KID CUDI', '2009'] })],
  [275.88, () => S.lineup({ names: ['KID CUDI', 'DRAKE'], title: 'SAD, SUNG MELODIES', perAt: 0.6 })],
  [280.64, () => S.lineup({ names: ['KID CUDI', 'DRAKE', 'THE WEEKND', 'TRAVIS SCOTT', 'FUTURE', 'JUICE WRLD'], title: 'THE 808s GENERATION', perAt: 0.55 })],
  [288.66, () => T.title({ lines: [['RAPPERS SINGING', '#ffffff', 0.05, 6, 0.8], ['ABOUT FEELINGS', PINK, 0.6, 6, 0.8], ['= NORMAL', GOLD, 1.4, 4, 0.8]], bg: INK })],
  [291.84, () => T.quote({ lines: [['"Kanye West\'s most', 0.1], ['influential album"', 0.9]], who: 'ROLLING STONE', acc: PINK })],
  [296.4, () => S.lineup({ names: ['KID CUDI', 'DRAKE', 'THE WEEKND', 'TRAVIS SCOTT', 'FUTURE', 'JUICE WRLD'], title: 'THE BLUEPRINT', perAt: 0.15 })],
  [302.78, () => S.tourStage({ caption: 'THE WORST YEAR OF HIS LIFE', era: KAN08, mood: 'sad', crowdLights: false })],
  [306.4, () => S.memorial({ lines: ['A MOTHER HE LOST', ''] })],
  [307.9, () => S.apart({ caption: 'A LOVE THAT ENDED', sub: '' })],
  [309.6, () => S.drum808({ caption: 'A DRUM MACHINE FROM 1980' })],
  // ---------- QUESTION ----------
  [311.8, () => S.cover({ sub: 'SO HERE\'S THE QUESTION' })],
  [313.4, () => T.title({ lines: [['AHEAD OF ITS TIME?', PINK, 0.05, 7, 1.0]], bg: INK })],
  [315.8, () => T.title({ lines: [['AHEAD OF ITS TIME?', '#6a6470', 0.0, 7, 0.9], ['OR RIGHT ON TIME?', GOLD, 0.2, 7, 1.0]], bg: INK })],
  [319.46, () => T.title({ lines: [['WHAT DO YOU THINK?', '#ffffff', 0.05, 7, 0.9], ['COMMENT BELOW ↓', PINK, 0.5, 6, 0.8]], bg: INK })],
];
export const SHOTS = L.map(([a, f], i) => [a, i + 1 < L.length ? L[i + 1][0] : DURATION, f]);
