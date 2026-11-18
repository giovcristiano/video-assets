"""Voice audition, step 1 (no audio needed): from each take's measured pauses and word times (tts/ev/takes.json) work out where every line
sits in the take, how long it is, when each cue word starts and where the held pause in the last line goes. Writes tts/ev/<voice>/*.json,
then builds one cold-open timeline per voice (rm/src/cv_<voice>.json) and rm/src/cv_all.json for the renderer.   python3 h1/cv_prep.py"""
import json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = json.load(open(f'{ROOT}/tts/ev/takes.json')); K = T['keys']
LINES = ['co1', 'co2', 'co3', 'co4', 'co5', 'co6', 'co7', 'co8', 'co10', 'co11']; LKEY = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L10', 'L11']
CUES = {'co2|posts': 'posts', 'co2|every': 'every', 'co2|immediately': 'immediately', 'co2|stop using': 'stop', 'co3|official': 'official', 'co4|supply': 'supply', 'co4|a tag': 'a_tag',
        'co4|adversaries': 'adversaries', 'co5|Chinese': 'Chinese', 'co5|Russian': 'Russian', 'co6|AI lab': 'AI', 'co6|San Francisco': 'San', 'co8|investors': 'investors',
        'co8|nine hundred': 'n965', 'co10|Anthropic': 'Anthropic', 'co11|scared': 'scared', 'co11|and then': 'and', 'co11|most powerful': 'most'}
LEAD, TRAIL, PAUSE = .06, .12, .80     # silence kept before / after a line (like the old narrator's files); the length of the held pause before "and then"
def prep(vid):
    v = T['voices'][vid]; sil = v['sil']; w = dict(zip(K, v['w'])); p = dict(zip(K, v['p'])); dur = v['dur']
    a, b = [0.0], []
    for i in range(1, len(LINES)):
        s = w[LKEY[i]]; c = [x for x in sil if s - .5 <= x[1] <= s + .15]; assert c, (vid, LINES[i], s)
        x = min(c, key=lambda x: abs(x[1] - s)); a.append(round(max(x[0] + .02, x[1] - LEAD), 3)); b.append(round(x[0] + min(TRAIL, (x[1] - x[0]) / 2), 3))
    last = sil[-1]; b.append(round(last[0] + TRAIL, 3) if last[1] >= dur - .08 else dur)
    seg = {l: [a[i], b[i]] for i, l in enumerate(LINES)}; durs = {l: round(b[i] - a[i], 3) for i, l in enumerate(LINES)}
    def onset(k):
        s, e = w[k], p[k]; between = [x for x in sil if x[1] > e - .25 and x[0] < s]                 # a real pause between the previous word and this one
        if between: return max(between[-1][1], s - .12)                                             # the word starts where the pause ends (the transcript tends to run late)
        return e + .06 if s - e >= .18 else s                                                        # no pause there, so a long gap is a timing error: start right after the previous word
    cues = {}
    for key, k in CUES.items():
        l = key.split('|')[0]; cues[key] = round(max(.03, onset(k) - seg[l][0]), 3)
    s, e = w['and'], p['and']; c = [x for x in sil if e - .6 <= x[1] <= s + .15 and x[0] > w['scared']]
    if c:
        x = list(c[-1])
        for y in reversed(c[:-1]):                                                                   # a breath can split one pause in two: count it as one
            if x[0] - y[1] < .15: x[0] = y[0]
        g = x[1] - x[0]; pos = x[1] - .03
    else: g = max(0, s - e); pos = onset('and') - .03
    extra = round(min(.55, max(0., PAUSE - g)), 2); pos = round(pos - seg['co11'][0], 3)
    cues['co11|and then'] = pos                                                                      # build() moves this cue to the end of the held pause
    os.makedirs(f'{ROOT}/tts/ev/{vid}', exist_ok=True)
    for nm, x in (('seg', seg), ('durs', durs), ('cues', cues), ('stretch', {'co11': [[pos, extra]]})): json.dump(x, open(f'{ROOT}/tts/ev/{vid}/{nm}.json', 'w'), indent=1)
    return seg, durs, cues, g, extra
if __name__ == '__main__':
    allv = {}
    for vid in T['order']:
        v = T['voices'][vid]; src = v.get('same_as', vid)
        if 'same_as' not in v:
            seg, durs, cues, g, extra = prep(vid)
            print(vid, v['name'], 'speech', round(sum(durs.values()), 1), 's; pause before "and then"', round(g, 2), '+', extra)
        else:
            os.makedirs(f'{ROOT}/tts/ev/{vid}', exist_ok=True)
            for nm in ('seg', 'durs', 'cues', 'stretch'): json.dump(json.load(open(f'{ROOT}/tts/ev/{src}/{nm}.json')), open(f'{ROOT}/tts/ev/{vid}/{nm}.json', 'w'), indent=1)
        code = f"from build import SAMPLE; from tl import build; build(SAMPLE[:10], 'cv_{vid}', quiet={vid != 'v01'})"
        r = subprocess.run([sys.executable, '-c', code], cwd=f'{ROOT}/h1', env={**os.environ, 'H1_VOICE': vid}, capture_output=True, text=True)
        print(r.stdout.strip() or r.stderr[-800:]); allv[vid] = json.load(open(f'{ROOT}/rm/src/cv_{vid}.json'))
    json.dump({k: allv[k] for k in allv if 'same_as' not in T['voices'][k]}, open(f'{ROOT}/rm/src/cv_all.json', 'w'))
