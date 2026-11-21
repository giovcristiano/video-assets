#!/usr/bin/env python3
"""scenemix.py -> per scene: what is on screen (Claude window / real page / live app / other), seconds each. appvid only."""
import sys, json
from playwright.sync_api import sync_playwright
R="/home/claude/appvid"; sys.path.insert(0,R+"/scripts"); import pgopen
GOFF=dict(s1=0,c1=70.0667,c2=100.2333,c3=172.2667,c4=282.5667,c5=368.30,c6=452.5333,c7=520.6333,c8=602.80)
JS="""async()=>{const out=[];for(const [id,a,b] of window.SCENES){const el=document.getElementById(id);let r={id,a,b,chat:0,page:0,live:0,n:0};
for(const f of [.2,.5,.85]){await window.setTime(a+(b-a)*f);const vis=q=>[...el.querySelectorAll(q)].some(e=>{const c=e.getBoundingClientRect();let o=1,x=e;while(x&&x!==document.body){o*=parseFloat(getComputedStyle(x).opacity);x=x.parentElement}return c.width>300&&c.height>200&&o>.5&&c.right>0&&c.left<1920});
r.n++;if(vis('.cwin,.chatc'))r.chat++;if(vis('.bw'))r.page++;if(vis('.lv,iframe'))r.live++}out.push(r)}return out}"""
tot=dict(chat=0,page=0,live=0,other=0); rows=[]
with sync_playwright() as p:
    for pg_name in GOFF:
        b,pg=pgopen.open_page(p,pg_name); pg.evaluate("window.ready")
        for r in pg.evaluate(JS):
            d=r['b']-r['a']; kind='chat' if r['chat']>=2 else 'page' if r['page']>=2 else 'live' if r['live']>=2 else 'other'
            tot[kind]+=d; rows.append((pg_name,r['id'],round(GOFF[pg_name]+r['a'],1),round(d,1),kind,r['chat'],r['page'],r['live']))
        b.close()
for r in rows: print(*r)
T=sum(tot.values()); print({k:(round(v,1),f"{100*v/T:.0f}%") for k,v in tot.items()}, round(T,1))
json.dump(rows,open('/home/claude/audit/v3prev/scenemix.json','w'))
