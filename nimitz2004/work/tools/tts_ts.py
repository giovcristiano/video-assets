import json,subprocess,sys,os,glob,base64
from concurrent.futures import ThreadPoolExecutor
def go(f):
    n=os.path.basename(f)[:-4]; out=f'vo/{n}.mp3'; wj=f'vo/{n}.words.json'
    if os.path.exists(wj): return n,'skip'
    body=json.dumps({"text":open(f).read(),"model_id":"eleven_v4"})
    r=subprocess.run(['curl','-s','-X','POST','https://api.elevenlabs.io/v1/text-to-speech/tZssYepgGaQmegsMEXjK/with-timestamps?output_format=mp3_44100_128','-H','xi-api-key: dummy','-H','Content-Type: application/json','-d',body],capture_output=True,text=True,timeout=1200)
    d=json.loads(r.stdout)
    if 'audio_base64' not in d: return n,r.stdout[:300]
    open(out,'wb').write(base64.b64decode(d['audio_base64']))
    al=d['alignment']; ch=al['characters']; st=al['character_start_times_seconds']; en=al['character_end_times_seconds']
    words=[]; cur=''; s0=None; e0=None
    for c,a,b in zip(ch,st,en):
        if c.isspace():
            if cur: words.append([s0,e0,cur]); cur=''
        else:
            if not cur: s0=a
            cur+=c; e0=b
    if cur: words.append([s0,e0,cur])
    json.dump(words,open(wj,'w'))
    return n,len(words)
with ThreadPoolExecutor(3) as ex:
    for r in ex.map(go,sorted(glob.glob('parts/p*.txt'))): print(r,flush=True)
