#!/usr/bin/env python3
"""Run MiniMax H3 image-to-video jobs across all local ComfyUI instances (one per GPU, ports 18188+i).
python3 gen.py jobs.json [--secs 5] [--steps 8]
jobs.json: [{"name":"oct_03","prompt":"...","src":"https://upload.wikimedia.org/..."}]  (in priority order)
Finished clips: /root/surv/clips/<name>.mp4  (skips names already done)."""
import json, sys, os, time, threading, queue, urllib.request, io, random, glob, subprocess
from PIL import Image
args=sys.argv[1:]; jobs=json.load(open(args[0]))
SECS=float(args[args.index('--secs')+1]) if '--secs' in args else 5.0
STEPS=int(args[args.index('--steps')+1]) if '--steps' in args else 8
W,H=1280,704
CLIPS='/root/surv/clips'; SRC='/root/surv/src'; os.makedirs(CLIPS,exist_ok=True); os.makedirs(SRC,exist_ok=True)
NG=int(subprocess.check_output('nvidia-smi -L | wc -l',shell=True))
UA={'User-Agent':'survivia-docs/1.0'}
def length(a):
    x=max(5,round(a*24)); return x+(5-x%17)%17
def fetch_src(j):
    p=f"{SRC}/{j['name']}.png"
    if os.path.exists(p): return p
    for k in range(8):
        try:
            b=urllib.request.urlopen(urllib.request.Request(j['src'],headers=UA),timeout=120).read(); break
        except Exception as e:
            time.sleep(10+10*k)
    else: raise RuntimeError('src fail '+j['name'])
    im=Image.open(io.BytesIO(b)).convert('RGB'); w,h=im.size; r=W/H
    if w/h>r: nw=int(h*r); im=im.crop(((w-nw)//2,0,(w-nw)//2+nw,h))
    else: nh=int(w/r); im=im.crop((0,(h-nh)//2,w,(h-nh)//2+nh))
    im.resize((W,H),Image.LANCZOS).save(p); return p
def graph(img,prompt,seed):
    return {
     "1":{"class_type":"UNETLoader","inputs":{"unet_name":"minimax_h3_fl2va_pruned_int8_convrot.safetensors","weight_dtype":"default"}},
     "2":{"class_type":"LoraLoaderModelOnly","inputs":{"model":["1",0],"lora_name":"minimax_h3_fl2v_turbo_8step_v1.0_comfyui_bf16.safetensors","strength_model":1.0}},
     "3":{"class_type":"CLIPLoader","inputs":{"clip_name":"qwen3vl_32b_minimax_h3_nvfp4_awq.safetensors","type":"minimax","device":"default"}},
     "4":{"class_type":"VAELoader","inputs":{"vae_name":"minimax_h3_video_vae_int8_convrot.safetensors"}},
     "5":{"class_type":"LoadImage","inputs":{"image":img}},
     "6":{"class_type":"MiniMaxH3ImageToVideo","inputs":{"clip":["3",0],"vae":["4",0],"first_frame":["5",0],"prompt":prompt,"width":W,"height":H,"length":length(SECS)}},
     "7":{"class_type":"BasicGuider","inputs":{"model":["2",0],"conditioning":["6",0]}},
     "8":{"class_type":"KSamplerSelect","inputs":{"sampler_name":"res_multistep"}},
     "9":{"class_type":"BasicScheduler","inputs":{"model":["2",0],"scheduler":"simple","steps":STEPS,"denoise":1.0}},
     "10":{"class_type":"RandomNoise","inputs":{"noise_seed":seed}},
     "11":{"class_type":"SamplerCustomAdvanced","inputs":{"noise":["10",0],"guider":["7",0],"sampler":["8",0],"sigmas":["9",0],"latent_image":["6",1]}},
     "12":{"class_type":"VAEDecode","inputs":{"samples":["11",0],"vae":["4",0]}},
     "13":{"class_type":"CreateVideo","inputs":{"images":["12",0],"fps":24}},
     "14":{"class_type":"SaveVideo","inputs":{"video":["13",0],"filename_prefix":"surv","format":"auto","codec":"auto"}}}
def post(port,path,data,ct='application/json'):
    return json.load(urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:{port}{path}',data=data,headers={'Content-Type':ct}),timeout=120))
def upload(port,path):
    bd='----surv'+str(random.random())[2:]; fn=os.path.basename(path)
    body=(f'--{bd}\r\nContent-Disposition: form-data; name="image"; filename="{fn}"\r\nContent-Type: image/png\r\n\r\n').encode()+open(path,'rb').read()+f'\r\n--{bd}\r\nContent-Disposition: form-data; name="overwrite"\r\n\r\ntrue\r\n--{bd}--\r\n'.encode()
    return post(port,'/upload/image',body,'multipart/form-data; boundary='+bd)['name']
q=queue.Queue()
for j in jobs:
    if not os.path.exists(f"{CLIPS}/{j['name']}.mp4"): q.put(j)
lock=threading.Lock(); log=open('/root/surv/gen.log','a')
def say(*a):
    with lock: s=time.strftime('%H:%M:%S ')+' '.join(map(str,a)); print(s,flush=True); log.write(s+'\n'); log.flush()
def worker(g):
    port=18188+g
    while True:
        try: j=q.get_nowait()
        except queue.Empty: return
        t0=time.time()
        try:
            img=upload(port,fetch_src(j))
            pid=post(port,'/prompt',json.dumps({"prompt":graph(img,j['prompt'],random.randint(1,2**31))}).encode())['prompt_id']
            while True:
                time.sleep(5)
                h=json.load(urllib.request.urlopen(f'http://127.0.0.1:{port}/history/{pid}',timeout=60))
                if pid in h:
                    st=h[pid].get('status',{})
                    if st.get('status_str')=='error': raise RuntimeError(json.dumps(st)[:400])
                    outs=[f for o in h[pid]['outputs'].values() for k in ('images','videos','gifs') for f in o.get(k,[])]
                    if outs: break
            f=outs[0]; src=os.path.join(f'/root/surv/out_gpu{g}',f.get('subfolder',''),f['filename'])
            os.replace(src,f"{CLIPS}/{j['name']}.mp4")
            say('done',j['name'],'gpu',g,round(time.time()-t0),'s left',q.qsize())
        except Exception as e:
            say('FAIL',j['name'],'gpu',g,repr(e)[:300])
def ready(port):
    for k in range(720):
        try: urllib.request.urlopen(f'http://127.0.0.1:{port}/system_stats',timeout=5); return
        except Exception: time.sleep(5)
for g in range(NG): ready(18188+g)
ts=[threading.Thread(target=worker,args=(g,)) for g in range(NG)]
[t.start() for t in ts]; [t.join() for t in ts]
say('ALL DONE', len(glob.glob(CLIPS+'/*.mp4')),'clips')
