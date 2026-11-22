# Reality-bending channel: upload masters and narration

Full-quality files for The Transurfer (the reality-bending channel). Videos are being rebuilt in the Neon 2 style; each folder says which version it holds. Kept on this branch only (Git LFS), so a clone of `main` never pulls them. The code, scripts and style guide are on the `reality-bending-channel` branch under `reality-bending/`.

## Video 1 master: "How You Can Bend Reality (No, Seriously)"

2560x1440, 30 fps, 31:40, H.264 CRF 10, AAC 384k, -14 LUFS, 2,547,272,187 bytes.

GitHub refuses any single file over 2 GiB (2,147,483,648 bytes), so the untouched master is stored as two byte-exact halves:

- `Bend_Reality_MASTER_1440p.mp4.part1of2`
- `Bend_Reality_MASTER_1440p.mp4.part2of2`

Download both into one folder (open each file on GitHub while logged in and press the download button), then join them. Nothing is re-encoded; the result is the original file.

Mac (Terminal, in that folder):

    cat Bend_Reality_MASTER_1440p.mp4.part1of2 Bend_Reality_MASTER_1440p.mp4.part2of2 > Bend_Reality_MASTER_1440p.mp4

Windows (Command Prompt, in that folder):

    copy /b Bend_Reality_MASTER_1440p.mp4.part1of2+Bend_Reality_MASTER_1440p.mp4.part2of2 Bend_Reality_MASTER_1440p.mp4

The joined file's sha256 is 7939b88fa2dcb755014a7ec2e054ee528f4404abc727c63d360e01eae3b84f12.

## Video 4: "You Might Be Living in a Simulation (No, Seriously)", Neon 2 version (upload this one)

Rebuilt shot by shot in the Neon 2 style on 23 Nov 2026, with the same narration, music, timing and captions as before. The old Cosmic Geometry files were removed from this folder.

**Download** (sign in to GitHub first; the repo is private, so signed-out visitors get a 404 page). Open each link, then press the download button at the top right of the file:

- [Part 1 of the 1440p master](https://github.com/giovcristiano/video-assets/blob/reality-bending-masters/video4/You_Might_Be_Living_in_a_Simulation_No_Seriously_NEON_MASTER_1440p.mp4.part1of2)
- [Part 2 of the 1440p master](https://github.com/giovcristiano/video-assets/blob/reality-bending-masters/video4/You_Might_Be_Living_in_a_Simulation_No_Seriously_NEON_MASTER_1440p.mp4.part2of2)
- [1080p copy](https://github.com/giovcristiano/video-assets/blob/reality-bending-masters/video4/You_Might_Be_Living_in_a_Simulation_No_Seriously_NEON_1080p.mp4) (one file, plays straight away)
- [Captions (.srt)](https://github.com/giovcristiano/video-assets/blob/reality-bending-masters/video4/You_Might_Be_Living_in_a_Simulation.srt)

In `video4/`:

- `You_Might_Be_Living_in_a_Simulation_No_Seriously_NEON_MASTER_1440p.mp4.part1of2` and `.part2of2`: **the file to upload, in two halves.** 2560x1440, 30 fps, 19:54.5, H.264 CRF 10, AAC 384k, the same -14 LUFS mix, 2,395,488,431 bytes joined. GitHub refuses any single file over 2 GiB, so the untouched master is stored as two byte-exact halves. Join them (nothing is re-encoded):

  Mac (Terminal, in the download folder):

      cat You_Might_Be_Living_in_a_Simulation_No_Seriously_NEON_MASTER_1440p.mp4.part1of2 You_Might_Be_Living_in_a_Simulation_No_Seriously_NEON_MASTER_1440p.mp4.part2of2 > You_Might_Be_Living_in_a_Simulation_No_Seriously_NEON_MASTER_1440p.mp4

  Windows (Command Prompt, in the download folder):

      copy /b You_Might_Be_Living_in_a_Simulation_No_Seriously_NEON_MASTER_1440p.mp4.part1of2+You_Might_Be_Living_in_a_Simulation_No_Seriously_NEON_MASTER_1440p.mp4.part2of2 You_Might_Be_Living_in_a_Simulation_No_Seriously_NEON_MASTER_1440p.mp4

  The joined file's sha256 is 1b7137c56625e9faa631ea8c97781398aac92cd38866469a5c8c5cb7fc958b2f (also in the `.sha256` file).
- `You_Might_Be_Living_in_a_Simulation_No_Seriously_NEON_1080p.mp4`: a 1080p copy made from the master, 291,195,243 bytes, for watching or a quick upload.
- `You_Might_Be_Living_in_a_Simulation.srt`: 489 captions; upload it in Subtitles with timing.
- `narration/s0.mp3` to `s14.mp3`: the 15 ElevenLabs takes (Declan Sage, cold open then chapters I to XIV). 16,262 credits; keep them.

## Video 3: "You're Hallucinating Reality Right Now (No, Seriously)"

In `video3/`:

- `Youre_Hallucinating_Reality_Right_Now_No_Seriously_1080p.mp4`: 1920x1080, 30 fps, 19:03, H.264 CRF 19, AAC 192k, -14.4 LUFS, 149,457,161 bytes. One file, ready to watch or upload. A 1440p master has not been rendered yet.
- `Youre_Hallucinating_Reality_Right_Now.srt`: 499 captions.
- `narration/e0.mp3` to `e13.mp3`: the 14 ElevenLabs takes (Declan Sage, cold open then chapters I to XIII). 15,535 credits; keep them.

## narration/

The ElevenLabs narration (Declan Sage) as it was dropped into the chat. These cost credits to make; keep them.
