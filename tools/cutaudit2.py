#!/usr/bin/env python3
"""cutaudit2.py <root> <label>:<vo file>:<words json>:<clip start in video, s> ...
A pause is safe only when it is inserted inside a real silence. For each pause point: length of the natural silence around it, and the lengths of the sound runs on each side."""
import json,subprocess,sys,numpy as np
SR=48000; HOP=.005
def dec(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,dtype=np.float32).astype(np.float64)
def env(v):
    h=int(HOP*SR); w=int(.010*SR); n=(len(v)-w)//h
    return 20*np.log10(np.array([np.sqrt(np.mean(v[i*h:i*h+w]**2)) for i in range(n)])+1e-9)
root=sys.argv[1]; rows=[]; tot=0
for a in sys.argv[2:]:
    lab,vo,wj,off=a.split(':'); off=float(off); J=json.load(open(f'{root}/audio/{wj}')); v=dec(f'{root}/audio/{vo}'); E=env(v)
    sp=np.percentile(E,92); thr=sp-30; snd=E>thr; n=len(snd)
    # runs
    W=[x for x in J.get('words',[]) if x.get('type','word')=='word']; shift=0; lead=J.get('lead',0.0)
    def run_sil(i,d):   # silent frames from i going in direction d
        k=0; j=i
        while 0<=j<n and not snd[j]: k+=1; j+=d
        return k,j
    for c,g in J['cuts']:
        tot+=1; i=min(n-1,int(c/HOP)); vid=off+lead+c+shift; shift+=g
        if snd[i]:
            Ll=Lr=0; jl=i; jr=i
        else:
            Ll,jl=run_sil(i,-1); Lr,jr=run_sil(i+1,1); Lr+=0
        gap=(Ll+Lr)*HOP*1000
        # sound island before the cut: from jl back to previous silence >=150 ms
        def island(j,d):
            k=j; sil=0; length=0; pk=-99
            while 0<=k<n:
                if snd[k]: sil=0; pk=max(pk,E[k])
                else:
                    sil+=1
                    if sil*HOP>=.15: break
                length+=1; k+=d
            return max(0,(length-sil))*HOP*1000,pk
        ib,pb=island(jl,-1); ia,pa=island(jr,1)
        prev=' '.join(x['text'] for x in W if x['end']<=c+.06)[-28:]; nxt=' '.join(x['text'] for x in W if x['start']>=c-.06)[:28]
        rows.append((lab,vid,c,g,gap,ib,pb-sp,ia,pa-sp,prev,nxt))
flag=[r for r in rows if r[4]<150]
print(f'{tot} pause points; natural silence under 150 ms at {len(flag)} of them')
for r in sorted(flag,key=lambda r:r[1]):
    m=int(r[1]//60); s=r[1]-60*m; frag='FRAGMENT BEFORE PAUSE %d ms'%r[5] if r[5]<380 else ('FRAGMENT AFTER PAUSE %d ms'%r[7] if r[7]<380 else 'mid-phrase')
    print(f'  {r[0]:6s} video {m}:{s:05.2f} raw {r[2]:8.3f} pause {r[3]:.2f}s | natural silence {r[4]:4.0f} ms | sound before {r[5]:5.0f} ms (pk {r[6]:+.0f}) after {r[7]:5.0f} ms (pk {r[8]:+.0f}) | {frag} | …{r[9]} || {r[10]}…')
