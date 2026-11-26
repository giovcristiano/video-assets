# Render kit: Red Bull and Twitter (Tycoon Media films 9 and 10), 26 Nov 2026

Both films are fully built (script, narration, music, scenes, sound mix). All that is left is drawing the pictures, which is slow on the 2-core cloud box they were made on. This branch carries everything a fast Linux x64 machine needs to do it.

- `redbull.tar`, `twitter.tar`: the two film folders (Remotion scenes in `rm/src`, photos and fonts in `rm/public`, narration in `tts`, music, the build scripts in `h1`, and the finished mix of every part in `h1/out/rs_p<n>.wav`).
- `nm/`: `package.json` and `package-lock.json` for the shared `node_modules`.
- `setup.sh`: unpacks to `/home/claude/redbull` and `/home/claude/twitter` (the scripts use that path), runs `npm ci`, fetches Remotion's headless browser.
- `fast_render.sh`: renders the 14 parts of one film in parallel, muxes each with its mix, checks frame counts and decode errors, joins them with `h1/final.sh`.

## Steps

```
git lfs install && git clone --branch render-kit --single-branch https://github.com/<owner>/video-assets.git kit && cd kit
bash setup.sh
bash /home/claude/twitter/h1/fast_render.sh      # writes /home/claude/twitter/Twitter_full_1080p.mp4
bash /home/claude/redbull/h1/fast_render.sh      # writes /home/claude/redbull/RedBull_full_1080p.mp4
```

Each film is 14 parts, about 32.5 minutes, 1920x1080 at 30 fps, roughly 1.8 GB. Expected at the end of each run: `joined: ~1940 s` (Twitter) or `~1959 s` (Red Bull), video and audio the same length, loudness about -15.5 LUFS.

## Then deliver (the rule: finished films go on `hd-master` with a direct link)

```
git clone --branch hd-master --single-branch https://github.com/<owner>/video-assets.git hd && cd hd && git lfs install
cp /home/claude/redbull/RedBull_full_1080p.mp4 /home/claude/twitter/Twitter_full_1080p.mp4 .
git lfs track "*.mp4" && git add .gitattributes RedBull_full_1080p.mp4 Twitter_full_1080p.mp4   # and add a row for each to README.md
git commit -m "Red Bull and Twitter: the 30-minute cuts" && git push origin hd-master
```

Direct links afterwards: `https://github.com/<owner>/video-assets/raw/hd-master/RedBull_full_1080p.mp4` and `.../Twitter_full_1080p.mp4`.

## If something goes wrong

- Headless browser will not start: install its system libraries (`npx remotion browser ensure` prints what is missing; on Ubuntu: `libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libgbm1 libxkbcommon0 libxcomposite1 libxdamage1 libxrandr2 libpango-1.0-0 libasound2`).
- A part fails: its log is `rm/out/rsf/p<n>.log`. Re-run `fast_render.sh`; finished parts are skipped and finished 20-second chunks are kept.
- Out of memory with many tabs: lower it, e.g. `JOBS=3 CONC=6 bash h1/fast_render.sh`.
- Do not change anything in `rm/src` or `h1` on this machine: the sound mixes were made for these exact timelines.
- Everything about the channel, the rules and how these films were made is in `HANDOVER.md` on the `main` branch (last section, 26 Nov 2026), and in the Tycoon Media skill.
