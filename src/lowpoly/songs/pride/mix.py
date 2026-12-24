"""Soundtrack for the PRIDE. story Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/pride/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 79.0; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 5.6, 'tension', 0.6, 3), (5.6, 19.7, 'action', 0.45, 5), (19.7, 37.7, 'dark', 0.45, 7), (37.7, 44.0, 'tension', 0.5, 9), (44.0, 50.7, 'wonder', 0.5, 11), (50.7, 61.6, 'mystery', 0.45, 13), (61.6, 70.0, 'action', 0.6, 15), (70.0, T, 'triumph', 0.6, 17)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
cuts = [2.9, 5.6, 9.5, 13.0, 17.3, 19.7, 23.4, 27.0, 31.0, 34.6, 37.7, 40.1, 44.0, 48.6, 50.7, 53.4, 55.2, 57.7, 61.6, 63.3, 65.5, 70.0, 75.4]
cues = [('vineboom', 0.05, -12, {}), ('pop', 0.1, -12, {}), ('pop', 0.32, -12, {}), ('pop', 0.54, -12, {'pitch': 1.2}), ('glitch', 3.1, -14, {}),
        ('impact', 5.95, -10, {}), ('pop', 6.4, -14, {}), ('swish', 9.6, -14, {}), ('swish', 10.3, -14, {}), ('swish', 10.95, -14, {}), ('swish', 11.6, -14, {}), ('swish', 12.3, -14, {}),
        ('pop', 14.0, -12, {}), ('pop', 14.9, -12, {}), ('pop', 15.7, -12, {}), ('swish', 17.35, -14, {}), ('impact', 17.95, -10, {}),
        ('slowmo', 19.8, -16, {}), ('blip', 23.6, -18, {'pitch': 1.4}), ('blip', 24.1, -18, {'pitch': 1.6}), ('blip', 24.6, -18, {'pitch': 1.2}), ('blip', 25.1, -18, {'pitch': 1.8}),
        ('hum', 27.0, -26, {'dur': 4.0}), ('freeze', 31.9, -16, {}), ('buzz', 34.7, -16, {'dur': 2.8}), ('buzz', 37.8, -18, {'dur': 2.2}),
        ('stinger', 40.2, -16, {}), ('shimmer', 44.2, -14, {}), ('pop', 44.8, -14, {}), ('pop', 45.4, -14, {}), ('pop', 46.0, -14, {}), ('pop', 46.6, -14, {}),
        ('hit', 48.9, -14, {}), ('hit', 49.0, -14, {}), ('glitch', 51.2, -12, {}), ('impact', 51.3, -16, {}), ('ding', 54.0, -16, {}),
        ('riser', 55.2, -14, {'dur': 2.4}), ('tick', 59.2, -12, {}), ('vineboom', 61.62, -8, {}), ('impact', 61.65, -10, {}),
        ('hit', 66.4, -12, {}), ('hit', 66.75, -12, {}), ('hit', 67.1, -12, {}), ('cheer', 66.2, -20, {'dur': 3.6}),
        ('shimmer', 70.1, -12, {}), ('applause', 72.2, -18, {'dur': 3.0}), ('ding', 75.5, -16, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'pride_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/pride_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
