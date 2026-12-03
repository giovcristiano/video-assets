#!/usr/bin/env python3
"""Box-side: give every job without 'src' a free-licence Commons photo. Searches each job's queries in order,
skips photos already used in the same video, writes jobs_src.json + credits_src.tsv.
python3 picksrc.py jobs.json"""
import json, sys, urllib.parse, urllib.request, urllib.error, time, re
UA={'User-Agent':'survivia-docs/1.0 (documentary research)'}
def api(params):
    u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(params)
    for k in range(10):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60))
        except urllib.error.HTTPError as e:
            if e.code!=429: raise
            time.sleep(int(e.headers.get('retry-after','10'))+2+3*k)
        except Exception: time.sleep(5)
    return {}
cache={}
def search(q):
    if q in cache: return cache[q]
    r=api({'action':'query','format':'json','generator':'search','gsrsearch':q+' filetype:bitmap','gsrnamespace':6,'gsrlimit':40,
           'prop':'imageinfo','iiprop':'url|size|mime|extmetadata','iiurlwidth':1920,'iiextmetadatafilter':'LicenseShortName|Artist'})
    c=[]
    for p in sorted(r.get('query',{}).get('pages',{}).values(), key=lambda p:p.get('index',0)):
        ii=p['imageinfo'][0]; m=ii.get('extmetadata',{}); lic=m.get('LicenseShortName',{}).get('value','?')
        if ii['mime'] not in ('image/jpeg','image/png','image/webp'): continue
        if ii['width']<1100 or ii['width']<ii['height']*1.05: continue
        if not re.search(r'CC0|Public domain|CC BY|PD',lic,re.I) or re.search(r'NC|ND',lic): continue
        art=re.sub(r'\s+',' ',re.sub('<[^>]+>','',m.get('Artist',{}).get('value',''))).strip()[:80]
        c.append(dict(title=p['title'],src=ii.get('thumburl') or ii['url'],lic=lic,art=art))
    cache[q]=c; time.sleep(0.5); return c
jobs=json.load(open(sys.argv[1])); used={}
for j in jobs:
    if j.get('src'): continue
    v=j['video']; u=used.setdefault(v,set()); pick=None
    for q in j['queries']:
        for c in search(q):
            if c['title'] not in u: pick=c; break
        if pick: break
    if not pick:
        for q in j['queries']:
            if search(q): pick=search(q)[0]; break
    if pick: u.add(pick['title']); j.update(src=pick['src'],src_title=pick['title'],src_lic=pick['lic'],src_art=pick['art'])
    print(j['name'], (pick or {}).get('title','NONE')[:90], flush=True)
json.dump(jobs,open('jobs_src.json','w'),indent=0)
with open('credits_src.tsv','w') as f:
    for j in jobs:
        if j.get('src_title'): f.write(f"{j['video']}\t{j['name']}\t{j['src_title']}\t{j.get('src_art','')}\t{j.get('src_lic','')}\n")
print('picked', sum(1 for j in jobs if j.get('src')), 'of', len(jobs))
