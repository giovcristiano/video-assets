# Nvidia, fourth pass (started 20 Nov 2026, 19:10 AEDT)

Why: Gio, 19:06-19:08: "the Nvidia Video is REALLY lazy compared to the anthropuc one, like the anthropic one has SO many more unique animations...
here where you talk about places except at the very start its lazy... some labels just appear SO many times... try again, more, cooler animations
and less of just repetitiveness". Audit: Anthropic 205 scene designs / 239 scenes; Nvidia 16 / 226 (184 on the one board), mono labels in 77 scenes.

What this pass does
- `rm/src/nvz.jsx`: one-off animations, kind names start with `z`, each drawn for ONE scene and full-frame (Board treats `z*` like `*3d`).
  Scene sources are rewritten with `h1/rep.py` (rep(part, name, src)); `h1/showsrc.py <part> <scene..>` prints a scene's source.
  An element can name its own sounds: `sfx=[('pop', at), ('ticks', at, n, step), ...]` (bk.auto_snd).
- Small-caps `m(...)` labels that only repeat the narration are removed; on-screen photo credits are off (bk.photo, credits stay in DESCRIPTION).
- Places use the map (`map=` on B(...), points in rm/src/map.json; Mercator, x = lon360*5.3333, y = 640.2 - 305.58*ln(tan(pi/4+lat/2))).
- Supplied photos added this evening: p_malachowsky, p_irimajiri, p_su, p_chang (plus p_lori, p_lori2, p_priem).
- Check frames: `python3 h1/zsheet.py <part> <out.jpg> <seconds...>` (always build with H1_VOICE=vincent).

Status at 20:00, 20 Nov: design pass finished, all chapters rebuilt and re-mixed, nothing rendered yet.
- One-off animations in `rm/src/nvz.jsx` (48 kinds, none used more than three times; the web of deals in chapter 7 is one drawing that grows over three scenes):
  ch1 booth (drawn booth with the founders' photos), bricks ($40K, then 500 of them for $20M), Primal Graphics letters, INVIDIA/NVIDIA;
  ch2 Sega's $5M token that comes back as $15M, a hundred crates and four calendar pages, the years rolling behind the motto, G-P-U opening into its words, a frame closing round 3dfx;
  ch3 lanes (graphics open, anything else walled), CUDA spelled in cores, the tray of failing chips, the 2006-2017 span, ten blocks for ten years, 3D cards;
  ch4 the same die twice with price tags, labs converging on two things, chips wired into one machine, the 3D box of eight chips (chip3d, built in the third pass and never used);
  ch5 the shop shelf selling out, last of 500, Mellanox against Arm, the blocked route on the map, the column that loses more than half, the hidden part of gaming revenue;
  ch6 3D server aisle (racks3d, also unused before), quarter against forecast with ninety day-ticks, the track to a trillion, +237% columns and six profit blocks, two fiscal years with profit inside, two discs by area;
  ch7 the web of deals (OpenAI, then Anthropic, then Intel, xAI, CoreWeave, Nebius), what $20B buys crossing to Nvidia, order slips piling up;
  ch8 sixty people round one problem, the layers of the organisation, the family tree, the floor of offices, Taiwan's outline;
  ch9 map: Hsinchu, then the unanswered route to San Jose; the full circle on the map; six factories on the US map;
  ch10 Beijing says no (map), $60M against $17B at the same scale, 25 of every 100 dollars, Washington to Beijing, crates stamped "licence required";
  ch11 three titles struck out, the two seats at the top, close against open, blocks of $10B falling, one block becoming two.
- Labels: 91 small-caps labels down to about 27 (chart titles and "reported" notes only). On-screen photo credits off (they are in DESCRIPTION).
- Photos: no photograph in two scenes any more (was: riva128 x4, nv_hq x5, gf256 x3, ...). Still repeated: the two Stanford portraits of Jensen Huang and their round crops; more photos of him have to come from Gio.
- Audit now: 201 scenes, small labels in 23 (was 77), 11 on the map (was 5), 20 built from kit parts only (was 70).
- Render: `bash /home/claude/redo_nv2.sh /home/claude/nv_chunks_a.txt` (chapters 1-6), then `bash /home/claude/redo_nv2.sh /home/claude/nv_chunks_b.txt join` (7-11, then the join into Nvidia_full_1080p.new.mp4). 94 of 113 chunks.
  Each job stays under the two-hour limit for background jobs. NEVER clear /tmp/remotion-webpack-bundle-* or start a second render while one is running (that is what killed a SpaceX chapter at 19:52).
- After the render: verify (63,847 frames, decode, loudness, frames from the finished file), replace the master, upload to hd-master, `python3 h1/describe.py`, mirror to the repo, commit.
