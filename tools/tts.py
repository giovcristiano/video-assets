import json,subprocess,sys,os,glob
from concurrent.futures import ThreadPoolExecutor
def go(f):
    out='vo/'+os.path.basename(f).replace('.txt','.mp3')
    if os.path.exists(out) and os.path.getsize(out)>100000: return out,'skip'
    body=json.dumps({"text":open(f).read(),"model_id":"eleven_v4"})
    tmp='/tmp/'+os.path.basename(out)
    r=subprocess.run(['curl','-s','-X','POST','https://api.elevenlabs.io/v1/text-to-speech/tZssYepgGaQmegsMEXjK?output_format=mp3_44100_128','-H','xi-api-key: dummy','-H','Content-Type: application/json','-d',body,'-o',tmp,'-w','%{http_code}'],capture_output=True,text=True,timeout=900)
    if r.stdout=='200': subprocess.run(['cp',tmp,out]); 
    return out,r.stdout
with ThreadPoolExecutor(3) as ex:
    for r in ex.map(go,sorted(glob.glob('parts/p*.txt'))): print(r,flush=True)
