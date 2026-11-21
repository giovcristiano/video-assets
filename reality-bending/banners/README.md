# Channel banners for "The Transurfer"

Ten options made on 20 Nov 2026, built to sit beside the locked profile picture (#1, Wave Rider). **Gio locked #2, Name On A Wave**, on 21 Nov 2026. The other 9 are kept as alternates.

Review canvas, with every banner as a desktop and a phone show it: https://claude.ai/artifact/XfpHgd6Ax9hawLmXdwQoKY

- `all_10_desktop_and_phone.jpg`: every banner cropped the way desktop (left) and a phone (right) show it. Open this first.
- `all_10_whole_image_tv.jpg`: the whole image of each, with the desktop strip and the phone safe area outlined.
- `upload_2560x1440/`: the files to upload. 2560×1440 JPG, each under 1 MB (YouTube's limit is 6 MB).
- `no_words/`: the same artwork without the name and tagline.

Files are named `TheTransurfer_Banner_01_WaveRider.jpg` to `TheTransurfer_Banner_10_TheMirror.jpg`. `../SKILL.md` section 13 has YouTube's layout, the rules and a table of all 10. The taglines were written by Claude; Gio can swap any of them.

## Remaking them

The designs are specs `bn_01` to `bn_10` in `../kit/build/mw/banner.js`.

```
bash ../kit/restore.sh
cd /home/claude/thumbs
python3 render_banners.py bn_01 bn_07      # named ones, or no names for all; prints FAIL if the words leave the safe area
python3 export_banners.py                  # banners/final/upload, banners/final/noText, banners/final/web
```
