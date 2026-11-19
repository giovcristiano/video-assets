# Thumbnails

Upload-ready thumbnails for the two finished videos. Every file is 3840×2160 JPG and under 2 MB, so it passes both the older 2 MB upload limit and the newer 4K recommendation.

## `new/` (the set to use)

Black ground, one glowing subject, a small human figure for scale, heavy white sans-serif caps with one gold word. This is the direction Gio asked for after pointing at Aperture's thumbnails. It borrows the approach only: nothing is copied from any single thumbnail, and there is no host face or logo.

| File | Video | Text |
|---|---|---|
| `BendReality_1_RealityBends_4K.jpg` | How You Can Bend Reality | REALITY BENDS |
| `BendReality_2_ChooseYourReality_4K.jpg` | How You Can Bend Reality | CHOOSE YOUR REALITY |
| `BendReality_3_ItFeedsOnYou_4K.jpg` | How You Can Bend Reality | IT FEEDS ON YOU |
| `EveryVersion_1_YouJustSplit_4K.jpg` | Every Version of You Already Exists | YOU JUST SPLIT |
| `EveryVersion_2_WhichOneAreYou_4K.jpg` | Every Version of You Already Exists | WHICH ONE ARE YOU? |
| `EveryVersion_3_AliveAndDead_4K.jpg` | Every Version of You Already Exists | ALIVE AND DEAD |

Each also has a `_noText_4K.jpg` copy with the artwork alone, for trying other wording.

## `earlier/` (first attempt, kept for A/B tests)

Deep blue ground with gold serif text, matching the look of the videos themselves. Made before the Aperture direction was given.

## Remaking them

The drawing code is in `../kit/build/mw/` (`thumb.html`, `thumb.js` for the earlier set, `thumb2.js` for the new set) and the render script is `../kit/thumbs/render_thumbs.py`. It needs Chrome, Playwright and the Inter font installed on the machine.

```
python3 render_thumbs.py ap_bend_1 ap_mw_3      # named thumbnails, or no names for all
```

It writes each thumbnail with and without text at 3840×2160, plus `check.jpg`, which shows every thumbnail at phone size. Read the text on that sheet before using a thumbnail: if it is hard to read there, it is too small.
