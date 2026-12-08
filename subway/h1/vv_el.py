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
        for n, (l, i, j, a, b) in enumerate(spans):
            nxt = spans[n + 1][3] if n + 1 < len(spans) else len(y) / SR
            a0 = max(0., a - .06); b0 = min(b + .18, nxt - .06, len(y) / SR)
            # end of the line: the last sample above -45 dB before b0 (the timestamps can end early on a trailing consonant)
            z = y[int(a0 * SR):int(b0 * SR)].copy(); fi, fo = int(.006 * SR), int(.05 * SR); z[:fi] *= np.linspace(0, 1, fi); z[-fo:] *= np.linspace(1, 0, fo)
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
