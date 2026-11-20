# AI tutorials channel kit

Everything needed to make this channel's videos and thumbnails in a new chat, outside the one where they were first made.

## Use it in a new chat

1. Give Claude this repository and branch (`giovcristiano/video-assets`, branch `ai-tutorials-kit`), or upload the ZIP of it.
2. Say: "Read PLAYBOOK.md, run restore.sh, then make the next video for the AI tutorials channel about <topic>."
3. If the `theaishipper-channel` skill is saved in your Claude account, Claude already knows the playbook; the kit supplies the files it names.

## What is here

| Folder | What it holds |
|---|---|
| `PLAYBOOK.md` | The whole method: Gio's rules, the steps, the checks, the mistakes not to repeat |
| `restore.sh` | Puts every folder back where the scripts expect it and reinstalls the fonts |
| `ccvid/` | Video 1, The Ultimate Claude Code Tutorial: pages, real terminal recordings, real page captures, narration, sound scripts |
| `gptvid/` | Video 2, GPT-6.2 Explained: pages, the `gx.js` parts kit, real logos, captures, narration |
| `appvid/` | Video 3, How to Build Your First App With AI: pages, the live app, the chat engine, captures, narration |
| `tools/` | 1440p filming, upscaling, and the audit tools (pause check, frame scan, version compare) |
| `thumbs/` | Thumbnail kit, the real logo files, and the 30 finished thumbnails in `thumbs/deliver/` |
| `narration-scripts/` | The final narration text of videos 2 and 3 |

Each video folder has a `STATE.md` build diary. The finished videos themselves are on the branch `ai-tutorials-masters`.

Not included: the filmed pieces and finished video files (too large, and they can be re-filmed), and the fake home folders used to record Claude Code.
