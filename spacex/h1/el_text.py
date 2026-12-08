"""Narration text for this film: one text per line for BOTH the placeholder voice and ElevenLabs (real spellings, normal numbers,
a few safety respellings). Writes tts/ev/el_text.json, tts/vo.json and tts/ev/vincent/chunks.json.   python3 h1/el_text.py"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = json.load(open(f'{ROOT}/script/script.json'))
FIX = [
 (r'\bZip2\b', 'Zip Two'), (r'\bxAI\b', 'x-A-I'), (r'\bTRW\b', 'T-R-W'), (r'Falcon 1\b', 'Falcon One'), (r'Falcon 9\b', 'Falcon Nine'),
 (r'Kwajalein', 'Kwajalin'), (r'3:22 in the afternoon', 'Three twenty-two in the afternoon'), (r'\b0\.6\b', 'zero point six'),
 (r'3\.8-billion-dollar', '3.8 billion dollar'), (r'300-million-dollar', '300 million dollar'), (r'\b9,600\b', 'nine thousand six hundred'),
 (r'\bUS\b', 'U.S.'), (r'\bCNBC\b', 'C-N-B-C'),
]
def el(t):
    for a, b in FIX: t = re.sub(a, b, t)
    return t
if __name__ == '__main__':
    out = {x['id']: el(x['text']) for x in S}
    json.dump(out, open(f'{ROOT}/tts/ev/el_text.json', 'w'), indent=1, ensure_ascii=False)
    json.dump([[x['part'], x['id'], out[x['id']]] for x in S], open(f'{ROOT}/tts/vo.json', 'w'), indent=0, ensure_ascii=False)
    chunks = []
    for p in sorted({x['part'] for x in S}):
        ids = [x['id'] for x in S if x['part'] == p]; tot = sum(len(out[i]) + 2 for i in ids); n = max(1, -(-tot // 1850)); per = tot / n; cur = []; acc = 0
        for i in ids:
            L = len(out[i]) + 2
            if cur and len([c for c in chunks if c['part'] == p]) < n - 1 and acc + L / 2 > per:
                chunks.append(dict(part=p, lines=cur)); cur = []; acc = 0
            cur.append(i); acc += L
        if cur: chunks.append(dict(part=p, lines=cur))
    if len(chunks) > 1 and len(chunks[-1]['lines']) == 1: chunks[-2]['lines'] += chunks[-1]['lines']; chunks.pop()   # the outro rides with the last chunk
    for k, c in enumerate(chunks, 1): c['id'] = f'k{k:02d}'; c['text'] = '\n\n'.join(out[l] for l in c['lines']); c['chars'] = len(c['text'])
    json.dump(chunks, open(f'{ROOT}/tts/ev/vincent/chunks.json', 'w'), indent=1, ensure_ascii=False)
    print('lines', len(out), 'chars', sum(map(len, out.values())), '| chunks', len(chunks), 'chars', sum(c['chars'] for c in chunks))
    for c in chunks: print(c['id'], 'part', c['part'], len(c['lines']), 'lines', c['chars'], 'chars', c['lines'][0], '…', c['lines'][-1])
    ch = {l: 1 for l in out if re.search(r'[A-Z]{3,}|\d[A-Za-z]|[A-Za-z]\d|\d\.\d|\d,\d', out[l])}
    print('lines with caps/number tokens left to eyeball:'); [print(' ', l, '|', out[l][:170]) for l in ch]
