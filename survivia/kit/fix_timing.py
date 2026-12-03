#!/usr/bin/env python3
"""Real caption/shot timing from the audio itself.
python3 fix_timing.py <animal_dir> <star_query>
needs in dir: mix.wav (or mix.m4a), script.txt, ai.tsv, kw.tsv ; writes words.json, sents.json, cues.json, captions.srt, spec.json
Uses faster-whisper (word timestamps) then aligns the known script words to the recognised words."""
import json, re, sys, os, difflib, subprocess
D=sys.argv[1]; star=sys.argv[2]; os.chdir(D)
if not os.path.exists('mix.wav'): subprocess.run(['ffmpeg','-v','error','-y','-i','mix.m4a','-ar','48000','mix.wav'],check=True)
if not os.path.exists('words.json'):
    from faster_whisper import WhisperModel
    dev='cuda' if os.environ.get('FW_CUDA')=='1' else 'cpu'
    m=WhisperModel('medium.en',cpu_threads=min(32,os.cpu_count()),device=dev,compute_type='float16' if dev=='cuda' else 'int8')
    segs,_=m.transcribe('mix.wav',language='en',word_timestamps=True,vad_filter=False,beam_size=5,condition_on_previous_text=False)
    W=[dict(w=w.word.strip(),s=round(w.start,3),e=round(w.end,3)) for sg in segs for w in sg.words]
    json.dump(W,open('words.json','w'))
W=json.load(open('words.json'))
norm=lambda t:re.sub(r"[^a-z0-9]","",t.lower())
txt=open('script.txt').read().replace('\n',' ')
P=txt.replace('a.m.','a§m§').replace('p.m.','p§m§')
ss=[s.strip().replace('a§m§','a.m.').replace('p§m§','p.m.') for s in re.split(r'(?<=[.?!])\s+',P) if s.strip()]
# script tokens with sentence index
tok=[];own=[]
for i,s in enumerate(ss):
    for w in s.split():
        n=norm(w)
        if n: tok.append(n); own.append(i)
asr=[norm(w['w']) for w in W]
sm=difflib.SequenceMatcher(None,tok,asr,autojunk=False)
T=[None]*len(tok)
for a,b,n in sm.get_matching_blocks():
    for k in range(n): T[a+k]=(W[b+k]['s'],W[b+k]['e'])
matched=sum(t is not None for t in T)
# interpolate gaps
idx=[k for k,t in enumerate(T) if t]
for k in range(len(T)):
    if T[k] is None:
        lo=max([j for j in idx if j<k],default=None); hi=min([j for j in idx if j>k],default=None)
        if lo is None: T[k]=(T[hi][0],T[hi][0])
        elif hi is None: T[k]=(T[lo][1],T[lo][1])
        else:
            f=(k-lo)/(hi-lo); x=T[lo][1]+(T[hi][0]-T[lo][1])*f; T[k]=(x,x)
sents=[]
for i,s in enumerate(ss):
    ks=[k for k,o in enumerate(own) if o==i]
    sents.append(dict(text=s,start=round(T[ks[0]][0],3),end=round(T[ks[-1]][1],3),toks=ks))
# captions: chunk sentences, time each chunk by its own words
def chunks(s):
    if len(s)<=62: return [s]
    cs=[m.end() for m in re.finditer(r',\s',s)]
    if not cs:
        w=s.split(); h=len(w)//2; return chunks(' '.join(w[:h]))+chunks(' '.join(w[h:]))
    c=min(cs,key=lambda c:abs(c-len(s)/2))
    return chunks(s[:c].strip().rstrip(','))+chunks(s[c:].strip())
cues=[]
for s in sents:
    ks=s['toks']; p=0
    for c in chunks(s['text']):
        n=len([w for w in c.split() if norm(w)]); kk=ks[p:p+n] or ks[-1:]; p+=n
        cues.append([T[kk[0]][0],T[kk[-1]][1],c])
# hold each cue until the next starts (max +0.8 s), never overlap
for k in range(len(cues)):
    nxt=cues[k+1][0] if k+1<len(cues) else cues[k][1]+0.8
    cues[k][1]=round(max(cues[k][1],min(nxt,cues[k][1]+0.8)),3); cues[k][0]=round(cues[k][0],3)
    if k+1<len(cues): cues[k][1]=min(cues[k][1],cues[k+1][0])
for s in sents: s.pop('toks')
json.dump(sents,open('sents.json','w'),indent=0); json.dump(cues,open('cues.json','w'))
def ts(x):
    h=int(x//3600); m=int(x%3600//60); s=x%60; return f"{h:02d}:{m:02d}:{int(s):02d},{int(round((s-int(s))*1000))%1000:03d}"
with open('captions.srt','w') as f:
    for i,(a,b,c) in enumerate(cues,1): f.write(f"{i}\n{ts(a)} --> {ts(b)}\n{c}\n\n")
print('words',len(W),'script tokens',len(tok),'matched',matched,f'({100*matched/len(tok):.1f}%)','sents',len(sents),'cues',len(cues))
# rebuild shot plan on the real timings
here=os.path.dirname(os.path.abspath(__file__))
a=os.path.basename(os.path.abspath(D)); os.chdir('..')
subprocess.run([sys.executable,os.path.join(here,'plan_spec.py'),a,star],check=True)
