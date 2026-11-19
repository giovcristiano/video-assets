import json, re, numpy as np, soundfile as sf
from pocketsphinx import Decoder, get_model_path
S = json.load(open('script20.json'))
chs = [S['intro']] + S['chapters']
def spoken(p):
    p = re.sub(r"/[^/]*ˈ[^/]*/", lambda m: "Zeland's" if m.group(0).endswith("dz/") else "Zeland", p)
    return re.sub(r"\[[^\]]*\]\s*", "", p).strip()
def toks(p):  # display words + normalized keys
    out = []
    for raw in spoken(p).replace('—', ' ').replace('...', ' ').split():
        k = re.sub(r"[^a-z0-9']", "", raw.lower().replace('’', "'")).strip("'")
        if k: out.append((raw, k))
    return out
DIC = set(l.split()[0] for l in open(get_model_path() + '/en-us/cmudict-en-us.dict'))
if __name__ == '__main__':
    oov = set()
    for ch in chs:
        for p in ch['paras']:
            for raw, k in toks(p):
                if k not in DIC: oov.add(k)
    print(sorted(oov))

PRON = {'better\'s': 'B EH T ER Z', 'crazes': 'K R EY Z IH Z', 'fandoms': 'F AE N D AH M Z', 'heaviness': 'HH EH V IY N AH S',
        'overvaluing': 'OW V ER V AE L Y UW IH NG', 'pendulums': 'P EH N JH AH L AH M Z', 'transurfing': 'T R AE N S ER F IH NG',
        'zeland': 'Z EH L AA N D', "zeland's": 'Z EH L AA N D Z', 'ons': 'AA N Z', 'frailing': 'F R EY L IH NG', 'glimpsing': 'G L IH M P S IH NG', 'knuckling': 'N AH K L IH NG', 'positivity': 'P AA Z AH T IH V AH T IY', 'reframes': 'R IY F R EY M Z', 'sneakiest': 'S N IY K IY AH S T', "soul's": 'S OW L Z', 'tufti': 'T UW F T IY'}
SUB = {'2am': ['two', 'a', 'm'], '2000s': ['two', 'thousands']}
def words_of(ch):
    W = []  # (display, key, [subtokens], para)
    for pi, p in enumerate(ch['paras']):
        for raw in spoken(p).replace('—', ' ').replace('...', ' ').replace('…', ' ').split():
            k = re.sub(r"[^a-z0-9'-]", "", raw.lower().replace('’', "'")).strip("'-")
            if not k: continue
            subs = []
            for part in k.split('-'):
                part = part.strip("'")
                if not part: continue
                subs += SUB.get(part, [part])
            W.append({'w': k.replace('-', ''), 'd': raw, 'subs': subs, 'para': pi})
    return W
def run(wav='vo/narration16.wav', durs=None, CH=None, out='align.json'):
    global chs
    if CH is not None: chs = CH
    a, sr = sf.read(wav); a = a.astype(np.float64)
    hop = 160; env = np.sqrt(np.convolve(a * a, np.ones(400) / 400, 'same'))[::hop]  # 10ms frames
    thr = 0.006
    bounds = [0.0]; acc = 0.0
    for d in durs[:-1]:
        acc += d; i0, i1 = int((acc - .9) * 100), int((acc + .9) * 100)
        quiet = env[i0:i1] < thr; best = (0, 0); run_s = None
        for j, qv in enumerate(list(quiet) + [False]):
            if qv and run_s is None: run_s = j
            if not qv and run_s is not None:
                if j - run_s > best[1] - best[0]: best = (run_s, j)
                run_s = None
        b = (i0 + (best[0] + best[1]) / 2) / 100; bounds.append(b)
        print(f"expected {acc:8.3f} -> boundary {b:8.3f} (quiet run {(best[1]-best[0])/100:.2f}s)")
    bounds.append(len(a) / sr)
    outl = []
    for ci, ch in enumerate(chs):
        s0, s1 = bounds[ci], bounds[ci + 1]; seg = a[int(s0 * sr):int(s1 * sr)]
        pcm = (np.clip(seg, -1, 1) * 32767).astype(np.int16).tobytes()
        Wd = words_of(ch); flat = [s for x in Wd for s in x['subs']]
        d = Decoder(samprate=16000, bestpath=False)
        for wd in set(flat):
            if wd not in DIC:
                if wd in PRON: d.add_word(wd, PRON[wd], True)
                else: print('NO PRON', wd)
        d.set_align_text(' '.join(flat))
        d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
        d.set_alignment(); d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
        al = [(x.name, x.start / 100, (x.start + x.duration) / 100) for x in d.get_alignment()]
        al = [x for x in al if not x[0].startswith('<') and x[0] != '<sil>' and not x[0].startswith('[')]
        assert len(al) == len(flat), (ci, len(al), len(flat))
        k = 0
        for x in Wd:
            n = len(x['subs']); x['t0'] = round(al[k][1], 3); x['t1'] = round(al[k + n - 1][2], 3); k += n; del x['subs']
        outl.append({'id': ch['id'], 'start': round(s0, 3), 'end': round(s1, 3), 'words': Wd})
        print(ch['id'], f"{s0:.2f}-{s1:.2f}", len(Wd), 'words; first', Wd[0]['t0'], 'last', Wd[-1]['t1'], 'seg', round(s1 - s0, 2))
    json.dump(outl, open(out, 'w'))
