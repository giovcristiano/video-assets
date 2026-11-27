"""Footage in the built timelines: seconds and clips per part, and h1/clips.json (every clip's source, URL and licence).   python h1/clipcount.py"""
import json, os, glob
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = {'t11': ('Terraria 1.1 Trailer', 'Re-Logic', 'https://store.steampowered.com/app/105600/Terraria/'), 't12': ('Terraria 1.2 Trailer', 'Re-Logic', 'https://store.steampowered.com/app/105600/Terraria/'),
       't13': ('Terraria 1.3 Trailer', 'Re-Logic', 'https://store.steampowered.com/app/105600/Terraria/'), 't14': ("Terraria: Journey's End Trailer", 'Re-Logic', 'https://store.steampowered.com/app/105600/Terraria/'),
       't145': ('Terraria: Bigger & Boulder Trailer', 'Re-Logic', 'https://store.steampowered.com/app/105600/Terraria/'), 'tmod': ('tModLoader Official Steam Trailer', 'TML Team / Re-Logic', 'https://store.steampowered.com/app/1281930/tModLoader/'),
       'pp': ('Pixel Piracy 2023 Gameplay Trailer', 'Quadro Delta', 'https://store.steampowered.com/app/264140/Pixel_Piracy/'), 'dst': ("Don't Starve Together trailer", 'Klei Entertainment', 'https://store.steampowered.com/app/322330/'),
       'dc': ('Dead Cells Accolade Trailer', 'Motion Twin', 'https://store.steampowered.com/app/588650/Dead_Cells/'), 'pal': ('Palworld: Tides of Terraria Update Gameplay Trailer', 'Pocketpair', 'https://store.steampowered.com/app/1623730/Palworld/'),
       'y_launch': ('Terraria Official Trailer (2011)', 'Re-Logic', 'https://www.youtube.com/watch?v=w7uOhFTrrq0'), 'y_teaser': ('Terraria Teaser (2011)', 'Re-Logic', 'https://www.youtube.com/watch?v=i5ObeTJ7jow'),
       'y_ow': ('Terraria: Otherworld GDC 2015 Trailer', 'Re-Logic', 'https://www.youtube.com/watch?v=U1HpkvoMXnw'), 'y_owt': ('Terraria: Otherworld Announcement Teaser Trailer', 'Re-Logic', 'https://www.youtube.com/watch?v=RCXk_ZCgxJI'),
       'y_lol1': ('Terraria: Labor of Love, Gear Loadouts', 'Re-Logic', 'https://www.youtube.com/watch?v=Hpq5i80Fqr4'), 'y_lol2': ('Terraria, Ancient Bricks', 'Re-Logic', 'https://www.youtube.com/watch?v=cWBYtNyjLJk'),
       'y_con': ('Terraria for Consoles: New Content', '505 Games', 'https://www.youtube.com/watch?v=n4HozHe2N88'), 'y_cont': ('Terraria Console Teaser Trailer', '505 Games', 'https://www.youtube.com/watch?v=x36mO4qjBDc'),
       'y_vita': ('Terraria on PS Vita Launch Trailer', '505 Games', 'https://www.youtube.com/watch?v=HhJ3cDzCoac'), 'y_wiiu': ('Terraria Wii U Trailer', '505 Games', 'https://www.youtube.com/watch?v=U5RzzMKgV9Q'),
       'y_eshop': ('Terraria Nintendo eShop Launch Trailer', '505 Games', 'https://www.youtube.com/watch?v=ntLW9b25egk'), 'y_stadia': ('Terraria Launch Trailer, Stadia', '505 Games', 'https://www.youtube.com/watch?v=ZB6ROhWYkMg'),
       'y_sw14': ("Terraria 1.4 Journey's End Launch Trailer for Nintendo Switch", '505 Games', 'https://www.youtube.com/watch?v=K1N_V5c06uU'), 'y_switch': ('Terraria Launch Trailer, Nintendo Switch', 'Nintendo of America', 'https://www.youtube.com/watch?v=9DwRYw2g9Sc'),
       'y_dst': ('Terraria x Don\'t Starve Together: "An Eye for an Eye" Update Trailer', 'Klei Entertainment', 'https://www.youtube.com/watch?v=5ybulMdPLKY'), 'y_dc': ('Dead Cells: Everyone is Here Vol. II Gameplay Trailer', 'Motion Twin', 'https://www.youtube.com/watch?v=A_kmohIc-b4'),
       'y_mob': ("Journey's End Mobile Teaser", 'DR Studios', 'https://www.youtube.com/watch?v=dFcVrcCUcF0')}
out = []; T = 0.; base = 0.
for n in range(1, 10):
    d = json.load(open(f'{R}/rm/src/rs_p{n}.json')); sec = 0.; k = 0
    for s in d['scenes']:
        pr = s['props']; iv = []
        def add(vid, a, b, kind):
            global k
            a = max(0., a); b = min(s['dur'], b)
            if b - a < .3: return
            iv.append((a, b)); k += 1; t = base + s['start'] + a
            out.append(dict(part=n, scene=s['name'], at='%d:%04.1f' % (t // 60, t % 60), seconds=round(b - a, 1), clip=vid['src'], clip_from=vid['from'], use=kind, title=SRC[vid['src']][0], owner=SRC[vid['src']][1], url=SRC[vid['src']][2],
                            licence='Official trailer, all rights with its owner; short muted excerpts used for commentary'))
        A = lambda v, dflt: dflt if v is None else v if isinstance(v, (int, float)) else s['cues'].get(v[0], 0) + v[1]
        if pr.get('vid'): add(pr['vid'], 0, s['dur'], 'behind the chapter card')
        bg = pr.get('bg'); 
        for g in (bg if isinstance(bg, list) else [bg] if bg else []):
            if g.get('vid'): add(g['vid'], A(g.get('at'), 0), A(g.get('out'), s['dur']) + (.5 if g.get('out') is not None else 0), 'behind a device or capture')
        for e in pr.get('els', []):
            if e['k'] == 'zvid': add(dict(src=e['src'], **{'from': e['from']}), A(e.get('at'), 0), A(e.get('out'), s['dur']), 'full scene')
        if iv:                                  # union of the intervals: footage on screen in this scene
            iv.sort(); cur = list(iv[0]); 
            for a, b in iv[1:]:
                if a <= cur[1]: cur[1] = max(cur[1], b)
                else: sec += cur[1] - cur[0]; cur = [a, b]
            sec += cur[1] - cur[0]
    print(f'part {n}: {k} clips, {sec:.0f} s of footage in {d["total"]:.0f} s'); T += sec; base += round(d['total'] * 30) / 30
json.dump(out, open(f'{R}/h1/clips.json', 'w'), indent=1); print('total', len(out), 'clips', round(T), 's =', round(T / 60, 1), 'min; sources', sorted(set(o['clip'] for o in out)))
