"""Soundtrack for the DAMN. full-story documentary (16:9): VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/damn/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 548.5; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 33.3, 'wonder', 0.4, 3), (33.3, 80.6, 'tension', 0.4, 5), (80.6, 119.5, 'action', 0.4, 7), (119.5, 176.0, 'calm', 0.35, 9), (176.0, 230.0, 'dark', 0.4, 11), (230.0, 275.0, 'mystery', 0.35, 13), (275.0, 325.6, 'playful', 0.35, 15), (325.6, 405.6, 'mystery', 0.4, 17), (405.6, 474.6, 'triumph', 0.45, 19), (474.6, T, 'wonder', 0.45, 21)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 1.0, 1.0)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
mus[secs(190.6):secs(194.0)] *= 0  # silence around the gunshot
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-17)
import re as _re
cuts = [float(m) for m in _re.findall(r'^\s*\[(\d+\.?\d*), ', open(os.path.join(HERE, 'shots.js')).read(), _re.M)][1:]
cues = [('shimmer', 0.2, -16, {}), ('scratch', 33.4, -16, {}), ('murmur', 46.8, -22, {'dur': 6.0}), ('cheer', 52.9, -20, {'dur': 7.0}),
        ('buzz', 60.1, -24, {'dur': 14.0}), ('glitch', 74.6, -18, {}), ('stinger', 80.8, -18, {}), ('buzz', 87.4, -20, {'dur': 2.0}), ('ding', 100.9, -16, {}),
        ('impact', 115.0, -16, {}), ('pop', 130.0, -18, {}), ('ding', 171.8, -18, {}), ('impact', 191.2, -8, {}), ('flash', 191.2, -10, {}),
        ('buzz', 194.2, -24, {'dur': 9.6}), ('freeze', 217.6, -20, {}), ('blip', 246.6, -18, {}), ('blip', 247.4, -18, {}), ('roomtone', 281.6, -28, {'dur': 16.0}),
        ('scratch', 308.6, -10, {}), ('glitch', 309.2, -16, {}), ('riser', 329.0, -20, {'dur': 3.0}), ('swish', 328.8, -16, {}), ('flash', 395.6, -12, {}),
        ('pop', 412.6, -16, {}), ('counter', 432.9, -16, {}), ('ding', 434.8, -16, {}), ('cheer', 441.4, -18, {'dur': 8.0}), ('applause', 451.0, -18, {'dur': 9.0}),
        ('stinger', 464.4, -20, {}), ('shimmer', 487.4, -14, {}), ('ding', 491.6, -14, {}), ('applause', 541.6, -20, {'dur': 4.0})]
for c in cuts: cues.append(('whoosh', c - 0.18, -24, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'damn_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/damn_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
