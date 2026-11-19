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

## Video 3: "You're Hallucinating Reality Right Now (No, Seriously)"

In `video3/`:

- `Youre_Hallucinating_Reality_Right_Now_No_Seriously_1080p.mp4`: 1920x1080, 30 fps, 19:03, H.264 CRF 19, AAC 192k, -14.4 LUFS, 149,457,161 bytes. One file, ready to watch or upload. A 1440p master has not been rendered yet.
- `Youre_Hallucinating_Reality_Right_Now.srt`: 499 captions.
- `narration/e0.mp3` to `e13.mp3`: the 14 ElevenLabs takes (Declan Sage, cold open then chapters I to XIII). 15,535 credits; keep them.

## narration/

The ElevenLabs narration (Declan Sage) as it was dropped into the chat. These cost credits to make; keep them.
