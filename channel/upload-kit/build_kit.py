"""Builds index.html (the kit page) from kit_template.html + kit_data.json, and writes files.json: the
published-path -> source-path map for the Artifact publish (thumbnails, captions, channel art).
Run after content.py:  python3 build_kit.py"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
CH = os.path.dirname(HERE)
d = json.load(open(f'{HERE}/kit_data.json'))
kit = d['kit']
about_generic = open(f'{HERE}/text/nvidia_description.txt').read().split('ABOUT TYCOON MEDIA', 1)[1].rsplit('\n\n', 1)[0]
about_generic = about_generic.replace(' Nvidia is an investor in Anthropic (chapter 7).', '')
about_generic = about_generic.replace('by Nvidia or any other company in this film', 'by any company in this film')
kit['channelpage'] = dict(
    descA=open(f'{CH}/description_v2_A.txt').read().strip(),
    descB=open(f'{CH}/description_v2_B.txt').read().strip(),
    keywords=open(f'{CH}/keywords.txt').read().strip(),
    defaultDesc=('[Hook: two lines on the story]\n\nCHAPTERS\n0:00 ...\n\nSOURCES\n...\n\n'
                 'MUSIC\nMusic by Scott Buckley – released under CC-BY 4.0. www.scottbuckley.com.au\n'
                 'Music by Kevin MacLeod (incompetech.com). Licensed under Creative Commons: By Attribution 4.0 License, http://creativecommons.org/licenses/by/4.0/\n\n'
                 'ABOUT TYCOON MEDIA' + about_generic + '\n\n#BusinessDocumentary'),
)
js = json.dumps(kit, ensure_ascii=False).replace('</', '<\\/')
page = open(f'{HERE}/kit_template.html').read().replace('/*KIT_JSON*/null', js, 1)
assert '/*KIT_JSON*/' not in page
open(f'{HERE}/index.html', 'w').write(page)

files = dict(d['thumb_paths'])
for f in kit['films'].values():
    files[f['srt']] = f'{HERE}/{f["srt"]}'
files['art/TycoonMedia_Banner_33_Laurel.jpg'] = f'{CH}/dark-gold/banners/upload_2560x1440/TycoonMedia_Banner_33_Laurel.jpg'
files['art/TycoonMedia_PFP_33_Laurel.png'] = f'{CH}/dark-gold/profile-pictures/upload_800/TycoonMedia_PFP_33_Laurel.png'
files['art/TycoonMedia_Watermark_300.png'] = f'{HERE}/TycoonMedia_Watermark_300.png'
for k, v in files.items(): assert os.path.exists(v), v
json.dump(files, open(f'{HERE}/files.json', 'w'), indent=1)
print('index.html', len(page), 'bytes;', len(files), 'files;', round(sum(os.path.getsize(v) for v in files.values()) / 1e6, 1), 'MB')
