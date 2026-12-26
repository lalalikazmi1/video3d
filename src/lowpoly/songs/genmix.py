# Generate a mix.py for a storykit Short from the kanyetaylor template. usage: genmix.py slug moodA moodB moodC
import sys, re, json, os
slug, a, b, c = sys.argv[1:5]
H = os.path.dirname(os.path.abspath(__file__))
tj = open(f'{H}/{slug}/times.js').read(); S = json.loads(re.search(r'\[.*?\]', tj).group(0)); T = float(re.search(r'DURATION = ([\d.]+)', tj).group(1))
s = open(f'{H}/kanyetaylor/mix.py').read().replace('Kanye vs Taylor Short', slug).replace('kanyetaylor', slug).replace('T = 83.4', f'T = {T}')
q = S[-3] if len(S) > 3 else T - 8
i0, i1 = s.index('for a, b, mood, inten, seed in'), s.index('duck = ')
s = s[:i0] + f"""for a, b, mood, inten, seed in [(0, {round(T*0.3,2)}, '{a}', 0.5, 3), ({round(T*0.3,2)}, {round(q,2)}, '{b}', 0.5, 5), ({round(q,2)}, T, '{c}', 0.45, 7)]:
    sec = fade(as_stereo(MUSIC.render_section(mood, inten, b - a + 0.4, seed=seed)), 0.3, 0.4)
    place(mus, sec[: secs(b - a + 0.4)], secs(a))
""" + s[i1:]
i0, i1 = s.index('cues = ['), s.index('for c in cuts')
s = s[:i0] + f"""import re as _re2
cuts = [float(eval(m.group(1).replace('S[', 'SS[')) ) for m in _re2.finditer(r'^\\s*\\[(S\\[\\d+\\](?: \\+ [\\d.]+)?),', open(os.path.join(HERE, 'shots.js')).read(), _re2.M)][1:]
cues = [('impact', 0.1, -12, {{}}), ('vineboom', {round(S[1] if len(S)>1 else 3,2)}, -16, {{}}), ('stinger', {round(q,2)}, -18, {{}}), ('ding', {round(S[-2] if len(S)>2 else T-4,2)}, -16, {{}})]
""" + s[i1:]
s = s.replace("import re as _re2", f"SS = {S}\nimport re as _re2")
open(f'{H}/{slug}/mix.py', 'w').write(s); print('ok', slug)
