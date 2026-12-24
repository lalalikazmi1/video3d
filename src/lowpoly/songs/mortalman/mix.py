"""Soundtrack for the Mortal Man story Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/mortalman/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 79.8; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 12.4, 'wonder', 0.5, 3), (12.4, 26.0, 'sad', 0.5, 5), (28.4, 52.7, 'calm', 0.45, 7), (63.6, 71.6, 'mystery', 0.4, 9), (76.0, T, 'hopeful', 0.45, 11)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
mus[secs(26.0):secs(28.4)] *= np.linspace(1, 0, secs(28.4) - secs(26.0))[:, None] if False else 1
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
cuts = [3.2, 6.1, 10.4, 12.4, 16.3, 20.1, 22.6, 24.3, 26.0, 28.4, 31.0, 33.8, 36.5, 40.0, 42.9, 45.6, 48.6, 59.8, 63.6, 67.0]
cues = [('swish', 0.2, -14, {}), ('shimmer', 3.3, -16, {}), ('tick', 6.6, -16, {}), ('tick', 7.4, -16, {}), ('tick', 8.2, -16, {}), ('ding', 9.2, -14, {}),
        ('buzz', 10.5, -20, {'dur': 1.8}), ('murmur', 12.4, -24, {'dur': 3.9}), ('rain', 16.3, -22, {'dur': 3.8}), ('thunder', 17.0, -20, {'dur': 3.0}),
        ('hum', 20.1, -24, {'dur': 2.5}), ('shimmer', 22.6, -16, {}), ('footstep', 24.5, -18, {}), ('footstep', 24.8, -18, {}), ('footstep', 25.1, -18, {}),
        ('roomtone', 28.4, -26, {'dur': 24.3}), ('pop', 34.85, -10, {}), ('shimmer', 34.9, -14, {}), ('swish', 37.0, -18, {}), ('swish', 37.8, -18, {}),
        ('powerup', 42.9, -16, {}), ('blip', 45.7, -18, {}), ('blip', 46.45, -18, {'pitch': 0.8}), ('blip', 47.2, -18, {}), ('blip', 47.95, -18, {'pitch': 0.8}),
        ('pop', 48.9, -12, {}), ('pop', 50.1, -12, {'pitch': 1.2}), ('pop', 51.2, -12, {'pitch': 1.4}),
        ('freeze', 52.7, -12, {}), ('heartbeat', 53.2, -12, {'dur': 2.2, 'bpm': 55}), ('wind', 55.5, -22, {'dur': 4.3}), ('clock', 56.2, -18, {'dur': 2.6, 'rate': 7.0}),
        ('scratch', 59.9, -16, {}), ('hum', 60.0, -22, {'dur': 3.5}), ('glitch', 64.0, -16, {}), ('glitch', 65.6, -18, {}),
        ('roomtone', 67.0, -28, {'dur': 9.0}), ('impact', 74.9 + 0.5, -14, {}), ('shimmer', 76.3, -14, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'mortalman_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/mortalman_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
