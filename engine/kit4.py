"""Build the upload kit for the 20-minute McDonald's film: captions, text files, images and the kit page.
usage: python3 engine/kit4.py            -> kit/upload-kit/
The film file is read only for its length and size; if it is not there yet those fields say so."""
import sys, os, re, json, math, shutil, subprocess, html
sys.path.insert(0, '/home/claude/eco/engine')
import kit4_content as K
from script4 import S4
import align3 as A3

ROOT = '/home/claude/eco'
OUT = f'{ROOT}/kit/upload-kit'
M = json.load(open(f'{ROOT}/vo4/marks4.json'))
SHIFT = M['_shift']['cue']
FILM = f'{ROOT}/out/The_Economics_of_Owning_a_McDonalds_20min.mp4'
OLD_SRT = f'{ROOT}/out/McDonalds_captions.srt'
OLD_CREDITS = f'{ROOT}/out/McDonalds_photo_credits.txt'


# ---------------------------------------------------------------- captions
def ts(t):
    ms = int(round(t * 1000))
    return '%02d:%02d:%02d,%03d' % (ms // 3600000, ms // 60000 % 60, ms // 1000 % 60, ms % 1000)


def pt(s):
    h, m, r = s.split(':')
    sec, ms = r.split(',')
    return int(h) * 3600 + int(m) * 60 + int(sec) + int(ms) / 1000


def units():
    u = []
    for b in open(OLD_SRT).read().strip().split('\n\n'):
        ls = b.split('\n')
        a, z = [pt(x) for x in ls[1].split(' --> ')]
        txt = ' '.join(ls[2:])
        if a >= 590.0:
            a += SHIFT; z += SHIFT
        u.append([a, z, txt])
    for k, t in S4:
        m = M[k]
        ss = A3.sentences(t)
        assert len(ss) == len(m['sent']), k
        cur = None
        for s, a, z in zip(ss, m['sent'], m['send']):
            if cur and len(cur[2]) + 1 + len(s) <= 60 and (z - a) < 1.7 and (cur[1] - cur[0]) < 1.7 and a - cur[1] < 0.7:
                cur[1] = z; cur[2] += ' ' + s
            else:
                cur = [a, z, s]; u.append(cur)
    u.sort(key=lambda x: x[0])
    return u


def split_long(a, z, txt):
    """one cue if the text fits two lines of 42; otherwise cut near the middle (after a comma if one is close) and try again"""
    if wrap(txt) is not None:
        return [(a, z, txt)]
    words = txt.split(' ')
    mid = len(txt) / 2
    best, arg, pos = 1e9, 1, 0
    for i in range(1, len(words)):
        pos += len(words[i - 1]) + 1
        sc = abs(pos - mid) - (10 if words[i - 1][-1] in ',;:.' else 0)
        if sc < best:
            best, arg = sc, i
    l, r = ' '.join(words[:arg]), ' '.join(words[arg:])
    m = a + (z - a) * len(l) / (len(l) + len(r))
    return split_long(a, m, l) + split_long(m, z, r)


def wrap(txt, lim=42):
    if len(txt) <= lim:
        return [txt]
    words = txt.split(' ')
    best, arg = 1e9, None
    for i in range(1, len(words)):
        l1, l2 = ' '.join(words[:i]), ' '.join(words[i:])
        if len(l1) > lim or len(l2) > lim:
            continue
        sc = abs(len(l1) - len(l2)) - (6 if l1[-1] in ',.;:' else 0)
        if sc < best:
            best, arg = sc, (l1, l2)
    return list(arg) if arg else None


def captions():
    cues = []
    for a, z, txt in units():
        for (x, y, p) in split_long(a, z, txt):
            cues.append([x, y, wrap(p)])
    out = []
    for i, (a, z, lines) in enumerate(cues):
        nxt = cues[i + 1][0] if i + 1 < len(cues) else 1e9
        z = min(max(z + 0.25, a + 0.9), nxt - 0.04)
        out.append((a, z, lines))
    srt = '\n\n'.join(f'{i + 1}\n{ts(a)} --> {ts(z)}\n' + '\n'.join(l) for i, (a, z, l) in enumerate(out)) + '\n'
    worst = max(len(l) for _, _, ls in out for l in ls)
    return srt, len(out), worst


# ---------------------------------------------------------------- texts
def chapters():
    rows = []
    for k, title in K.CHAPTERS:
        t = k if isinstance(k, (int, float)) else math.floor(M[k]['cue'] - 0.3)
        rows.append(('%d:%02d' % (t // 60, t % 60), title))
    return rows


def description():
    ch = '\n'.join(f'{a} {b}' for a, b in chapters())
    return (f"{K.HOOK}\n\nCHAPTERS\n{ch}\n\nSOURCES\n{K.SOURCES_PROSE}\n\nMUSIC\nOriginal music made for this film.\n\nPHOTOS\nPhoto credits upon request.\n\n"
            f"ABOUT {K.CHANNEL.upper()}\n{K.ABOUT}\n\n{K.DISCLAIMER}\n\n{K.CTA}\n\n{K.HASHTAGS}\n")


def credits():
    old = [l.strip() for l in open(OLD_CREDITS).read().split('\n') if re.match(r'\s*\d+\.', l)]
    old = [re.sub(r'^\d+\.\s*', '', l) for l in old]
    new = [f'{a}: {b}, Wikimedia Commons' if 'Library of Congress' not in b else f'{a}: {b}' for a, b in K.NEW_CREDITS]
    allc = old[:51] + new + old[51:]
    return 'Photo credits, in order of appearance:\n' + '\n'.join(f'{i + 1}. {c}' for i, c in enumerate(allc)) + \
           '\n\nPhotos from Wikimedia Commons are used under the licences shown (creativecommons.org/licenses); some are cropped and colour-graded.', len(allc)


def film_facts():
    if not os.path.exists(FILM):
        return dict(ready=False)
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', FILM], capture_output=True, text=True).stdout)
    sha = subprocess.run(['sha256sum', FILM], capture_output=True, text=True).stdout.split()[0]
    return dict(ready=True, seconds=d, length='%d:%02d' % (d // 60, d % 60), bytes=os.path.getsize(FILM), sha256=sha)


# ---------------------------------------------------------------- page
def build():
    for d in ('captions', 'text', 'img'):
        os.makedirs(f'{OUT}/{d}', exist_ok=True)
    srt, n_cues, worst = captions()
    open(f'{OUT}/captions/NomicsTube_McDonalds_EN.srt', 'w').write(srt)
    desc = description()
    tags = ', '.join(K.TAGS)
    cred, n_cred = credits()
    titles_txt = '\n'.join(f'{a}: {t}' for a, t, _ in K.TITLES) + '\nSpares: ' + ' | '.join(K.SPARES) + '\n'
    pinned_txt = f"{K.PINNED}\n\n--- reply 1 under it ---\n{K.SOURCES_FULL}\n\n--- reply 2 under it ---\n{cred}\n"
    open(f'{OUT}/text/mcdonalds_titles.txt', 'w').write(titles_txt)
    open(f'{OUT}/text/mcdonalds_description.txt', 'w').write(desc)
    open(f'{OUT}/text/mcdonalds_tags.txt', 'w').write(tags + '\n')
    open(f'{OUT}/text/mcdonalds_pinned_comment.txt', 'w').write(pinned_txt)
    open(f'{OUT}/text/mcdonalds_photo_credits.txt', 'w').write(cred + '\n')
    open(f'{OUT}/text/channel_page.txt', 'w').write(
        f"NAME\n{K.CHANNEL_PAGE['name']}\n\nHANDLE\n{K.CHANNEL_PAGE['handle']}\n\nDESCRIPTION A\n{K.CHANNEL_PAGE['descA']}\n\nDESCRIPTION B\n{K.CHANNEL_PAGE['descB']}\n\n"
        f"KEYWORDS\n{K.CHANNEL_PAGE['keywords']}\n\nDEFAULT DESCRIPTION BLOCK\n{K.CHANNEL_PAGE['defaults']}\n")
    for f in sorted(os.listdir(f'{ROOT}/kit/thumbs')):
        shutil.copy(f'{ROOT}/kit/thumbs/{f}', f'{OUT}/img/{f}')
    for f in sorted(os.listdir(f'{ROOT}/kit/art')):
        shutil.copy(f'{ROOT}/kit/art/{f}', f'{OUT}/img/{f}')
    facts = film_facts()
    kit = dict(channel=K.CHANNEL, built='24 November 2026', git_master=K.GIT_MASTER, git_kit=K.GIT_KIT, master_name=K.MASTER_NAME, film=facts,
               titles=[list(t) for t in K.TITLES], spares=K.SPARES, description=desc, tags=tags, chapters=chapters(),
               pinned=K.PINNED, sources=K.SOURCES_FULL, credits=cred, n_credits=n_cred, srt=srt, srt_cues=n_cues,
               settings=K.SETTINGS, thumbs=[dict(id=a, file=f'img/NomicsTube_McDonalds_{a}.jpg', words=w, why=y) for a, w, y in K.THUMBS], thumb_note=K.THUMB_NOTE,
               end_screen=K.END_SCREEN, cards=K.CARDS, page=K.CHANNEL_PAGE)
    page = open(f'{ROOT}/engine/kit4_template.html').read().replace('/*KIT*/', json.dumps(kit, ensure_ascii=False).replace('</', '<\\/'))
    open(f'{OUT}/index.html', 'w').write(page)
    print('captions', n_cues, 'cues, longest line', worst, '| description', len(desc), 'chars | tags', len(tags), 'chars | credits', n_cred,
          '| sources reply', len(K.SOURCES_FULL), '| credits reply', len(cred), '| film', facts)
    for a, b in chapters():
        print(' ', a, b)
    assert len(desc) <= 5000 and len(tags) <= 500 and worst <= 42 and len(K.SOURCES_FULL) < 10000 and len(cred) < 10000
    for _, t, _ in K.TITLES:
        assert len(t) <= 100


if __name__ == '__main__':
    build()
