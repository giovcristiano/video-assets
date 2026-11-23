import hashlib, urllib.parse, json
P = [  # name, file, W, H, vertical bias (0 top .. 1 bottom), mode: 2 = two halves, 1 = single
 ('sanb1', "First McD SBD.jpg", 3264, 2448, 0.5, 2),
 ('mazusa1', "McDonald's, Azusa, California LCCN2017709074.tif", 5325, 3655, 0.5, 2),
 ('desp1', "McDonald's (35431821536).jpg", 5312, 2988, 0.5, 2),
 ('mcompton', "McDonald's, Compton, California LCCN2017709080.tif", 5325, 3655, 0.5, 2),
 ('downey1', "Historic Downey McDonalds and Museum.jpg", 4662, 2622, 0.5, 2),
 ('tsq', "Façade of McDonalds Times Square, 2025.jpg", 3631, 2807, 0.5, 2),
 ('pylon', "McDonald’s pylon sign.jpg", 12288, 8192, 0.4, 2),
 ('macclenny', "McDonald's, Macclenny.JPG", 4320, 3240, 0.55, 2),
 ('kiosk', "McDonaldsKiosk67.jpg", 4032, 3024, 0.5, 2),
 ('watertown1', "McDonalds, Watertown, New York 01.jpg", 4032, 3024, 0.55, 2),
 ('hu1', "HU 20180801 134500 (30136994447).jpg", 4032, 1960, 0.5, 2),
 ('newbuild', "New McDonald's Restaurant on N Circle Dr in Colorado Springs, CO.jpg", 5712, 4284, 0.55, 2),
 ('manteca', "McDonald's Manteca, California.jpg", 3264, 2127, 0.55, 2),
 ('mspring', "McDonald's, Spring Valley, Illinois LCCN2017709076.tif", 5325, 3655, 0.5, 2),
 ('weber', "McDonald's and CosMc's at Weber Rd - August 2024.jpg", 3375, 2250, 0.55, 2),
 ('rebuild', "Rebuilding McDonald's (29692358244).jpg", 3264, 2448, 0.5, 2),
 ('tehachapi', "McDonald's Tehachapi, California.jpg", 4032, 3024, 0.55, 2),
 ('mequi', "Méqui 1000 em São Paulo, Julho de 2025.jpg", 6000, 3359, 0.5, 2),
 ('haedo', "McDonald's en Haedo, Provincia de Buenos Aires.jpg", 3760, 2076, 0.5, 2),
 ('burrridge', "Retro style McDonalds, Burr Ridge (49593791418).jpg", 2816, 1584, 0.5, 2),
 ('jax', "McDonald's on Atlantic Boulevard east of I-295, Jacksonville, Florida.jpg", 3264, 2448, 0.55, 2),
 ('winterhaven', "Old-Fashioned McDonald's Sign on US 17; Winter Haven, FL.jpg", 3648, 2736, 0.45, 2),
 ('wendys', "A Wendy's restaurant in Blairsville, Georgia.jpg", 2639, 1979, 0.5, 1),
 ('bk', "A modern Burger King fast food restaurant in Ooltewah, Tennessee.jpg", 3893, 2920, 0.5, 1),
 ('cfa', "Chick-fil-A restaurant in Covington, Washington.jpg", 4032, 3024, 0.5, 1),
 ('nyse', "New York Stock Exchange August 2017 02.jpg", 5843, 3901, 0.45, 1),
 ('paulista', "McDonald's, Avenida Paulista.jpg", 5184, 3456, 0.5, 1),
]
def base(f):
    fn = f.replace(' ', '_')
    h = hashlib.md5(fn.encode()).hexdigest()
    q = urllib.parse.quote(fn)
    if fn.lower().endswith('.tif'):
        return f"https://i0.wp.com/upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/lossy-page1-3840px-{q}.jpg"
    return f"https://i0.wp.com/upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{q}"
out = {}
for name, f, W, H, vb, mode in P:
    b = base(f)
    if mode == 2:
        hp = min(100.0, 0.5624 * W / H * 100)        # each half is 882 x 992
        y = (100 - hp) * vb
        out[name] = [f"{b}?crop=0,{y:.1f},50,{hp:.1f}&w=882", f"{b}?crop=50,{y:.1f},50,{hp:.1f}&w=882"]
    else:
        hp = min(100.0, (9 / 16) * W / H * 100)
        y = (100 - hp) * vb
        out[name] = [f"{b}?crop=0,{y:.1f},100,{hp:.1f}&w=1464"]
json.dump(out, open('/home/claude/eco/photos3/urls.json', 'w'), indent=1)
for k, v in out.items():
    for u in v: print(k, u)
