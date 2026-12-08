"""Register captures taken in the user's own Chrome (sec.gov refuses a headless browser).
Each entry: name, saved png, region origin (CSS px), region width (CSS px), highlight boxes in CSS px (viewport) and/or raw image px,
and which text lines to keep (partial lines at the edges are always dropped). Writes rm/public/a/shots/<name>.png, h1/caps.json, h1/caps_log.json."""
import json, os, sys, datetime
import numpy as np
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = '/tmp/claude-chrome-screenshots-INDTb9'; PAD = 30
S1 = 'https://www.sec.gov/Archives/edgar/data/0001181412/000162828026036936/spaceexplorationtechnologi.htm'; Q3 = 'https://www.sec.gov/Archives/edgar/data/0001181412/000162828026066482/spaceexplorationtechnologi.htm'
def bands(im):
    a = np.array(im.convert('L')); ink = (a < 200).sum(axis=1) > 0; out = []; y = 0; H = len(ink)
    while y < H:
        if ink[y]:
            y0 = y
            while y < H and ink[y]: y += 1
            out.append([y0, y])
        else: y += 1
    m = []                                               # join bands closer than 5 px (descenders, underlines)
    for b in out:
        if m and b[0] - m[-1][1] < 5: m[-1][1] = b[1]
        else: m.append(b)
    return [b for b in m if b[0] > 0 and b[1] < H]       # a band touching an edge is a line that was cut through
def reg(name, n, x0, y0, rw, css=None, px=None, lines=None, rows=None, url=S1, note=''):
    f = [p for p in os.listdir(D) if p.endswith(f'-{n}.png')][0]; im = Image.open(f'{D}/{f}').convert('RGB'); sc = im.width / rw
    if rows: ya, yb = rows
    else:
        B = bands(im); B = B[lines[0]:lines[1] + 1] if lines else B; ya, yb = max(0, B[0][0] - 4), min(im.height, B[-1][1] + 6)
    crop = im.crop((0, ya, im.width, yb)); a = np.array(crop.convert('L')); cols = np.where((a < 200).sum(axis=0) > 0)[0]; xa, xb = max(0, cols[0] - 2), min(im.width, cols[-1] + 3); crop = crop.crop((xa, 0, xb, crop.height))
    out = Image.new('RGB', (crop.width + 2 * PAD, crop.height + 2 * PAD), (255, 255, 255)); out.paste(crop, (PAD, PAD)); out.save(f'{ROOT}/rm/public/a/shots/{name}.png')
    hl = {}
    for k, bs in (css or {}).items(): hl[k] = [[round((b[0] - x0) * sc - xa + PAD - 3), round((b[1] - y0) * sc - ya + PAD - 3), round(b[2] * sc + 6), round(b[3] * sc + 7)] for b in bs]
    for k, bs in (px or {}).items(): hl[k] = [[b[0] - xa + PAD, b[1] - ya + PAD, b[2], b[3]] for b in bs]
    hl = {k: [[int(v) for v in b] for b in bs] for k, bs in hl.items()}
    for k, bs in hl.items():
        for b in bs: assert -6 <= b[1] and b[1] + b[3] <= out.height + 6, (name, k, b, out.size)
    caps = json.load(open(f'{ROOT}/h1/caps.json')); log = json.load(open(f'{ROOT}/h1/caps_log.json'))
    caps[name] = dict(hl=hl, w=int(out.width), h=int(out.height)); log[name] = dict(url=url, captured=datetime.datetime.now(datetime.UTC).strftime('%Y-%m-%d %H:%M UTC'), note=note, via="user's Chrome")
    a, b = json.dumps(caps, indent=1), json.dumps(log, indent=1); open(f'{ROOT}/h1/caps.json', 'w').write(a); open(f'{ROOT}/h1/caps_log.json', 'w').write(b); print(f'{name:12s} {out.width}x{out.height}  {list(hl)}')
if __name__ == '__main__':
    R = 690
    if 'all' in sys.argv:
        reg('s1_fail', 2, 80, 16, R, css=dict(a=[[614.1, 54.2, 102.2, 15]], b=[[105, 70.2, 342.7, 15]]), lines=(2, 3), note='S-1, Business: Starship flight tests')
        reg('s1_salary', 3, 80, 32, R, css=dict(sal=[[257.2, 70.2, 119.9, 15]]), lines=(2, 3), note='S-1, Executive Compensation: base salary')
        reg('s1_tw', 4, 80, 20, R, css=dict(dc=[[535.2, 74, 191.4, 15]], tw=[[105, 90, 338.4, 15]]), lines=(1, 5), note='S-1, 2026 Compensation Developments: replacement award')
        reg('s1_brand', 5, 80, 32, R, css=dict(brand=[[244.2, 70, 221.3, 15]]), note='S-1, MD&A: Impairment')
        reg('s1_control', 6, 80, 32, R, css=dict(cc=[[105, 70, 176.2, 15]]), note='S-1, Summary: Our Controlled Company Status')
        reg('s1_anth', 7, 80, 26, R, css=dict(amt=[[268.6, 80, 125.9, 15]]), lines=(0, 4), note='S-1, Summary: cloud services agreements')
        reg('s1_use', 8, 80, 28, R, css=dict(use=[[385, 50, 145.4, 15]], ai=[[536.7, 50, 179.6, 15]], c=[[105, 66, 121, 15]]), lines=(1, 3), note='S-1, Use of Proceeds')
        reg('s1_remove', 9, 80, 32, R, css=dict(rem=[[299.9, 70, 409, 15]], b=[[105, 86, 531.7, 15]]), lines=(0, 3), note='S-1, Management: Board Leadership Structure')
        reg('s1_reuse', 10, 80, 32, R, css=dict(need=[[105, 70, 355, 15]], pre=[[601.1, 54, 125.9, 15]]), lines=(1, 3), note='S-1, Risk Factors: Starship')
        reg('s1_orbit', 11, 80, 32, R, css=dict(none=[[541.2, 70, 178.1, 15]], b=[[105, 86, 336.1, 15]]), lines=(2, 4), note='S-1, Risk Factors: orbital AI compute')
        reg('s1_votes', 12, 80, 32, R, css=dict(one=[[190.9, 69.8, 123.5, 12]], ten=[[528.8, 69.8, 125.3, 12]]), lines=(3, 4), note='S-1, Principal Shareholders, footnote on voting rights')
        reg('s1_sats', 13, 80, 32, R, css=dict(mil=[[351.2, 70, 141.4, 15]]), lines=(0, 2), note='S-1, Risk Factors: licences for very large constellations')
        reg('s1_union', 14, 80, 32, R, css=dict(cba=[[105, 70, 170.8, 15]], emp=[[303.8, 54, 174, 15]], none=[[544.8, 54, 174, 15]]), lines=(0, 2), note='S-1, Business: Human Capital')
        reg('s1_nssl', 17, 80, 32, R, css=dict(amt=[[206.8, 70.2, 148.5, 15]], to=[[240.8, 86.2, 71.5, 15]]), lines=(1, 3), note='S-1, Business: government demand')
        reg('s1_inc', 18, 80, 48, R, css=dict(date=[[176.1, 70, 84.8, 15]], texas=[[611.5, 70, 75.1, 15]]), note='S-1, notes to the financial statements: organisation')
        reg('s1_seg', 19, 80, 32, R, css=dict(rev=[[450.9, 70, 84.7, 15]], inc=[[687.7, 70, 36.7, 15]]), lines=(1, 3), note='S-1, Summary: Connectivity segment')
        reg('s1_cover', 20, 40, 30, 764, css=dict(form=[[366.9, 150.2, 100.1, 23.5]], name=[[242.3, 234.5, 347.3, 23.5]]), px=dict(filed=[[404, 12, 700, 30]]), rows=(0, 500), note='S-1, cover page')
    reg('s1_85', 27, 80, 32, R, css=dict(pr=[[320.7, 70.2, 404.2, 15]]), px=dict(pct=[[96, 109, 1016, 34]]), lines=(2, 3), note='S-1, Business: reusability ("Partial reusability ... approximately 85%"). The same figure is given elsewhere in the filing for the first Falcon 9 of 2010, citing NASA.')
    reg('q3_seg', 22, 20, 30, 804, css=dict(si=[[381.5, 150.2, 24, 12]], tot=[[371.8, 165, 34.7, 12]], sp=[[382.5, 111.8, 24, 12]], co=[[381.5, 131.2, 24, 12]]), rows=(18, 296), url=Q3, note='Q3 2026 results release (8-K, Ex. 99.1): segment table')
    reg('q3_gw', 23, 20, 30, 804, css=dict(gw=[[61.5, 129.8, 124.1, 12]]), px=dict(now=[[676, 194, 52, 30]], then=[[1040, 194, 52, 30]]), rows=(28, 236), url=Q3, note='Q3 2026 results release: SI segment operating data')
    reg('q3_head', 25, 20, 10, 804, css=dict(rev=[[232.4, 128.9, 75, 16]], ni=[[483.6, 176.1, 67.6, 16]]), px=dict(head=[[70, 162, 696, 44]], gw=[[620, 541, 500, 34]], ship=[[480, 416, 468, 34]], sats=[[956, 416, 422, 34]]), rows=(130, 586), url=Q3, note='Q3 2026 results release: headline and highlights')
