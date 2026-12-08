"""replace the source of named scenes in a part file (part 1 lives in build.py):  from rep import rep; rep(2, 'dfx', " B('dfx', ...),")"""
import re, os
R = os.path.dirname(os.path.abspath(__file__))
def rep(n, name, new):
    f = f'{R}/build.py' if str(n) == '1' else f'{R}/p{n}.py'; s = open(f).read()
    m = re.search(r"\n ?[BS]\('%s',.*?(?=\n ?(?:[BS]\(|CH\(|\]))" % re.escape(name), s, re.S)
    assert m, f'{n}:{name} not found'
    new = new.strip('\n'); assert new.rstrip().endswith(','), name
    open(f, 'w').write(s[:m.start()] + '\n' + new + s[m.end():])

def _block(n, name):
    f = f'{R}/build.py' if str(n) == '1' else f'{R}/p{n}.py'; s = open(f).read()
    m = re.search(r"\n ?[BS]\('%s',.*?(?=\n ?(?:[BS]\(|CH\(|\]))" % re.escape(name), s, re.S); assert m, f'{n}:{name} not found'
    return f, s, m
def _call(b, head):
    """the span of the first call starting with `head` (e.g. "photo('riva128'") inside block b, with its trailing comma and spaces"""
    i = b.index(head); j = b.index('(', i); d = 0; q = None; k = j
    while True:
        ch = b[k]
        if q:
            if ch == '\\': k += 1
            elif ch == q: q = None
        elif ch in '\'"': q = ch
        elif ch == '(': d += 1
        elif ch == ')':
            d -= 1
            if d == 0: break
        k += 1
    k += 1; m = re.match(r'\s*,?[ \t]*', b[k:]); return i, k + (m.end() if m else 0)
def drop(n, name, head):
    """remove one element call from a scene:  drop(2, 'nine', "photo('riva128'")"""
    f, s, m = _block(n, name); b = m.group(0); i, k = _call(b, head); nb = b[:i] + b[k:]
    nb = re.sub(r",\s*\]", "]", nb); open(f, 'w').write(s[:m.start()] + nb + s[m.end():])
def sub(n, name, old, new):
    f, s, m = _block(n, name); b = m.group(0); assert b.count(old) == 1, (n, name, old, b.count(old)); open(f, 'w').write(s[:m.start()] + b.replace(old, new) + s[m.end():])
def shift(n, name, dx):
    """move every element of a scene that has an explicit x by dx pixels"""
    f, s, m = _block(n, name); b = m.group(0); nb = re.sub(r"\bx=(\d+)", lambda q: f"x={max(0, int(q.group(1)) + dx)}", b); open(f, 'w').write(s[:m.start()] + nb + s[m.end():])
