# r3_two: two-minute style round (26 Nov 2026)

Gio asked for 2-minute versions of four of the six test styles, plus a new Style 4 built from real photographs.

- `f2.js`: timing for the 2-minute passage (Video 1, 74.35 s to 198.85 s). `P` holds section starts, `Q` the word cues, `MID0` the offset of the old 34 s passage inside it.
- `f2_flat.html` (Style 3), `f2_doc.html` (Style 2), `f2_nasa.html` (Style 5), `f2_grid.html` (Style 6): each wraps the scenes of the matching `r3_six/f5_*.html` page with new scenes before and after. They import `f5.js`, and the flat one also needs `flatlib.js`, `v1props.js`, `v1sA.js`, `v1sB.js`, `v1lay.json` from `r3/`.
- `f4_photo.html`: Style 4 remade with real photographs (34 s, the `f5.js` passage), letterboxed, graded, with grain.
- Photos: `/us2/full/<key>.jpg` (Unsplash, see `CREDITS.md`; copies are in the masters branch under `two-minute-styles/source-photos/`) and `/nasa/<id>.jpg` (download from `https://images-assets.nasa.gov/image/<id>/<id>~orig.jpg`).
- `run2.sh PAGE [NFRAMES] [AUDIO]` renders two halves in parallel, joins, adds audio and makes the 1080p copy. `queue.sh` runs the jobs in `queue.txt` one after another. `push2.sh PAGE NAME` commits to the masters branch.
- Finding photos: search pages on unsplash.com load in Chrome, and `images.unsplash.com/photo-<id>?w=2880&q=90&fm=jpg` downloads from the shell. Check each photo page for the free Unsplash License before using it.
