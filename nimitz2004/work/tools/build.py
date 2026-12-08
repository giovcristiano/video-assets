#!/usr/bin/env python3
"""Script-driven builder for long films.
  build.py PROJ parts   -> PROJ/parts/pNN.txt (narration text per ElevenLabs take)
  build.py PROJ align   -> transcribe PROJ/vo/pNN.mp3 (faster-whisper), join with gaps and holds -> vo/voice.wav, vo/align.json
  build.py PROJ edl     -> PROJ/edl.js + vo/mix.wav (bed + hits + voice)
Script (PROJ/script.txt): '#' comment lines, '%% part' splits ElevenLabs takes, blank line = paragraph.
Inline markers (fire at the next spoken word):
  {s KEY [k=i|p|pd|px] [f=x,y] [z=1.3] [dx=.03] [dy=0]}  new shot          {l[:SEC] LINE1|LINE2}  label (sm: {ls ...})
  {c NAME} quote card (specs.CARDS)   {i NAME} photo print (specs.INS)    {t[:SEC] TEXT} title
  {g} start green tint on current shot   {h[:SEC]} hold with bokeh before the next word (default 3)
"""
import sys, os, re, json, subprocess, importlib.util
import numpy as np
PROJ = os.path.abspath(sys.argv[1]); MODE = sys.argv[2]
SPLIT = float(os.environ.get('NW_SPLIT', 7.0)); PACE = float(os.environ.get('NW_PACE', 5.0))
SR = 48000; START = 1.6; PART_GAP = 0.7; TAIL = 6.0
spec = importlib.util.spec_from_file_location('specs', f'{PROJ}/specs.py'); S = importlib.util.module_from_spec(spec); spec.loader.exec_module(S)

def norm(w): return re.sub(r"[^a-z0-9']", '', w.lower().replace('’', "'"))

def transcribe(f):
    wj = f.replace('.mp3', '.words.json')
    if os.path.exists(wj):  # exact ElevenLabs character timestamps (no whisper needed)
        raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'])
        return np.frombuffer(raw, np.int16).astype(np.float32) / 32768, json.load(open(wj))
    return transcribe_whisper(f)

def transcribe_whisper(f):
    from faster_whisper import WhisperModel
    import scipy.signal as ss
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'])
    a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    m = WhisperModel(os.environ.get('NW_WHISPER', 'small.en'), device='cpu', compute_type='int8', cpu_threads=2)
    segs, _ = m.transcribe(ss.resample_poly(a, 1, 3).astype(np.float32), language='en', word_timestamps=True, condition_on_previous_text=False, beam_size=5)
    return a, [[x.start, x.end, x.word] for s_ in segs for x in s_.words if x.end - x.start > 0.02]

def parse():
    txt = open(f'{PROJ}/script.txt').read()
    parts = [[]]; toks = []; marks = []  # marks: (token_index, kind, arg)
    for line in txt.split('\n'):
        if line.startswith('#'): continue
        if line.strip().startswith('%% part'): parts.append([]); continue
        parts[-1].append(line)
    out_parts = []; part_of_tok = []
    for pi, lines in enumerate(parts):
        body = '\n'.join(lines).strip()
        if not body: continue
        spoken = []
        for m in re.finditer(r'\{([^}]*)\}|([^{]+)', body):
            if m.group(1) is not None:
                inner = m.group(1).strip(); kind, _, arg = inner.partition(' ')
                marks.append((len(toks), kind, arg.strip()))
            else:
                chunk = m.group(2); spoken.append(chunk)
                for w in re.split(r'[\s\-–]+', chunk):
                    if norm(w): toks.append(norm(w)); part_of_tok.append(len(out_parts))
        t = ''.join(spoken)
        t = re.sub(r'[ \t]+', ' ', t); t = re.sub(r' *\n *', '\n', t); t = re.sub(r'\n{3,}', '\n\n', t).strip()
        out_parts.append(t)
    return out_parts, toks, marks, part_of_tok

if __name__ == '__main__' and MODE == 'parts':
    parts, toks, marks, _ = parse(); os.makedirs(f'{PROJ}/parts', exist_ok=True)
    for i, t in enumerate(parts):
        open(f'{PROJ}/parts/p{i + 1:02d}.txt', 'w').write(t); print(f'p{i + 1:02d}', len(t), 'chars', len(t.split()), 'words')
    assert '—' not in ''.join(parts), 'em dash in narration'
    print('total', sum(len(t) for t in parts), 'chars', len(toks), 'words; markers', len(marks))
    sys.exit()

if __name__ == '__main__' and MODE == 'align':
    import scipy.io.wavfile as wv, scipy.signal as ss
    parts, toks, marks, part_of_tok = parse()
    from concurrent.futures import ProcessPoolExecutor
    files = [f'{PROJ}/vo/p{i + 1:02d}.mp3' for i in range(len(parts))]
    with ProcessPoolExecutor(max_workers=min(4, len(files))) as ex: res = list(ex.map(transcribe, files))
    audio, words, off = [np.zeros(int(START * SR), np.float32)], [], START
    for i, (a, ws0) in enumerate(res):
        ws = [[st + off, en + off, w] for st, en, w in ws0]
        words += ws; print(f'p{i + 1:02d}', round(len(a) / SR, 1), 's', len(ws), 'words', flush=True)
        audio += [a, np.zeros(int(PART_GAP * SR), np.float32)]; off += len(a) / SR + PART_GAP
    voice = np.concatenate(audio)
    # whisper tokens (split hyphenated etc.) -> align to script tokens
    wt = []
    for st, en, w in words:
        sub = [norm(x) for x in re.split(r'[\s\-–]+', w) if norm(x)]
        for k, x in enumerate(sub): wt.append((x, st + (en - st) * k / len(sub), st + (en - st) * (k + 1) / len(sub)))
    import difflib
    sm = difflib.SequenceMatcher(None, toks, [x[0] for x in wt], autojunk=False)
    T = [None] * len(toks); Te = [None] * len(toks)
    for a0, b0, n in sm.get_matching_blocks():
        for k in range(n): T[a0 + k] = wt[b0 + k][1]; Te[a0 + k] = wt[b0 + k][2]
    matched = sum(x is not None for x in T); print('matched', matched, 'of', len(toks))
    # interpolate gaps
    known = [i for i, x in enumerate(T) if x is not None]
    for i in range(len(T)):
        if T[i] is None:
            lo = max([k for k in known if k < i], default=None); hi = min([k for k in known if k > i], default=None)
            if lo is None: T[i] = T[hi] - 0.3 * (hi - i)
            elif hi is None: T[i] = Te[lo] + 0.3 * (i - lo)
            else: T[i] = Te[lo] + (T[hi] - Te[lo]) * (i - lo) / (hi - lo)
            Te[i] = T[i] + 0.25
    # holds ({h} with bokeh, {p} silent pause): insert silence before token idx, in marker order
    holds = []
    for a_, k_, _ in marks:
        base_, _, sec_ = k_.partition(':')
        if base_ in ('h', 'p'): holds.append((a_, float(sec_) if sec_ else (3.0 if base_ == 'h' else 2.0), base_))
    cuts = [((Te[ti - 1] + T[ti]) / 2 if ti > 0 else T[0] - 0.3) for ti, _, _ in holds]
    # snap each cut to the middle of the real silence (whisper stretches word starts back; a midpoint cut can clip a word)
    def snap(c):
        lo = max(c - 0.4, 0.0); hi = min(c + 0.9, len(voice) / SR); fr = 0.01; n = int((hi - lo) / fr)
        r = np.array([np.sqrt((voice[int((lo + k * fr) * SR):int((lo + (k + 1) * fr) * SR)] ** 2).mean() + 1e-12) for k in range(n)])
        q = r < 0.006; best = (0, None); k = 0
        while k < n:
            if q[k]:
                j = k
                while j < n and q[j]: j += 1
                if j - k > best[0]: best = (j - k, k)
                k = j
            else: k += 1
        if best[0] >= 8: return lo + (best[1] + best[0] / 2) * fr
        print('WARN no clean silence near cut', round(c, 2), flush=True); return lo + int(np.argmin(r)) * fr
    cuts = [snap(c) for c in cuts]
    shift = 0.0; pieces = []; prev = 0; H = []
    for (ti, sec, kind), cut in zip(holds, cuts):
        ci = int(cut * SR); F = int(0.012 * SR); ramp = (0.5 - 0.5 * np.cos(np.linspace(0, np.pi, F))).astype(np.float32)
        seg = voice[prev:ci].copy()
        if len(seg) > 2 * F: seg[-F:] *= ramp[::-1]
        if prev > 0 and len(seg) > 2 * F: seg[:F] *= ramp
        pieces += [seg, np.zeros(int(sec * SR), np.float32)]; prev = ci
        H.append((cut + shift, sec, kind)); shift += sec
    add = [0.0] * len(T)
    for ti, sec, _ in holds:
        for j in range(ti, len(T)): add[j] += sec
    T = [x + d for x, d in zip(T, add)]; Te = [x + d for x, d in zip(Te, add)]
    last = voice[prev:].copy()
    if prev > 0 and len(last) > int(0.024 * SR): F = int(0.012 * SR); last[:F] *= (0.5 - 0.5 * np.cos(np.linspace(0, np.pi, F))).astype(np.float32)
    pieces.append(last); voice = np.concatenate(pieces)
    vo_end = Te[-1]; D = round(vo_end + TAIL, 2)
    voice = np.concatenate([voice, np.zeros(max(0, int(D * SR) - len(voice)), np.float32)])[:int(D * SR)]
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', f'{PROJ}/vo/voice.flac'], input=(voice * 32767).clip(-32767, 32767).astype(np.int16).tobytes(), check=True)
    json.dump({'T': T, 'Te': Te, 'toks': toks, 'holds': H, 'D': D, 'words': words}, open(f'{PROJ}/vo/align.json', 'w'))
    print('duration', D, 's =', round(D / 60, 2), 'min')
    sys.exit()

if __name__ == '__main__' and MODE == 'edl':
    parts, toks, marks, _ = parse(); A = json.load(open(f'{PROJ}/vo/align.json')); T, Te, D = A['T'], A['Te'], A['D']
    def at(ti): return T[ti] if ti < len(T) else Te[-1] + 1.0
    SH = [{'a': 0, 'b': 0, 'img': None, 'k': 'k'}]; LAB = []; CARDS = []; INS = []; TITLES = []; BOK = []; uses = {}
    hi = 0
    def kv(arg):
        d = {}; rest = []
        for p in arg.split():
            if '=' in p: k, v = p.split('=', 1); d[k] = v
            else: rest.append(p)
        return d, rest
    holds_k = [k for k, (a_, k_, _) in enumerate(marks) if k_.split(':')[0] in ('h', 'p')]
    hsec = {k: A['holds'][n][1] for n, k in enumerate(holds_k)}
    for mk, (ti, kind, arg) in enumerate(marks):
        base, _, dur = kind.partition(':')
        t0 = at(ti) - sum(hsec[k] for k in holds_k if k > mk and marks[k][0] == ti)
        if base == 's':
            d, rest = kv(arg); key = rest[0]
            if key == 'flir':
                v = float(d.get('v', 4)); z = float(d.get('z', 1.15))
                SH.append({'a': t0, 'img': 'flir/f0001.jpg', 'vid': round(v * 15), 'k': 'v', 'f': [.5, .5, z], 't': [.5, .5, z + 0.05], 'g': None}); continue
            fn = next((f for f in os.listdir(f'{PROJ}/assets') if os.path.splitext(f)[0] == key), None); assert fn, 'no asset ' + key
            key = fn; info = S.IMG.get(key, {}); n = uses.get(key, 0); uses[key] = n + 1
            foci = info.get('foci', [(.5, .5)]); fx, fy = foci[n % len(foci)]
            if 'f' in d: fx, fy = map(float, d['f'].split(','))
            z = float(d.get('z', 1.04 if n == 0 else [1.28, 1.4, 1.22][n % 3]))
            dx = float(d.get('dx', [.03, -.03, .02, -.02][n % 4])); dy = float(d.get('dy', 0))
            SH.append({'a': t0, 'img': key, 'k': d.get('k', info.get('k', 'i')), 'f': [fx, fy, z], 't': [fx + dx, fy + dy, z + 0.16], 'g': None})
        elif base in ('h', 'p'):
            cut, sec, kind_ = A['holds'][hi]; hi += 1
            if base == 'h': SH.append({'a': cut, 'img': None, 'k': 'k'}); BOK.append([cut - 0.4, cut + sec + 0.6])
        elif base in ('l', 'ls'):
            LAB.append({'a': t0, 'b': t0 + float(dur or 6), 'text': arg.replace('|', '\n'), 'sm': base == 'ls'})
        elif base == 't':
            TITLES.append({'a': t0, 'b': t0 + float(dur or 5), 'text': arg})
        elif base == 'g':
            SH[-1]['g'] = t0
        elif base == 'c':
            c = dict(S.CARDS[arg]); u = t0 + 1.2
            if c.get('uw'):
                for j in range(ti, min(len(toks), ti + 60)):
                    if toks[j].startswith(norm(c['uw'])): u = at(j); break
            CARDS.append({'a': t0, 'b': t0 + c.get('dur', 6.5), 'u': u, 'side': c.get('side', 'R'), 'top': c.get('top', 300), 'rot': c.get('rot', 1.1), 'html': c['html'], 'src': c['src'], 'sm': c.get('sm', False)})
        elif base == 'i':
            n_ = dict(S.INS[arg]); n_.update({'a': t0, 'b': t0 + n_.pop('dur', 6)}); INS.append(n_)
    end = Te[-1] + 1.2
    SH.append({'a': end, 'img': None, 'k': 'k'}); BOK.append([end - 0.4, D])
    SH.sort(key=lambda s: s['a'])
    for i, s in enumerate(SH): s['b'] = SH[i + 1]['a'] if i + 1 < len(SH) else D + 2
    # split long shots into two or three framings of the same picture
    out_ = []
    for s_ in SH:
        L_ = s_['b'] - s_['a']
        if s_['img'] and not s_.get('vid') and L_ > SPLIT:
            n_ = max(2, round(L_ / PACE)); foci = S.IMG.get(s_['img'], {}).get('foci', [(.5, .5)])
            for j in range(n_):
                c = dict(s_); c['a'] = s_['a'] + L_ * j / n_; c['b'] = s_['a'] + L_ * (j + 1) / n_
                if j:
                    fx, fy = foci[(j + 1) % len(foci)] if len(foci) > 1 else (s_['f'][0] + (.06 if j % 2 else -.06), s_['f'][1])
                    z = s_['f'][2] + (0.22 if j % 2 else -0.12) + 0.06 * j; z = max(1.0, z); dx = -.025 if j % 2 else .025
                    c['f'] = [fx, fy, z]; c['t'] = [fx + dx, fy, z + 0.16]
                    if c.get('g') is not None and c['g'] < c['a']: c['g'] = c['a'] - 5
                out_.append(c)
        else: out_.append(s_)
    SH = out_
    # slow camera: scale each shot's move to its length (moves were tuned for ~14 s shots)
    for s_ in SH:
        if s_['img'] and not s_.get('vid'):
            k_ = min(1.0, (s_['b'] - s_['a']) / 14.0)
            s_['t'] = [s_['f'][i] + (s_['t'][i] - s_['f'][i]) * k_ for i in range(3)]
    open(f'{PROJ}/edl.js', 'w').write('window.EDL=' + json.dumps({'DUR': D, 'X': 1.2, 'VIDN': len(os.listdir(f'{PROJ}/assets/flir')), 'SH': SH, 'LAB': LAB, 'CARDS': CARDS, 'INS': INS, 'TITLES': TITLES, 'BOK': BOK}, indent=0) + ';\n')
    lens = [s['b'] - s['a'] for s in SH if s['img']]
    print('shots', len(lens), 'avg', round(sum(lens) / len(lens), 1), 's, max', round(max(lens), 1), 'min', round(min(lens), 1))
    print('labels', len(LAB), 'cards', len(CARDS), 'prints', len(INS), 'titles', len(TITLES), 'holds', len(A['holds']))
    # ---- mix: voice + slow two-chord drone + air + soft sub hits at title and holds
    import scipy.io.wavfile as wv
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f'{PROJ}/vo/voice.flac', '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'])
    v = np.frombuffer(raw, np.int16).astype(np.float32) / 32768; n = len(v); tt = np.arange(n) / SR
    def pad(notes): return sum(g * np.sin(2 * np.pi * f * tt + ph) * (0.75 + 0.25 * np.sin(2 * np.pi * lf * tt + ph)) for f, g, lf, ph in notes)
    Am = pad([(73.42, .5, .07, 0), (73.9, .35, .05, 1), (110.0, .28, .09, 2), (146.83, .16, .11, .5), (174.61, .10, .06, 3), (220.3, .06, .13, 1.2)])
    Bm = pad([(65.41, .5, .06, 0), (65.8, .3, .05, 2), (98.0, .26, .08, 1), (155.56, .14, .1, .3), (196.0, .09, .07, 2.2)])
    Cm = pad([(61.74, .5, .05, 0), (62.1, .3, .07, 1.5), (92.5, .24, .06, .4), (123.47, .12, .09, 2), (185.0, .07, .05, 1)])
    ph = (tt / 96.0) % 3; wA = np.clip(1 - np.abs(ph - 0), 0, 1) + np.clip(1 - np.abs(ph - 3), 0, 1); wB = np.clip(1 - np.abs(ph - 1), 0, 1); wC = np.clip(1 - np.abs(ph - 2), 0, 1)
    rng = np.random.default_rng(11); noise = rng.standard_normal(n).astype(np.float32)
    k = np.exp(-np.arange(2400) / 500.0); k /= k.sum(); air = np.convolve(noise, k, 'same') * (0.5 + 0.5 * np.sin(2 * np.pi * 0.05 * tt))
    bed = ((Am * wA + Bm * wB + Cm * wC) * 0.055 + air * 0.05).astype(np.float32) * np.minimum(1, tt / 2.5) * np.minimum(1, (D - tt) / 4.0)
    def hit(at_, f=48, g=.2):
        d = tt - at_; return np.where(d > 0, g * np.sin(2 * np.pi * f * d * np.exp(-d * 0.6)) * np.exp(-d * 2.2), 0).astype(np.float32)
    hits = hit(START - 0.6, g=.2)
    for t_ in TITLES: hits += hit(t_['a'] - 0.2, g=.24)
    for cut, sec, kind_ in A['holds']:
        if kind_ == 'h': hits += hit(cut + 0.3, g=.16)
    st = np.stack([v * 0.9 + bed + hits, v * 0.9 + np.roll(bed, 2400) + hits], 1); st /= max(1, np.abs(st).max() / 0.95)
    pcm = (st * 32767).astype(np.int16).tobytes(); del st
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11', '-ar', '48000', f'{PROJ}/vo/mix.flac'], input=pcm, check=True)
    print('mix done, DUR', D)
