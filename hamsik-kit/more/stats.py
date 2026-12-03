import json, re, time, urllib.request, urllib.parse
UA={"User-Agent":"UA-doc-research/1.0 (football documentary fact check)"}
P=["Andrea Pirlo","Clarence Seedorf","Kaká","Pavel Nedvěd","Arturo Vidal","Miralem Pjanić","Paul Pogba","Daniele De Rossi","Gennaro Gattuso","Claudio Marchisio","Radja Nainggolan","Sergej Milinković-Savić","Nicolò Barella","Marek Hamšík","Lorenzo Insigne","Paulo Dybala","Juan Sebastián Verón","Rui Costa","Kevin-Prince Boateng","Blaise Matuidi","Sami Khedira","Hakan Çalhanoğlu","Luka Modrić","Jorginho","Marco Verratti"]
out={}
for p in P:
    try:
        u="https://en.wikipedia.org/w/api.php?"+urllib.parse.urlencode(dict(action="parse",page=p,prop="wikitext",format="json",formatversion=2,redirects=1))
        w=json.loads(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30).read())["parse"]["wikitext"]
        ib=w[:w.find("\n}}")+3] if "{{Infobox football biography" in w else w[:20000]
        rows=re.findall(r"\|\s*(years|clubs|caps|goals)(\d+)\s*=\s*([^\n|]*)", ib)
        d={}
        for k,i,v in rows: d.setdefault(int(i),{})[k]=re.sub(r"\[\[([^|\]]*\|)?([^\]]*)\]\]",r"\2",v).strip()
        out[p]=[d[i] for i in sorted(d)]
    except Exception as e: out[p]=str(e)
    time.sleep(1)
json.dump(out,open("more/stats_wiki.json","w"),indent=1,ensure_ascii=False)
for u in ["https://fbref.com/en/players/e6ad16b2/Marek-Hamsik"]:
    try: b=urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"Mozilla/5.0"}),timeout=30).read(); open("more/fbref_test.html","wb").write(b[:300000]); print("fbref ok")
    except Exception as e: print("fbref", e)
