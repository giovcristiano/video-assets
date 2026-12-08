import json,subprocess,time,sys,os
P=json.load(open('paint_prompts.json')); keys=[k for k in (sys.argv[1:] or P) if not os.path.exists(f'paintings/{k}.png')]
def api(args): return json.loads(subprocess.run(['curl','-s','-H','xi-api-key: dummy']+args,capture_output=True,text=True).stdout)
ids={}
for k in keys:
    r=api(['-X','POST','https://api.elevenlabs.io/v1/flows/image','-H','Content-Type: application/json','-d',json.dumps({"model_id":"gpt-image-2.5-sunburst","prompt":P[k],"aspect_ratio":"16:9","resolution":"1K","quality":"high"})])
    ids[k]=r.get('id'); print(k,r,flush=True)
while ids:
    time.sleep(8)
    for k,i in list(ids.items()):
        r=api([f'https://api.elevenlabs.io/v1/flows/image/{i}'])
        if r.get('status')=='completed':
            subprocess.run(['curl','-s','-o',f'paintings/{k}.png',r['content_url']]); print('done',k,flush=True); ids.pop(k)
        elif r.get('status')=='failed': print('FAILED',k,r,flush=True); ids.pop(k)
