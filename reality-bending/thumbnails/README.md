# Thumbnails

Ten thumbnails for each of the three videos, 30 in all. Gio's reaction on 20 Nov 2026: "those look so good". He had not picked the winners yet when this was written.

Review canvas with all 30 side by side: https://claude.ai/artifact/5vF23snppkGKYR3Z2ne72h

## `final/` (the set to use)

- `final/4K/`: the upload files. 3840×2160 JPG, each under 2 MB.
- `final/noText/`: the same artwork without the words, for trying other wording.
- `final/sheets/`: one image per video with all ten at phone size. Open these first.

The kit zip (`reality_bending_kit.zip`) carries `final/web/` (1920×1080 copies) in place of `final/4K/` and `final/noText/`, so it stays small enough to attach to a chat. The full-size files are in this repo and in `Thumbnails_30_4K.zip`.

Files are named by video, number and wording: `V1_BendReality_01_RealityBends.jpg`, `V2_EveryVersion_04_ThroughBoth.jpg`, `V3_Hallucinating_10_ItsAllInHere.jpg`.

The style: black ground, one glowing subject, a small human figure for scale, heavy white sans-serif caps (Inter Black) with one gold word. This is the direction Gio asked for after pointing at Aperture's thumbnails. It borrows the approach only: nothing is copied from any single thumbnail, and there is no host face or logo.

`../SKILL.md` section 11 has the rules and a table of all 30 (wording, gold word, what is drawn, which code spec draws it).

## `earlier/` (first attempt, kept for A/B tests)

Deep blue ground with gold serif text, matching the look of the videos themselves. Made before the Aperture direction was given.

## Remaking them

The drawing code is in `../kit/build/mw/`:

- `thumb.html` and `thumb.js`: the renderer and the earlier set;
- `thumb2.js`: thumbnails 1–3 of videos 1 and 2;
- `thumb3.js`: the other 24;
- `hl_dev.js`: shared outlines (hand, head, brain, dress).

The scripts are in `../kit/thumbs/`. They need Chrome and Playwright. The fonts are bundled in `../kit/fonts/`.

```
bash ../kit/restore.sh
cd /home/claude/thumbs
python3 test_thumbs.py                     # draws every thumbnail, prints any error
python3 render_thumbs.py ap_bend_1 ap_hl_3 # named thumbnails, or no names for all
python3 sheets.py                          # sheet_bend.jpg, sheet_mw.jpg, sheet_hl.jpg at phone size
python3 export_final.py                    # final/4K, final/noText, final/web
```

Read the words on the phone-size sheet before using a thumbnail: if they are hard to read there, they are too small.
