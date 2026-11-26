# Painting brief

Base dir B=/private/tmp/claude-501/-Users-giovanni-Desktop-FINALLY-50--QUIETER-TRANSURFER-FINAL-KIT-/1a40a5cd-7750-4a48-bfa3-6e146d17e6bd/scratchpad/new

You get one or more (job file, output folder, result file, scratch prefix) sets. A job file is a JSON list of {name, prompt}.

1. Load the tools: ToolSearch "select:mcp__1459ce24-f880-4e7b-b0ea-10efa3163941__creative_generate_image,mcp__1459ce24-f880-4e7b-b0ea-10efa3163941__creative_get_flow_run_status".
2. For EACH entry call creative_generate_image with model_id "gpt-image-2.5-sunburst", generations_count 1, flow_id "p4gjSxltjTI3ppKbY8UR", prompt EXACTLY as written. Fire 10-13 calls in parallel per message. Exactly ONE call per entry. NEVER call again to retry a failed or slow generation (every call is charged).
3. Poll creative_get_flow_run_status (flow p4gjSxltjTI3ppKbY8UR, max 20 session_ids per call), running `sleep 15` in Bash between polls, until each is completed or failed.
4. Download each completed generation's content_url (the full content.png, NOT the thumbnail) with `curl -sfL` to <output folder>/<name>.png, and check it is a 1280x720 PNG with `file`.
5. Write the result file: [{name, session_id, generation_id, status, file}].
6. Other agents run in parallel: any scratch file you make goes in the job file's folder with a name starting with your scratch prefix. Never delete or overwrite anything you did not create.

Report back only: per job, how many saved OK, and the names of any that failed.
