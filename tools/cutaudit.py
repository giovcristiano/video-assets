#!/usr/bin/env python3
"""cutaudit.py <root> <label>:<vo file>:<words json>:<clip start in video, s> ...
For every inserted pause: is the cut point inside silence, or does it split a sound? Reports how many ms of sound leak across the pause and how loud, and the video time."""
import json,subprocess,sys,numpy as np
SR=48000
def dec(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,dtype=np.float32).astype(np.float64)
def env(v,hop=.005,win=.010):
    h=int(hop*SR); w=int(win*SR); n=(len(v)-w)//h
    e=np.array([np.sqrt(np.mean(v[i*h:i*h+w]**2)) for i in range(n)]); return 20*np.log10(e+1e-9),hop
root=sys.argv[1]; bad=[]; tot=0
for a in sys.argv[2:]:
    lab,vo,wj,off=a.split(':'); off=float(off); J=json.load(open(f'{root}/audio/{wj}')); v=dec(f'{root}/audio/{vo}'); E,hop=env(v)
    sp=np.percentile(E,90); floor=np.percentile(E,5); thr=max(floor+12,sp-32)   # "sound" threshold
    lead=J.get('lead',0.0); W=[x for x in J.get('words',[]) if x.get('type','word')=='word']; shift=0
    for c,g in J['cuts']:
        tot+=1; i=int(c/hop); snd=E>thr
        # contiguous sound run that contains or touches the cut (+-10 ms)
        lo=i; 
        while lo>0 and snd[lo-1]: lo-=1
        hi=i
        while hi<len(snd)-1 and snd[hi]: hi+=1
        inside=snd[max(0,i-2):i+3].any()
        before_ms=(i-lo)*hop*1000 if snd[max(0,i-1)] else 0   # sound right before the cut, since last silence
        after_ms=(hi-i)*hop*1000 if snd[min(len(snd)-1,i)] else 0     # sound continuing right after the cut
        pk_b=E[lo:i].max() if i>lo else -99; pk_a=E[i:hi].max() if hi>i else -99
        vid=off+lead+c+shift; shift+=g
        prev=[x['text'] for x in W if x['end']<=c+.05][-2:]; nxt=[x['text'] for x in W if x['start']>=c-.05][:3]
        if inside and (before_ms>=15 and after_ms>=15):
            kind='SPLITS A SOUND'
        elif before_ms>=25 and pk_b>thr+6: kind='sound right up to the cut'
        elif after_ms>=25 and pk_a>thr+6: kind='sound starts right at the cut'
        else: kind=None
        if kind and min(before_ms,after_ms)>=15:
            sev='clear' if (min(pk_b,pk_a)>sp-22 and min(before_ms,after_ms)>=30) else 'faint'
            bad.append((lab,vid,c,g,kind,before_ms,pk_b-sp,after_ms,pk_a-sp,' '.join(prev),' '.join(nxt),sev))
print(f'{tot} pause points checked; {len(bad)} split a sound')
for b in bad:
    m=int(b[1]//60); s=b[1]-60*m
    print(f'  [{b[11]:5s}] {b[0]:6s} video {m}:{s:05.2f}  pause {b[3]:.2f}s  {b[5]:.0f} ms of sound before the pause (peak {b[6]:+.0f} dB vs speech), {b[7]:.0f} ms continues after  | …{b[9]} || {b[10]}…')
