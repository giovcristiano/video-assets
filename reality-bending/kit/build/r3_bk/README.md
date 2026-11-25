# Cosmic Flat with real photos (sample, 26 Nov 2026)

The approved Cosmic Flat look (build/r3: flatlib.js, v1props.js, v1flat.html) with real photos worked in.

- `bkphoto.js`: `loadPhotos(map, sc)`, `print(c, key, w, h, t, {tape, pin, fx, fy, zoom, dur})` draws a photo print centred on the origin (paper border, drop shadow, a quick develop from white, slow zoom, tape or a fridge magnet), and `fillPhoto(c, key, x, y, w, h, t, {tint})` fills a panel.
- `bkA.js`: v1sA.js with the seven photos added to the cold open (beach house x2, fridge magnets, St Basil's, Foucault pendulum, surfer, railway switch in THE MOVES card, amethyst under the ban sign).
- `bkflat.html`: v1flat.html loading bkA.js and the photos from `/bk/photos/`, ending at 71.15 s. Render: `NF=... F0=... CRF=10 python3 shot.py render bkflat OUT.mp4`.
- Photos: Unsplash License only (page must say "Free to use under the Unsplash License", not Unsplash+), or public domain / CC0 confirmed on the source page. Credits: bookatory-sample/source-photos/CREDITS.md on the masters branch.
