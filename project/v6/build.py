"""v6 timeline: long designed scenes with real pauses. Scene spec -> rm/src/v6.json (+ stretched VO files)."""
import json, os, re, sys, numpy as np, soundfile as sf
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = {lid: txt for _, lid, txt in json.load(open(f'{ROOT}/tts/vo.json'))}
D = json.load(open(f'{ROOT}/tts/durs.json'))
CACHE_F = f'{ROOT}/v6/cues.json'
CACHE = json.load(open(CACHE_F)) if os.path.exists(CACHE_F) else {}
_k = None
def kokoro():
    global _k
    if _k is None:
        from kokoro_onnx import Kokoro
        _k = Kokoro(f'{ROOT}/tts/kokoro-v1.0.onnx', f'{ROOT}/tts/voices-v1.0.bin')
    return _k
def trimmed_len(s, sr, thr=.012):
    idx = np.where(np.abs(s) > thr)[0]
    return (idx[-1] + 1) / sr if len(idx) else 0.0
def lead_sil(lid):
    s, sr = sf.read(f'{ROOT}/tts/lines/{lid}.wav'); idx = np.where(np.abs(s) > .012)[0]
    return idx[0] / sr if len(idx) else 0
def cue(lid, phrase):
    """time (s) inside line lid at which `phrase` starts, measured by synthesising the prefix."""
    key = f'{lid}|{phrase}'
    if key in CACHE: return CACHE[key]
    txt = V[lid]; i = txt.find(phrase)
    if i < 0: i = txt.lower().find(phrase.lower())
    assert i >= 0, (lid, phrase)
    pre = txt[:i].rstrip()
    if len(pre) < 2: t = lead_sil(lid)
    else:
        s, sr = kokoro().create(pre.rstrip(',;: ') + ',', voice='am_michael', speed=1.06, lang='en-us')
        t = max(0, trimmed_len(s, sr) + .06)
    t = round(min(t, D[lid] - .15), 3); CACHE[key] = t; json.dump(CACHE, open(CACHE_F, 'w'), indent=0)
    return t

def S(name, vo=(), pre=0.0, post=.4, gaps=None, hold=0.0, cues=None, enter='cut', stretch=None):
    return dict(name=name, vo=list(vo), pre=pre, post=post, gaps=gaps, hold=hold, cues=cues or {}, enter=enter, stretch=stretch or {})

SCENES = [
 S('date', ['co1'], pre=.9, post=.55, enter='fade'),
 S('order', ['co2'], post=.75, cues={'posts': ('co2', 'posts'), 'every': ('co2', 'every'), 'stop': ('co2', 'stop using')}, enter='push'),
 S('pentagon', ['co3'], post=.35, cues={'official': ('co3', 'official')}, enter='fly'),
 S('risk', ['co4', 'co5'], gaps=[.45], post=.35, cues={'supply': ('co4', 'supply'), 'usually': ('co4', 'a tag'), 'adv': ('co4', 'adversaries'), 'cn': ('co5', 'Chinese'), 'ru': ('co5', 'Russian')}, enter='cut'),
 S('sf', ['co6'], post=1.5, cues={'lab': ('co6', 'AI lab'), 'sf': ('co6', 'San Francisco')}, enter='morph'),
 S('crazy', ['co7'], pre=.25, post=1.0, enter='cut'),
 S('valuation', ['co8'], post=.7, cues={'investors': ('co8', 'investors'), 'nine': ('co8', 'nine hundred')}, enter='burn'),
 S('ipo', ['co9'], post=1.8, cues={'public': ('co9', 'going public'), 'one': ('co9', 'one point')}, enter='push'),
 S('title', ['co10'], pre=1.2, post=3.6, cues={'anthropic': ('co10', 'Anthropic')}, enter='fade'),
 S('fear', ['co11'], post=.9, cues={'scared': ('co11', 'scared'), 'then': ('co11', 'and then'), 'powerful': ('co11', 'most powerful')}, enter='morph', stretch={'co11': [('and then', .55)]}),
 S('black', hold=3.4, enter='fade'),
 S('part1', hold=9.6, enter='fade'),
 S('y2020', ['c1a'], pre=.15, post=.5, cues={'openai': ('c1a', 'OpenAI'), 'year': ('c1a', 'around')}, enter='cut'),
 S('dario', ['c1b'], post=.45, cues={'vp': ('c1b', 'Vice')}, enter='slide'),
 S('gpt', ['c1c'], post=.7, cues={'gpt2': ('c1c', 'GPT-2'), 'gpt3': ('c1c', 'GPT-3'), 'bigger': ('c1c', 'bigger'), 'data': ('c1c', 'more data'), 'smarter': ('c1c', 'keep getting')}, enter='morph'),
 S('daniela', ['c1d'], post=.7, cues={'daniela': ('c1d', 'Daniela'), 'safety': ('c1d', 'Vice')}, enter='slide'),
 S('two', ['c1e'], post=.6, cues={'two': ('c1e', 'two things')}, enter='morph'),
 S('one', ['c1f'], post=1.0, cues={'change': ('c1f', 'change everything')}, enter='cut'),
 S('wrong', ['c1g'], pre=.3, post=3.2, cues={'care': ('c1g', 'carelessly'), 'very1': ('c1g', 'very, very'), 'very2': ('c1g', 'very wrong')}, enter='cut', stretch={'c1g': [('very wrong', .5)]}),
]

def stretch_line(lid, items):
    """insert extra silence right before each phrase; returns new file id + shifted cue map."""
    s, sr = sf.read(f'{ROOT}/tts/lines/{lid}.wav'); shifts = []
    for phrase, extra in items:
        t = cue(lid, phrase); a = int(max(0, t - .3) * sr); b = int(min(len(s) / sr, t + .15) * sr)
        w = int(.04 * sr); e = np.array([np.abs(s[i:i + w]).mean() for i in range(a, b, w // 2)])
        cut = a + int(np.argmin(e)) * (w // 2) + w // 2
        f = int(.01 * sr); s[cut - f:cut] *= np.linspace(1, 0, f); s[cut:cut + f] *= np.linspace(0, 1, f)
        s = np.concatenate([s[:cut], np.zeros(int(extra * sr)), s[cut:]]); shifts.append((cut / sr, extra))
    out = f'{ROOT}/v6/vo_{lid}.wav'; sf.write(out, s, sr)
    return out, len(s) / sr, shifts

t = 0.0; out = []; lines = []
for sc in SCENES:
    start = t; t += sc['pre']; ln = []
    stretched = {}
    for i, lid in enumerate(sc['vo']):
        f, d = f'{ROOT}/tts/lines/{lid}.wav', D[lid]; sh = []
        if lid in sc['stretch']: f, d, sh = stretch_line(lid, sc['stretch'][lid])
        stretched[lid] = sh
        ln.append(dict(id=lid, start=round(t, 3), dur=round(d, 3), file=f, text=V[lid]))
        t += d + ((sc['gaps'][i] if sc['gaps'] and i < len(sc['gaps']) else .3) if i < len(sc['vo']) - 1 else 0)
    t += sc['post'] + sc['hold']
    cues = {}
    for k, (lid, phrase) in sc['cues'].items():
        c = float(cue(lid, phrase))
        for (pos, e) in stretched.get(lid, []):
            if abs(c - pos) < .36: c = pos + e
            elif c > pos: c += e
        l0 = next(l for l in ln if l['id'] == lid); cues[k] = round(l0['start'] - start + c, 3)
    for l in ln: cues['L_' + l['id']] = round(l['start'] - start, 3); cues['E_' + l['id']] = round(l['start'] - start + l['dur'], 3)
    out.append(dict(name=sc['name'], start=round(start, 3), dur=round(t - start, 3), cues=cues, enter=sc['enter'], lines=[l['id'] for l in ln]))
    lines += ln
total = round(t + .5, 3)
json.dump(dict(total=total, scenes=out, lines=lines), open(f'{ROOT}/rm/src/v6.json', 'w'), indent=1)
vo = sum(l['dur'] for l in lines)
print('scenes', len(out), 'total', total, 's; narration', round(vo, 1), 's; air', round((1 - vo / total) * 100, 1), '%')
for s in out: print(f"  {s['name']:10s} {s['start']:7.2f} +{s['dur']:5.2f}  {s['cues']}")
