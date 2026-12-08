import sys, json, urllib.request, urllib.parse, io, os, time
from PIL import Image, ImageDraw
UA={'User-Agent':'research-fetch/1.0'}
def api(**p):
    p.update(format='json',action='query')
    for k in range(6):
        try: return json.load(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p),headers=UA),timeout=30))
        except Exception as e:
            err=e; time.sleep(20*(k+1))
    raise err
def get(u):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read()
        except Exception as e: err=e; time.sleep(2+3*k)
    raise err
def search(q,n=12):
    r=api(generator='search',gsrsearch=q+' filetype:bitmap',gsrnamespace=6,gsrlimit=n,prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=330)
    out=[]
    for p in sorted((r.get('query',{}).get('pages',{}) or {}).values(), key=lambda p:p.get('index',0)):
        ii=p['imageinfo'][0]; em=ii.get('extmetadata',{})
        out.append(dict(title=p['title'],thumb=ii.get('thumburl'),w=ii['width'],h=ii['height'],lic=em.get('LicenseShortName',{}).get('value','?')))
    return out
def fetch(title,dest,width=1280):
    r=api(titles=title,prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=width)
    p=list(r['query']['pages'].values())[0]; ii=p['imageinfo'][0]; em=ii.get('extmetadata',{})
    open(dest,'wb').write(get(ii.get('thumburl') or ii['url']))
    import re
    return dict(file=os.path.basename(dest),title=title,lic=em.get('LicenseShortName',{}).get('value','?'),artist=re.sub('<[^>]+>','',em.get('Artist',{}).get('value',''))[:160],page=ii.get('descriptionurl'))
if __name__=='__main__':
    if sys.argv[1]=='fetch':
        picks=json.load(open(sys.argv[2])); cred=json.load(open('assets/credits.json')) if os.path.exists('assets/credits.json') else []
        for name,title in picks.items():
            try: c=fetch(title,f'assets/{name}.jpg'); cred=[x for x in cred if x['file']!=c['file']]+[c]; print('ok',name,c['lic'])
            except Exception as e: print('FAIL',name,e)
            time.sleep(12)
        json.dump(cred,open('assets/credits.json','w'),indent=1); sys.exit()
    qs=json.load(open(sys.argv[1])); allr=json.load(open('sheets/results.json')) if os.path.exists('sheets/results.json') else {}
    for name,q in qs.items():
        try: res=search(q)
        except Exception as e: print(name,'ERR',e); continue
        allr[name]=res; time.sleep(8)
        if not res: print(name,0); continue
        sheet=Image.new('RGB',(4*330,((len(res)+3)//4)*270+10),'black'); d=ImageDraw.Draw(sheet)
        for i,r in enumerate(res):
            try:
                im=Image.open(io.BytesIO(get(r['thumb']))).convert('RGB'); im.thumbnail((320,230)); x=(i%4)*330+5; y=(i//4)*270+5
                sheet.paste(im,(x,y)); d.text((x,y+234),f"{i} {r['lic']} {r['w']}x{r['h']}",fill='white'); d.text((x,y+248),r['title'][5:55],fill='yellow')
            except Exception as e: print('thumb fail',e)
        sheet.save(f'sheets/{name}.jpg',quality=70); print(name,len(res))
    json.dump(allr,open('sheets/results.json','w'),indent=1)
