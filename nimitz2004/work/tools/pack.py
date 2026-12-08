import json,re,os,sys,importlib.util,collections
sys.argv=['build.py','.','x']
spec=importlib.util.spec_from_file_location('b','tools/build.py'); b=importlib.util.module_from_spec(spec); spec.loader.exec_module(b)
parts,toks,marks,_=b.parse(); A=json.load(open('vo/align.json')); T,Te=A['T'],A['Te']
os.makedirs('deliver',exist_ok=True)
# captions
cues=[];ti=0
for p in parts:
    for sent in re.split(r'(?<=[.?!])\s+',p.replace('\n',' ')):
        words=sent.split()
        while words:
            line=[]
            while words and len(' '.join(line+[words[0]]))<=84: line.append(words.pop(0))
            n=sum(1 for w in line for x in re.split(r'[\s\-–]+',w) if b.norm(x))
            if n==0: continue
            cues.append((T[ti],Te[ti+n-1],' '.join(line))); ti+=n
assert ti==len(toks)
def st(t): h=int(t//3600);m=int(t%3600//60);s=t%60;return f'{h:02d}:{m:02d}:{int(s):02d},{int(round((s%1)*1000))%1000:03d}'
srt=[]
for i,(a,e,txt) in enumerate(cues):
    nxt=cues[i+1][0] if i+1<len(cues) else e+1; e=min(max(e+.25,a+1),nxt-.04)
    if len(txt)>42:
        mid=len(txt)//2;k=min((j for j,c in enumerate(txt) if c==' '),key=lambda j:abs(j-mid));txt=txt[:k]+'\n'+txt[k+1:]
    srt.append(f'{i+1}\n{st(a)} --> {st(e)}\n{txt}\n')
open('deliver/captions_en.srt','w').write('\n'.join(srt))
# chapters
E=json.loads(open('edl.js').read().split('=',1)[1].rstrip().rstrip(';'))
def mmss(t): return f'{int(t//60)}:{int(t%60):02d}'
names={'THE NIMITZ · NOVEMBER 2004':'The Nimitz, November 2004','FAST EAGLE':'Fast Eagle: the intercept','2017':'2017: the story goes public'}
ch=['0:00 Seventy-six seconds of video']+[f"{mmss(x['a']-6)} {names.get(x['text'],x['text'].title())}" for x in E['TITLES']]
open('deliver/chapters.txt','w').write('\n'.join(ch)+'\n')
# credits
C=json.load(open('credits.json')); sc=open('script.txt').read(); exec(open('specs.py').read(),globals())
used={v['img'].rsplit('.',1)[0] for k,v in INS.items() if '{i '+k+'}' in sc}|set(re.findall(r'\{s (\w+)',sc))
rows=[]
for k in sorted(used):
    if k.startswith('il_') or k not in C: continue
    c=C[k]; t=c['file'][5:]; t=re.sub(r'\.(jpe?g|png|pdf|tif)$','',t,flags=re.I)
    rows.append((c.get('lic') or 'Public domain',c.get('artist') or 'unknown',t,c['url']))
open('deliver/photo_credits.txt','w').write('Photo credits, Nimitz 2004 (Wikimedia Commons)\n\n'+'\n'.join(f'{t} | {a} | {l} | {u}' for l,a,t,u in rows)+'\n')
by=collections.OrderedDict()
for l,a,t,u in sorted(rows,key=lambda r:(r[0]!='Public domain',r[0])): by.setdefault(l,[]).append((a,t))
lic_txt=[]
for l,items in by.items():
    if l in('Public domain','No restrictions','CC0'): lic_txt.append(f'{l}: {len(items)} photos and documents (U.S. Navy, Department of Defense, NASA, U.S. House and other U.S. government sources).')
    else: lic_txt.append(f'{l}: '+'; '.join(f'"{t}" by {a}' for a,t in items)+'.')
TITLES=["Navy Pilots Chased a White Object Over the Sea | Nimitz 2004",
"4 Navy Aviators Saw a 40-Foot White Object | Nimitz Tic Tac",
"A Top Gun Pilot Chased a UFO Over Boiling Water | Nimitz 2004",
"The Navy Still Calls It Unidentified: The Nimitz Tic Tac UFO",
"Nimitz 2004: The Real Story Behind the Navy's Tic Tac UFO Video"]
for t in TITLES: assert len(t)<=65 and '—' not in t,(t,len(t))
desc=f"""On 14 November 2004, off Baja California, four U.S. Navy aviators from the carrier USS Nimitz looked down at a patch of churning white water and saw a smooth white object, about forty feet long by their estimate, with no wings and no exhaust. About three hours later, another jet from the same squadron filmed something on its infrared camera. Thirteen years later, that seventy-six seconds of video became some of the most famous UFO footage ever released.

This film tells the day, and then the long life of the tape: the ship's network, the 2007 internet leak, the 2009 Pentagon summary, the New York Times in 2017, the official release in 2020 and the testimony to Congress in 2023. It also sets the legend against the oldest written record: the radar on the filming jet showed no jamming cues, no speed was ever measured, and in the 2009 summary the object in the video appeared stationary.

CHAPTERS
{chr(10).join(ch)}

SOURCES
"Executive Summary" on the November 2004 Nimitz encounter, compiled c. 2009 for AATIP (published by KLAS-TV, May 2018)
U.S. Department of Defense statement on the release of historical Navy videos, 27 April 2020; video "FLIR" (DVIDS 955825, public domain)
U.S. Navy range incursion report and briefing slide on the 14 November 2004 incident (Navy FOIA reading room, January 2023)
David Fravor, written statement and testimony, House Oversight subcommittee, 26 July 2023
ODNI, Preliminary Assessment: Unidentified Aerial Phenomena, 25 June 2021
CBS 60 Minutes, 16 May 2021; ABC News, 18 December 2017; New York magazine, 19 December 2019; Reuters, 25 June 2021; Popular Mechanics, 12 November 2019; NBC News, 19 September 2019

FOOTAGE AND PHOTOS
Infrared video "FLIR", U.S. Department of Defense (public domain).
Photos from Wikimedia Commons; full per-photo list in the pinned comment.
{chr(10).join(lic_txt)}

Paintings are original illustrations made for this film. Narration is AI-generated.

#UFO #UAP #TicTac #USSNimitz #UnexplainedMysteries"""
assert '—' not in desc
tags="Nimitz Tic Tac, USS Nimitz UFO, Tic Tac UFO, Nimitz encounter 2004, David Fravor, Alex Dietrich, Chad Underwood, FLIR1 video, Navy UFO video, UAP, USS Princeton, AATIP, Pentagon UFO, UFO hearing 2023, unexplained mysteries, UFO documentary"
pin="Photo credits (Wikimedia Commons):\n"+'\n'.join(f'- {t} ({a}, {l})' for l,a,t,u in rows)+"\nInfrared video: U.S. Department of Defense, public domain (DVIDS 955825)."
txt=["NIMITZ 2004: UPLOAD PACK","","TITLES (first 3 for Test & Compare, 2 spares)"]+[f"{i+1}. {t}" for i,t in enumerate(TITLES)]+["","DESCRIPTION",desc,"","TAGS",tags,"","PINNED COMMENT",pin,"","REMINDER: tick YouTube's 'altered or synthetic content' box (AI paintings and narration)."]
open('deliver/Nimitz 2004 - upload pack.txt','w').write('\n'.join(txt)+'\n')
json.dump(dict(titles=TITLES,description=desc,tags=tags,pinned=pin,chapters=ch),open('deliver/pack.json','w'),indent=1)
print('\n'.join(ch)); print(len(rows),'credited'); print(lic_txt)
