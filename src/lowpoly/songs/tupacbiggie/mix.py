"""Soundtrack for the Tupac vs Biggie Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/tupacbiggie/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 98.5; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 17.1, 'hopeful', 0.4, 3), (17.1, 45.5, 'tension', 0.45, 5), (45.5, 61.1, 'dark', 0.5, 7), (65.7, 88.1, 'sad', 0.4, 9), (88.1, T, 'sad', 0.45, 11)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.6, 0.8)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
for a, b in [(24.2, 26.0), (64.4, 65.8), (71.4, 73.1)]: mus[secs(a):secs(b)] *= 0
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
import re as _re
cuts = [float(m) for m in _re.findall(r'^\s*\[(\d+\.?\d*), ', open(os.path.join(HERE, 'shots.js')).read(), _re.M)][1:]
cues = [('cheer', 5.8, -22, {'dur': 3.6}), ('city', 9.6, -24, {'dur': 2.9}), ('applause', 12.6, -22, {'dur': 4.4}), ('city', 17.1, -26, {'dur': 5.4}), ('footstep', 18.0, -18, {}), ('footstep', 18.5, -18, {}), ('footstep', 19.0, -18, {}),
        ('heartbeat', 22.8, -14, {'dur': 1.5, 'bpm': 120}), ('flash', 24.4, -12, {}), ('impact', 24.42, -14, {}), ('blip', 26.0, -16, {'pitch': 1.6}), ('blip', 26.8, -16, {'pitch': 1.6}),
        ('riser', 27.4, -20, {'dur': 2.2}), ('freeze', 31.0, -18, {}), ('impact', 33.8, -16, {}), ('scratch', 36.2, -16, {}), ('swish', 45.6, -16, {}), ('carpass', 46.0, -24, {}),
        ('pop', 50.6, -14, {}), ('scratch', 52.2, -14, {}), ('vineboom', 52.4, -16, {}), ('impact', 59.0, -12, {}), ('impact', 59.9, -12, {}),
        ('carpass', 61.2, -22, {}), ('flash', 64.6, -12, {}), ('hum', 65.8, -28, {'dur': 3.0}), ('flash', 71.6, -12, {}), ('hum', 73.2, -28, {'dur': 1.4}),
        ('clock', 74.7, -18, {'dur': 2.5, 'rate': 6.0}), ('kick', 79.7, -8, {}), ('swish', 84.0, -16, {}), ('freeze', 85.8, -18, {}), ('stinger', 88.2, -20, {}), ('shimmer', 94.4, -16, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -21, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'tupacbiggie_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/tupacbiggie_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
