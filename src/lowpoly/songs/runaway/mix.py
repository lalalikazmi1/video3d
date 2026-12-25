"""Soundtrack for the Runaway story Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/runaway/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 81.2; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 5.45, 'playful', 0.7, 3), (10.0, 28.4, 'tension', 0.5, 5), (28.4, 39.9, 'mystery', 0.45, 7), (48.4, 61.0, 'dark', 0.45, 9), (61.0, T, 'triumph', 0.55, 11)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
# the single repeated piano note (Runaway's famous intro idea) under the piano shots
from dsp import sine, expdec
note = (sine(659.25, secs(0.5)) * expdec(secs(0.5), 0.18)).astype(np.float32)
for k in range(int((48.4 - 39.9) / 0.55)): place(mus, as_stereo(note * 0.6), secs(39.9 + k * 0.55))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
cuts = [10.0, 15.1, 18.8, 23.3, 25.0, 26.9, 28.4, 31.0, 34.6, 39.9, 44.1, 47.1, 48.4, 53.0, 56.8, 61.0, 64.6, 69.7, 74.4, 78.0]
cues = [('cheer', 0.0, -22, {'dur': 5.4}), ('scratch', 5.42, -6, {}), ('freeze', 5.5, -14, {}), ('blip', 7.0, -18, {}), ('glitch', 8.5, -14, {}), ('swish', 8.6, -14, {}), ('swish', 8.9, -14, {}),
        ('stinger', 10.1, -16, {}), ('murmur', 15.1, -22, {'dur': 3.7}), ('vineboom', 20.45, -12, {}), ('murmur', 23.3, -12, {'dur': 1.7}),
        ('pop', 25.05, -12, {}), ('pop', 25.4, -12, {}), ('pop', 25.75, -12, {}), ('pop', 26.1, -12, {}), ('flash', 27.0, -16, {}), ('flash', 27.6, -16, {}),
        ('shimmer', 28.8, -16, {}), ('wind', 31.0, -22, {'dur': 3.6}), ('ding', 35.6, -16, {}), ('shimmer', 47.15, -14, {}),
        ('buzz', 50.7, -18, {'dur': 2.2}), ('heartbeat', 53.2, -14, {'dur': 3.4, 'bpm': 64}), ('tick', 62.2, -12, {}), ('swish', 62.3, -14, {}),
        ('cheer', 66.0, -18, {'dur': 3.6}), ('applause', 70.0, -16, {'dur': 4.4}), ('pop', 74.7, -12, {}), ('pop', 74.92, -12, {'pitch': 1.1}), ('pop', 75.14, -12, {'pitch': 1.2}), ('pop', 75.36, -12, {'pitch': 1.3}), ('pop', 75.58, -12, {'pitch': 1.4}),
        ('applause', 78.2, -16, {'dur': 3.0})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'runaway_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/runaway_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
