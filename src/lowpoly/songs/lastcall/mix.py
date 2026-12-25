"""Soundtrack for the Last Call story Short: VO + generated score + SFX, ducked and normalised.
python src/lowpoly/songs/lastcall/mix.py <video_silent.mp4> <out.mp4>"""
import os, sys, subprocess
import numpy as np
S = os.path.join(os.path.dirname(__file__), '../../../../growkaz-stickman-studio')
sys.path[:0] = [os.path.join(S, 'audio'), os.path.join(S, 'tools')]
from dsp import SR, secs, db, place, write_wav, as_stereo, fade
from common import load_audio
import sfx as SFX, music as MUSIC
from mix import envelope

HERE = os.path.dirname(__file__); T = 78.8; N = secs(T)
vo = as_stereo(load_audio(os.path.join(HERE, 'vo.mp3'), SR, mono=False))
out = np.zeros((N, 2), np.float32)
place(out, vo, 0)
# score: sad bed -> dark for revenge -> sad -> triumph for the promise kept
mus = np.zeros((N, 2), np.float32)
for a, b, mood, inten, seed in [(9.6, 23.7, 'playful', 0.45, 5), (27.0, 42.7, 'mystery', 0.4, 7), (42.7, 59.5, 'tension', 0.45, 9), (59.5, 68.1, 'sad', 0.4, 11), (68.1, T, 'triumph', 0.6, 13)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
# boom-bap beat under the rapped cold open (90 bpm), and the same beat dropping out at 'the beat drops out'
def beat(t0, t1, g=1.0):
    spb = 60 / 90
    k = 0
    while t0 + k * spb / 2 < t1:
        at = t0 + k * spb / 2
        if k % 4 in (0, 3): place(mus, as_stereo(SFX.make('kick')) * 0.9 * g, secs(at))
        if k % 4 == 2: place(mus, as_stereo(SFX.make('hit', pitch=1.4)) * 0.55 * g, secs(at))
        place(mus, as_stereo(SFX.make('tick', pitch=1.6)) * 0.25 * g, secs(at))
        k += 1
beat(0.0, 5.2, 1.6); beat(17.7, 24.4, 0.9)
duck = 1 - envelope(vo, 0.03, 0.4)[:N] * (1 - db(-10))
d = np.ones(N, np.float32); d[: len(duck)] = duck
out += mus * d[:, None] * db(-13)
cuts = [9.6, 13.4, 15.6, 17.7, 23.7, 27.0, 31.0, 35.5, 38.7, 42.7, 46.5, 49.5, 52.3, 54.7, 59.5, 63.9, 68.1, 71.1, 75.5]
cues = [('scratch', 5.2, -6, {}), ('freeze', 5.3, -14, {}), ('blip', 6.6, -18, {}), ('swish', 7.7, -14, {}), ('swish', 8.0, -14, {}),
        ('tick', 11.4, -12, {}), ('clock', 11.2, -18, {'dur': 1.8, 'rate': 12.0}), ('pop', 13.7, -14, {}), ('pop', 14.0, -14, {}), ('pop', 14.3, -14, {}), ('ding', 14.5, -14, {}),
        ('buzz', 15.8, -18, {'dur': 1.8}), ('pop', 19.9, -12, {}), ('pop', 20.8, -12, {}), ('pop', 21.6, -12, {}), ('roomtone', 24.4, -26, {'dur': 6.6}),
        ('pop', 27.3, -16, {}), ('pop', 27.8, -16, {}), ('pop', 28.3, -16, {}), ('pop', 28.8, -16, {}), ('pop', 29.3, -16, {}), ('pop', 29.8, -16, {}),
        ('ding', 31.9, -16, {}), ('ding', 33.4, -16, {'pitch': 1.2}), ('vineboom', 36.2, -14, {}), ('pop', 38.95, -12, {}), ('pop', 39.9, -12, {}),
        ('scratch', 44.9, -10, {}), ('glitch', 44.95, -14, {}), ('kick', 49.8, -12, {}), ('kick', 50.15, -12, {}), ('kick', 50.5, -12, {}), ('kick', 50.85, -12, {}), ('kick', 51.2, -12, {}), ('kick', 51.55, -12, {}),
        ('ding', 52.9, -14, {}), ('kick', 57.3, -8, {}), ('pop', 57.5, -10, {}), ('impact', 59.55, -10, {}), ('glitch', 61.0, -14, {}), ('buzz', 62.3, -16, {'dur': 1.6}),
        ('shimmer', 64.0, -16, {}), ('freeze', 69.0, -16, {}), ('cheer', 71.2, -16, {'dur': 4.2}), ('ding', 75.6, -16, {})]
for c in cuts: cues.append(('whoosh', c - 0.18, -17, {'dur': 0.45, 'seed': int(c * 10)}))
for name, at, g, kw in cues:
    x = as_stereo(SFX.make(name, **kw)); place(out, x, secs(at), db(g))
write_wav(os.path.join(HERE, '..', '..', '..', '..', 'out', 'lastcall_mix.wav'), out)
wav = os.path.abspath(os.path.join(HERE, '../../../../out/lastcall_mix.wav'))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', sys.argv[1], '-i', wav, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', sys.argv[2]], check=True)
print('wrote', sys.argv[2])
