import hashlib, urllib.parse, subprocess, time, sys, os
import sys
items=[l.rstrip('\n').split('\t') for l in open(sys.argv[1] if len(sys.argv)>1 else 'list.tsv') if l.strip()]
ok=0; fail=[]
for n,t in items:
    out=f'w_{n}.jpg'
    if os.path.exists(out) and os.path.getsize(out)>50000: ok+=1; continue
    f=t.replace(' ','_'); h=hashlib.md5(f.encode()).hexdigest(); q=urllib.parse.quote(f)
    name=f'lossy-page1-1920px-{q}.jpg' if t.lower().endswith('.tif') else f'1920px-{q}'
    u=f"https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/{name}"
    r=subprocess.run(['curl','-s','-o',out,'-w','%{http_code}','-m','60','-A','NomicsTubeResearch/1.0 (documentary photo sourcing)',u],capture_output=True,text=True)
    if r.stdout=='200' and os.path.getsize(out)>20000: ok+=1
    else:
        fail.append(n)
        if os.path.exists(out): os.remove(out)
    time.sleep(1.2)
print('ok',ok,'fail',len(fail)); print(' '.join(fail))
