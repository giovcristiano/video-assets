#!/usr/bin/env python3
"""runchunks.py <root> <listfile> [workers] : each line 'page name t0 t1' -> python3 <root>/scripts/render.py page scene name t0 t1"""
import subprocess,sys
from concurrent.futures import ThreadPoolExecutor
root,lst=sys.argv[1],sys.argv[2]; workers=int(sys.argv[3]) if len(sys.argv)>3 else 3
jobs=[l.split() for l in open(lst) if l.strip() and not l.startswith('#')]
def run(j):
    r=subprocess.run(['python3',f'{root}/scripts/render.py',j[0],'scene',j[1],j[2],j[3]],capture_output=True,text=True); return j[1],r.returncode,(r.stdout+r.stderr).strip()[-140:]
with ThreadPoolExecutor(workers) as ex:
    for n,rc,msg in ex.map(run,jobs): print(n,'ok' if rc==0 else 'FAILED '+msg,flush=True)
print('ALL',len(jobs),'jobs',flush=True)
