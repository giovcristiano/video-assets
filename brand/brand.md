# Sleep Sci-Fi: brand

## Files
- profile_picture_800.png / profile_picture_1000.png: logo 28, the pixel-art sleepy ringed planet (locked in by Gio: "28, pixel art, lock it in").
- banner_pixel_2560x1440.png: the matching pixel banner. Title, tagline and mascot sit inside the 1546x423 safe strip.
- watermark_mascot_150.png: the mascot planet on transparency, for the optional branding watermark.
- source/: the code that drew them. `logos2.py` (logo 28 is `pixel_planet()`, needs `lk.py`) and `banner_px.py`. Run from /home/claude/sleep.

## Look
Pixel art on a 40x40 grid for the logo, 5 px cells for the banner, 640x360 for video frames (x4 = 1440p). Night colours, warm planet, cool stars. Nothing smooth or vector next to it.

## Palette
| Use | Hex |
|---|---|
| Night sky, darkest to lightest | #140b29 #1a0f33 #24154a #311b61 #3d2275 |
| Planet, light to dark | #ffd28a #ff9e4a #e8663a #a83f35 #6a2633 |
| Ring, light to dark | #fff0c2 #e2be72 #a87d3e |
| Face ink / blush | #3a1426 / #ff6f86 |
| "z z", stars, small text | #bfe6ff |
| Warm stars | #ffe9a8 |
| Title text | #ffe9c4 (cream) with #0e0820 shadow or outline |
| Tagline on dark panels | #8f7fc4 |
| Title panel fill / border | #1a0f33 / #bfe6ff |

## Type
- Press Start 2P for everything pixel: titles, banner, thumbnails, the in-video title card. Sizes on the 640x360 grid: 16 px titles, 8 px small lines. On thumbnails: 72 px titles, 24 to 28 px small lines.
- Jost only for small explanatory text that is not part of the brand (for example the voice-audition cards).

## Thumbnails
`px/thumbs.py`: a painted still kept crisp, two lines of 72 px pixel text with an 8 px dark outline and shadow on the left, the mascot and "SLEEP SCI-FI" in the top-left corner, nothing in the bottom-right.
