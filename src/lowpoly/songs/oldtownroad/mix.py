"""Soundtrack for the Old Town Road Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/oldtownroad/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 76.5; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 11.6, 'mystery', 0.45, 3), (11.6, 26.72, 'playful', 0.45, 5), (26.72, 35.56, 'action', 0.55, 7), (35.56, 45.28, 'tension', 0.5, 9), (45.28, 68.42, 'triumph', 0.6, 11), (68.42, T, 'playful', 0.5, 13)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
import re as _re
cuts = [float(m) for m in _re.findall(r'^\s*\[(\d+\.?\d*), ', open(os.path.join(HERE, 'shots.js')).read(), _re.M)][1:]
cues = [('ding', 0.3, -12, {}), ('impact', 2.4, -14, {}), ('pop', 5.4, -16, {}), ('blip', 11.7, -16, {}), ('ding', 16.3, -10, {}), ('pop', 17.6, -16, {}), ('pop', 18.6, -16, {}), ('swish', 22.0, -16, {}), ('freeze', 24.2, -16, {}),
        ('pop', 27.2, -16, {}), ('pop', 27.4, -16, {}), ('pop', 27.6, -16, {}), ('pop', 27.8, -16, {}), ('cheer', 28.6, -16, {'dur': 4.5}), ('riser', 33.4, -18, {'dur': 2}), ('kick', 36.0, -6, {}), ('scratch', 36.5, -12, {}), ('vineboom', 37.9, -12, {}),
        ('swish', 40.6, -16, {}), ('impact', 46.5, -10, {}), ('cheer', 46.6, -16, {'dur': 3}), ('clock', 50.6, -16, {'dur': 2.8, 'rate': 6.0}), ('impact', 53.42, -6, {}), ('shimmer', 53.5, -12, {}), ('ding', 60.6, -14, {}), ('applause', 64.5, -16, {'dur': 2.5}), ('ding', 66.3, -12, {}), ('stinger', 68.5, -18, {}), ('ding', 72.2, -16, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'oldtownroad_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/oldtownroad_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
