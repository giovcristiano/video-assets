"""Wire a film's extension chapters (engine/<key>_ext.py: EXT, EXT_TAKES) into its script, once.
usage: python3 apply_ext.py <key>   -> patches <key>_script.py (idempotent) and writes <key>/vo/take<n>.txt for the new takes"""
import sys, os, importlib
k = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__))
p = f'{here}/{k}_script.py'
s = open(p).read()
block = f"""
# --- extension to 20+ minutes (27 Nov 2026): new chapters go in before the verdict ---
from {k}_ext import EXT, EXT_TAKES
_iv = [i for i, (x, _) in enumerate(S) if x[0] == 'v'][0]
S[_iv:_iv] = EXT
TAKES.update(EXT_TAKES)
"""
if f'from {k}_ext import' not in s:
    marker = "\nif __name__ == '__main__':"
    assert marker in s
    s = s.replace(marker, block + marker, 1)
    open(p, 'w').write(s)
sys.path.insert(0, here)
m = importlib.import_module(f'{k}_script'); E = importlib.import_module(f'{k}_ext')
ids = [i for i, _ in m.S]; assert len(ids) == len(set(ids)), 'duplicate ids'
os.makedirs(f'{here}/../{k}/vo', exist_ok=True)
for n, chs in E.EXT_TAKES.items():
    txt = '\n'.join(t for i, t in E.EXT if i[0] in chs)
    assert len(txt) < 2900, (n, len(txt))
    open(f'{here}/../{k}/vo/take{n}.txt', 'w').write(txt)
    print(k, 'take', n, chs, len(txt), 'chars')
print(k, 'total words', sum(len(t.split()) for _, t in m.S), 'chapters', ''.join(dict.fromkeys(i[0] for i in ids)))
