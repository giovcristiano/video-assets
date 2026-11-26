# align.py V : word-level forced alignment, one audio file per chapter (new/V/vo/<id>_16.wav) -> new/V/align.json
# IPA names and extra pronunciations come from new/V/pron.json: {"ipa": {"/../": "Name"}, "pron": {"word": "ARPABET"}, "num": {"1957": "nineteen fifty seven"}}
import json, re, sys, numpy as np, soundfile as sf
from pocketsphinx import Decoder, get_model_path
import os
V = sys.argv[1]; B = '/root/transurfer/new/' + V
chs = json.load(open(f'{B}/{V}_script.json'))['chapters']
X = json.load(open(f'{B}/pron.json')) if os.path.exists(f'{B}/pron.json') else {}
IPA0 = {"/ˈbɛsoʊ/": "Besso", "/kɒn/": "Connes", "/ˈwʊtərz/": "Wootters", "/dəˈwɪt/": "DeWitt", "/mɪŋˈkɒfski/": "Minkowski", "/ˈɡɜːrdəl/": "Godel", "/seɪˈnaʊski/": "Sejnowski", "/ˈdʒaɪlə/": "JILA"}
IPA = dict(IPA0, **X.get("ipa", {}))
def spoken(p):
    for k, v in IPA.items(): p = p.replace(k, v)
    return re.sub(r"\[[^\]]*\]\s*", "", p).strip()
import unicodedata
def deacc(s): return ''.join(c for c in unicodedata.normalize('NFKD', s) if not unicodedata.combining(c))
DICP = {}
for l in open(get_model_path() + '/en-us/cmudict-en-us.dict'):
    k, v = l.split(None, 1); DICP.setdefault(k, v.strip())
DIC = set(DICP)
PRON = {"ageing": "EY JH IH NG", "asketh": "AE S K IH TH", "besso's": "B EH S OW Z", "besso": "B EH S OW", "connes": "K AA N", "cosmologist": "K AA Z M AA L AH JH IH S T", "eagleman": "IY G AH L M AH N", "equably": "EH K W AH B L IY", "eternalism": "IH T ER N AH L IH Z AH M", "godel's": "G ER D AH L Z", "jila": "JH AY L AH", "minkowski": "M IH NG K AO F S K IY", "nows": "N AW Z", "postdiction": "P OW S T D IH K SH AH N", "rovelli": "R OW V EH L IY", "sejnowski": "S EY N AW S K IY", "simultaneity": "S AY M AH L T AH N IY AH T IY", "spacetime": "S P EY S T AY M", "unbreak": "AH N B R EY K", "universe's": "Y UW N AH V ER S IH Z", "wootters": "W UH T ER Z", "davoudi": "D AH V UW D IY", "elon": "IY L AA N", "faizal": "F AY Z AH L", "godel": "G ER D AH L", "hossenfelder": "HH AA S AH N F EH L D ER", "infodynamics": "IH N F OW D AY N AE M IH K S", "maths": "M AE TH S", "musk's": "M AH S K S", "tidying": "T AY D IY IH NG", "undecidable": "AH N D IH S AY D AH B AH L", "unimaginably": "AH N IH M AE JH AH N AH B L IY", "vazza": "V AA T S AH", "vopson": "V AA P S AH N", "wolpert's": "W OW L P ER T S", "zhuangzi": "JH W AA NG D Z AH", "zohreh": "Z OW R EH",
        "mariotte": "M AE R IY AA T", "bonnet": "B AA N EY", "helmholtz": "HH EH L M HH OW L T S", "caltech": "K AE L T EH K", "rajesh": "R AA JH EH SH", "rao": "R AW", "anil": "AH N IY L",
        "seth": "S EH TH", "adelson": "AE D AH L S AH N", "mcgurk": "M AH K G ER K", "ramachandran": "R AA M AH CH AA N D R AH N", "neuroscientists": "N UH R OW S AY AH N T IH S T S", "neuroscientist": "N UH R OW S AY AH N T IH S T",
        "colours": "K AH L ER Z", "colour": "K AH L ER", "metres": "M IY T ER Z", "kilometres": "K IH L AA M AH T ER Z", "centre": "S EH N T ER", "travelling": "T R AE V AH L IH NG", "practise": "P R AE K T AH S",
        "checkerboard": "CH EH K ER B AO R D", "overexposed": "OW V ER IH K S P OW Z D", "paintbrushes": "P EY N T B R AH SH IH Z", "unclench": "AH N K L EH N CH", "painkiller": "P EY N K IH L ER", "hallucinates": "HH AH L UW S AH N EY T S",
        "retrained": "R IY T R EY N D", "radiologist": "R EY D IY AA L AH JH IH S T", "overrules": "OW V ER R UW L Z", "thumbnail": "TH AH M N EY L", "bluish": "B L UW IH SH", "thumps": "TH AH M P S", "hallucination": "HH AH L UW S AH N EY SH AH N",
        "fingertip": "F IH NG G ER T IH P", "bowler": "B OW L ER", "superpower": "S UW P ER P AW ER", "cataracts": "K AE T ER AE K T S", "schizophrenia": "S K IH T S AH F R IY N IY AH", "sipping": "S IH P IH NG", "risers": "R AY Z ER Z", "tumour": "T UW M ER"}
NUM = {"1687": "sixteen eighty seven", "1905": "nineteen oh five", "1908": "nineteen oh eight", "1923": "nineteen twenty three", "1949": "nineteen forty nine", "1955": "nineteen fifty five", "1960s": "nineteen sixties", "1967": "nineteen sixty seven", "1971": "nineteen seventy one", "1983": "nineteen eighty three", "1989": "nineteen eighty nine", "1992": "nineteen ninety two", "1994": "nineteen ninety four", "2000": "two thousand", "2013": "twenty thirteen", "1641": "sixteen forty one", "1931": "nineteen thirty one", "1980": "nineteen eighty", "2003": "two thousand three", "2012": "twenty twelve", "2022": "twenty twenty two", "2025": "twenty twenty five", "1867": "eighteen sixty seven", "1660s": "sixteen sixties", "2024": "twenty twenty four", "1999": "nineteen ninety nine", "1995": "nineteen ninety five", "1976": "nineteen seventy six", "2015": "twenty fifteen",
       "1998": "nineteen ninety eight", "1990s": "nineteen nineties", "1700s": "seventeen hundreds", "2009": "two thousand nine", "2016": "twenty sixteen", "mit": "m i t"}
PRON.update(X.get("pron", {})); NUM.update(X.get("num", {}))
SUB = {k: v.split() for k, v in NUM.items()}
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def two(n):
    if n < 20: return ONES[n]
    return TENS[n // 10] + ('' if n % 10 == 0 else ' ' + ONES[n % 10])
def year(y):
    if 2000 <= y <= 2009: return 'two thousand' + ('' if y == 2000 else ' ' + ONES[y - 2000])
    if y % 100 == 0: return two(y // 100) + ' hundred'
    return two(y // 100) + (' oh ' + ONES[y % 100] if y % 100 < 10 else ' ' + two(y % 100))
TENS_PL = {"twenty": "twenties", "thirty": "thirties", "forty": "forties", "fifty": "fifties", "sixty": "sixties", "seventy": "seventies", "eighty": "eighties", "ninety": "nineties", "hundred": "hundreds"}
def auto_sub(part):
    m = re.fullmatch(r"(1[0-9]{3}|20[0-9]{2})", part)
    if m: return year(int(part)).split()
    m = re.fullmatch(r"(1[0-9]{3}|20[0-9]{2})s", part)
    if m:
        w = year(int(part[:-1])).split(); w[-1] = TENS_PL.get(w[-1], w[-1] + 's'); return w
    return None
def poss(w):
    if w.endswith("'s") and w not in DIC and w not in PRON:
        b = w[:-2]
        if b in PRON: return PRON[b] + " Z"
        if b in DIC: return None
    return None

def words_of(ch):
    W = []
    for pi, p in enumerate(ch['paras']):
        for raw in spoken(p).replace('—', ' ').replace('...', ' ').replace('…', ' ').split():
            k = re.sub(r"[^a-z0-9'-]", "", deacc(raw.lower()).replace('’', "'").replace('/', '-')).strip("'-")
            if not k: continue
            subs = []
            for part in k.split('-'):
                part = part.strip("'")
                if not part: continue
                subs += SUB.get(part) or auto_sub(part) or [part]
            W.append({'w': k.replace('-', ''), 'd': raw, 'subs': subs, 'para': pi})
    return W
def pron_of(w):
    if w in PRON: return PRON[w]
    if w.endswith("'s"):
        b = w[:-2]
        if b in PRON: return PRON[b] + " Z"
        if b in DICP: return DICP[b] + " Z"
    if w.endswith("s") and w[:-1] in DICP: return DICP[w[:-1]] + " Z"
    return None
def oov():
    o = set()
    for ch in chs:
        for x in words_of(ch):
            for s in x['subs']:
                if s not in DIC and pron_of(s) is None: o.add(s)
    return sorted(o)
def run():
    outl = []
    for ch in chs:
        a, sr = sf.read(f"{B}/vo/{ch['id']}_16.wav"); a = a.astype(np.float64); assert sr == 16000
        pcm = (np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes()
        Wd = words_of(ch); flat = [s for x in Wd for s in x['subs']]
        d = Decoder(samprate=16000, bestpath=False)
        for wd in set(flat):
            if wd not in DIC: d.add_word(wd, pron_of(wd), True)
        d.set_align_text(' '.join(flat))
        d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
        d.set_alignment(); d.start_utt(); d.process_raw(pcm, full_utt=True); d.end_utt()
        al = [(x.name, x.start / 100, (x.start + x.duration) / 100) for x in d.get_alignment()]
        al = [x for x in al if not x[0].startswith('<') and not x[0].startswith('[')]
        assert len(al) == len(flat), (ch['id'], len(al), len(flat))
        k = 0
        for x in Wd:
            n = len(x['subs']); x['t0'] = round(al[k][1], 3); x['t1'] = round(al[k + n - 1][2], 3); k += n; del x['subs']
        dur = len(a) / sr
        outl.append({'id': ch['id'], 'start': 0.0, 'end': round(dur, 3), 'file': f"{B}/vo/{ch['id']}_48.wav", 'words': Wd})
        gaps = sorted(((Wd[i + 1]['t0'] - Wd[i]['t1'], Wd[i]['d'], Wd[i + 1]['d']) for i in range(len(Wd) - 1)), reverse=True)[:2]
        longw = max(Wd, key=lambda x: x['t1'] - x['t0'])
        print(ch['id'], len(Wd), 'words; first', Wd[0]['t0'], 'last', Wd[-1]['t1'], 'of', round(dur, 2), '| longest word', longw['d'], round(longw['t1'] - longw['t0'], 2), '| biggest gaps', [(round(g, 2), a_, b_) for g, a_, b_ in gaps], flush=True)
    json.dump(outl, open(f'{B}/align.json', 'w'))
if __name__ == '__main__':
    print('OOV:', oov())
    if '--run' in sys.argv: run()
