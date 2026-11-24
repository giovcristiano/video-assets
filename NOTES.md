# State of "The Economics of Owning a McDonald's" (24 Nov 2026)

Channel name: **NomicsTube** (set by Gio on 24 Nov 2026; before that the working name was "Economics of X").

## Delivered
- 10:40 cut (640 s), approved by Gio as "good", then: "make it like 20 minutes like go in depth on everything, otherwise it's good".
- 19:18 cut (34,768 frames, 1158.93 s, 1080p30): the 10:40 film with nine new chapters placed before the verdict. Master on branch `economics-of-x-masters` (`The-Economics-of-Owning-a-McDonalds_1080p.mp4`; the 10:40 file is in that branch's history). Sha256 and size are in that branch's README and on the kit page.
- Upload kit: `kit/upload-kit/` (page, captions, text, images), also published as an artifact for Gio.

## Timeline of the 19:18 cut
- 0:00 to 2:53: `t1.py` + `t2.py`, takes 1 and 2, timeline `vo3/marks.json` (57 lines).
- 2:53 to 9:48: `t3.py`, takes 3 to 7 (first half of 7), cues unchanged from the 10:40 cut.
- 9:48 to 18:27: `t4.py`, takes 8 to 16, script `engine/script4.py` (105 lines, 1,289 words), cues in `vo4/marks4.json`.
- 18:27 to 19:18: the verdict (d01 to d11), same scenes and same audio as the 10:40 cut, moved by 518.953 s.
- Chapters by first line id: y01 rules (2:58), z01 machine today (4:24), r01 one restaurant's rent (5:44), w01 why sign up (6:12), a01 getting the keys (6:46), b01 rules change (7:40), c01 top of the ladder (9:00), e01 nobody owns the average (9:50), f01 small print (10:40), g01 the loan (11:40), h01 the crew (12:34), i01 what the owner cannot control (13:33), j01 the opposite deal (14:50), k01 Wall Street (15:40), l01 a bad year (16:50), m01 twenty years added up (17:57), d01 the answer (18:29). Last word ends 1149.95 s.
- Master segments: t2_a1, t2_fix, t2_a3, t2_b1, t3_x, t3_a1, t3_q, t3_a2 (all as before), `t4_keep` (the first 5,488 frames of t3_b, stream copy, film time 405.0 to 587.933), `t4_a` (587.933 to 873.433), `t4_b` (873.433 to 1158.933).
- Sound: `out/t4_mix_trevor.wav` = approved mix to 590.0 s, new chapters (`engine/audio_t4.py`), approved ending moved by the shift. Both joins are 0.3 s crossfades inside a chapter-end chord.

## Trevor takes (ElevenLabs flow DAtHtsLVnHHS9s6UCTSY, voice wtwH9W069irH5kpBmdwx, eleven_v4, one take each)
1: 55.0 s, 2: 91.7 s, 3: 76.7 s, 4: 95.8 s, 5: 75.9 s, 6: 71.4 s, 7: 81.2 s (in `vo3/trevor/`); 8 (e): 43.2 s, 9 (f): 53.7 s, 10 (g): 47.4 s, 11 (h): 52.6 s, 12 (i): 68.0 s, 13 (j): 43.5 s, 14 (k): 62.9 s, 15 (l): 60.0 s, 16 (m): 27.6 s (in `vo4/trevor/`; generation ids in `vo4/generations.txt`). About 7,200 credits for takes 8 to 16.

## New drawings in t4.py (reusable)
`sc_range` (five buildings, slowest to busiest), `sc_bar20` (20 years, 7 of them the loan), `sc_twolots` (two deals side by side), `sc_split20` (20 buildings = 100% of restaurants, gold = company-run), `ledger_scene` (the paper card with rows arriving as spoken), `photo_cap` (photo with gold-key captions), `product` (studio photo on white), `lot_scene`.

## Used photo names (do not reuse in this film)
Minute one to three: needles_hq, drive_hq, barn_hq, fries_hq, mccafe_hq, hu_hq, orl_hq, tuannight_hq, signnight_hq, bigmac_hq, booths_hq, signday_hq, curi2_hq, stools_hq, bemiss_hq, remodel22_hq, annie_hq, flag_hq, h1_hq, arch_hq.
Part three: n_sanb2, n_mazusa1, n_desp1, n_mcompton, n_downey2, n_tsq, n_libertyville, n_msignla, n_ripon, n_tehachapi, n_manteca, n_watertown1, n_wendys, n_bk, n_cfa, n_macclenny, n_pico, n_hu1, n_newbuild, n_salida, n_keystone, n_mspring, n_watertown2, n_rebuild, n_burrridge, n_rotterdam, n_jax, n_paulista, n_haedo, n_nyse, n_mequi, n_downey1, n_welcome, n_pylon.
New chapters: q_commerce, q_indiana, q_brunswick, q_mcdouble, q_madison, q_quitman, q_alexandria, q_pitts, q_cheese, q_adel, q_peru, q_elkoday, q_woodmere, q_wildwood, q_savannah, q_ajay, q_blackshear, n_mdowney, q_capitol, n_sanb1, n_mazusa2, r_wells, q_bfmenu, q_franklin, q_crispy, q_delivery, r_card, r_wauwatosa, q_durham, q_bethsign, r_blue, q_rock, r_jamestown, q_kiosk, r_sign, q_dewitt, q_cfa1, q_cfa2, q_cfa3, q_cfa4, r_prairie, q_wallst, r_oakbrook, q_largo, r_nyse2, q_closing, q_qp, q_washtenaw, q_elko, q_chantilly, r_auburn, q_ephraim, r_ludlow, q_chairs, r_arches.
In `photos/` but unused: n_mazusasign, n_msantafe (Santa Fe, NEW MEXICO), n_winterhaven, n_weber, q_tusayan, n_hu2 (people), n_kiosk (not a kiosk), n_dpla (faces).

## Still open
- Nobody has listened to the mix: timing of every line comes from pause matching, levels from measurement.
- Gio has not yet reacted to thumbnails M01 to M06 or to the NomicsTube channel art (ink N on marker yellow, drawn after he gave the name).
- Altered content in Studio: No (his rule).
