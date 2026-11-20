"""print the source of named scenes:  python3 h1/showsrc.py <part> <scene> [scene...]   (part 1 lives in build.py)"""
import sys, re, os
R = os.path.dirname(os.path.abspath(__file__)); n = sys.argv[1]; f = f'{R}/build.py' if n == '1' else f'{R}/p{n}.py'; s = open(f).read()
for name in sys.argv[2:]:
    m = re.search(r"\n ?[BS]\('%s',.*?(?=\n ?(?:[BS]\(|CH\(|\]))" % re.escape(name), s, re.S)
    print(m.group(0).strip('\n') if m else f'?? {name}'); print()
