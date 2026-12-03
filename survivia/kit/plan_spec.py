# python3 plan_spec.py <animal> <star_query> : sents.json + ai.tsv + kw.tsv -> spec.json (shots with kind AI/PH/MV + query), endcard timing
import json, sys, re
a,star=sys.argv[1],sys.argv[2]
S=json.load(open(f'{a}/sents.json'))
ai=[l.rstrip('\n').split('\t') for l in open(f'{a}/ai.tsv') if not l.startswith('#') and l.strip()]
kw=[l.rstrip('\n').split('\t') for l in open(f'{a}/kw.tsv') if l.strip()] if __import__('os').path.exists(f'{a}/kw.tsv') else []
# end card: from the last "Twenty-four hours." sentence
ei=max(i for i,s in enumerate(S) if s['text'].startswith('Twenty-four hours'))
ci=max(i for i,s in enumerate(S) if s['text'].startswith('Could you survive'))
body=S[:ei]
shots=[]; cur=None
for i,s in enumerate(body):
    if cur and (s['end']-cur['start']<=9.0) and (cur['end']-cur['start']<4.5):
        cur['end']=s['end']; cur['sents'].append(i); continue
    if cur: shots.append(cur)
    cur=dict(start=s['start'],end=s['end'],sents=[i])
shots.append(cur)
# split long shots
out=[]
for sh in shots:
    d=sh['end']-sh['start']
    if d>8.2:
        n=int(d//6.5)+1; L=d/n
        for k in range(n): out.append(dict(start=sh['start']+k*L,end=sh['start']+(k+1)*L,sents=sh['sents'],part=k))
    else: out.append(sh)
shots=out
# contiguous: each shot ends where the next starts
for k in range(len(shots)-1): shots[k]['end']=shots[k+1]['start']
shots[-1]['end']=S[ei]['start']
text=lambda sh:' '.join(S[i]['text'] for i in sh['sents'])
used=set()
for n,(cue,prompt,q) in enumerate(ai):
    si=next(i for i,s in enumerate(S) if cue in s['text'] or cue in ' '.join(x['text'] for x in S[max(0,i-2):i+1]))
    cands=[k for k,sh in enumerate(shots) if si in sh['sents'] and k not in used] or [k for k,sh in enumerate(shots) if k not in used and abs(sh['start']-S[si]['start'])<15]
    k=min(cands,key=lambda k:abs(shots[k]['start']-S[si]['start'])); used.add(k)
    shots[k].update(kind='AI',clip=f'{a}_{n:02d}')
mv=0
for k,sh in enumerate(shots):
    if 'kind' in sh: continue
    t=text(sh).lower(); hit=None
    for pat,kind,q in kw:
        if re.search(pat,t): hit=(kind,q); break
    if hit: sh.update(kind=hit[0],query=hit[1])
    else: sh.update(kind='MV',query=star); mv+=1
spec=dict(animal=a,star=star,shots=[{x:sh[x] for x in sh if x!='sents'}|{'text':text(sh)[:120]} for sh in shots],
          endcard=dict(start=round(S[ei]['start'],2),start2=round(S[ci]['start'],2),line1='You have twenty-four hours.',line2='Could you survive?'))
json.dump(spec,open(f'{a}/spec.json','w'),indent=1)
from collections import Counter
print(a,len(shots),Counter(sh['kind'] for sh in shots),'end',spec['endcard'])
