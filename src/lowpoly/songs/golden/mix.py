"""Soundtrack for the golden Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/golden/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 86.7; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 9.74, 'mystery', 0.45, 3), (9.74, 26.7, 'playful', 0.55, 5), (26.7, 37.6, 'hopeful', 0.45, 7), (37.6, 77.02, 'triumph', 0.55, 9), (77.02, T, 'playful', 0.5, 11)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
import re as _re
cuts = [float(m) for m in _re.findall(r'^\s*\[(\d+\.?\d*), ', open(os.path.join(HERE, 'shots.js')).read(), _re.M)][1:]
cues = [('impact', 0.15, -12, {}), ('shimmer', 1.4, -16, {}), ('pop', 4.4, -14, {}), ('cheer', 9.8, -18, {'dur': 4}), ('applause', 14.8, -20, {'dur': 2}), ('whoosh', 17.1, -14, {'dur': 0.8}), ('impact', 19.0, -12, {}), ('glitch', 21.0, -14, {}), ('vineboom', 24.9, -10, {}), ('scratch', 26.7, -16, {}), ('blip', 30.5, -16, {}), ('blip', 31.3, -16, {}), ('blip', 32.1, -16, {}), ('blip', 32.9, -16, {}), ('riser', 35.0, -16, {'dur': 2.6}), ('impact', 37.62, -8, {}), ('shimmer', 37.7, -12, {}), ('stinger', 38.6, -16, {}), ('ding', 49.9, -10, {}), ('cheer', 50.1, -18, {'dur': 2}), ('pop', 58.2, -14, {}), ('ding', 63.1, -14, {}), ('cheer', 69.0, -18, {'dur': 4}), ('applause', 71.1, -16, {'dur': 2}), ('stinger', 77.1, -18, {}), ('ding', 82.0, -16, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'golden_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/golden_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
