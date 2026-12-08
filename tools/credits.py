import json,subprocess,urllib.parse,time,re,html
d=json.load(open('picks.json'))
d.update({'doc_samford':"File:General Samford Press Conference, July 29, 1952.pdf",'doc_bb6':"File:Project Blue Book, BBA-PBSR6-300.pdf",'doc_ruppelt':"File:Ruppelt - The Report on Unidentified Flying Objects.pdf",'doc_robertson':"File:Robertson panel report.pdf",'wilson':"File:City of Philadelphia (1910 steamship).jpg"})
UA="HollowMereDoc/1.0 (documentary research)"; out={}
titles=list(d.items())
for i in range(0,len(titles),10):
    q='|'.join(v for k,v in titles[i:i+10])
    url="https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=extmetadata&format=json&titles="+urllib.parse.quote(q)
    for a in range(6):
        s=subprocess.run(['curl','-s','-A',UA,url],capture_output=True,text=True).stdout
        try: r=json.loads(s); break
        except: time.sleep(30*(a+1))
    norm={n['to']:n['from'] for n in r['query'].get('normalized',[])}
    for p in r['query']['pages'].values():
        t=norm.get(p['title'],p['title']); m=p.get('imageinfo',[{}])[0].get('extmetadata',{})
        g=lambda k:re.sub(r'\s+',' ',re.sub('<[^>]+>','',html.unescape(m.get(k,{}).get('value','')))).strip()
        out[t]=dict(artist=g('Artist')[:120],lic=g('LicenseShortName'),url='https://commons.wikimedia.org/wiki/'+urllib.parse.quote(p['title'].replace(' ','_')))
    time.sleep(8)
cred={k:dict(file=v,**out.get(v,{})) for k,v in d.items()}
json.dump(cred,open('credits.json','w'),indent=1)
from collections import Counter
print(Counter(c.get('lic','?') for c in cred.values())); print([k for k,c in cred.items() if not c.get('lic')])
