"""Soundtrack for the Kanye vs Taylor Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/kanyetaylor/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 83.4; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 13.2, 'playful', 0.45, 3), (13.2, 29.0, 'tension', 0.5, 5), (29.0, 40.3, 'hopeful', 0.45, 7), (40.3, 61.9, 'dark', 0.5, 9), (64.2, 74.4, 'triumph', 0.55, 11), (74.4, T, 'tension', 0.5, 13)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
import re as _re
cuts = [float(m) for m in _re.findall(r'^\s*\[(\d+\.?\d*), ', open(os.path.join(HERE, 'shots.js')).read(), _re.M)][1:]
cues = [('hum', 0.1, -24, {'dur': 4.6}), ('cheer', 5.0, -20, {'dur': 4.0}), ('flash', 5.5, -18, {}), ('flash', 6.4, -18, {}), ('applause', 9.1, -20, {'dur': 4.0}),
        ('footstep', 13.6, -16, {}), ('footstep', 14.2, -16, {}), ('footstep', 14.8, -16, {}), ('footstep', 15.4, -16, {}), ('scratch', 16.2, -10, {}), ('freeze', 16.3, -14, {}),
        ('murmur', 21.4, -10, {'dur': 1.8}), ('heartbeat', 23.2, -14, {'dur': 2.0, 'bpm': 90}), ('glitch', 26.8, -14, {}), ('vineboom', 27.0, -14, {}), ('applause', 29.2, -24, {'dur': 2.3}),
        ('shimmer', 35.4, -16, {}), ('applause', 38.4, -18, {'dur': 2.0}), ('impact', 40.5, -14, {}), ('glitch', 44.4, -16, {}), ('stinger', 46.4, -18, {}),
        ('blip', 49.2, -16, {}), ('freeze', 51.8, -16, {}), ('pop', 54.0, -14, {}), ('pop', 57.2, -16, {}), ('pop', 57.4, -16, {}), ('pop', 57.6, -16, {}), ('pop', 57.8, -16, {}), ('pop', 58.0, -16, {}), ('pop', 58.2, -16, {}),
        ('wind', 61.9, -22, {'dur': 2.3}), ('impact', 64.3, -10, {}), ('cheer', 66.0, -18, {'dur': 2.6}), ('riser', 68.8, -18, {'dur': 1.5}), ('kick', 72.6, -8, {}), ('stinger', 74.6, -18, {}), ('ding', 79.2, -16, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'kanyetaylor_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/kanyetaylor_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
