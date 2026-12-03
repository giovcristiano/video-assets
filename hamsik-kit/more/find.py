"""List every Commons file in Category:Marek Hamšík (and subcategories) plus targeted searches, download 1920px copies and contact sheets."""
import json, os, re, time, urllib.parse, urllib.request
from PIL import Image, ImageDraw
API="https://commons.wikimedia.org/w/api.php"; UA="UA-doc-research/1.0 (video documentary photo credits)"
def get(u):
    for k in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=60) as r: return r.read()
        except Exception as e:
            if getattr(e,"code",None)==404: raise
            time.sleep(5*(1+k))
    raise RuntimeError(u)
def api(**p): p.update(format="json", formatversion="2"); return json.loads(get(API+"?"+urllib.parse.urlencode(p)))
def cat(c, depth=2, seen=None):
    seen = seen or set(); out=[]
    if c in seen: return out
    seen.add(c); cont={}
    while True:
        d=api(action="query", list="categorymembers", cmtitle=c, cmlimit=500, cmtype="file|subcat", **cont)
        for m in d["query"]["categorymembers"]:
            if m["ns"]==6: out.append(m["title"])
            elif m["ns"]==14 and depth>0: out+=cat(m["title"], depth-1, seen)
        if "continue" not in d: break
        cont={"cmcontinue": d["continue"]["cmcontinue"]}
    return out
def search(q, n=100):
    d=api(action="query", list="search", srsearch=q+" filetype:bitmap", srnamespace=6, srlimit=n); return [x["title"] for x in d["query"]["search"]]
groups = {"ham": cat("Category:Marek Hamšík", 3)}
for k, q in {"ham_s": "Hamšík", "ham_s2": "Hamsik Napoli", "mertens_ham": "Mertens Hamšík", "trab22": "Trabzonspor 2021-22 champions", "trab_ham": "Hamšík Trabzonspor",
             "svk2010": "Slovakia 2010 FIFA World Cup", "napoli_celeb": "SSC Napoli celebration"}.items():
    try: groups[k] = search(q)
    except Exception as e: print(k, e)
os.makedirs("more/img", exist_ok=True); meta={}
alln = []
for g, ts in groups.items():
    for t in ts:
        if t not in alln: alln.append(t)
print(len(alln), "files")
for i in range(0, len(alln), 40):
    d=api(action="query", prop="imageinfo", titles="|".join(alln[i:i+40]), iiprop="url|size|mime|extmetadata", iiurlwidth=1920)
    for pg in d["query"]["pages"]:
        if "imageinfo" not in pg: continue
        ii=pg["imageinfo"][0]; md=ii.get("extmetadata",{})
        m=lambda k: re.sub(r"<[^>]+>","",md.get(k,{}).get("value","")).strip()
        if not ii.get("mime","").startswith("image/") or ii["mime"] in ("image/svg+xml",) or ii["width"]<900: continue
        meta[pg["title"]]=dict(title=pg["title"][5:], url=ii["url"], thumb=ii.get("thumburl") or ii["url"], w=ii["width"], h=ii["height"], page=ii.get("descriptionurl",""),
            artist=m("Artist")[:200] or "unknown", lic=m("LicenseShortName") or "see page", date=m("DateTimeOriginal")[:40], desc=m("ImageDescription")[:300],
            groups=[g for g, ts in groups.items() if pg["title"] in ts])
    time.sleep(1)
n=0
for t, v in meta.items():
    fn = "more/img/%03d.jpg" % n; v["file"]=fn; n+=1
    if os.path.exists(fn): continue
    try:
        b=get(v["thumb"] if v["w"]>1920 else v["url"]); open(fn+".part","wb").write(b)
        im=Image.open(fn+".part").convert("RGB")
        if im.width>1920: im=im.resize((1920, round(im.height*1920/im.width)))
        im.save(fn, quality=90); os.remove(fn+".part")
    except Exception as e: print("fail", t, e); v["file"]=None
    time.sleep(2)
json.dump(meta, open("more/meta.json","w"), indent=1, ensure_ascii=False)
items=[v for v in meta.values() if v["file"]]
for s in range(0, len(items), 48):
    sh=Image.new("RGB",(8*240, 6*200),(20,20,20)); d=ImageDraw.Draw(sh)
    for q, v in enumerate(items[s:s+48]):
        im=Image.open(v["file"]); im.thumbnail((236,170)); x,y=(q%8)*240,(q//8)*200; sh.paste(im,(x+2,y)); d.text((x+2,y+174), v["file"][9:12]+" "+v["title"][:34], fill=(255,255,0))
    sh.save("more/sheet_%02d.jpg"%(s//48), quality=80)
print(len(items), "downloaded")
