# Tycoon Media: the working kit

What this is: everything needed to make another film or thumbnail set for the channel without this chat.

- `PLAYBOOK.md`: how the films are made and every rule Gio has given, in order of the work. Start here. (The same text lives in his Claude account as the skill "business-doc-channel-playbook".)
- `HANDOVER.md`: the log of every decision, and where each film stands. The last section is the newest.
- `thumbnails/`: `python3 make.py` draws ten thumbnails per film into `out/` plus a numbered sheet; `python3 cutout.py in.jpg out.png` removes the background from a supplied portrait. Needs Python with Pillow, onnxruntime and Playwright's Chromium, and the isnet model in `~/.u2net`.
- `spacex/`, `nvidia/`, `project/` (the Anthropic film): each has `h1/` (the timeline builder, the scene specs as data, the mixer, the capture and photo tools), `rm/` (the Remotion project: scenes in `rm/src`, assets in `rm/public`), `script/` (the fact file and the script).
  Build a timeline: `H1_VOICE=vincent python3 h1/build.py 1 2 ...`; stills of a chapter: `python3 h1/zall.py <part> out.jpg` (SpaceX); mix: `H1_VOICE=vincent python3 h1/mix.py <part>`; render: `bash h1/render_parts.sh <parts>` then `bash h1/final.sh`. `cd rm && npm install` first.
- Not in the zip, to keep it under the chat's size limit: the narration audio and the music (in the private repo under `assets/` and each film's `tts/`), and the finished masters (branch `hd-master` of the repo).

The full kit, with all audio and every asset, is the private GitHub repo `giovcristiano/video-assets`. Give a new Claude session that repo and it can carry on from `HANDOVER.md`.

## Standing rules, 26 Nov 2026

See the section at the top of `HANDOVER.md`: a company-specific animation every 12 to 15 seconds, no accent dash above labels or names, nobody named without a photo, high-resolution photos only, no thumbnails unless asked.
