"""Narration through the ElevenLabs API (key injected by the proxy): one take per chunk, with character timestamps, then cut into lines.
  python3 h1/vv_el.py gen k01 k02 ...     -> tts/ev/vincent/src/kNN.mp3 + kNN.align.json   (never re-generates an existing take)
  python3 h1/vv_el.py cut                 -> tts/ev/vincent/lines/*.wav, durs.json, words.json, stretch.json
Voice: Michael C. Vincent uju3wxzG5OhpWcoi3SMy, model eleven_v4 (the TropicGames narrator)."""
import json, os, sys, base64, re, subprocess, requests, numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); VD = f'{ROOT}/tts/ev/vincent'; SRC = f'{VD}/src'; os.makedirs(SRC, exist_ok=True)
VOICE, MODEL, SR = 'uju3wxzG5OhpWcoi3SMy', 'eleven_v4', 48000
EL = json.load(open(f'{ROOT}/tts/ev/el_text.json')); CH = {c['id']: c for c in json.load(open(f'{VD}/chunks.json'))}
def text(cid): return '\n\n'.join(EL[l] for l in CH[cid]['lines'])
def gen(cid):
    mp3 = f'{SRC}/{cid}.mp3'
    if os.path.exists(mp3): print('exists', cid); return
    r = requests.post(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_192', headers={'xi-api-key': 'proxy', 'Content-Type': 'application/json'},
                      json={'text': text(cid), 'model_id': MODEL}, timeout=600)
    r.raise_for_status(); d = r.json(); open(mp3, 'wb').write(base64.b64decode(d['audio_base64']))
    json.dump({'text': text(cid), 'alignment': d['alignment'], 'normalized_alignment': d.get('normalized_alignment')}, open(f'{SRC}/{cid}.align.json', 'w'))
    print('got', cid, len(text(cid)), 'chars', flush=True)
def level(a):
    w = int(.05 * SR); e = np.sqrt(np.convolve(a ** 2, np.ones(w) / w, 'same')); act = e > e.max() * 10 ** (-30 / 20); rms = np.sqrt(np.mean(a[act] ** 2))
    a = a / rms * 10 ** (-23 / 20); c = 10 ** ((-23 + 17) / 20); return np.tanh(a / c) * c
def cut():
    from vv_words import words
    os.makedirs(f'{VD}/lines', exist_ok=True); durs, wt = {}, {}
    for cid, c in CH.items():
        al = json.load(open(f'{SRC}/{cid}.align.json')); txt = al['text']; A = al['alignment']; cs, st, en = A['characters'], A['character_start_times_seconds'], A['character_end_times_seconds']
        assert ''.join(cs) == txt, cid
        tmp = f'{SRC}/_{cid}.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{SRC}/{cid}.mp3', '-ac', '1', '-ar', str(SR), tmp], check=True); y, _ = sf.read(tmp); os.remove(tmp); y = level(y)
        pos = 0; spans = []
        for l in c['lines']:
            i = txt.index(EL[l], pos); j = i + len(EL[l]); pos = j
            nb = [k for k in range(i, j) if not cs[k].isspace()]; spans.append((l, i, j, st[nb[0]], en[nb[-1]]))
        # cut points: the real pauses in the audio, found from its loudness. The character timestamps drift by up to a few tenths of a second,
        # so cutting on them chopped the start or end of words (Rachel heard it as the voice freezing). Each line boundary goes to the pause nearest it.
        h = int(.01 * SR); nf = len(y) // h; E = 10 * np.log10((y[:nf * h].reshape(nf, h) ** 2).mean(1) + 1e-12); pk = np.percentile(E, 95); q = E < pk - 30
        P = []; f = 0
        while f < nf:
            if q[f]:
                g = f
                while g < nf and q[g]: g += 1
                if g - f >= 5 or f == 0 or g == nf: P.append((f / 100, g / 100))
                f = g
            else: f += 1
        T = len(y) / SR; cuts = []
        for n in range(len(spans) - 1):
            t = (spans[n][4] + spans[n + 1][3]) / 2; lo = cuts[-1][1] if cuts else 0
            cc = [p for p in P if p[0] >= lo and abs((p[0] + p[1]) / 2 - t) < .7]
            if not cc: print('NO PAUSE', cid, spans[n][0], round(t, 2)); cc = [(t - .01, t + .01)]
            cuts.append(min(cc, key=lambda p: abs((p[0] + p[1]) / 2 - t) - .4 * min(p[1] - p[0], .5)))
        first = [p for p in P if p[1] <= spans[0][3] + .3]; a_first = max(0., (first[-1][1] if first else 0.) - .04)
        last = [p for p in P if p[0] >= spans[-1][4] - .3 and p[1] - p[0] >= .1]; b_last = min(T, (last[0][0] + .06) if last else T)
        for n, (l, i, j, a, b) in enumerate(spans):
            a0 = a_first if n == 0 else max(cuts[n - 1][0], cuts[n - 1][1] - .05)
            b0 = b_last if n == len(spans) - 1 else min(cuts[n][1], cuts[n][0] + .08)
            z = y[int(a0 * SR):int(b0 * SR)].copy(); fi, fo = int(.02 * SR), int(.04 * SR); z[:fi] *= np.linspace(0, 1, fi); z[-fo:] *= np.linspace(1, 0, fo)
            sf.write(f'{VD}/lines/{l}.wav', z, SR, subtype='PCM_16'); durs[l] = round(len(z) / SR, 3)
            ws = []
            for m in re.finditer(r"[A-Za-z0-9'’$%.,-]+", EL[l]):
                tok = m.group(0); k0, k1 = i + m.start(), i + m.end() - 1
                for w in words(tok): ws.append([w, round(max(0., st[k0] - a0), 3), round(max(0., en[k1] - a0), 3)])
            if [w for w, _, _ in ws] == words(EL[l]): wt[l] = ws
            else: print('word mismatch', l)
        print(cid, 'cut', len(c['lines']), 'lines', round(len(y) / SR, 1), 's')
    json.dump(durs, open(f'{VD}/durs.json', 'w'), indent=1); json.dump(wt, open(f'{VD}/words.json', 'w'), indent=1)
    if not os.path.exists(f'{VD}/stretch.json'): json.dump({}, open(f'{VD}/stretch.json', 'w'))
    print('lines', len(durs), 'narration', round(sum(durs.values()), 1), 's')
if __name__ == '__main__':
    if sys.argv[1] == 'gen':
        from concurrent.futures import ThreadPoolExecutor
        with ThreadPoolExecutor(3) as ex: list(ex.map(gen, sys.argv[2:]))
    else: cut()
