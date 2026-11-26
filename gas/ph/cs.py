import json, sys, urllib.request, urllib.parse, re, html
UA={'User-Agent':'EconomicsOfX-video/1.0 (photo sourcing for a documentary video)'}
OK=('CC BY','CC0','Public domain','CC BY-SA','PD')
def q(s,lim=40):
    u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode({'action':'query','generator':'search','gsrsearch':'filetype:bitmap '+s,'gsrnamespace':6,'gsrlimit':lim,'prop':'imageinfo','iiprop':'size|extmetadata','iiextmetadatafilter':'LicenseShortName|Artist','format':'json'})
    d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=25))
    out=[]
    for p in sorted(d.get('query',{}).get('pages',{}).values(), key=lambda p:p.get('index',99)):
        ii=p['imageinfo'][0]; w,h=ii['width'],ii['height']; m=ii.get('extmetadata',{})
        lic=m.get('LicenseShortName',{}).get('value',''); art=re.sub('<[^>]+>','',html.unescape(m.get('Artist',{}).get('value',''))).strip().replace('\n',' ')[:40]
        if w<2000 or w<h*1.2 or not lic.startswith(OK): continue
        out.append('%s | %dx%d | %s | %s'%(p['title'][5:],w,h,lic,art))
    return out
import time
for s in sys.argv[1:]:
    time.sleep(7)
    print('##',s)
    try:
        for l in q(s)[:10]: print(l)
    except Exception as e: print('ERR',e)
