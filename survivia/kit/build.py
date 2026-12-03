#!/usr/bin/env python3
"""Survivia episode builder (ffmpeg only). Locked look: full screen, warm filmic grade, vignette, soft dissolves,
quiet serif sentence subtitles, gold italic "Could you survive?" end card. 2560x1440 @ 30 fps.

python3 build.py plan.json out.mp4 [--from N --to M] [--preview]   (plan.json made by plan.py)
plan.json: {"shots":[{"start":s,"end":e,"kind":"PH|AI|MV","file":path,"in":seconds}], "cues":[[a,b,text],...],
            "audio":"mix.wav", "endcard":{"start":s,"line1":"...","line2":"Could you survive?"}, "font_dir":"fonts"}
"""
import json, os, subprocess, sys, shutil, math
W, H, FPS, XF = 2560, 1440, 30, 0.6
args = sys.argv[1:]; plan = json.load(open(args[0])); out = args[1]
prev = '--preview' in args
if prev: W, H = 1280, 720
gpu = os.environ.get('NVENC', '0') == '1'
work = os.path.join(os.path.dirname(os.path.abspath(out)), 'build_tmp'); os.makedirs(work, exist_ok=True)
GRADE = (f"eq=contrast=1.07:saturation=1.06:gamma=0.97,colorbalance=rs=0.035:gs=0.01:bs=-0.035:rm=0.02:bm=-0.02,"
         f"vignette=angle=PI/4.6,noise=alls=3:allf=t")
def enc(): return (['-c:v', 'h264_nvenc', '-preset', 'p5', '-cq', '17'] if gpu else ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '15']) + ['-pix_fmt', 'yuv420p', '-r', str(FPS), '-an']
def run(c): subprocess.run(c, check=True)

shots = plan['shots']
segs = []
for i, s in enumerate(shots):
    d = s['end'] - s['start'] + (XF if i < len(shots) - 1 else 0)
    o = os.path.join(work, f'seg{i:04d}.mp4'); segs.append((o, d))
    if os.path.exists(o) and not os.environ.get('FORCE'): continue
    f = s['file']; nfr = int(round(d * FPS))
    if s['kind'] == 'PH':
        # slow push-in (or gentle pull-out on odd shots), smooth: oversample to 2x then scale per frame
        z0, z1 = (1.0, 1.08) if i % 2 == 0 else (1.08, 1.0)
        vf = (f"scale={W*2}:{H*2}:force_original_aspect_ratio=increase:flags=lanczos,crop={W*2}:{H*2},"
              f"zoompan=z='{z0}+({z1}-{z0})*on/{max(nfr-1,1)}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={nfr}:s={W}x{H}:fps={FPS},"
              f"{GRADE}")
        run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-i', f, '-vf', vf, '-frames:v', str(nfr)] + enc() + [o])
    else:
        dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
        sh = int(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=height', '-of', 'csv=p=0', f]).split()[0] or 0)
        tin = s.get('in', 0.0)
        if dur - tin < 1.0: tin = 0.0
        avail = max(dur - tin, 0.5)
        slow = min(max(d / avail, 1.0), 1.25)          # gentle slow-down only; never freeze on the last frame
        clean = 'hqdn3d=3:3:6:6,' if sh and sh < 1000 else ''   # low-res sources: denoise before upscaling (no 'static')
        g = GRADE if not clean else GRADE.replace(',noise=alls=3:allf=t', '')
        vf = (f"{clean}setpts={slow:.4f}*PTS,fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H},{g}")
        loop = ['-stream_loop', '-1'] if d > avail * slow else []   # too short: loop from its in-point instead of freezing
        if loop and tin > 0:
            run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{tin:.3f}', '-i', f, '-an', '-c:v', 'libx264', '-crf', '12', '-preset', 'veryfast', os.path.join(work, f'trim{i:04d}.mp4')])
            f = os.path.join(work, f'trim{i:04d}.mp4'); tin = 0.0
        run(['ffmpeg', '-v', 'error', '-y'] + loop + ['-ss', f'{tin:.3f}', '-i', f, '-vf', vf, '-frames:v', str(nfr)] + enc() + [o])
    print('seg', i, s['kind'], round(d, 2), flush=True)

# dissolve-chain in groups so the filtergraph stays small
def xchain(items, o):
    if len(items) == 1: shutil.copy(items[0][0], o); return items[0][1]
    inp = sum((['-i', p] for p, _ in items), []); fc = []; acc = items[0][1]; last = '0:v'
    for k in range(1, len(items)):
        off = acc - XF; lab = f'x{k}'
        fc.append(f'[{last}][{k}:v]xfade=transition=fade:duration={XF}:offset={off:.3f}[{lab}]'); last = lab
        acc = off + items[k][1]
    run(['ffmpeg', '-v', 'error', '-y'] + inp + ['-filter_complex', ';'.join(fc), '-map', f'[{last}]'] + enc() + [o])
    return acc
G = 12; level = segs; n = 0
while len(level) > 1:
    nxt = []
    for g in range(0, len(level), G):
        grp = level[g:g + G]
        # every group but the last keeps its tail overlap so the next level can dissolve into it
        o = os.path.join(work, f'L{n}_{g//G:03d}.mp4'); d = xchain(grp, o); nxt.append((o, d))
    level = nxt; n += 1
video = level[0][0]

# subtitles + end card as ASS
fd = os.path.abspath(plan.get('font_dir', 'fonts'))
def at(x): h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60; return f'{h}:{m:02d}:{s:05.2f}'
sc = H / 1440
ass = ["[Script Info]", "ScriptType: v4.00+", f"PlayResX: {W}", f"PlayResY: {H}", "", "[V4+ Styles]",
       "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
       f"Style: Sub,Libre Baskerville,{int(46*sc)},&H00F4F4F4,&H000000FF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,0,{max(1,int(3*sc))},2,200,200,{int(118*sc)},1",
       f"Style: End1,Libre Baskerville,{int(52*sc)},&H00F4F4F4,&H000000FF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,0,{max(1,int(3*sc))},5,200,200,0,1",
       f"Style: End2,Libre Baskerville,{int(104*sc)},&H0073C3E6,&H000000FF,&H00000000,&H64000000,0,1,0,0,100,100,0,0,1,0,{max(1,int(4*sc))},5,200,200,0,1",
       "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
ec = plan.get('endcard'); T = level[0][1]
for a, b, t in plan['cues']:
    if ec and a >= ec['start'] - 0.05: continue
    ass.append(f"Dialogue: 0,{at(a)},{at(b)},Sub,,0,0,0,,{{\\fad(150,150)}}{t}")
if ec:
    y1, y2 = int(H * 0.47), int(H * 0.55)
    ass.append(f"Dialogue: 0,{at(ec['start'])},{at(T)},End1,,0,0,0,,{{\\fad(600,1800)\\pos({W//2},{y1})}}{ec['line1']}")
    ass.append(f"Dialogue: 0,{at(ec['start2'])},{at(T)},End2,,0,0,0,,{{\\fad(900,1800)\\pos({W//2},{y2})}}{ec['line2']}")
open(os.path.join(work, 'subs.ass'), 'w').write('\n'.join(ass) + '\n')
vf = f"ass={os.path.join(work,'subs.ass')}:fontsdir={fd},fade=t=in:st=0:d=0.8,fade=t=out:st={T-1.6:.2f}:d=1.6"
venc = (['-c:v', 'h264_nvenc', '-preset', 'p6', '-b:v', '16M', '-maxrate', '24M', '-bufsize', '32M'] if gpu else
        ['-c:v', 'libx264', '-preset', 'slow' if not prev else 'veryfast', '-crf', '17' if not prev else '24'])
run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-i', plan['audio'], '-vf', vf, '-map', '0:v', '-map', '1:a',
     '-shortest'] + venc + ['-pix_fmt', 'yuv420p', '-r', str(FPS), '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-movflags', '+faststart', out])
print('done', out, round(T, 2))
