"""Soundtrack for the 808s & Heartbreak full story: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/eightoh8s/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 324.5; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 28.6, 'mystery', 0.45, 3), (28.6, 51.58, 'triumph', 0.4, 5), (51.58, 108.08, 'sad', 0.35, 7), (108.08, 174.34, 'calm', 0.4, 9), (174.34, 235.3, 'tension', 0.4, 11), (235.3, 247.66, 'sad', 0.3, 13), (247.66, 296.4, 'hopeful', 0.42, 15), (296.4, T, 'wonder', 0.42, 17)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.8, 1.0)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
import re as _re
cuts = [float(m) for m in _re.findall(r'^\s*\[(\d+\.?\d*), ', open(os.path.join(HERE, 'shots.js')).read(), _re.M)][1:]
cues = [('cheer', 0.1, -24, {'dur': 2.4}), ('impact', 2.7, -14, {}), ('glitch', 6.7, -16, {}), ('kick', 8.3, -10, {}), ('kick', 8.8, -10, {}), ('kick', 9.3, -10, {}), ('swish', 18.8, -16, {}),
        ('swish', 28.6, -18, {}), ('cheer', 30.5, -22, {'dur': 2.5}), ('pop', 38.8, -16, {}), ('ding', 40.5, -14, {}), ('applause', 47.5, -22, {'dur': 2}),
        ('hum', 54.0, -30, {'dur': 9}), ('freeze', 83.9, -18, {}), ('wind', 95.8, -26, {'dur': 5}), ('swish', 108.1, -18, {}), ('wind', 108.2, -28, {'dur': 4}), ('pop', 123.1, -16, {}),
        ('kick', 141.7, -10, {}), ('kick', 142.2, -10, {}), ('kick', 142.7, -12, {}), ('kick', 143.2, -10, {}), ('glitch', 151.9, -16, {}), ('blip', 157.7, -14, {'pitch': 1.4}),
        ('cheer', 179.8, -22, {'dur': 3}), ('kick', 180.0, -8, {}), ('kick', 180.5, -8, {}), ('kick', 181.0, -8, {}), ('kick', 181.5, -8, {}), ('ding', 194.5, -14, {}), ('ding', 204.2, -14, {}),
        ('swish', 206.6, -16, {}), ('shimmer', 211.8, -18, {}), ('hum', 237.5, -30, {'dur': 9}), ('ding', 249.0, -12, {}), ('glitch', 257.2, -18, {}), ('riser', 264.3, -20, {'dur': 2.8}), ('shimmer', 280.7, -16, {}), ('stinger', 311.9, -18, {}), ('ding', 319.5, -16, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -24, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'eightoh8s_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/eightoh8s_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
