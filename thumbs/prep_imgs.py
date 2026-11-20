#!/usr/bin/env python3
"""Cut the pieces of real pages that the thumbnails use (sources: the page captures already made for the videos)."""
from PIL import Image
CROPS = {  # name: (source, (left, top, right, bottom))
 "arc_console": ("/home/claude/gptvid/real/arc3.jpg", (440, 430, 1110, 1250)),
 "decrypt_head": ("/home/claude/gptvid/real/dc_head.jpg", (790, 100, 2100, 650)),
 "pricing": ("/home/claude/ccvid/real/pricing.jpg", (820, 60, 2180, 830)),
}
for n, (src, box) in CROPS.items():
    im = Image.open(src).convert("RGB").crop(box); im.save(f"/home/claude/thumbs/img/{n}.jpg", quality=93); print(n, im.size)
