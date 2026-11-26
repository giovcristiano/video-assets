# Tycoon Media: full channel kit

Packed 26 Nov 2026, 6:20pm Melbourne. Everything needed to carry the channel on in a new chat. Give the new chat this file first.

## The finished films (private repo `video-assets`, branch `hd-master`, Git LFS)

Direct download pattern: `https://github.com/giovcristiano/video-assets/raw/hd-master/<file>` (sign in to GitHub first; the repo is private).

| # | Film | Length | File |
|---|---|---|---|
| 1 | Nvidia | 35:28 | `Nvidia_full_1080p.mp4` |
| 2 | Anthropic | 34:53 | `Anthropic_Vincent_full_1080p.mp4` |
| 3 | SpaceX | 33:28 | `SpaceX_full_1080p.mp4` |
| 4 | Rockstar Games | 26:22 | `Rockstar_full_1080p.mp4` |
| 5 | Palantir | 16:50 | `Palantir_full_1080p.mp4` |
| 6 | OpenAI | 18:00 | `OpenAI_full_1080p.mp4` |
| 7 | FTX | 16:47 | `FTX_full_1080p.mp4` |
| 8 | WeWork | 13:41 | `WeWork_full_1080p.mp4` |

Not finished, so no file yet:

| # | Film | State |
|---|---|---|
| 9 | Red Bull (32:38) | Fully built and sound-mixed. Parts 1 to 7 of 14 rendered, then stopped. |
| 10 | Twitter to X (32:20) | Fully built and sound-mixed. Not rendered. |

Both are packed, ready to render, on branch `render-kit` of the same repo (see `5_how_films_are_built/RedBull_Twitter_status.md`).

Films 5 to 8 are under the 30-minute rule and short on company-only animations. They are finished files, but by the channel's current rules they need a longer rebuild before upload.

## What is in this kit

- `1_skill_and_rules/`
  - `Tycoon_Media_SKILL.md`: the channel skill (the style rules, the banned list, the order of work). Add it as a skill, or paste it into a new chat.
  - `HANDOVER.md`: the full log of every film and decision. The last sections cover 26 Nov.
  - `PLAYBOOK.md`, `KIT_README.md`: the original playbook and how the working kit is laid out.
- `2_upload_kit/`
  - `index.html`: the upload kit page (titles A/B/C, descriptions, chapters, tags, pinned comments, end screens, schedule) for all ten films. Live copy: https://claude.ai/artifact/3B5mZgagspo3ng6jXtGtPE (Version 12).
  - `text/`: every field as a plain text file. `captions/`: an English .srt per film.
  - `content.py`, `build_kit.py`, `kit_template.html`, `kit_data.json`: the source that generates the page.
  - `TycoonMedia_Watermark_300.png`: the video watermark.
- `3_thumbnails/`
  - `out/`, `out2/`: Nvidia, Anthropic, SpaceX (A, N, S; ten each, two sets).
  - `out_rs/` Rockstar, `out_pl/` Palantir, `out_oa/` OpenAI, `out_fx/` FTX, `out_ww/` WeWork, `out_rb/` Red Bull, `out_tw/` Twitter.
  - `make*.py` and `html_*/`: the scripts and layouts that produced them.
- `4_channel_art/`
  - `dark-gold/`: the banner and profile picture sets in the approved dark and gold look (upload sizes inside).
  - `description*.txt`, `keywords.txt`: channel description versions and keywords.
- `5_how_films_are_built/`
  - `rbd.jsx`, `rbd2.jsx`, `twd.jsx`, `twd2.jsx`: the company-only animation code for Red Bull and Twitter, as the pattern for new films.
  - `redbull_build.py`, `twitter_build.py`: the scene files (which line gets which scene, cue by cue).
  - `redbull_script_gen.py`, `twitter_script_gen.py`: the full scripts. `*_facts.md`: every fact with its source.
  - `RedBull_Twitter_status.md`: where those two films stand and the commands to finish them.

## What is not in this kit (too big; it is in the repo)

- The films themselves (links above).
- The full working trees for each film: narration audio, music, photos, Remotion scenes. Red Bull and Twitter are on branch `render-kit` (1.4 GB). Older films' sources are mirrored on `main` under their folder names.
- The sound-effect library (`assets/`, 1.4 GB on `main`).

## To make the next film in the same style

1. Give the new chat `Tycoon_Media_SKILL.md` and this file, and access to the repo.
2. It must run somewhere with a shell (Claude Code, or a cloud session). A plain chat can research and script but cannot render.
3. Order of work: facts file with fetched sources, script (30 minutes or more), Michael C. Vincent narration on ElevenLabs (voice `uju3wxzG5OhpWcoi3SMy`, `eleven_v4`, one take), original ElevenLabs music, 50 or more photos, 12 to 15 company-only animations planned before scening, check stills, render once, push to `hd-master`, add the film to the upload kit.

## Standing rules (the ones that caused rework)

30 minutes or more. 50 or more real high-resolution photos. Company-only animations at least every 40 to 50 seconds. No person named on screen without their photo. Real logos, never redrawn. No em or en dashes on screen. No accent bar above labels. No dials, dated tracks, stamps, price tags or other props that could sit in any company's film. Every quote and number checked against the source. Original music only, no film or TV clips. Finished files go on GitHub with a direct link.
