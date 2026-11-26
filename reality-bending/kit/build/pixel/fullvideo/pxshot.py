import sys,asyncio,base64,subprocess,os,time
from playwright.async_api import async_playwright
# shot.py still PAGE OUT T1 T2..   |  shot.py render PAGE OUT.mp4 [SC]
import random
PORT=os.environ.get('PORT') or str(random.randint(8700,8999))
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-vsync']
async def main():
    mode,page=sys.argv[1],sys.argv[2]
    srv=subprocess.Popen([sys.executable,'-m','http.server',PORT,'--bind','127.0.0.1'],cwd=os.path.dirname(os.path.abspath(__file__)),stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(.8)
    try:
        async with async_playwright() as p:
            b=await p.chromium.launch(executable_path=__import__('os').environ.get('CHROME','/usr/bin/google-chrome'),args=ARGS)
            pg=await b.new_page(viewport={'width':1280,'height':720}); pg.on('console',lambda m:print('JS',m.text[:300]) if m.type in('error','warning') and 'GPU stall' not in m.text else None); pg.on('pageerror',lambda e:print('ERR',str(e)[:600]))
            sc=float(sys.argv[4]) if mode=='render' and len(sys.argv)>4 else (4/3 if mode=='render' else 1)
            await pg.goto(f'http://127.0.0.1:'+PORT+f'/{page}.html?sc={sc}'); await pg.wait_for_function('window.ready===true',timeout=900000)
            if mode=='still':
                import tempfile; TD=tempfile.mkdtemp(); out=sys.argv[3]; ts=[float(x) for x in sys.argv[4:]]; t0=time.time()
                for n,t in enumerate(ts):
                    d=await pg.evaluate(f'frame({int(t*30)},.9)',); open(f'{TD}/sh_{n:03d}.jpg','wb').write(base64.b64decode(d.split(',',1)[1]))
                print('sec/frame',round((time.time()-t0)/len(ts),2)); m=await pg.evaluate('window.MISS?[...window.MISS]:[]'); print('MISS',m)
                cols=min(len(ts),2); rows=-(-len(ts)//cols)
                subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-i',f'{TD}/sh_%03d.jpg','-vf',f'scale=960:540,tile={cols}x{rows}','-frames:v','1',out],check=True)
            else:
                final=sys.argv[3]; tmp=final.replace('.mp4','.tmp.mp4'); N=int(os.environ.get('NF','222'))
                ff=subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','image2pipe','-vcodec','mjpeg','-framerate','30','-i','-','-vf','scale=2560:1440:flags=lanczos:in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709','-threads','4','-c:v','libx264','-preset','medium','-crf',os.environ.get('CRF','12'),'-g','15','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-r','30',tmp],stdin=subprocess.PIPE)
                F0=int(os.environ.get('F0','0'))
                for f in range(F0,F0+N):
                    d=await asyncio.wait_for(pg.evaluate(f'frame({f},.97)'),timeout=240); ff.stdin.write(base64.b64decode(d.split(',',1)[1]))
                ff.stdin.close()
                if ff.wait()==0: os.rename(tmp,final); print('done',page,flush=True)
            await b.close()
    finally: srv.terminate()
asyncio.run(main())
