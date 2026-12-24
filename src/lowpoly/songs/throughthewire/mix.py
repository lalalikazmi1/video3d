"""Soundtrack for the Through the Wire story Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/throughthewire/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 66.8; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 13.2, 'playful', 0.45, 3), (13.2, 22.2, 'mystery', 0.5, 5), (24.0, 34.3, 'sad', 0.45, 7), (34.3, 52.9, 'hopeful', 0.55, 9), (52.9, T, 'triumph', 0.6, 11)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
cuts = [2.4, 4.8, 6.9, 11.0, 13.2, 17.4, 19.4, 22.2, 26.9, 28.9, 32.3, 34.3, 36.7, 41.2, 44.1, 48.4, 50.7, 52.9, 55.9, 58.6, 63.5]
cues = [('hit', 2.6, -14, {}), ('hit', 2.85, -14, {}), ('hit', 3.1, -14, {}), ('hit', 3.35, -14, {}), ('hit', 3.6, -14, {}), ('hit', 3.85, -14, {}),
        ('shimmer', 4.9, -16, {}), ('hum', 7.0, -26, {'dur': 4.0}), ('impact', 11.55, -10, {}), ('city', 13.2, -24, {'dur': 4.2}), ('footstep', 13.6, -18, {}), ('footstep', 14.1, -18, {}), ('footstep', 14.6, -18, {}),
        ('tick', 17.6, -12, {}), ('tick', 18.3, -12, {}), ('carpass', 19.4, -20, {'dur': 2.8}), ('heartbeat', 20.0, -12, {'dur': 2.0, 'bpm': 50}),
        ('riser', 22.2, -12, {'dur': 0.8}), ('impact', 22.95, -4, {}), ('flash', 22.95, -6, {}), ('glitch', 24.6, -14, {}), ('glitch', 25.05, -14, {}), ('glitch', 25.5, -14, {}),
        ('roomtone', 26.9, -26, {'dur': 7.4}), ('blip', 27.0, -20, {}), ('blip', 28.0, -20, {}), ('buzz', 29.6, -22, {'dur': 1.5}), ('hum', 32.3, -26, {'dur': 2.0}),
        ('kick', 34.35, -10, {}), ('powerup', 34.5, -16, {}), ('tick', 36.8, -16, {}), ('tick', 37.0, -16, {}), ('tick', 37.2, -16, {}), ('tick', 37.4, -16, {}), ('tick', 37.6, -16, {}), ('tick', 37.8, -16, {}),
        ('blip', 41.3, -14, {'pitch': 1.5}), ('pop', 44.15, -12, {}), ('pop', 44.7, -12, {}), ('pop', 45.85, -12, {'pitch': 1.2}), ('pop', 46.45, -12, {'pitch': 1.2}), ('ding', 46.8, -16, {}),
        ('buzz', 48.5, -18, {'dur': 1.2}), ('scratch', 50.75, -14, {}), ('freeze', 54.0, -18, {}), ('vineboom', 56.0, -16, {}), ('cheer', 56.4, -18, {'dur': 2.2}),
        ('wind', 58.6, -24, {'dur': 4.9}), ('shimmer', 61.0, -14, {}), ('ding', 63.6, -16, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'throughthewire_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/throughthewire_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
