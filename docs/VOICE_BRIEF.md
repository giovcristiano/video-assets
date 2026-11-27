# Generating narration takes and music beds for a film's extension (brief for the audio runner)

You generate audio with the ElevenLabs connector (tools named `mcp__…__creative_generate_speech`,
`creative_generate_in_flow`, `creative_update_node`, `creative_run_flow_nodes`, `creative_get_generations`; load them
with ToolSearch if they are deferred) and put the files on the render machine. This spends the owner's credits:

**NEVER call a generation tool twice for the same take or bed. Never retry a generation call, whatever it returned.**
If a generation shows `failed`, stop and report; do not start another. `generations_count` is always 1.

Everything below uses flow id `aZ52UJAU0q5qfN7hEM6m` (pass it as `flow_id` on every call).

## Narration
- Voice id `wtwH9W069irH5kpBmdwx` (Trevor), model `eleven_v4`, `generations_count: 1`.
- For each new take number N you are given, read `/Users/giovanni/nt_work/eco/<key>/vo/take<N>.txt` and pass its
  content as `prompt` EXACTLY, character for character, line breaks included: no additions, no "fixes", no tags.
  One call per take. Note each returned `generation_id` and `session_id`.
- When all takes are started, call `creative_get_generations` (up to 4 ids per call) until every one is
  `completed`, waiting between checks with a Bash `until`-free plain wait is not allowed, so simply re-check after
  doing the music steps. Take each `full_res_url`.

## Music
- For each bed you are given (name, prompt, seconds): `creative_generate_in_flow` with `node_type: "music"`,
  `model_id: "eleven_music_v2_5"`, `estimate_only: true`, `generations_count: 1`, the prompt → note the `node_id`;
  then `creative_update_node` on that node with
  `model_parameters: {"duration_seconds": <seconds>, "lyrics_type": "instrumental", "instrumental": true}`;
  then ONE `creative_run_flow_nodes` call with all your bed node ids (at most 4 per call) and `generations_count: 1`.
  Then `creative_get_generations` until completed; take each `full_res_url`.

## Put the files on the render machine (links expire within hours: do this at once)
Run on the machine with `ssh -o BatchMode=yes newbox '<command>'`, from `/root/nomicstube/eco`:
- narration: `curl -s -o <key>/trevor/<key>_trevor_part<N>.mp3 "<full_res_url>"`
- music: `curl -s -o music/<key>/<name>.mp3 "<full_res_url>"`
Quote the URL. Then check every file with
`ffprobe -v error -show_entries format=duration -of csv=p=0 <file>` (a real take is 60 to 180 s; a bed is the
seconds you asked for). A file of a few hundred bytes means the link failed: fetch a fresh link with
`creative_get_generations` and download again (that is not a new generation and costs nothing).
Do not delete or overwrite any other file on that machine.

## Record
Append to `/root/nomicstube/eco/<key>/vo/generations_ext.txt` (create it) one line per take and bed:
`take<N> <generation_id>` / `<bed name> <generation_id> <node_id>`.

Final message: the list of takes and beds with their durations, and anything that failed. Do not ask questions.
