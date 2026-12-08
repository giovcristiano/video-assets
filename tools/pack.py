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
names={'THE PHOENIX LIGHTS · 13 MARCH 1997':'Phoenix, March 1997'}
ch=['0:00 A V of lights over north Phoenix']+[f"{mmss(x['a']-6)} {names.get(x['text'],x['text'].title())}" for x in E['TITLES']]
open('deliver/chapters.txt','w').write('\n'.join(ch)+'\n')
# credits
C=json.load(open('credits.json')); sc=open('script.txt').read(); exec(open('specs.py').read(),globals())
used={v['img'].rsplit('.',1)[0] for k,v in INS.items() if '{i '+k+'}' in sc}|set(re.findall(r'\{s (\w+)',sc))
rows=[]
for k in sorted(used):
    if k.startswith('il_') or k not in C: continue
    c=C[k]; t=c['file'][5:]; t=re.sub(r'\.(jpe?g|png|pdf|tif)$','',t,flags=re.I)
    rows.append((c.get('lic') or 'Public domain',c.get('artist') or 'unknown',t,c['url']))
open('deliver/photo_credits.txt','w').write('Photo credits, Phoenix Lights 1997 (Wikimedia Commons)\n\n'+'\n'.join(f'{t} | {a} | {l} | {u}' for l,a,t,u in rows)+'\n')
by=collections.OrderedDict()
for l,a,t,u in sorted(rows,key=lambda r:(r[0]!='Public domain',r[0])): by.setdefault(l,[]).append((a,t))
lic_txt=[]
for l,items in by.items():
    if l=='Public domain': lic_txt.append(f'{l}: {len(items)} photos (U.S. Air Force, Air National Guard, U.S. Coast Guard, NASA, EPA and others).')
    elif l=='CC0': lic_txt.append(f'{l}: {len(items)} photo{"s" if len(items)>1 else ""}.')
    else:
        au=[]
        for a_,t_ in items:
            a_=re.sub(r' from .*','',a_).strip()
            if a_ not in au: au.append(a_)
        lic_txt.append(f'{l}: {len(items)} photo{"s" if len(items)>1 else ""} by '+', '.join(au)+'.')
TITLES=["Hundreds Saw a Giant V of Lights Over Arizona | Phoenix Lights",
"The Governor Who Mocked the UFO He Saw | Phoenix Lights 1997",
"Phoenix Lights: Hundreds Saw a Huge UFO. A Telescope Saw Planes",
"Two UFO Sightings, One Night, One Legend | Phoenix Lights 1997",
"\"Flares Don't Fly in Formation\" | The Phoenix Lights 1997"]
for t in TITLES: assert len(t)<=65 and '—' not in t,(t,len(t))
desc=f"""On the night of 13 March 1997, hundreds of people across Arizona saw lights in the sky. Some saw a V of five lights sliding silently south over Prescott and Phoenix. Others, later that night, watched a row of amber globes hang low in the south-west and go out one by one. Some were sure they had seen a single dark craft a mile wide. Three months later the governor of Arizona held a press conference with his chief of staff in an alien costume. Ten years later, he said he had seen it too.

This film follows the night hour by hour and the months that followed, using the witnesses' own words from 1997, the Arizona and Maryland National Guard statements, the video overlays of the Sierra Estrella and Bruce Maccabee's triangulation. It shows why the Phoenix Lights were really two different events, what explains each, and the one question about the 8:30 V that has never been answered on paper.

CHAPTERS
{chr(10).join(ch)}

SOURCES
USA Today, 18 June 1997; CNN, 19 June 1997; Deseret News (AP), 20 June 1997
Tucson Weekly, 24 July 1997; Arizona Republic and AP, 25 and 26 July 1997
Tony Ortega, Phoenix New Times, "The Great UFO Cover-up" (June 1997) and "The Hack and the Quack" (5 March 1998)
Bruce Maccabee, MUFON UFO Journal, February 1999
National UFO Reporting Center index, March 1997
Fife Symington: Arizona Daily Star and AP, March 2007; CNN.com, 9 November 2007; Leslie Kean, UFOs (2010)
Fox 10 Phoenix, 13 March 2017
Robert Sheaffer, Skeptical Inquirer (2016); McGaha and Nickell, Skeptical Inquirer (2015)

PHOTOS (Wikimedia Commons; full per-photo list in the pinned comment)
{chr(10).join(lic_txt)}

Paintings are original illustrations made for this film. Narration is AI-generated.

#UFO #PhoenixLights #Arizona #UnexplainedMysteries #UFOdocumentary"""
assert '—' not in desc
tags="Phoenix Lights, Phoenix Lights 1997, Phoenix Lights UFO, Arizona UFO, 1997 UFO sighting, V shaped UFO, Fife Symington UFO, Operation Snowbird, A-10 flares, Sierra Estrella, Mitch Stanley telescope, Hale-Bopp 1997, mass UFO sighting, unexplained mysteries, UFO documentary, UFO explained"
pin="Photo credits (Wikimedia Commons):\n"+'\n'.join(f'- {t} ({a}, {l})' for l,a,t,u in rows)
txt=["PHOENIX LIGHTS 1997: UPLOAD PACK","","TITLES (first 3 for Test & Compare, 2 spares)"]+[f"{i+1}. {t}" for i,t in enumerate(TITLES)]+["","DESCRIPTION",desc,"","TAGS",tags,"","PINNED COMMENT",pin,"","REMINDER: tick YouTube's 'altered or synthetic content' box (AI paintings and narration)."]
open('deliver/Phoenix Lights 1997 - upload pack.txt','w').write('\n'.join(txt)+'\n')
json.dump(dict(titles=TITLES,description=desc,tags=tags,pinned=pin,chapters=ch),open('deliver/pack.json','w'),indent=1)
print('\n'.join(ch)); print(len(rows),'credited'); print(lic_txt[1:])
