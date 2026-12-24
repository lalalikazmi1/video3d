"""Soundtrack for the DUCKWORTH story Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/duckworth/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 48.4; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 13.0, 'mystery', 0.5, 3), (13.0, 23.7, 'playful', 0.45, 5), (23.7, 30.3, 'tension', 0.75, 7), (30.3, 41.3, 'triumph', 0.6, 9), (41.3, T, 'hopeful', 0.55, 11)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
mus[secs(29.2):secs(30.3)] *= np.linspace(1, 0.15, secs(30.3) - secs(29.2))[:, None]  # breath after he lets Ducky go
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
cuts = [4.2, 5.6, 9.7, 13.0, 15.7, 17.1, 20.6, 23.7, 26.0, 28.0, 30.3, 33.4, 35.0, 37.2, 39.0, 41.3, 45.4]
cues = [('vineboom', 0.2, -16, {}), ('scratch', 4.0, -12, {}), ('buzz', 4.3, -20, {'dur': 1.2}), ('city', 5.6, -24, {'dur': 7.4}),
        ('footstep', 6.0, -16, {}), ('footstep', 6.5, -16, {}), ('footstep', 7.0, -16, {}), ('footstep', 7.5, -16, {}),
        ('stinger', 10.4, -14, {}), ('roomtone', 13.0, -26, {'dur': 10.7}), ('pop', 15.9, -10, {}), ('ding', 17.3, -16, {}),
        ('swish', 20.7, -12, {}), ('pop', 21.6, -10, {}), ('pop', 21.82, -10, {'pitch': 1.1}), ('pop', 22.04, -10, {'pitch': 1.2}), ('pop', 22.26, -10, {'pitch': 1.3}), ('pop', 22.48, -10, {'pitch': 1.4}),
        ('carpass', 23.7, -12, {}), ('heartbeat', 26.0, -10, {'dur': 3.0, 'bpm': 100}), ('freeze', 28.6, -16, {}),
        ('riser', 30.3, -16, {'dur': 1.3}), ('flash', 33.75, -12, {}), ('buzz', 33.8, -24, {'dur': 1.2}), ('scratch', 35.1, -18, {}),
        ('cheer', 37.4, -14, {'dur': 2.0}), ('shimmer', 39.0, -14, {}), ('hit', 42.0, -16, {}), ('hit', 42.45, -16, {}), ('hit', 42.9, -16, {}), ('hit', 43.35, -16, {}), ('hit', 43.8, -16, {}),
        ('cheer', 44.8, -14, {'dur': 2.5}), ('ding', 45.5, -14, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'duckworth_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/duckworth_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
