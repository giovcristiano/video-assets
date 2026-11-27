"""Upload kit for films 7 to 12 (20-minute cuts): Movie Theater, Casino, Airline, NFL Team, Planet Fitness, Costco. No thumbnails.
usage: python3 engine/kit6.py [folder with the masters]  -> kit/upload-kit-2/ (index.html, captions/, text/)
Words come from kit_<key>_content.py; captions are the delivered <key>/out/NomicsTube_*_EN.srt; chapter times from <key>/vo/marks.json."""
import sys, os, re, json, math, shutil, subprocess, importlib, hashlib
sys.path.insert(0, '/tmp/nteco/engine')
import kit4_content as K

ROOT = '/tmp/nteco'
OUT = f'{ROOT}/kit/upload-kit-2'
MASTERS = sys.argv[1] if len(sys.argv) > 1 else '/Users/giovanni/Desktop/FINALLY/nomicstube FINAL'
FILMS = ['cst', 'gym', 'nfl', 'air', 'cas', 'cin']        # newest first
SETTINGS = [list(s) for s in K.SETTINGS] + [['Thumbnail', 'Your own: none is included in this kit.']]


def facts(path, tag):
    keep = f'{ROOT}/docs/master_facts/{os.path.basename(path)}.json'
    if os.path.exists(keep):
        return json.load(open(keep))
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout)
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for b in iter(lambda: f.read(1 << 22), b''):
            h.update(b)
    r = dict(ready=True, seconds=d, length='%d:%02d' % (d // 60, d % 60), bytes=os.path.getsize(path), sha256=h.hexdigest())
    os.makedirs(os.path.dirname(keep), exist_ok=True)
    json.dump(r, open(keep, 'w'))
    return r


def film(tag):
    C = importlib.import_module(f'kit_{tag}_content')
    M = json.load(open(f'{ROOT}/{tag}/vo/marks.json'))
    F = facts(f'{MASTERS}/{C.MASTER_NAME}', tag)
    srt = open(f'{ROOT}/{tag}/out/{C.SRT_NAME}').read()
    cues = [c for c in srt.strip().split('\n\n') if '-->' in c]
    worst = max(len(l) for c in cues for l in c.split('\n')[2:])
    last = cues[-1].split('\n')[1].split(' --> ')[1]
    last_s = int(last[:2]) * 3600 + int(last[3:5]) * 60 + float(last[6:].replace(',', '.'))
    assert last_s < F['seconds'], (tag, last_s, F['seconds'])
    rows, prev = [], -99
    for k, title in C.CHAPTERS:
        t = k if isinstance(k, (int, float)) else math.floor(M[k]['cue'] - 0.3)
        assert t - prev >= 10 and t < F['seconds'] - 10, (tag, k, t, prev)
        prev = t
        rows.append(('%d:%02d' % (t // 60, t % 60), title))
    assert rows[0][0] == '0:00' and len(rows) >= 3
    ch = '\n'.join(f'{a} {b}' for a, b in rows)
    prose = C.SOURCES_PROSE.replace('is in the pinned comment.', 'is in the first reply under the pinned comment.')
    desc = (f"{C.HOOK}\n\nCHAPTERS\n{ch}\n\nSOURCES\n{prose}\n\nMUSIC\nOriginal music made for this film.\n\nPHOTOS\nPhoto credits upon request.\n\n"
            f"ABOUT {K.CHANNEL.upper()}\n{K.ABOUT}\n\n{C.DISCLAIMER}\n\n{K.CTA}\n\n{C.HASHTAGS}\n")
    cred = 'Photo credits, in order of appearance (all from Wikimedia Commons):\n' + '\n'.join(f'{i + 1}. {a}: {b}' for i, (a, b) in enumerate(C.CREDITS)) + \
        '\n\nPhotos from Wikimedia Commons are used under the licences shown (creativecommons.org/licenses); some are cropped and colour-graded.'
    tags = ', '.join(C.TAGS)
    assert len(desc) <= 5000 and len(tags) <= 500 and len(C.SOURCES_FULL) < 10000 and len(cred) < 10000 and len(C.PINNED) < 10000, (tag, len(desc), len(tags), len(C.SOURCES_FULL), len(cred))
    assert len(C.TITLES) == 3 and all(len(t) <= 100 for _, t, _ in C.TITLES), tag
    assert len(C.HASHTAGS.split()) == 3
    shutil.copy(f'{ROOT}/{tag}/out/{C.SRT_NAME}', f'{OUT}/captions/{C.SRT_NAME}')
    w = lambda n, s: open(f'{OUT}/text/{C.KEY}_{n}.txt', 'w').write(s)
    w('titles', '\n'.join(f'{a}: {t}' for a, t, _ in C.TITLES) + '\nSpares: ' + ' | '.join(C.SPARES) + '\n')
    w('description', desc); w('tags', tags + '\n'); w('photo_credits', cred + '\n')
    w('pinned_comment', f"{C.PINNED}\n\n--- reply 1 under it ---\n{C.SOURCES_FULL}\n\n--- reply 2 under it ---\n{cred}\n")
    print(C.KEY, '| film', F['length'], '| chapters', len(rows), '| captions', len(cues), 'cues, longest line', worst, '| description', len(desc), '| tags', len(tags),
          '| sources', len(C.SOURCES_FULL), '| credits', len(C.CREDITS), len(cred))
    for _, t, _ in C.TITLES:
        print('   ', len(t), t)
    return dict(key=C.KEY, name=C.NAME, tab=C.TAB, film=F, master_name=C.MASTER_NAME, titles=[list(t) for t in C.TITLES], spares=C.SPARES, description=desc, tags=tags,
                chapters=rows, pinned=C.PINNED, sources=C.SOURCES_FULL, credits=cred, n_credits=len(C.CREDITS), srt=srt, srt_cues=len(cues), srt_file=C.SRT_NAME,
                settings=SETTINGS, thumbs=[], thumb_note='', end_screen=C.END_SCREEN, cards=C.CARDS)


def build():
    for d in ('captions', 'text'):
        os.makedirs(f'{OUT}/{d}', exist_ok=True)
    films = [film(t) for t in FILMS]
    kit = dict(channel=K.CHANNEL, built='27 November 2026', git_master=K.GIT_MASTER, git_kit=K.GIT_KIT, films=films, page={})
    page = open(f'{ROOT}/engine/kit6_template.html').read().replace('/*KIT*/', json.dumps(kit, ensure_ascii=False).replace('</', '<\\/'))
    open(f'{OUT}/index.html', 'w').write(page)
    print('page', len(page))


if __name__ == '__main__':
    build()
