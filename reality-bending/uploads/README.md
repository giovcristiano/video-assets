# Upload packs

Click-to-copy version (every Studio field in order, a Copy button on each, tick boxes, thumbnail picks, launch plan, channel page text): https://claude.ai/artifact/SyzmGf51Etqkz4HZXF1KEN

- `V1_upload_pack.md`, `V2_upload_pack.md`, `V3_upload_pack.md`: the same content as plain text.
- `captions/`: the three .srt files, matching the final cuts.

The kit page is built from `../kit/uploadkit/content.py` (the one source for every title, description, tag list and chapter) and `template.html`. Run `python3 content.py` to check every field against YouTube's limits, then rebuild `index.html` as described at the top of `build_kit.py`.
