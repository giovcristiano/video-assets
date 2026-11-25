import sys, json, subprocess, urllib.parse, os, re
UA='SoftwareWorksVideo/0.1 (educational video; contact via github giovcristiano)'
def api(params):
    url='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(params)
    r=subprocess.run(['curl','-s','-m','40','-A',UA,url],capture_output=True,text=True)
    try: return json.loads(r.stdout)
    except Exception: return {}
def search(q,n=12):
    d=api({'action':'query','format':'json','generator':'search','gsrsearch':q+' haslicense:unrestricted filetype:bitmap','gsrnamespace':6,'gsrlimit':n,
           'prop':'imageinfo','iiprop':'url|extmetadata|size','iiurlwidth':480})
    out=[]
    for p in (d.get('query',{}).get('pages',{}) or {}).values():
        ii=(p.get('imageinfo') or [{}])[0]; em=ii.get('extmetadata',{})
        lic=em.get('LicenseShortName',{}).get('value',''); w,h=ii.get('width',0),ii.get('height',0)
        if w<1400 or not ii.get('thumburl'): continue
        out.append({'title':p['title'],'lic':lic,'w':w,'h':h,'thumb':ii['thumburl'],'url':ii['url'],'page':ii.get('descriptionurl'),
                    'artist':re.sub('<[^>]+>','',em.get('Artist',{}).get('value',''))[:60]})
    return out
if __name__=='__main__':
    res={}
    for q in sys.argv[1:]:
        res[q]=search(q); print(q,len(res[q]),flush=True)
    json.dump(res,open('ph/commons.json','w'),indent=1)
