New endings (8 Dec 2026). Per animal:
- ending_tail.flac: final audio from tail_starts_at (= cut_at - 5 s) to the new end. The first ~5 s are identical to the original audio, then a 0.4 s crossfade at cut_at into the new ending narration + music.
  Full new audio track = original video audio [0, tail_starts_at) + ending_tail.flac.
- new_ending.srt: captions for the new ending, absolute video times, from measured TTS character timings.
- ending_info.json: cut_at, ending_narration_starts, new_total (new video length), old_total.
- ending_text.txt: the narration text.
