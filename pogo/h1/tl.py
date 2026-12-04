"""Timeline builder for the first-half parts: scene specs -> rm/src/<name>.json (scene times, word cues, sound tags)."""
import json, os, sys, numpy as np, soundfile as sf
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = {lid: txt for _, lid, txt in json.load(open(f'{ROOT}/tts/vo.json'))}
D = json.load(open(f'{ROOT}/tts/durs.json')) if os.path.exists(f'{ROOT}/tts/durs.json') else {} if not os.path.isdir(f'{ROOT}/tts/lines') else {f[:-4]: round(sf.info(f'{ROOT}/tts/lines/{f}').duration, 3) for f in os.listdir(f'{ROOT}/tts/lines') if f.endswith('.wav')}
CACHE_F = f'{ROOT}/v6/cues.json'
CACHE = json.load(open(CACHE_F)) if os.path.exists(CACHE_F) else {}
VOICE = os.environ.get('H1_VOICE')            # another narrator (tts/ev/<voice>/): its own line files, durations, word times and pauses
if VOICE:
    VD = f'{ROOT}/tts/ev/{VOICE}'
    D = {**D, **json.load(open(f'{VD}/durs.json'))}; VW = json.load(open(f'{VD}/words.json')); VST = json.load(open(f'{VD}/stretch.json')) if os.path.exists(f'{VD}/stretch.json') else {}
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from vv_words import words as _words
_k = None
def kokoro():
    global _k
    if _k is None:
        from kokoro_onnx import Kokoro
        _k = Kokoro(f'{ROOT}/tts/kokoro-v1.0.onnx', f'{ROOT}/tts/voices-v1.0.bin')
    return _k
def trimmed_len(s, sr, thr=.012):
    idx = np.where(np.abs(s) > thr)[0]; return (idx[-1] + 1) / sr if len(idx) else 0.0
def lpath(lid): return f'{VD}/lines/{lid}.wav' if VOICE else f'{ROOT}/tts/lines/{lid}.wav'
def lead_sil(lid):
    s, sr = sf.read(lpath(lid)); idx = np.where(np.abs(s) > .012)[0]; return idx[0] / sr if len(idx) else 0
def cue(lid, phrase):
    key = f'{lid}|{phrase}'
    if VOICE:                                  # word times from the forced alignment of that narrator's own take (tts/ev/<voice>/words.json)
        txt = V[lid]; i = txt.find(phrase); i = txt.lower().find(phrase.lower()) if i < 0 else i
        assert i >= 0, (lid, phrase, txt)
        ws = VW.get(lid); wi = len(_words(txt[:i]))
        if ws and wi < len(ws): return round(max(.03, ws[wi][1]), 3)
        return round(D[lid] * i / max(1, len(txt)), 3)
    if key in CACHE: return CACHE[key]
    txt = V[lid]; i = txt.find(phrase)
    if i < 0: i = txt.lower().find(phrase.lower())
    assert i >= 0, (lid, phrase, txt)
    pre = txt[:i].rstrip()
    if os.environ.get('NV_FAST'): return round(min(D[lid] - .15, max(.05, .12 + (D[lid] - .3) * len(pre) / max(1, len(txt)))), 3)
    if len(pre) < 2: t = lead_sil(lid)
    else:
        s, sr = kokoro().create(pre.rstrip(',;: ') + ',', voice='am_michael', speed=1.06, lang='en-us'); t = max(0, trimmed_len(s, sr) + .06)
    t = round(min(t, D[lid] - .15), 3); CACHE[key] = t; json.dump(CACHE, open(CACHE_F, 'w'), indent=0); return t

def S(name, vo=(), pre=0.0, post=.45, gaps=None, hold=0.0, cues=None, enter='cut', stretch=None, comp=None, props=None, snd=None):
    if isinstance(vo, str): vo = [vo]
    return dict(name=name, vo=list(vo), pre=pre, post=post, gaps=gaps, hold=hold, cues=cues or {}, enter=enter, stretch=stretch or {}, comp=comp, props=props or {}, snd=snd or [])

def stretch_line(lid, items):
    s, sr = sf.read(lpath(lid)); shifts = []
    for phrase, extra in items:
        t = cue(lid, phrase); a = int(max(0, t - .3) * sr); b = int(min(len(s) / sr, t + .15) * sr)
        w = int(.04 * sr); e = np.array([np.abs(s[i:i + w]).mean() for i in range(a, b, w // 2)])
        cut = a + int(np.argmin(e)) * (w // 2) + w // 2
        f = int(.01 * sr); s[cut - f:cut] *= np.linspace(1, 0, f); s[cut:cut + f] *= np.linspace(0, 1, f)
        if VOICE:                                   # this narrator may already pause here: only add what is missing to reach the same held pause
            q = np.abs(s) > np.percentile(np.abs(s), 95) * .06; lo = cut; hi = cut     # "sound" = louder than about -24 dB under the loud parts of the line
            while lo > 0 and not q[max(0, lo - int(.01 * sr)):lo].any(): lo -= int(.01 * sr)
            while hi < len(s) and not q[hi:hi + int(.01 * sr)].any(): hi += int(.01 * sr)
            extra = round(max(0., min(extra, extra + .25 - (hi - lo) / sr)), 3)
        s = np.concatenate([s[:cut], np.zeros(int(extra * sr)), s[cut:]]); shifts.append((cut / sr, extra))
    vo_dir = f'{ROOT}/h1/vo' + (f'_{VOICE}' if VOICE else ''); os.makedirs(vo_dir, exist_ok=True); out = f'{vo_dir}/vo_{lid}.wav'; sf.write(out, s, sr)
    return out, len(s) / sr, shifts

def build(SCENES, name, quiet=False):
    t = 0.0; out = []; lines = []
    for sc in SCENES:
        start = t; t += sc['pre']; ln = []; stretched = {}
        for i, lid in enumerate(sc['vo']):
            f, d = (f'{VD}/lines/{lid}.wav' if VOICE else f'{ROOT}/tts/lines/{lid}.wav'), D[lid]; sh = []
            if lid in sc['stretch']:
                if VOICE and lid in VST: sh = [tuple(x) for x in VST[lid]]; d = D[lid] + sum(e for _, e in sh)   # the pause is already cut into that narrator's line file
                else: f, d, sh = stretch_line(lid, sc['stretch'][lid])
            stretched[lid] = sh
            ln.append(dict(id=lid, start=round(t, 3), dur=round(d, 3), file=f, text=V[lid]))
            t += d + ((sc['gaps'][i] if sc['gaps'] and i < len(sc['gaps']) else .3) if i < len(sc['vo']) - 1 else 0)
        t += sc['post'] + sc['hold']
        cues = {}
        for k, spec in sc['cues'].items():
            lid, phrase = spec if isinstance(spec, tuple) else (next((l for l in sc['vo'] if spec.lower() in V[l].lower()), sc['vo'][0]), spec)   # a bare phrase is looked up in the scene's lines, first match
            c = float(cue(lid, phrase))
            for (pos, e) in stretched.get(lid, []):
                if abs(c - pos) < .36: c = pos + e
                elif c > pos: c += e
            l0 = next(l for l in ln if l['id'] == lid); cues[k] = round(l0['start'] - start + c, 3)
        for l in ln: cues['L_' + l['id']] = round(l['start'] - start, 3); cues['E_' + l['id']] = round(l['start'] - start + l['dur'], 3)
        snd = []
        for ev in sc['snd']:
            kind, when, *arg = ev
            off = 0.
            if isinstance(when, tuple): when, off = when
            tt = (cues[when] if isinstance(when, str) else float(when)) + off
            def res(a):
                if isinstance(a, str) and a.startswith('+'): return round(start + float(a[1:]), 3)     # '+3.2' = 3.2 s into this scene
                if isinstance(a, str) and a.startswith('@'):
                    nm, _, o = a[1:].partition('+'); return round(start + cues[nm] + (float(o) if o else 0), 3)
                return a
            snd.append([kind, round(start + tt, 3)] + [res(a) for a in arg])
        out.append(dict(name=sc['name'], comp=sc['comp'] or sc['name'], props=sc['props'], start=round(start, 3), dur=round(t - start, 3), cues=cues, enter=sc['enter'], lines=[l['id'] for l in ln], snd=snd))
        lines += ln
    total = round(t + .3, 3)
    json.dump(dict(total=total, scenes=out, lines=lines), open(f'{ROOT}/rm/src/{name}.json', 'w'), indent=1)
    vo = sum(l['dur'] for l in lines)
    print(f'{name}: scenes {len(out)} total {total}s ({total/60:.2f} min) narration {vo:.1f}s air {(1 - vo / total) * 100:.0f}%')
    if not quiet:
        for s in out: print(f"  {s['name']:10s} {s['start']:7.2f} +{s['dur']:5.2f}  " + ' '.join(f'{k}={v}' for k, v in s['cues'].items() if not k.startswith(('L_', 'E_'))))
    return out
