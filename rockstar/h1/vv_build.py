"""Re-voice the film with an ElevenLabs narrator: cut the generated chunks into the film's lines and work out every cue time.
  python3 h1/vv_build.py <voice> <file.mp3>=k01,k02,… [<file2.mp3>=…]      (chunks inside a file are separated by 3 s of digital silence)
Line boundaries: forced alignment of the chunk's words (PocketSphinx) snapped to the take's real pauses, cross-checked by warping the old
narrator's lines onto the take.  Cue times: the cue word's onset from the forced alignment of each line.
Writes tts/ev/<voice>/lines/*.wav, durs.json, words.json (word times per line, indexed like words(vo text): what h1/tl.py reads), cues.json, stretch.json, report.json.
If a file does not split into the expected number of chunks on its 3 s silences, it is cut from the chunk lengths in chunk_durs.json instead."""
import json, os, sys, subprocess, difflib, numpy as np, soundfile as sf, librosa
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vv_lib import warp, silences, SR as SR16
from vv_words import words, pron
from pocketsphinx import Decoder
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SR = 48000; LEAD, TRAIL = .06, .12
V = {l: t for _, l, t in json.load(open(f'{ROOT}/tts/vo.json'))}; EL = json.load(open(f'{ROOT}/tts/ev/el_text.json')); CACHE = json.load(open(f'{ROOT}/v6/cues.json'))
dec = Decoder(samprate=16000, loglevel='FATAL')
def level(a):
    w = int(.05 * SR); e = np.sqrt(np.convolve(a ** 2, np.ones(w) / w, 'same')); act = e > e.max() * 10 ** (-30 / 20); rms = np.sqrt(np.mean(a[act] ** 2))
    a = a / rms * 10 ** (-23 / 20); c = 10 ** ((-23 + 17) / 20); return np.tanh(a / c) * c
def align(y16, ws):
    """forced alignment: [(word, start, end)] for exactly the words in `ws`, or None"""
    for w in set(ws):
        if not pron(dec, w): return None
    try:
        dec.set_align_text(' '.join(ws)); dec.start_utt(); dec.process_raw((np.clip(y16, -1, 1) * 32767).astype(np.int16).tobytes(), full_utt=True); dec.end_utt()
        out = [(s.word.split('(')[0], s.start_frame / 100, s.end_frame / 100) for s in dec.seg() if s.word not in ('<s>', '</s>', '<sil>', '(NULL)')]
    except Exception as e: return None
    return out if [w for w, _, _ in out] == ws else None
def cut_chunk(y, lines, rep):
    """-> {lid: (a, b)} seconds inside the chunk"""
    y16 = librosa.resample(y, orig_sr=SR, target_sr=SR16); sil = silences(y, SR); n = len(y) / SR
    ws = [words(EL[l]) for l in lines]; flat = [w for x in ws for w in x]; al = align(y16, flat)
    idx = np.cumsum([0] + [len(x) for x in ws]); sp = [al[i][1] if al else None for i in idx[:-1]]
    if all(os.path.exists(f'{ROOT}/tts/lines/{l}.wav') for l in lines):          # a placeholder take exists: cross-check the boundaries by warping it onto this take
        ref = []; rs = []; t = 0
        for l in lines:
            k, sr = sf.read(f'{ROOT}/tts/lines/{l}.wav'); k = librosa.resample(k, orig_sr=sr, target_sr=SR16); rs.append(t); ref += [k, np.zeros(int(.4 * SR16))]; t += len(k) / SR16 + .4
        f, cost = warp(np.concatenate(ref), y16, .02); dt = [f(r) for r in rs]
    else:                                                                          # no placeholder (SpaceX film): the forced alignment stands alone; the fallback is the position in the text
        cs = np.cumsum([0] + [len(EL[l]) + 12 for l in lines]); dt = [n * c / cs[-1] for c in cs[:-1]]; cost = 0.; dt = [sp[i] if sp[i] is not None else dt[i] for i in range(len(lines))]
    first = np.flatnonzero(np.abs(y) > np.abs(y).max() * .03)[0] / SR; a = [max(0., first - LEAD)]; b = []; used = -1
    for i in range(1, len(lines)):
        est = sp[i] if sp[i] is not None else dt[i]; c = [(j, x) for j, x in enumerate(sil) if j > used and abs(x[1] - est) < .9]
        if sp[i] is not None and abs(sp[i] - dt[i]) > .6: rep['disagree'].append((lines[i], round(sp[i], 2), round(dt[i], 2)))
        if not c:                                # the narrator ran two lines together: cut in the short gap right before the first word, end the previous line after its last word
            fine = [x for x in silences(y, SR, min_len=.06) if abs(x[1] - est) < .35]; pe = al[idx[i] - 1][2] if al else est - .2; rep['nopause'].append((lines[i], round(est, 2)))
            if fine: x = min(fine, key=lambda q: abs(q[1] - est)); a.append(max(x[0] + .01, x[1] - LEAD)); b.append(min(pe + .08, a[-1] - .01))
            else: a.append(est - LEAD); b.append(min(pe + .08, est - LEAD - .01))
            continue
        j, x = min(c, key=lambda q: abs(q[1][1] - est)); used = j; a.append(max(x[0] + .02, x[1] - LEAD)); b.append(x[0] + min(TRAIL, (x[1] - x[0]) / 2))
    last = np.flatnonzero(np.abs(y) > np.abs(y).max() * .03)[-1] / SR; b.append(min(n, last + TRAIL))
    return {l: (a[i], b[i]) for i, l in enumerate(lines)}, (al is not None), cost
def cut_words(z, lid, cut, rep):
    """take edit: remove the run of words `cut` (as words() gives them) from a line's audio, from just after the word before it to just
    before the word after it, with a 15 ms crossfade -> (audio, seconds removed).  Unchanged if the words cannot be found."""
    y16 = librosa.resample(z, orig_sr=SR, target_sr=SR16); ew = words(EL[lid]); al = align(y16, ew)
    hit = [k for k in range(1, len(ew) - len(cut)) if ew[k:k + len(cut)] == cut]
    if not al or not hit: rep.setdefault('edit_failed', []).append(lid); return z, 0.
    i = hit[0]; t0 = al[i - 1][2] + .04; t1 = al[i + len(cut)][1] - .03
    if t1 - t0 < .1: rep.setdefault('edit_failed', []).append(lid); return z, 0.
    x = int(.015 * SR); A = z[:int(t0 * SR)]; B = z[int(t1 * SR):]; f = np.linspace(1, 0, x)
    out = np.concatenate([A[:-x], A[-x:] * f + B[:x] * f[::-1], B[x:]])
    rep.setdefault('edits', []).append((lid, ' '.join(cut), round(t0, 3), round(t1, 3))); return out, (len(z) - len(out)) / SR
def cue_times(lid, y, rep):
    """every cue phrase of this line -> seconds from the start of the line file"""
    keys = [k for k in CACHE if k.split('|', 1)[0] == lid]
    if not keys: return {}
    y16 = librosa.resample(y, orig_sr=SR, target_sr=SR16); ew = words(EL[lid]); kw = words(V[lid]); al = align(y16, ew); out = {}
    sm = difflib.SequenceMatcher(None, kw, ew, autojunk=False); mp = {}
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        for i in range(i1, i2): mp[i] = j1 + (i - i1 if tag == 'equal' else min(int((i - i1) * (j2 - j1) / max(1, i2 - i1)), max(0, j2 - j1 - 1))) if j2 > j1 else j1
    g = None
    for k in keys:
        ph = k.split('|', 1)[1]; t = V[lid]; i = t.find(ph); i = t.lower().find(ph.lower()) if i < 0 else i
        if i < 0: rep['nophrase'].append(k); continue
        wi = min(mp.get(len(words(t[:i])), len(ew) - 1), len(ew) - 1)
        if al: out[k] = round(max(.03, al[wi][1]), 3)
        else:
            if g is None: kk, sr = sf.read(f'{ROOT}/tts/lines/{lid}.wav'); g, _ = warp(librosa.resample(kk, orig_sr=sr, target_sr=SR16), y16, .01); rep['dtw_lines'].append(lid)
            out[k] = round(max(.03, g(CACHE[k] + .04) - .04), 3)
    return out
def word_times(lid, y, rep):
    """[[word, start, end], ...] for words(vo text) of this line, seconds from the start of the line file (None if nothing could be aligned)"""
    y16 = librosa.resample(y, orig_sr=SR, target_sr=SR16); ew = words(EL[lid]); kw = words(V[lid]); al = align(y16, ew)
    if al:
        sm = difflib.SequenceMatcher(None, kw, ew, autojunk=False); mp = {}
        for tag, i1, i2, j1, j2 in sm.get_opcodes():
            for i in range(i1, i2): mp[i] = (j1 + (i - i1 if tag == 'equal' else min(int((i - i1) * (j2 - j1) / max(1, i2 - i1)), max(0, j2 - j1 - 1)))) if j2 > j1 else min(j1, len(ew) - 1)
        return [[w, round(al[min(mp.get(i, len(ew) - 1), len(ew) - 1)][1], 3), round(al[min(mp.get(i, len(ew) - 1), len(ew) - 1)][2], 3)] for i, w in enumerate(kw)]
    if not os.path.exists(f'{ROOT}/tts/lines/{lid}.wav'): rep['unaligned'].append(lid); return None
    kk, sr = sf.read(f'{ROOT}/tts/lines/{lid}.wav'); k16 = librosa.resample(kk, orig_sr=sr, target_sr=SR16); ka = align(k16, kw)      # the placeholder's own word times, warped onto this take
    if not ka: rep['unaligned'].append(lid); return None
    g, _ = warp(k16, y16, .01); rep['dtw_lines'].append(lid); return [[w, round(max(0., g(a)), 3), round(max(0., g(b)), 3)] for w, a, b in ka]
if __name__ == '__main__':
    voice = sys.argv[1]; VD = f'{ROOT}/tts/ev/{voice}'; os.makedirs(f'{VD}/lines', exist_ok=True); CH = {c['id']: c for c in json.load(open(f'{VD}/chunks.json'))}
    ld = lambda n: json.load(open(f'{VD}/{n}.json')) if os.path.exists(f'{VD}/{n}.json') else {}
    durs, cues, wt, rep = ld('durs'), ld('cues'), ld('words'), dict(disagree=[], nopause=[], nophrase=[], dtw_lines=[], unaligned=[], chunks={}); CD = ld('chunk_durs'); ED = ld('edits')
    for arg in sys.argv[2:]:
        path, ids = arg.split('='); ids = ids.split(','); tmp = f'{VD}/_in.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ac', '1', '-ar', str(SR), '-c:a', 'pcm_s24le', tmp], check=True); x, _ = sf.read(tmp); os.remove(tmp)
        q = np.abs(x) < 10 ** (-66 / 20); ed = np.flatnonzero(np.diff(np.r_[0, q.astype(np.int8), 0])); gaps = [(s, e) for s, e in zip(ed[::2], ed[1::2]) if e - s > 2.4 * SR]
        cutp = [0] + [int((s + e) / 2) for s, e in gaps if e < len(x) - .1 * SR] + [len(x)]; parts = [x[cutp[i]:cutp[i + 1]] for i in range(len(cutp) - 1)]; parts = [p for p in parts if np.abs(p).max() > .01]
        if len(parts) != len(ids):               # no clean 3 s silences: cut from the known chunk lengths, snapped to the quietest point nearby
            print(path, len(parts), 'pieces found for', len(ids), 'chunks: cutting from chunk_durs.json', flush=True); assert all(i in CD for i in ids), 'chunk_durs.json lacks these chunks'
            tot = sum(CD[i] for i in ids); gap = max(0., (len(x) / SR - tot) / max(1, len(ids) - 1)); parts = []; t = 0.; env = np.abs(x)
            for k, i in enumerate(ids):
                a0 = int(max(0, t - .2) * SR); t += CD[i]; b0 = int(min(len(x) / SR, t + gap / 2) * SR) if k < len(ids) - 1 else len(x); parts.append(x[a0:b0]); t += gap
            rep.setdefault('cut_by_length', []).append(path)
        for cid, y in zip(ids, parts):
            nz = np.flatnonzero(np.abs(y) > 1e-4); y = level(y[max(0, nz[0] - int(.3 * SR)):nz[-1] + int(.3 * SR)]); lines = CH[cid]['lines']; seg, ok, cost = cut_chunk(y, lines, rep)
            nxt = [seg[l][0] for l in lines[1:]] + [len(y) / SR]; kd = sum(sf.info(f'{ROOT}/tts/lines/{l}.wav').duration if os.path.exists(f'{ROOT}/tts/lines/{l}.wav') else 0 for l in lines) or 1; nd = 0
            for l, n in zip(lines, nxt):
                a, b = seg[l]; e = min(b + .12, n - .01, len(y) / SR); z = y[int(a * SR):int(e * SR)].copy(); fi, fo = int(.006 * SR), int(.07 * SR); z[:fi] *= np.linspace(0, 1, fi); z[-fo:] *= np.linspace(1, 0, fo)
                cl = 0.
                if ED.get(l, {}).get('cut'): z, cl = cut_words(z, l, ED[l]['cut'], rep); EL[l] = ED[l].get('el', ED[l]['text']) if cl else EL[l]; V[l] = EL[l] if cl else V[l]   # the line now says the edited text
                sf.write(f'{VD}/lines/{l}.wav', z, SR, subtype='PCM_16'); durs[l] = round(b - a - cl, 3); nd += b - a; cues.update(cue_times(l, z, rep))
                w = word_times(l, z, rep)
                if w: wt[l] = w
                else: wt.pop(l, None)
            rep['chunks'][cid] = dict(dur=round(len(y) / SR, 1), lines=len(lines), aligned=ok, dtw_cost=round(cost, 3), speed_vs_old=round(nd / kd, 3)); print(cid, rep['chunks'][cid], flush=True)
    for n, o in (('durs', durs), ('cues', cues), ('words', wt), ('report', rep)): json.dump(o, open(f'{VD}/{n}.json', 'w'), indent=1)
    if not os.path.exists(f'{VD}/stretch.json'): json.dump({}, open(f'{VD}/stretch.json', 'w'))
    print('take edits', rep.get('edits'), 'failed', rep.get('edit_failed'))
    print('lines', len(durs), 'cues', len(cues), '| boundary disagreements', rep['disagree'], '| no pause', rep['nopause'], '| phrase not found', rep['nophrase'], '| lines timed by warping', rep['dtw_lines'], '| lines with no word times (cues fall back to position in the text)', rep['unaligned'])
