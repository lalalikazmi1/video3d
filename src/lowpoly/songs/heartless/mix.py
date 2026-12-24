"""Soundtrack for the Heartless story Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/heartless/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 74.3; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 8.4, 'triumph', 0.55, 3), (8.4, 28.6, 'sad', 0.45, 5), (30.4, 37.7, 'calm', 0.4, 7), (45.3, 51.8, 'dark', 0.45, 9), (51.8, 61.3, 'mystery', 0.45, 11), (61.3, T, 'hopeful', 0.55, 13)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
cuts = [4.3, 8.4, 13.0, 15.5, 20.1, 23.7, 28.6, 30.4, 32.5, 34.6, 37.7, 40.6, 45.3, 51.8, 56.0, 58.5, 61.3, 67.1, 71.1]
eights = [('kick', 40.6 + i * 1.0, -6, {}) for i in range(5)]
cues = [('cheer', 0.2, -18, {'dur': 4.0}), ('pop', 4.55, -12, {}), ('pop', 5.65, -12, {}), ('pop', 7.05, -12, {}),
        ('hum', 8.4, -26, {'dur': 4.6}), ('shimmer', 10.8, -18, {}), ('roomtone', 13.0, -26, {'dur': 2.5}), ('heartbeat', 20.2, -14, {'dur': 3.4, 'bpm': 60}),
        ('hit', 21.75, -10, {}), ('impact', 25.1, -16, {}), ('impact', 26.5, -16, {}), ('freeze', 29.1, -14, {}),
        ('wind', 30.4, -22, {'dur': 2.1}), ('clock', 32.8, -18, {'dur': 1.8, 'rate': 10.0}), ('scratch', 34.7, -18, {}),
        ('glitch', 37.8, -16, {}), ('glitch', 38.6, -16, {}), ('glitch', 39.4, -16, {}),
        ('freeze', 45.6, -16, {}), ('shimmer', 47.0, -18, {}), ('ding', 49.4, -16, {}),
        ('pop', 52.0, -14, {}), ('pop', 52.45, -14, {}), ('pop', 52.9, -14, {}), ('pop', 53.35, -14, {}), ('murmur', 51.8, -24, {'dur': 4.2}),
        ('blip', 56.2, -18, {}), ('cheer', 58.6, -18, {'dur': 2.6}), ('riser', 61.3, -18, {'dur': 2.0}), ('tick', 63.7, -16, {}), ('tick', 64.2, -16, {}), ('tick', 64.7, -16, {}), ('tick', 65.2, -16, {}),
        ('glitch', 67.6, -14, {}), ('heartbeat', 68.0, -10, {'dur': 3.0, 'bpm': 84}), ('shimmer', 71.2, -14, {})] + eights
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'heartless_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/heartless_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
