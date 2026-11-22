# Reality-bending channel: upload masters and narration

Full-quality files for the Cosmic Geometry channel. Kept on this branch only (Git LFS), so a clone of `main` never pulls them. The code, scripts and style guide are on the `reality-bending-channel` branch under `reality-bending/`.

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

## Video 4: "You Might Be Living in a Simulation (No, Seriously)" (upload first)

**Download** (sign in to GitHub first; the repo is private, so signed-out visitors get a 404 page). Open the link, then press the download button at the top right of the file:

- [You_Might_Be_Living_in_a_Simulation_No_Seriously_MASTER_1440p.mp4](https://github.com/giovcristiano/video-assets/blob/reality-bending-masters/video4/You_Might_Be_Living_in_a_Simulation_No_Seriously_MASTER_1440p.mp4) (upload this one)
- [You_Might_Be_Living_in_a_Simulation_No_Seriously_1080p.mp4](https://github.com/giovcristiano/video-assets/blob/reality-bending-masters/video4/You_Might_Be_Living_in_a_Simulation_No_Seriously_1080p.mp4)
- [You_Might_Be_Living_in_a_Simulation.srt](https://github.com/giovcristiano/video-assets/blob/reality-bending-masters/video4/You_Might_Be_Living_in_a_Simulation.srt)

In `video4/`:

- `You_Might_Be_Living_in_a_Simulation_No_Seriously_MASTER_1440p.mp4`: **the file to upload.** 2560x1440, 30 fps, 19:54, H.264 CRF 10, AAC 384k, -14.4 LUFS, 1,378,883,918 bytes (under GitHub's 2 GB limit, so it's one file with nothing to join). sha256 38c2f590363a059465dd83f1c43ac13501b0097ce035b4c0b4828aa23e8cdd3b.
- `You_Might_Be_Living_in_a_Simulation_No_Seriously_1080p.mp4`: a 1080p copy made from the master, for watching (the same file went into the chat).
- `You_Might_Be_Living_in_a_Simulation.srt`: 489 captions; upload it in Subtitles with timing.
- `narration/s0.mp3` to `s14.mp3`: the 15 ElevenLabs takes (Declan Sage, cold open then chapters I to XIV). 16,262 credits; keep them.

## Video 3: "You're Hallucinating Reality Right Now (No, Seriously)"

In `video3/`:

- `Youre_Hallucinating_Reality_Right_Now_No_Seriously_1080p.mp4`: 1920x1080, 30 fps, 19:03, H.264 CRF 19, AAC 192k, -14.4 LUFS, 149,457,161 bytes. One file, ready to watch or upload. A 1440p master has not been rendered yet.
- `Youre_Hallucinating_Reality_Right_Now.srt`: 499 captions.
- `narration/e0.mp3` to `e13.mp3`: the 14 ElevenLabs takes (Declan Sage, cold open then chapters I to XIII). 15,535 credits; keep them.

## narration/

The ElevenLabs narration (Declan Sage) as it was dropped into the chat. These cost credits to make; keep them.
