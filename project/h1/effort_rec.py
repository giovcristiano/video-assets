"""Record what a part's mix places (music beds and sound effects) without rendering any audio:  python3 h1/effort_rec.py <n>  -> JSON on stdout.
Used by h1/effort_data.py to draw the real timeline in the closing "this video" scene."""
import os, sys, json, io, contextlib
n = int(sys.argv[1]); here = os.path.dirname(os.path.abspath(__file__))
os.environ['H1_TL'] = f'h1_p{n}'; sys.path.insert(0, here)
import mixlib
beds, fxs = [], []
def bed(name, t0, t1, *a, **k): beds.append([round(float(t0), 2), round(float(t1), 2), name])
def bed_auto(name, t0, t1, *a, **k): beds.append([round(float(t0), 2), round(float(t1), 2), name])
def fx(i, at, *a, **k): fxs.append(round(float(at), 2))
def nothing(*a, **k): return (0, 0)
mixlib.bed = bed; mixlib.bed_auto = bed_auto; mixlib.fx = fx
for nm in ('tone', 'chord', 'master', 'put'): setattr(mixlib, nm, nothing)
mixlib.roll = lambda t0, t1, g=-19: fxs.append(round(float(t0), 2))
src = open(f'{here}/mix_p{n}.py').read()
with contextlib.redirect_stdout(io.StringIO()): exec(compile(src, f'mix_p{n}.py', 'exec'), {'__name__': '__main__', '__file__': f'{here}/mix_p{n}.py'})
print(json.dumps({'beds': beds, 'fx': sorted(fxs)}))
