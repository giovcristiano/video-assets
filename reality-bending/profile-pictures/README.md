# Profile pictures for "The Transurfer"

Fifteen options made on 20 Nov 2026. **Gio locked #1, Wave Rider** (`TheTransurfer_PFP_01_WaveRider.png`) the same day. The other 14 are kept as alternates.

Review canvas with all 15 as circles, on dark and on white: https://claude.ai/artifact/CzPRfkDw9Ya3LGJXdaDqpT

- `all_15_on_dark.jpg` and `all_15_on_white.jpg`: every option cropped to a circle at 300, 98, 48 and 24 px. Open these first.
- `upload_800/`: the files to upload. 800×800 PNG, the size YouTube recommends.
- `master_2160/`: 2160×2160 PNG masters, for the banner, the watermark and other platforms.

Files are named `TheTransurfer_PFP_01_WaveRider.png` to `TheTransurfer_PFP_15_TheHead.png`. `../SKILL.md` section 12 has the rules and a table of all 15.

The kit zip (`reality_bending_kit.zip`) carries `upload_800/` and the two sheets, not the masters.

## Remaking them

The designs are specs `av_01` to `av_15` in `../kit/build/mw/avatar.js`.

```
bash ../kit/restore.sh
cd /home/claude/thumbs
python3 render_avatars.py av_03 av_07      # named ones, or no names for all; also writes the two check sheets
python3 export_avatars.py                  # avatars/final/800, avatars/final/2160, avatars/final/web
```

Judge a design on the check sheets, at 24 to 98 px. That is the size people see it at.
