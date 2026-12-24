"""Soundtrack for the How Much a Dollar Cost story Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/howmuchadollar/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 43.2; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(0, 7.5, 'wonder', 0.45, 3), (7.5, 22.4, 'mystery', 0.5, 5), (22.4, 30.8, 'tension', 0.7, 7), (30.8, 38.0, 'wonder', 0.6, 9), (38.0, T, 'sad', 0.45, 11)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
cuts = [2.6, 6.0, 7.5, 10.1, 13.7, 15.2, 17.8, 22.4, 26.1, 28.4, 30.8, 34.4, 38.0, 40.0]
cues = [('swish', 0.1, -12, {}), ('swish', 1.2, -14, {}), ('pop', 3.6, -12, {}), ('ding', 3.65, -14, {}), ('buzz', 6.1, -22, {'dur': 1.3}),
        ('wind', 7.5, -24, {'dur': 14.9}), ('hum', 7.6, -24, {'dur': 2.5}), ('footstep', 10.3, -16, {}), ('footstep', 10.8, -16, {}), ('footstep', 11.3, -16, {}), ('footstep', 11.8, -16, {}),
        ('blip', 12.3, -12, {}), ('scratch', 13.8, -16, {}), ('glitch', 16.0, -16, {}), ('heartbeat', 18.0, -12, {'dur': 4.2, 'bpm': 70}),
        ('hit', 22.8, -10, {}), ('vineboom', 22.85, -18, {}), ('shimmer', 26.2, -14, {}), ('freeze', 28.5, -18, {}),
        ('powerup', 30.6, -12, {}), ('impact', 30.85, -14, {}), ('shimmer', 31.2, -12, {}), ('stinger', 34.5, -14, {}), ('impact', 36.2, -12, {}),
        ('swish', 38.1, -14, {}), ('tick', 39.25, -10, {}), ('ding', 40.1, -16, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'howmuchadollar_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/howmuchadollar_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
