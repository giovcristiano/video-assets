import json, re, numpy as np, soundfile as sf
from pocketsphinx import Decoder, get_model_path
chs = json.load(open('/home/claude/mw/mw_script.json'))['chapters']
IPA = {"/vɑˈdim zɛˈlɑndz/": "Vadim Zeland's", "/zɛˈlɑndz/": "Zeland's", "/dəˈwɪt/": "DeWitt", "/ˈhɑːrtmuːt ˈneɪvən/": "Hartmut Neven", "/dɔɪtʃ/": "Deutsch", "/ˈdiːoʊʃi/": "Diósi", "/ˌiː tiː ˈeɪtʃ/": "ETH"}
def spoken(p):
    for k, v in IPA.items(): p = p.replace(k, v)
    return re.sub(r"\[[^\]]*\]\s*", "", p).strip()
def deacc(s): return s.replace('ö', 'o').replace('ó', 'o').replace('é', 'e')
def toks(p):  # display words + normalized keys
    out = []
    for raw in spoken(p).replace('—', ' ').replace('...', ' ').split():
        k = re.sub(r"[^a-z0-9']", "", deacc(raw.lower()).replace('’', "'")).strip("'")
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

PRON = {"zeland": "Z EH L AA N D", "zeland's": "Z EH L AA N D Z", "transurfing": "T R AE N S ER F IH NG", "dewitt": "D AH W IH T", "hartmut": "HH AA R T M UH T", "neven": "N EY V AH N",
        "deutsch": "D OY CH", "diosi": "D IY OW SH IY", "tegmark": "T EH G M AA R K", "schrodinger": "SH R OW D IH NG ER", "schrodinger's": "SH R OW D IH NG ER Z", "decoherence": "D IY K OW HH IH R AH N S",
        "septillion": "S EH P T IH L Y AH N", "everett's": "EH V ER IH T S", "eels": "IY L Z", "willow": "W IH L OW", "micrograms": "M AY K R OW G R AE M Z", "superpositions": "S UW P ER P AH Z IH SH AH N Z",
        "oligoporphyrins": "AA L IH G OW P AO R F ER IH N Z", "headcount": "HH EH D K AW N T", "frontman": "F R AH N T M AE N", "optimisation": "AA P T AH M AH Z EY SH AH N", "sceptical": "S K EH P T IH K AH L",
        "defence": "D IH F EH N S", "fuelled": "F Y UW L D", "rubbish": "R AH B IH SH", "multiverses": "M AH L T IY V ER S IH Z", "multiverse": "M AH L T IY V ER S", "maths": "M AE TH S", "metres": "M IY T ER Z", "bohr's": "B AO R Z", "cosmologist": "K AA Z M AA L AH JH IH S T", "heisenberg": "HH AY Z AH N B ER G", "insultingly": "IH N S AH L T IH NG L IY", "lajos": "L AO Y OW SH", "paraphrased": "P EH R AH F R EY Z D", "superposition": "S UW P ER P AH Z IH SH AH N", "tegmark's": "T EH G M AA R K S", "testable": "T EH S T AH B AH L", "mattering": "M AE T ER IH NG"}
NUM = {"1935": "nineteen thirty five", "1950s": "nineteen fifties", "1920s": "nineteen twenties", "1956": "nineteen fifty six", "1957": "nineteen fifty seven", "1959": "nineteen fifty nine", "1970": "nineteen seventy",
       "1982": "nineteen eighty two", "2003": "two thousand three", "2019": "twenty nineteen", "2023": "twenty twenty three", "2024": "twenty twenty four", "2025": "twenty twenty five", "50": "fifty", "70": "seventy", "30": "thirty",
       "36": "thirty six", "15": "fifteen", "51": "fifty one", "mri": "m r i", "ai": "a i", "eth": "e t h", "1950s": "nineteen fifties", "1980s": "nineteen eighties", "1998": "nineteen ninety eight", "2001": "two thousand one"}
SUB = {k: v.split() for k, v in NUM.items()}
def words_of(ch):
    W = []  # (display, key, [subtokens], para)
    for pi, p in enumerate(ch['paras']):
        for raw in spoken(p).replace('—', ' ').replace('...', ' ').replace('…', ' ').split():
            k = re.sub(r"[^a-z0-9'-]", "", deacc(raw.lower()).replace('’', "'").replace('/', '-')).strip("'-")
            if not k: continue
            subs = []
            for part in k.split('-'):
                part = part.strip("'")
                if not part: continue
                subs += SUB.get(part, [part])
            if '%' in raw: subs.append('percent')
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
