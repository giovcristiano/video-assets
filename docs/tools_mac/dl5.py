import json, sys, urllib.request, urllib.parse, time, os
UA={'User-Agent':'EconomicsOfX-video/1.0 (photo sourcing for a documentary video)'}
OUT=os.path.expanduser('~/mnt/kit 2/_nomicstube_7eleven_photos')
items=[l.rstrip('\n').split('\t') for l in open(sys.argv[1]) if l.strip()]
have=lambda n: os.path.exists(os.path.join(OUT,n+'.jpg'))
t0=time.time()
print('todo',sum(not have(n) for n,_ in items),flush=True)
for W in (3840,1920):
    todo=[(n,t) for n,t in items if not have(n)]
    for i in range(0,len(todo),10):
        chunk=todo[i:i+10]
        u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode({'action':'query','titles':'|'.join('File:'+t for _,t in chunk),'prop':'imageinfo','iiprop':'url|size','iiurlwidth':W,'format':'json'})
        d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30))
        norm={n['to']:n['from'] for n in d['query'].get('normalized',[])}
        info={norm.get(p['title'],p['title']):p['imageinfo'][0] for p in d['query']['pages'].values() if 'imageinfo' in p}
        for name,t in chunk:
            if time.time()-t0>150: sys.exit()
            ii=info.get('File:'+t)
            if not ii: print('MISSING',name,flush=True); continue
            if W==3840 and ii['width']<3840: continue
            try:
                data=urllib.request.urlopen(urllib.request.Request(ii['thumburl'],headers=UA),timeout=60).read()
                open(os.path.join(OUT,name+'.jpg'),'wb').write(data); print(name,W,len(data)//1024,'KB',flush=True)
            except Exception as e:
                print('ERR',name,str(e)[:60],flush=True)
            time.sleep(4)
