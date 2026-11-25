# Neon 2 with real photos (Bookatory idea, sample 26 Nov 2026)

Neon 2 stays exactly as it is; real photos are worked into shots with `photoN(c, key, {x, y, w, h, t, frame, ...})` from `bk_photo.js`.

- The neon frame (and its glow spill) is drawn inside the shot, so it blooms like every other line. The photo itself is queued and drawn after the bloom pass (`PHDRAW`, hooked into `postN` in `neon.js`), so it stays sharp and true to colour, then the vignette goes over everything.
- Options: `shape: 'circle'` (e.g. inside a thought bubble), `pdelay` (frame draws first, photo develops later), `zoom: [from, to]` and `pan` for a slow Ken Burns drift, `fx/fy` to choose the crop centre, `over` to draw neon on top of the photo (a red cross, a figure inside the bubble).
- Crossfades fade queued photos with the shot (`PHA` in `n2.js`).
- `mkphotos.py key=path ...` writes `bk_photos.js` (photos as data URLs). Pages load it before `bk_photo.js`.
- `bk.html` is V1's page with the cold open replaced by `bk_intro.js` (the original intro is cut out of its copy of `v1x_0.js`) and `END` set to 71.15 s.
- The `neon.js` and `n2.js` here are the shared engine files with the two photo hooks added; both hooks check `typeof` first, so pages without photos behave exactly as before.
- Photos: Unsplash License only (check each page says "Free to use under the Unsplash License", not Unsplash+), or public domain / CC0 confirmed on the source page.
