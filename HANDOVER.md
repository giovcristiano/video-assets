# NomicsTube: handover (written 24 Nov 2026)

For a new chat taking over this channel. Read the skill first (`skill/SKILL.md`, saved on Gio's account as `economics-of-x-videos`), then this page, then `NOTES.md`.

## The channel in four lines
- **NomicsTube** (working name "Economics of X"). One business per film, one question: where does the money actually go?
- Real photos (Wikimedia Commons), drawings and numbers made in code, the Tycoon Media look. Narrated by Trevor (ElevenLabs).
- Films run about 20 minutes and go in depth. Every figure has a source in `docs/sources_<film>.md`.
- Gio is in Melbourne and runs about 20 channels; one chat per channel.

## Where everything is
| What | Where |
|---|---|
| Code, fonts, scripts, timing, photos, voice files, kit source | `github.com/giovcristiano/video-assets`, branch `economics-of-x-kit` |
| Finished films (full quality, Git LFS) | same repo, branch `economics-of-x-masters` |
| Upload kit page | https://claude.ai/artifact/1FoZXoRTSTbucDoidu4c5x (artifact "NomicsTube Upload Kit", slug `02111b60-8a2d-46ed-8bc8-e3bdf799ca83`) |
| Upload kit as files | `kit/upload-kit/` on the kit branch (also `upload-kit/` on the masters branch) |
| Channel art (10 profile pictures, 10 banners) | `kit/channel-art/`, drawn by `engine/kit_art_channel.py` |
| Voice | ElevenLabs flow `DAtHtsLVnHHS9s6UCTSY`, voice `wtwH9W069irH5kpBmdwx` (Trevor), model `eleven_v4`, `generations_count: 1` |

Set up: `git clone --depth 1 -b economics-of-x-kit <repo> /home/claude/eco`, run `setup.sh`. The engine expects `/home/claude/eco`.

## Films
| Film | State | Length | File on the masters branch | sha256 |
|---|---|---|---|---|
| The Economics of Owning a McDonald's | delivered | 19:18 | `The-Economics-of-Owning-a-McDonalds_1080p.mp4` | `d88a1034369984c5133b1e83bb1c970a5b7d908735f7e8f3b9f5c6f4077182e8` |
| The Economics of Owning a Chick-fil-A | delivered | 19:44 | `The-Economics-of-Owning-a-Chick-fil-A_1080p.mp4` | `faee6f94af6ec44e7302c414daae416fbe554a8975c7947005f6beb5f443850d` |
| The Economics of Owning a 7-Eleven | **half made, paused** | 20:19.66 planned | none yet | |

## The 7-Eleven film: pick it up here
Done and on the kit branch: research, script, all 16 voice takes (paid for: do not generate again), timing, three new drawings, a 159-scene list, 101 photos.

Not done, in this order:
1. Make contact sheets of `photos/s_*.jpg` and look at them. `engine/sev.py` chose photos, focal points and count timings before any photo had been seen. Fix those.
2. Draw a still of every scene at full size and read it. `hours_scene`, `cup_scene` and `steps_scene` in `engine/sev_draw.py` have never been drawn to a picture.
3. Check every on-screen figure and its document year against `docs/sources_7eleven.md`.
4. Render in pieces of 120 s, two workers (`engine/cfa_render.sh` is the template; end at 1219.66 s, 36,590 frames).
5. Sound: copy `engine/cfa_events.py` and `engine/cfa_audio.py` to `sev_*`, wrap the three new builders.
6. Assemble, mux (no `-shortest`), run the frame checks (`cfa_fullcheck.py`, `cfa_verify.py` as templates).
7. Push the master to the masters branch with LFS; stream it back and compare sha256.
8. Kit tab: content module like `engine/kit_cfa_content.py`, three thumbnails, captions; rebuild with `engine/kit5.py`; republish the artifact (call `list_files` first, send only changed files).
9. Update `NOTES.md` and the skill.

Timing files: `sev/vo/marks.json` (run order `sev_align.py`, `sev_align_fix.py`, `sev_marks.py`). Voice: `sev/trevor/sev_trevor_part1..16.mp3`. Generation ids: `sev/vo/generations.txt`.

Tell Gio plainly on delivery: the 2026 franchise disclosure document was not read directly; the 52% and 50% charge rates in the worked examples are assumptions; nobody has listened to the takes end to end.

## Gio's standing rules (his words where quoted)
- Visuals are made by hand in code. No AI image or video generation unless he asks. ElevenLabs voices are fine.
- Narration: "generate the full narration in one go instead of many separate clips".
- Once a film is approved: "CHANGE NOTHING". Extend only.
- Full quality only: "just upload on git, otherwise we lose quality". No smaller copies.
- No photo credits on screen. Description carries "Photo credits upon request."; full credits go in a reply under the pinned comment.
- Never redraw a logo. No photos of real people from the web. No made-up quotes, documents or screenshots.
- YouTube Studio "Altered content": No, on every channel.
- "make it like 20 minutes like go in depth on everything".
- He wants the finished thing plus a plain account of what was and was not checked. Ask at most one question, only when a wrong guess is expensive.

## Limits of the tools
- This kind of session can push only to `giovcristiano/video-assets`. It cannot create repos or releases.
- sec.gov and mcdonalds.com refuse the cloud browser; do not work around it. WebFetch reads SEC filings.
- Wikimedia refuses the cloud workspace (HTTP 429). Photos come through Gio's Mac (`docs/tools_mac/`).
- ElevenLabs audio cannot be downloaded from the cloud workspace; download on the Mac, then stage.
- Never repeat an ElevenLabs generation call to retry. It charges again.
- Deleting on the Mac needs his permission each session. Write only inside a subfolder you made.

## On Gio's Mac (may have moved)
- `Desktop/kit 2/_nomicstube_7eleven_photos/`: the 101 photos, the list, the three helper scripts, and `_all_photos.tar` (a copy of the photos; safe to delete).
- `Downloads/skill/` held an earlier copy of the upload kit and voice files; it was gone on 24 Nov. Everything in it is on git.

## Ideas Gio has already been given for later films
Casino, airline, hotel, cargo ship, private jet, NFL team, Costco, gas station, movie theater.
