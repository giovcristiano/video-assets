# r3_two: two-minute style round (26 Nov 2026)

Gio asked for 2-minute versions of four of the six test styles, plus a new Style 4 built from real photographs.

- `f2.js`: timing for the 2-minute passage (Video 1, 74.35 s to 198.85 s). `P` holds section starts, `Q` the word cues, `MID0` the offset of the old 34 s passage inside it.
- `f2_flat.html` (Style 3), `f2_doc.html` (Style 2), `f2_nasa.html` (Style 5), `f2_grid.html` (Style 6): each wraps the scenes of the matching `r3_six/f5_*.html` page with new scenes before and after. They import `f5.js`, and the flat one also needs `flatlib.js`, `v1props.js`, `v1sA.js`, `v1sB.js`, `v1lay.json` from `r3/`.
- `f4_photo.html`: Style 4 remade with real photographs (34 s, the `f5.js` passage), letterboxed, graded, with grain.
- Photos: `/us2/full/<key>.jpg` (Unsplash, see `CREDITS.md`; copies are in the masters branch under `two-minute-styles/source-photos/`) and `/nasa/<id>.jpg` (download from `https://images-assets.nasa.gov/image/<id>/<id>~orig.jpg`).
- `run2.sh PAGE [NFRAMES] [AUDIO]` renders two halves in parallel, joins, adds audio and makes the 1080p copy. `queue.sh` runs the jobs in `queue.txt` one after another. `push2.sh PAGE NAME` commits to the masters branch.
- Finding photos: search pages on unsplash.com load in Chrome, and `images.unsplash.com/photo-<id>?w=2880&q=90&fm=jpg` downloads from the shell. Check each photo page for the free Unsplash License before using it.

## Pixel-art test (26 Nov 2026)

`f2_pixel.html`: the first 70 s of the passage in the Sleep Sci-Fi channel's method. Eight stills painted with ElevenLabs `gpt-image-2.5-sunburst` (190 credits each, flow `pJ84y5QNRvryXQ3YNu3U`, originals in `px/`), loaded at 640x360 (`px/<name>_360.png`, box-resized from the 1280x720 originals), animated in code at 15 steps a second (star twinkle, breathing glows, dithered signal rings, dust in the projector beam, pulses along the rails), 8x8 Bayer dither dissolves, scaled x4 with nearest neighbour. The prompt used: "Painted 16-bit pixel art scene, detailed hand-placed pixels, rich dithered shading, limited deep night palette of indigo, violet and teal with warm amber light, in the style of a classic 1990s adventure game background. Scene: ... Composition: wide 16:9, ... Light: dark overall, ... No text, no letters, no logos, no watermark, no border, no UI, no blur, no photorealism."
