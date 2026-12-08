"""archive.org TV-news items: find caption timestamps for keywords, download short clips around them (for commentary use)."""
import os, re, json, time, requests, subprocess
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36'}
S = json.load(open('assets/archive/search.json'))['archive']
ids = {d['identifier'] for docs in S.values() for d in docs}
WANT = [('CSPAN_20230726_010600', ['amodei', 'anthropic'], 6), ('CSPAN2_20260424_120300', ['anthropic', 'artificial intelligence', ' a.i.'], 3),
        ('CSPAN_20221219_064100', ['bankman', 'ftx'], 2), ('KPIX_20251117_030000_60', ['amodei', 'anthropic'], 4), ('KGO_20260611_080600', ['anthropic', 'amodei'], 2),
        ('CNNW_20260914_110000', ['anthropic', 'amodei'], 2)]
os.makedirs('assets/clips', exist_ok=True); log = []; out = []
def L(*a):
    s = ' '.join(str(x) for x in a); print(s, flush=True); log.append(s)
def srt_time(s):
    h, m, r = s.split(':'); return int(h) * 3600 + int(m) * 60 + float(r.replace(',', '.'))
for pre, kws, nmax in WANT:
    iid = next((i for i in ids if i.startswith(pre)), None)
    if not iid: L('no id', pre); continue
    try:
        md = requests.get(f'https://archive.org/metadata/{iid}', headers=UA, timeout=60).json()
        files = [(f['name'], f.get('format'), f.get('size'), f.get('private')) for f in md.get('files', [])]
        L(iid, 'files:', [(n, fm) for n, fm, _, _ in files][:30])
        caps = [n for n, fm, _, _ in files if n.endswith('.srt') or 'cc5' in n or n.endswith('.vtt')]
        cues = []
        for cn in caps[:3]:
            r = requests.get(f'https://archive.org/download/{iid}/{cn}', headers=UA, timeout=90)
            L('  caption', cn, r.status_code, len(r.content))
            if r.status_code != 200: continue
            txt = r.text
            for m in re.finditer(r'(\d\d:\d\d:\d\d[,.]\d+)\s*-->\s*(\d\d:\d\d:\d\d[,.]\d+)\s*\n(.*?)(?:\n\n|\Z)', txt, re.S):
                cues.append((srt_time(m.group(1)), srt_time(m.group(2)), ' '.join(m.group(3).split())))
            if not cues:
                for m in re.finditer(r'\[(\d+):(\d\d):(\d\d)[^\]]*\]\s*(.*)', txt): cues.append((int(m.group(1)) * 3600 + int(m.group(2)) * 60 + int(m.group(3)), 0, m.group(4)))
            if cues: break
        L('  cues', len(cues))
        hits = [c for c in cues if any(k in c[2].lower() for k in kws)]
        L('  hits', len(hits), [f'{int(c[0])}s: {c[2][:70]}' for c in hits[:25]])
        json.dump(cues, open(f'assets/clips/{pre}_captions.json', 'w'))
        last = -999; n = 0
        for c in hits:
            if c[0] - last < 150 or n >= nmax: continue
            a, b = max(0, int(c[0]) - 6), int(c[0]) + 54; last = c[0]
            dst = f'assets/clips/{pre}_{a}.mp4'
            ok = False
            for url in (f'https://archive.org/download/{iid}/{iid}.mp4?t={a}/{b}&ignore=x.mp4', f'https://archive.org/download/{iid}/{iid}.mp4?start={a}&end={b}&ignore=x.mp4'):
                r = requests.get(url, headers=UA, timeout=180)
                L('   clip', a, r.status_code, len(r.content), r.headers.get('content-type'))
                if r.status_code == 200 and len(r.content) > 200000:
                    open('/tmp/c.mp4', 'wb').write(r.content)
                    ok = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/c.mp4', '-vf', 'scale=-2:720,fps=30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-c:a', 'aac', '-b:a', '128k', dst]).returncode == 0
                    if ok: break
            if ok: n += 1; out.append(dict(file=dst, item=iid, start=a, end=b, text=c[2]))
            time.sleep(2)
    except Exception as e: L('ERR', pre, str(e)[:200])
json.dump(out, open('assets/clips/index.json', 'w'), indent=1); open('assets/clips/log.txt', 'w').write('\n'.join(log))
