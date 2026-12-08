"""Narration text for this film: one text per line for BOTH the placeholder voice and ElevenLabs (real spellings, normal numbers,
a few safety respellings). Writes tts/ev/el_text.json, tts/vo.json and tts/ev/vincent/chunks.json.   python3 h1/el_text.py"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = json.load(open(f'{ROOT}/script/script.json'))
FIX = [  # order matters (H200 before H20)
 (r'\bCUDA\b', 'Kooda'), (r'\bPriem\b', 'Preem'), (r'\bH200\b', 'H two hundred'), (r'\bH100\b', 'H one hundred'), (r'\bH20\b', 'H twenty'),
 (r'\bA800\b', 'A eight hundred'), (r'GTX 580s', 'G-T-X five eighties'), (r'DGX-1', 'D-G-X One'), (r'\bNV1\b', 'N-V-One'), (r'\b3dfx\b', 'three-D-F-X'),
 (r'RIVA 128', 'Riva one twenty-eight'), (r'GeForce 256', 'G-Force two fifty-six'), (r'\bxAI\b', 'x-A-I'), (r'\bTSMC\b', 'T-S-M-C'), (r'S&P 500', 'S and P 500'),
 (r'\bGroq\b', 'Grok'), (r'LSI Logic', 'L-S-I Logic'), (r'\bAMD\b', 'A-M-D'), (r'\bATI\b', 'A-T-I'), (r'Wachtell Lipton', 'Wocktell Lipton'),
 (r'\bCPU\b', 'C-P-U'), (r'\bGPU\b', 'G-P-U'), (r'\bIPO\b', 'I-P-O'),
]
def el(t):
    for a, b in FIX: t = re.sub(a, b, t)
    return t
if __name__ == '__main__':
    out = {x['id']: el(x['text']) for x in S}
    json.dump(out, open(f'{ROOT}/tts/ev/el_text.json', 'w'), indent=1, ensure_ascii=False)
    json.dump([[x['part'], x['id'], out[x['id']]] for x in S], open(f'{ROOT}/tts/vo.json', 'w'), indent=0, ensure_ascii=False)
    chunks = []; target = 1750
    for p in sorted({x['part'] for x in S}):
        ids = [x['id'] for x in S if x['part'] == p]; tot = sum(len(out[i]) + 2 for i in ids); n = max(1, -(-tot // 1850)); per = tot / n; cur = []; acc = 0
        for i in ids:
            L = len(out[i]) + 2
            if cur and len([c for c in chunks if c['part'] == p]) < n - 1 and acc + L / 2 > per:
                chunks.append(dict(part=p, lines=cur)); cur = []; acc = 0
            cur.append(i); acc += L
        if cur: chunks.append(dict(part=p, lines=cur))
    # the outro rides with the last chapter's final chunk
    if len(chunks) > 1 and len(chunks[-1]['lines']) == 1: chunks[-2]['lines'] += chunks[-1]['lines']; chunks.pop()
    for k, c in enumerate(chunks, 1): c['id'] = f'k{k:02d}'; c['text'] = '\n\n'.join(out[l] for l in c['lines']); c['chars'] = len(c['text'])
    json.dump(chunks, open(f'{ROOT}/tts/ev/vincent/chunks.json', 'w'), indent=1, ensure_ascii=False)
    print('lines', len(out), 'chars', sum(map(len, out.values())), '| chunks', len(chunks), 'chars', sum(c['chars'] for c in chunks))
    for c in chunks: print(c['id'], 'part', c['part'], len(c['lines']), 'lines', c['chars'], 'chars', c['lines'][0], '…', c['lines'][-1])
    ch = {l: 1 for l in out if re.search(r'[A-Z]{3,}|\d[A-Za-z]|[A-Za-z]\d', out[l])}
    print('lines with caps/number tokens left to eyeball:'); [print(' ', l, '|', out[l][:150]) for l in ch]
