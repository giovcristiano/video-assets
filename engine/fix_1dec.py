"""Fixes of 1 Dec 2026 (Rachel), applied to the timing files and the scripts, once (idempotent: works from align_orig.json).
1. "Our arithmetic." said as its own sentence at the end of a line: cut from the voice. The sentence stays in align.json with
   zero length at the line's new end (so scene times that point at it, S_(k, i), land on the end of the line) and 'cut': True.
2. Five lines where "our arithmetic" sat inside a sentence: re-voiced by Trevor in one take (fix_vo/revoice_1dec.mp3,
   copied in as take 99 of each film), with "rough maths" / "roughly".
3. Casino b01: the cut started 0.6 s early, on the tail of "books.", heard as an "S" before "Start".
The script files (<key>_script.py, <key>_ext.py) get the same text, so captions and kits follow.
usage: python3 fix_1dec.py"""
import json, os, re, shutil
ROOT = '/tmp/nteco'
RV = f'{ROOT}/fix_vo/revoice_1dec.mp3'
# re-voiced lines: film, line id, [(src0, src1, text)] in the re-voiced take (pauses measured, words checked with a transcript)
REVOICE = {
    ('cin', 'c07'): [(0.00, 1.46, "So put the two side by side."), (2.04, 4.74, "Here's the rough maths, on AMC's own numbers.")],
    ('cin', 'd10'): [(5.22, 6.26, "That's rough maths again."), (6.74, 9.20, "But it explains every decision a theater makes.")],
    ('cas', 'h06a'): [(9.66, 12.32, "Payroll takes roughly a third of everything they earn.")],
    ('cas', 'p09'): [(12.76, 15.86, "That's roughly 38 percent of everything the casinos won."), (16.30, 17.86, "In Nevada, it's about 10.")],
    ('gas', 'q10'): [(18.34, 20.54, "That's rough maths, on the industry's averages."), (21.00, 23.28, "But it explains everything that comes next.")],
}
FILMS = ['gas', 'cin', 'cas', 'air', 'nfl', 'gym', 'cst']
OURS = re.compile(r'\s*Our arithmetic\.\s*$')
log = []

for k in FILMS:
    p = f'{ROOT}/{k}/vo/align.json'
    po = f'{ROOT}/{k}/vo/align_orig.json'
    if not os.path.exists(po):
        shutil.copy(p, po)
    AL = json.load(open(po))
    for i, a in AL.items():
        if (k, i) in REVOICE:
            new = REVOICE[(k, i)]
            a.update(take=99, src0=new[0][0], src1=new[-1][1],
                     sent=[dict(src0=s0, src1=s1, text=tx) for s0, s1, tx in new])
            log.append((k, i, 'revoiced'))
            continue
        ss = a['sent']
        cut = [n for n, s in enumerate(ss) if OURS.fullmatch(' ' + s['text'].strip()) or s['text'].strip() == 'Our arithmetic.']
        if not cut:
            continue
        assert cut == [len(ss) - 1] and len(ss) > 1, (k, i, [s['text'] for s in ss])
        end = ss[-2]['src1']
        a['src1'] = end
        ss[-1].update(src0=end, src1=end, cut=True)
        log.append((k, i, 'cut'))
    if k == 'cas':           # the "S" before "Start": begin on the word itself (Scribe: "Start" 27.48 to 28.34, voiced from 28.09)
        b = AL['b01']
        assert abs(b['src0'] - 27.46) < 0.01
        b['src0'] = 28.03; b['sent'][0]['src0'] = 28.03
        log.append((k, 'b01', 'start moved 27.46 -> 28.03'))
    json.dump(AL, open(p, 'w'), indent=0)
    if any(x[0] == k and x[2] == 'revoiced' for x in log):
        shutil.copy(RV, f'{ROOT}/{k}/trevor/{k}_trevor_part99.mp3')

# the scripts
TEXT = {
    ('cin', 'c07'): "So put the two side by side. Here's the rough maths, on AMC's own numbers.",
    ('cin', 'd10'): "That's rough maths again. But it explains every decision a theater makes.",
    ('cas', 'h06a'): "Payroll takes roughly a third of everything they earn.",
    ('cas', 'p09'): "That's roughly 38 percent of everything the casinos won. In Nevada, it's about 10.",
    ('gas', 'q10'): "That's rough maths, on the industry's averages. But it explains everything that comes next.",
}
for k in FILMS:
    for f in (f'{ROOT}/engine/{k}_script.py', f'{ROOT}/engine/{k}_ext.py'):
        if not os.path.exists(f):
            continue
        s = open(f).read()
        s2 = re.sub(r' Our arithmetic\.(?=")', '', s)
        for (kk, i), tx in TEXT.items():
            if kk == k:
                s2 = re.sub(r"\('%s', \"[^\"]*\"\)" % i, lambda m: "('%s', \"%s\")" % (i, tx), s2)
        s2 = s2.replace("# q: one station, one year (our arithmetic)", "# q: one station, one year (rough maths)")
        if s2 != s:
            open(f, 'w').write(s2)
for x in log:
    print(*x)
print(len([x for x in log if x[2] == 'cut']), 'cut,', len([x for x in log if x[2] == 'revoiced']), 'revoiced')
