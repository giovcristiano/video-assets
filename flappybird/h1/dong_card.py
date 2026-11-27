"""Gio's photograph of Dong Nguyen (photos-from-gio/dong_nguyen.jpg on main, 739x415) as a 350x415 portrait crop, pixel for pixel: never enlarged.
  python h1/dong_card.py <path to dong_nguyen.jpg>  -> rm/public/a/photos/dong_card.jpg and its entry in h1/photos.json"""
import sys, os, json
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); im = Image.open(sys.argv[1]).convert('RGB'); assert im.size == (739, 415), im.size
im.crop((178, 0, 528, 415)).save(f'{ROOT}/rm/public/a/photos/dong_card.jpg', quality=95)
pj = f'{ROOT}/h1/photos.json'; P = json.load(open(pj)); P['dong_card'] = dict(title='Dong Nguyen', credit='Photo supplied to the channel', licence='supplied to the channel', artist='', url='', src='gio', size=[350, 415])
json.dump(P, open(pj, 'w'), indent=1, ensure_ascii=False); print('dong_card 350x415')
