# The Transurfer: everything, in one place (26 Nov 2026)

Attach this zip to a new chat and say: "Use The Transurfer skill and this kit." Or point the chat at the private repo `giovcristiano/video-assets`, branch `reality-bending-channel`, folder `reality-bending/`.

| What | Where |
|---|---|
| The full skill (how every video is made, start to finish) | `SKILL.md` (also saved in Gio's skills as `the-transurfer-yt-channel-skill`) |
| The locked look, Painted Pixel (26 Nov 2026) | `kit/build/pixel/PAINTED_PIXEL.md`, prompts in `kit/build/pixel/PROMPTS.md`, engine and the eight approved stills in the same folder |
| The locked reference video (70 s) | masters branch: `two-minute-styles/PaintedPixel_LOCKED_reference_70s_MASTER_1440p.mp4` |
| Channel name, description, keywords | `brand/description.txt`, `brand/keywords.txt` (name: The Transurfer) |
| Profile picture | `brand/TheTransurfer_ProfilePicture_800.png` (upload this), master in `brand/TheTransurfer_ProfilePicture_master_2160.png`, all 15 options in `profile-pictures/` |
| Banner | `brand/TheTransurfer_Banner_2560x1440.jpg`, all 10 options in `banners/` |
| Upload packs (titles, descriptions, tags, chapters, pinned comments) | `uploads/V1_upload_pack.md` to `V5_upload_pack.md`, captions in `uploads/captions/` |
| Click-to-copy upload page | https://claude.ai/artifact/SyzmGf51Etqkz4HZXF1KEN (source: `kit/uploadkit/`) |
| Thumbnails | `thumbnails/` (Neon 2 era) |
| The five finished videos (Neon 2 versions) | masters branch `reality-bending-masters`, folders `video1/` to `video5/`, links in that branch's README |
| Older engines (Neon 2, Cosmic Geometry), sound, alignment, render tools | `kit/` (run `kit/restore.sh` to put them where their scripts expect) |
| Every style test from 26 Nov 2026 | `kit/build/r3_six/`, `kit/build/r3_two/`, masters branch `five-styles/` and `two-minute-styles/` |

## State of the channel

- Not launched. No video has been uploaded.
- Five videos exist, all in the retired Neon 2 look. None exists in Painted Pixel yet.
- The profile picture, banner and thumbnails are the Neon 2 set. They have not been redone for Painted Pixel.
- Launch order and A/B plan: `SKILL.md`, section 15.

## Restore the Painted Pixel engine

```
cd reality-bending/kit/build/pixel
pip install playwright pillow --break-system-packages   # Chrome expected at /usr/bin/google-chrome
python3 pxshot.py still pixel_ref /tmp/test.jpg 20 34 60
```
