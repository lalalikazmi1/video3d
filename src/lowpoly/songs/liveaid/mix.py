"""Soundtrack for the liveaid: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/liveaid/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 61.65; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 18.49, 'wonder', 0.5, 3), (18.49, 54.02, 'triumph', 0.5, 5), (54.02, T, 'triumph', 0.45, 7)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
import re as _re
cuts = [float(m) for m in _re.findall(r'^\s*\[(\d+\.?\d*), ', open(os.path.join(HERE, 'shots.js')).read(), _re.M)][1:]
SS = [0.0, 1.24, 6.62, 9.16, 10.9, 12.04, 15.5, 18.04, 21.72, 26.12, 28.7, 32.74, 33.66, 34.52, 38.44, 39.94, 44.72, 45.94, 47.08, 49.98, 54.02, 57.5, 58.88]
import re as _re2
cuts = [float(eval(m.group(1).replace('S[', 'SS[')) ) for m in _re2.finditer(r'^\s*\[(S\[\d+\](?: \+ [\d.]+)?),', open(os.path.join(HERE, 'shots.js')).read(), _re2.M)][1:]
cues = [('impact', 0.1, -12, {}), ('vineboom', 1.24, -16, {}), ('stinger', 54.02, -18, {}), ('ding', 57.5, -16, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'liveaid_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/liveaid_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
