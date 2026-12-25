"""Soundtrack for the Drake vs Kendrick beef Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/beef/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 88.6; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 6.0, 'action', 0.6, 3), (6.0, 25.0, 'tension', 0.5, 5), (25.0, 50.3, 'action', 0.55, 7), (50.3, 66.5, 'triumph', 0.6, 9), (66.5, 79.8, 'mystery', 0.45, 11), (79.8, T, 'tension', 0.55, 13)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
import re as _re
cuts = [float(m) for m in _re.findall(r'^\s*\[(\d+\.?\d*), ', open(os.path.join(HERE, 'shots.js')).read(), _re.M)][1:]
bells = [('ding', at, -10, {'pitch': 1.5}) for at in (0.1, 25.1, 27.6, 32.2, 39.8, 43.9, 84.4)]
cues = [('cheer', 0.0, -18, {'dur': 3.0}), ('pop', 3.2, -12, {}), ('pop', 3.9, -12, {}), ('pop', 4.6, -12, {}), ('murmur', 6.0, -24, {'dur': 5.4}),
        ('impact', 22.6, -12, {}), ('kick', 25.3, -12, {}), ('kick', 25.9, -12, {}), ('kick', 26.5, -12, {}), ('glitch', 28.4, -14, {}), ('glitch', 29.0, -14, {}),
        ('hit', 32.5, -12, {}), ('hit', 32.75, -12, {}), ('hit', 33.0, -12, {}), ('hit', 33.25, -12, {}), ('vineboom', 37.7, -12, {}),
        ('hit', 40.2, -12, {}), ('hit', 40.6, -12, {}), ('clock', 42.9, -16, {'dur': 2.4, 'rate': 12.0}), ('freeze', 47.0, -16, {}), ('buzz', 50.8, -16, {'dur': 2.6}),
        ('cheer', 53.6, -12, {'dur': 2.2}), ('impact', 56.0, -12, {}), ('pop', 57.7, -12, {}), ('pop', 57.95, -12, {}), ('pop', 58.2, -12, {}), ('pop', 58.45, -12, {}), ('pop', 58.7, -12, {}),
        ('applause', 60.6, -14, {'dur': 5.8}), ('murmur', 66.5, -24, {'dur': 3.6}), ('kick', 73.85, -6, {}), ('impact', 73.9, -10, {}), ('swish', 77.3, -14, {}),
        ('stinger', 80.0, -16, {}), ('cheer', 84.4, -16, {'dur': 3.6})] + bells
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'beef_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/beef_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
