"""Soundtrack for the Brain rot ep1: Gerald Ate the Sun: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/geraldsun/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 246.2; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 37.9, 'action', 0.6, 3), (37.9, 61.0, 'mystery', 0.5, 5), (61.0, 87.5, 'playful', 0.6, 7), (87.5, 122.9, 'triumph', 0.55, 9), (122.9, 157.5, 'dark', 0.6, 11), (157.5, 188.2, 'action', 0.65, 13), (188.2, 205.1, 'tension', 0.6, 15), (205.1, 237.6, 'triumph', 0.6, 17), (237.6, T, 'playful', 0.6, 19)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.2, 0.3)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
import re as _re
cuts = [float(m) for m in _re.findall(r'^\s*\[(\d+\.?\d*), ', open(os.path.join(HERE, 'shots.js')).read(), _re.M)][1:]
cues = [('impact', 1.6, -10, {}), ('vineboom', 3.8, -10, {}), ('pop', 6.1, -14, {}), ('glitch', 8.0, -14, {}), ('pop', 10.7, -14, {}), ('blip', 13.5, -14, {}), ('blip', 14.3, -14, {}), ('blip', 15.1, -14, {}),
        ('riser', 18.6, -16, {'dur': 1.9}), ('impact', 20.5, -12, {}), ('impact', 24.1, -12, {}), ('impact', 26.0, -10, {}), ('scratch', 28.0, -14, {}), ('freeze', 35.5, -14, {}), ('vineboom', 36.9, -8, {}),
        ('hum', 37.9, -22, {'dur': 2}), ('pop', 40.2, -16, {}), ('pop', 40.4, -16, {}), ('pop', 40.6, -16, {}), ('pop', 40.8, -16, {}), ('murmur', 42.7, -8, {'dur': 3.0}), ('shimmer', 46.5, -14, {}), ('ding', 51.9, -12, {}), ('glitch', 55.6, -14, {}), ('pop', 58.0, -12, {}),
        ('swish', 61.0, -14, {}), ('vineboom', 63.3, -12, {}), ('kick', 74.4, -10, {}), ('kick', 75.6, -10, {}), ('kick', 76.9, -10, {}), ('impact', 78.2, -8, {}), ('ding', 83.0, -14, {}), ('ding', 84.2, -14, {}), ('impact', 85.5, -6, {}),
        ('swish', 87.5, -14, {}), ('impact', 94.4, -8, {}), ('cheer', 94.5, -16, {'dur': 2}), ('scratch', 99.2, -14, {}), ('blip', 103.7, -14, {}), ('stinger', 105.6, -14, {}), ('pop', 110.4, -12, {}), ('glitch', 115.8, -12, {}), ('freeze', 118.1, -12, {}),
        ('hum', 125.0, -14, {'dur': 2.3}), ('vineboom', 129.2, -8, {}), ('impact', 134.3, -12, {}), ('swish', 137.3, -14, {}), ('swish', 140.0, -14, {}), ('freeze', 149.6, -14, {}), ('ding', 154.9, -8, {}), ('ding', 155.8, -8, {}), ('ding', 156.6, -6, {}),
        ('cheer', 160.4, -16, {'dur': 1.6}), ('impact', 160.4, -10, {}), ('vineboom', 165.5, -8, {}), ('whoosh', 167.0, -14, {'dur': 1.2}), ('pop', 173.9, -10, {}), ('pop', 174.1, -10, {}), ('impact', 176.0, -10, {}), ('pop', 178.3, -12, {}), ('pop', 178.6, -12, {}), ('pop', 178.9, -12, {}), ('glitch', 182.3, -10, {}), ('glitch', 183.8, -8, {}), ('stinger', 185.1, -14, {}),
        ('heartbeat', 196.7, -12, {'dur': 4.0, 'bpm': 110}), ('riser', 201.0, -12, {'dur': 4.0}), ('impact', 205.2, -4, {}), ('vineboom', 205.3, -6, {}), ('impact', 208.2, -10, {}), ('pop', 209.4, -8, {}), ('shimmer', 212.7, -14, {}), ('cheer', 220.4, -16, {'dur': 2}), ('applause', 227.6, -12, {'dur': 2.5}), ('vineboom', 230.4, -8, {}),
        ('freeze', 235.5, -12, {}), ('vineboom', 237.6, -8, {}), ('riser', 238.9, -14, {'dur': 1.6}), ('impact', 240.5, -10, {}), ('ding', 242.4, -12, {}), ('shimmer', 244.8, -14, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'geraldsun_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/geraldsun_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
