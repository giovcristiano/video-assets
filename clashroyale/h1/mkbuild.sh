#!/bin/sh
# build.py is assembled from its pieces (head, the three scene files, tail)
cd "$(dirname "$0")"; P=""; for n in 0 1 2 3 4 5 6 7 8 9; do grep -q "^P$n = \[\|^COLD = \[" build_a.py build_b.py build_c.py 2>/dev/null; done
{ cat build_head.py build_a.py; [ -f build_b.py ] && cat build_b.py; [ -f build_c.py ] && cat build_c.py; python3 - <<'PY'
import re
s = open('build_a.py').read() + (open('build_b.py').read() if __import__('os').path.exists('build_b.py') else '') + (open('build_c.py').read() if __import__('os').path.exists('build_c.py') else '')
ns = sorted(int(n) for n in re.findall(r'^P(\d) = \[', s, re.M))
print('PARTS = {0: COLD, ' + ', '.join(f'{n}: P{n}' for n in ns) + '}')
PY
echo 'import footage; footage.apply(PARTS)'
cat build_tail.py; } > build.py
