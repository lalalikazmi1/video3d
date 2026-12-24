"""Soundtrack for the Roses story Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/roses/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 71.9; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 5.5, 'tension', 0.6, 3), (5.5, 11.6, 'triumph', 0.5, 5), (11.6, 29.4, 'tension', 0.45, 7), (29.4, 40.2, 'sad', 0.45, 9), (40.2, 50.0, 'mystery', 0.45, 11), (57.1, T, 'sad', 0.5, 13)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
cuts = [2.8, 5.5, 7.2, 11.6, 14.4, 17.7, 19.9, 22.3, 26.4, 29.4, 34.0, 37.7, 40.2, 43.1, 45.9, 50.0, 52.0, 57.1, 59.7, 61.9, 68.4]
beeps = [('blip', 29.6 + i * 0.83, -16, {'pitch': 1.6}) for i in range(5)] + [('blip', 0.05 + i * 0.83, -14, {'pitch': 1.6}) for i in range(3)]
cues = [('vineboom', 0.05, -12, {}), ('impact', 0.06, -14, {}), ('swish', 2.85, -12, {}), ('kick', 3.0, -10, {}), ('impact', 5.55, -14, {}),
        ('cheer', 9.2, -20, {'dur': 2.4}), ('flash', 9.3, -18, {}), ('flash', 10.1, -18, {}), ('buzz', 11.7, -14, {'dur': 2.6}),
        ('hum', 14.4, -26, {'dur': 3.3}), ('ding', 15.0, -18, {}), ('carpass', 17.7, -20, {'dur': 2.2}), ('murmur', 19.9, -16, {'dur': 9.5}),
        ('pop', 22.5, -12, {}), ('pop', 23.4, -12, {}), ('pop', 24.3, -12, {}), ('hit', 26.5, -14, {}), ('hit', 27.3, -14, {}),
        ('roomtone', 29.4, -24, {'dur': 4.6}), ('shimmer', 34.1, -18, {}), ('pop', 38.6, -14, {}),
        ('kick', 40.3, -10, {}), ('kick', 40.85, -10, {}), ('kick', 41.4, -10, {}), ('kick', 41.95, -10, {}), ('kick', 42.5, -10, {}), ('cheer', 40.3, -22, {'dur': 2.8}),
        ('flash', 43.4, -16, {}), ('flash', 44.1, -16, {}), ('flash', 44.9, -16, {}), ('shimmer', 46.0, -14, {}), ('heartbeat', 46.4, -16, {'dur': 3.4, 'bpm': 70}),
        ('hit', 50.05, -12, {}), ('freeze', 52.1, -18, {}), ('ding', 57.3, -14, {}), ('clock', 59.7, -16, {'dur': 2.2, 'rate': 3.0}),
        ('shimmer', 62.2, -14, {}), ('ding', 68.5, -16, {})] + beeps
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'roses_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/roses_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
