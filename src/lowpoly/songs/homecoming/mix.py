"""Soundtrack for the Homecoming story Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/homecoming/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 66.0; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 10.6, 'calm', 0.45, 3), (10.6, 27.4, 'wonder', 0.5, 5), (27.4, 33.3, 'triumph', 0.55, 7), (33.3, 48.3, 'sad', 0.45, 9), (52.0, T, 'hopeful', 0.55, 11)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
cuts = [3.5, 6.9, 10.6, 14.3, 18.0, 19.6, 21.5, 23.1, 25.3, 27.4, 30.3, 33.3, 37.5, 38.8, 43.2, 52.0, 54.3, 58.0, 62.7]
cues = [('buzz', 0.3, -20, {'dur': 1.5}), ('ding', 3.6, -16, {}), ('pop', 8.1, -12, {}), ('wind', 10.6, -22, {'dur': 3.7}), ('shimmer', 14.4, -16, {}),
        ('powerup', 18.1, -18, {}), ('scratch', 19.7, -20, {}), ('glitch', 22.0, -14, {}), ('shimmer', 23.2, -18, {}), ('wind', 25.3, -16, {'dur': 2.1}), ('ding', 25.7, -16, {}),
        ('kick', 30.45, -12, {}), ('kick', 30.63, -12, {}), ('kick', 30.81, -12, {}), ('kick', 30.99, -12, {}), ('kick', 31.17, -12, {}), ('cheer', 31.5, -18, {'dur': 1.8}),
        ('carpass', 33.9, -16, {}), ('rain', 37.5, -20, {'dur': 5.7}), ('blip', 38.9, -18, {}), ('blip', 40.3, -18, {}), ('blip', 41.7, -18, {}),
        ('wind', 43.2, -22, {'dur': 5.1}), ('freeze', 48.4, -18, {}), ('pop', 50.5, -14, {}), ('pop', 50.62, -14, {'pitch': 1.1}), ('pop', 50.74, -14, {'pitch': 1.2}), ('pop', 50.86, -14, {'pitch': 1.3}),
        ('wind', 52.0, -12, {'dur': 2.3}), ('riser', 52.6, -16, {'dur': 1.7}), ('impact', 54.35, -10, {}), ('shimmer', 56.3, -14, {}), ('city', 58.0, -26, {'dur': 4.7}), ('ding', 62.8, -16, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'homecoming_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/homecoming_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
