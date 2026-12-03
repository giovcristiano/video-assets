#!/usr/bin/env python3
"""Box-side: spec.json (from plan_spec.py) -> downloads free-licence Commons photos/videos -> plan.json for build.py.
python3 resolve.py <animal_dir>   (dir holds spec.json, mix.wav, cues.json)"""
import json, sys, os, re, time, urllib.parse, urllib.request, urllib.error, subprocess, random
D=sys.argv[1]; spec=json.load(open(f'{D}/spec.json')); os.makedirs(f'{D}/media',exist_ok=True)
UA={'User-Agent':'survivia-docs/1.0 (documentary research)'}
CLIPS='/root/surv/clips'
def get(u,binary=False):
    for k in range(10):
        try:
            r=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=300).read()
            return r if binary else json.loads(r)
        except urllib.error.HTTPError as e:
            if e.code==429: time.sleep(int(e.headers.get('retry-after','10'))+2+3*k); continue
            if e.code==404: return None
            time.sleep(3)
        except Exception: time.sleep(5)
    return None
cache={}
def search(q,video):
    key=(q,video)
    if key in cache: return cache[key]
    r=get('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode({'action':'query','format':'json','generator':'search',
        'gsrsearch':q+(' filetype:video' if video else ' filetype:bitmap'),'gsrnamespace':6,'gsrlimit':40,
        'prop':'imageinfo','iiprop':'url|size|mime|mediatype|extmetadata','iiurlwidth':2560,'iiextmetadatafilter':'LicenseShortName|Artist'})) or {}
    c=[]
    for p in sorted(r.get('query',{}).get('pages',{}).values(), key=lambda p:p.get('index',0)):
        ii=p['imageinfo'][0]; m=ii.get('extmetadata',{}); lic=m.get('LicenseShortName',{}).get('value','?')
        if not re.search(r'CC0|Public domain|CC BY|PD',lic,re.I) or re.search(r'NC|ND',lic): continue
        if video:
            if not ii['mime'].startswith('video/') or ii.get('width',0)<640: continue
        else:
            if ii['mime'] not in ('image/jpeg','image/png','image/webp') or ii['width']<1280 or ii['width']<ii['height']*1.05: continue
        art=re.sub(r'\s+',' ',re.sub('<[^>]+>','',m.get('Artist',{}).get('value',''))).strip()[:80]
        c.append(dict(title=p['title'],url=(ii['url'] if video else ii.get('thumburl') or ii['url']),lic=lic,art=art))
    cache[key]=c; time.sleep(0.5); return c
def fetch(c):
    ext=os.path.splitext(urllib.parse.urlparse(c['url']).path)[1].lower() or '.bin'
    fn=f"{D}/media/"+re.sub(r'[^A-Za-z0-9._-]','_',c['title'][5:])[:80]+ext
    if not os.path.exists(fn):
        b=get(c['url'],True)
        if not b: return None
        open(fn,'wb').write(b)
    return fn
def dur(f):
    try: return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
    except Exception: return 0
used={}; credits=[]; plan=[]; vids=[]
aiclips=sorted(f for f in os.listdir(CLIPS) if f.startswith(spec['animal']+'_')) if os.path.isdir(CLIPS) else []
for k,sh in enumerate(spec['shots']):
    s=dict(start=sh['start'],end=sh['end'])
    if sh['kind']=='AI' and os.path.exists(f"{CLIPS}/{sh['clip']}.mp4"):
        s.update(kind='AI',file=f"{CLIPS}/{sh['clip']}.mp4",**{'in':0.0})
    elif sh['kind'] in ('MV','AI'):
        # real star-animal video, rotating through clips and in-points; fall back to an AI clip segment
        if not vids:
            for c in search(spec['star'],True)[:25]:
                f=fetch(c)
                if f and dur(f)>=3: vids.append([f,dur(f),0.0,c])
        pick=None
        for v in sorted(vids,key=lambda v:v[2]):
            if v[2]+3<=v[1]: pick=v; break
        if pick:
            s.update(kind='MV',file=pick[0],**{'in':pick[2]}); pick[2]+=sh['end']-sh['start']+1; credits.append(pick[3])
        elif aiclips:
            f=aiclips[k%len(aiclips)]; s.update(kind='AI',file=f"{CLIPS}/{f}",**{'in':random.choice([0.0,1.0,2.0])})
        else: s.update(kind='PH',file=None,query=spec['star'])
    if sh['kind']=='PH' or s.get('kind')=='PH':
        q=sh.get('query') or spec['star']; u=used.setdefault(q,set()); pick=None
        for c in search(q,False):
            if c['title'] not in u: pick=c; break
        if not pick: pick=(search(q,False) or search(spec['star'],False) or [None])[0]
        if pick:
            u.add(pick['title']); f=fetch(pick); s.update(kind='PH',file=f); credits.append(pick)
    if not s.get('file'):
        s=dict(plan[-1]) if plan else s; s.update(start=sh['start'],end=sh['end'])
    plan.append(s); print(k,s.get('kind'),os.path.basename(s.get('file') or ''),flush=True)
# end card background: dark sunset photo held under the two lines
ec=spec['endcard']; T=dur(f'{D}/mix.wav')
bg=(search('sunset silhouette dark sky',False) or [None])[0]
plan.append(dict(start=ec['start'],end=T,kind='PH',file=fetch(bg) if bg else plan[-1]['file'])); credits.append(bg) if bg else None
plan[-2]['end']=ec['start']
cues=json.load(open(f'{D}/cues.json'))
json.dump(dict(shots=plan,cues=cues,audio=f'{D}/mix.wav',endcard=ec,font_dir='/root/surv/fonts'),open(f'{D}/plan.json','w'),indent=0)
with open(f'{D}/credits.tsv','w') as f:
    for c in credits:
        if c: f.write(f"{c['title']}\t{c['art']}\t{c['lic']}\n")
print('plan', len(plan))
