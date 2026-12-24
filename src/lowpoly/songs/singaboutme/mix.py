"""Soundtrack for the Sing About Me story Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/singaboutme/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 44.6; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 17.5, 'sad', 0.45, 3), (17.5, 23.95, 'dark', 0.7, 5), (23.95, 37.6, 'sad', 0.5, 7), (39.4, T, 'triumph', 0.6, 9)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
mus[secs(37.6):secs(39.4)] *= 0  # silence when the line goes dead
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
cuts = [2.75, 5.85, 8.3, 10.55, 12.75, 15.2, 17.5, 20.55, 21.85, 23.95, 26.7, 28.75, 31.45, 35.0, 39.6, 41.8]
cues = [('phonering', 0.0, -14, {}), ('rain', 2.75, -24, {'dur': 8.0}), ('footstep', 6.2, -14, {}), ('footstep', 6.55, -14, {}), ('footstep', 6.9, -14, {}),
        ('buzz', 8.3, -26, {'dur': 2.2}), ('heartbeat', 10.6, -12, {'dur': 2.0, 'bpm': 90}), ('wind', 12.75, -20, {'dur': 2.5}),
        ('carpass', 17.6, -14, {}), ('flash', 21.0, -8, {}), ('impact', 21.02, -10, {}), ('rain', 21.85, -22, {'dur': 2.2}),
        ('thunder', 25.1, -16, {'dur': 2.5}), ('pop', 27.2, -12, {}), ('pop', 27.45, -12, {}), ('cheer', 31.6, -18, {'dur': 3.4}),
        ('buzz', 35.0, -22, {'dur': 2.6}), ('riser', 35.6, -18, {'dur': 2.0}), ('hum', 37.6, -22, {'dur': 1.0}),
        ('shimmer', 39.6, -14, {}), ('applause', 40.0, -20, {'dur': 3.0}), ('ding', 41.85, -14, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'singaboutme_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/singaboutme_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
