"""Upload kit for the whole channel: one tab per film (newest first), thumbnails, channel page.
usage: python3 engine/kit5.py  -> kit/upload-kit/ (index.html, captions/, text/, img/)
The McDonald's film is built by kit4's functions, unchanged; the Chick-fil-A, 7-Eleven, Hampton Inn and Subway films from their kit_*_content.py and <tag>/vo/marks.json.
To add a film: write its content file, add a block like chickfila() below, and append it to FILMS."""
import sys, os, re, json, math, shutil, subprocess
sys.path.insert(0, '/home/claude/eco/engine')
import kit4 as K4
import kit4_content as K
import kit_cfa_content as C
import align3 as A3
from cfa_script import S as CFA_S
import kit_sev_content as S7
from sev_script import S as SEV_S
import kit_htl_content as HT
from htl_script import S as HTL_S
import kit_sub_content as SB
from sub_script import S as SUB_S

ROOT = '/home/claude/eco'
OUT = f'{ROOT}/kit/upload-kit'


def facts(path):
    if not os.path.exists(path):
        # a master that is on the masters branch but not on this disk: its measured facts are kept in docs/master_facts/
        kept = f'{ROOT}/docs/master_facts/{os.path.basename(path)}.json'
        if os.path.exists(kept):
            return json.load(open(kept))
        return dict(ready=False)
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout)
    sha = subprocess.run(['sha256sum', path], capture_output=True, text=True).stdout.split()[0]
    return dict(ready=True, seconds=d, length='%d:%02d' % (d // 60, d % 60), bytes=os.path.getsize(path), sha256=sha)


def captions(script, M):
    """one cue per sentence (short neighbours joined), two lines of 42 characters at most"""
    u = []
    for k, t in script:
        m = M[k]
        ss = A3.sentences(t)
        assert len(ss) == len(m['sent']), k
        cur = None
        for s, a, z in zip(ss, m['sent'], m['send']):
            if cur and len(cur[2]) + 1 + len(s) <= 60 and (z - a) < 1.7 and (cur[1] - cur[0]) < 1.7 and a - cur[1] < 0.7:
                cur[1] = z; cur[2] += ' ' + s
            else:
                cur = [a, z, s]; u.append(cur)
    cues = []
    for a, z, txt in u:
        for (x, y, p) in K4.split_long(a, z, txt):
            cues.append([x, y, K4.wrap(p)])
    out = []
    for i, (a, z, lines) in enumerate(cues):
        nxt = cues[i + 1][0] if i + 1 < len(cues) else 1e9
        out.append((a, min(max(z + 0.25, a + 0.9), nxt - 0.04), lines))
    srt = '\n\n'.join(f'{i + 1}\n{K4.ts(a)} --> {K4.ts(z)}\n' + '\n'.join(l) for i, (a, z, l) in enumerate(out)) + '\n'
    return srt, len(out), max(len(l) for _, _, ls in out for l in ls)


def mcdonalds():
    srt, n, worst = K4.captions()
    cred, n_cred = K4.credits()
    desc = K4.description()
    # the McDonald's files, as kit4 wrote them (unchanged words; rebuilt so the folder always matches the page)
    open(f'{OUT}/captions/NomicsTube_McDonalds_EN.srt', 'w').write(srt)
    open(f'{OUT}/text/mcdonalds_titles.txt', 'w').write('\n'.join(f'{a}: {t}' for a, t, _ in K.TITLES) + '\nSpares: ' + ' | '.join(K.SPARES) + '\n')
    open(f'{OUT}/text/mcdonalds_description.txt', 'w').write(desc)
    open(f'{OUT}/text/mcdonalds_tags.txt', 'w').write(', '.join(K.TAGS) + '\n')
    open(f'{OUT}/text/mcdonalds_pinned_comment.txt', 'w').write(f"{K.PINNED}\n\n--- reply 1 under it ---\n{K.SOURCES_FULL}\n\n--- reply 2 under it ---\n{cred}\n")
    open(f'{OUT}/text/mcdonalds_photo_credits.txt', 'w').write(cred + '\n')
    return dict(key='mcdonalds', name="The Economics of Owning a McDonald's", tab="McDonald's film", film=K4.film_facts(), master_name=K.MASTER_NAME,
                titles=[list(t) for t in K.TITLES], spares=K.SPARES, description=desc, tags=', '.join(K.TAGS), chapters=K4.chapters(), pinned=K.PINNED,
                sources=K.SOURCES_FULL, credits=cred, n_credits=n_cred, srt=srt, srt_cues=n, srt_file='captions/NomicsTube_McDonalds_EN.srt', settings=K.SETTINGS,
                thumbs=[dict(id=a, file=f'img/NomicsTube_McDonalds_{a}.jpg', words=w, why=y) for a, w, y in K.THUMBS], thumb_note=K.THUMB_NOTE,
                end_screen=K.END_SCREEN, cards="One card, pointing to the Chick-fil-A film, at 14:50 (the chapter \"The opposite deal: Chick-fil-A\")."), worst


def film(C, SCRIPT, tag, img):
    M = json.load(open(f'{ROOT}/{tag}/vo/marks.json'))
    srt, n, worst = captions(SCRIPT, M)
    rows = []
    for k, title in C.CHAPTERS:
        t = k if isinstance(k, (int, float)) else math.floor(M[k]['cue'] - 0.3)
        rows.append(('%d:%02d' % (t // 60, t % 60), title))
    ch = '\n'.join(f'{a} {b}' for a, b in rows)
    desc = (f"{C.HOOK}\n\nCHAPTERS\n{ch}\n\nSOURCES\n{C.SOURCES_PROSE}\n\nMUSIC\nOriginal music made for this film.\n\nPHOTOS\nPhoto credits upon request.\n\n"
            f"ABOUT {K.CHANNEL.upper()}\n{K.ABOUT}\n\n{C.DISCLAIMER}\n\n{K.CTA}\n\n{C.HASHTAGS}\n")
    cred = 'Photo credits, in order of appearance:\n' + '\n'.join(
        f'{i + 1}. {a}: {b}' + ('' if 'Library of Congress' in b or 'Unsplash' in b else ', Wikimedia Commons') for i, (a, b) in enumerate(C.CREDITS)) + \
        '\n\nPhotos from Wikimedia Commons are used under the licences shown (creativecommons.org/licenses); some are cropped and colour-graded.'
    tags = ', '.join(C.TAGS)
    open(f'{OUT}/captions/{C.SRT_NAME}', 'w').write(srt)
    open(f'{OUT}/text/{C.KEY}_titles.txt', 'w').write('\n'.join(f'{a}: {t}' for a, t, _ in C.TITLES) + '\nSpares: ' + ' | '.join(C.SPARES) + '\n')
    open(f'{OUT}/text/{C.KEY}_description.txt', 'w').write(desc)
    open(f'{OUT}/text/{C.KEY}_tags.txt', 'w').write(tags + '\n')
    open(f'{OUT}/text/{C.KEY}_pinned_comment.txt', 'w').write(f"{C.PINNED}\n\n--- reply 1 under it ---\n{C.SOURCES_FULL}\n\n--- reply 2 under it ---\n{cred}\n")
    open(f'{OUT}/text/{C.KEY}_photo_credits.txt', 'w').write(cred + '\n')
    assert len(desc) <= 5000 and len(tags) <= 500 and len(C.SOURCES_FULL) < 10000 and len(cred) < 10000, (len(desc), len(tags), len(C.SOURCES_FULL), len(cred))
    for _, t, _ in C.TITLES:
        assert len(t) <= 100
    return dict(key=C.KEY, name=C.NAME, tab=C.TAB, film=facts(f'{ROOT}/{tag}/out/{C.MASTER_NAME}'), master_name=C.MASTER_NAME,
                titles=[list(t) for t in C.TITLES], spares=C.SPARES, description=desc, tags=tags, chapters=rows, pinned=C.PINNED, sources=C.SOURCES_FULL,
                credits=cred, n_credits=len(C.CREDITS), srt=srt, srt_cues=n, srt_file=f'captions/{C.SRT_NAME}', settings=K.SETTINGS,
                thumbs=[dict(id=a, file=f'img/NomicsTube_{img}_{a}.jpg', words=w, why=y) for a, w, y in C.THUMBS], thumb_note=C.THUMB_NOTE,
                end_screen=C.END_SCREEN, cards=C.CARDS), worst


def build():
    for d in ('captions', 'text', 'img'):
        os.makedirs(f'{OUT}/{d}', exist_ok=True)
    for sub in ('thumbs', 'art'):
        for f in sorted(os.listdir(f'{ROOT}/kit/{sub}')):
            shutil.copy(f'{ROOT}/kit/{sub}/{f}', f'{OUT}/img/{f}')
    sb, w4 = film(SB, [x for x in SUB_S if x[0] != 'd10a'], 'sub', 'Subway')     # d10a was voiced but is not in the film
    ht, w3 = film(HT, HTL_S, 'htl', 'HamptonInn')
    sv, w0 = film(S7, SEV_S, 'sev', 'SevenEleven')
    cf, w1 = film(C, CFA_S, 'cfa', 'ChickfilA')
    mc, w2 = mcdonalds()
    page_words = dict(K.CHANNEL_PAGE)
    P = K.CHANNEL_PAGE
    open(f'{OUT}/text/channel_page.txt', 'w').write(
        f"NAME\n{P['name']}\n\nHANDLE\n{P['handle']}\n\nDESCRIPTION A\n{P['descA']}\n\nDESCRIPTION B\n{P['descB']}\n\n"
        f"KEYWORDS\n{P['keywords']}\n\nDEFAULT DESCRIPTION BLOCK\n{P['defaults']}\n\nWHAT COMES NEXT\n{P['plan']}\n")
    kit = dict(channel=K.CHANNEL, built='25 November 2026', git_master=K.GIT_MASTER, git_kit=K.GIT_KIT, films=[sb, ht, sv, cf, mc], page=page_words)
    page = open(f'{ROOT}/engine/kit5_template.html').read().replace('/*KIT*/', json.dumps(kit, ensure_ascii=False).replace('</', '<\\/'))
    open(f'{OUT}/index.html', 'w').write(page)
    for f in (sb, ht, sv, cf, mc):
        print(f['key'], '| captions', f['srt_cues'], 'cues | description', len(f['description']), '| tags', len(f['tags']), '| credits', f['n_credits'],
              '| sources', len(f['sources']), '| credits reply', len(f['credits']), '| film', f['film'])
    print('longest caption line', w4, w3, w0, w1, w2)
    for a, b in sb['chapters']:
        print(' ', a, b)
    assert max(w0, w1, w2, w3, w4) <= 42


if __name__ == '__main__':
    build()
