"""Builds upload_kit/index.html from the kit's text files, so the page never drifts from them."""
import html, re, os, json
K = "/home/claude/sleep/upload_kit/"
M = K + "the-moon-is-leaving/"
SS = K + "journey-through-the-solar-system/"
BH = K + "a-journey-to-the-black-holes/"
MASTERS = json.load(open(K + "data/masters.json")) if os.path.exists(K + "data/masters.json") else {}
rd = lambda p: open(p).read().strip()
e = html.escape


def field(label, text, rows=None, note=""):
    pid = re.sub(r"[^a-z0-9]+", "-", label.lower()).strip("-")
    n = f'<span class="note">{e(note)}</span>' if note else ""
    return (f'<div class="field"><div class="fhead"><h4>{e(label)}</h4>{n}'
            f'<button class="copy" data-t="{pid}">Copy</button></div>'
            f'<pre id="{pid}">{e(text)}</pre></div>')


ch = rd(K + "channel.md")
def section(md, title):
    a = md.index(title); b = md.find("\n## ", a + 3)
    return md[a:b if b > 0 else None].split("\n", 1)[1].strip()
desc = section(ch, "## Channel description")
kw = section(ch, "## Channel keywords").split("\n")[0].replace("(Settings > Channel > Basic info)", "").strip()
footer = section(ch, "## Upload defaults").split("- Description footer (paste under every description):", 1)[1].strip()
titles = [l.split(":", 1) for l in rd(M + "titles.txt").splitlines()]
s_titles = [l.split(":", 1) for l in rd(SS + "titles.txt").splitlines()]
b_titles = [l.split(":", 1) for l in rd(BH + "titles.txt").splitlines()]
tags_base = section(rd(K + "video_template.md"), "## Tag base list (add after the video's own tags)")
# 3-hour captions are ~190 KB: they sit beside the page as data/solar_captions.json (one cue per line) and load when opened
cues = [c.strip() for c in re.split(r"\n\s*\n", rd(SS + "captions.srt")) if c.strip()]
n_cues = len(cues)
os.makedirs(K + "data", exist_ok=True)
with open(K + "data/solar_captions.json", "w") as f:
    f.write("[\n" + ",\n".join(json.dumps(c, ensure_ascii=False) for c in cues) + "\n]\n")
b_cues = [c.strip() for c in re.split(r"\n\s*\n", rd(BH + "captions.srt")) if c.strip()]
with open(K + "data/blackholes_captions.json", "w") as f:
    f.write("[\n" + ",\n".join(json.dumps(c, ensure_ascii=False) for c in b_cues) + "\n]\n")


def status(key, fallback):
    m = MASTERS.get(key)
    if not m:
        return f'<p class="status">{e(fallback)}</p>'
    raw = f"https://github.com/giovcristiano/video-assets/raw/refs/heads/sleep-scifi-masters/{m['file']}"
    return (f'<p class="status">Ready to upload: {e(m["length"])}, 2560x1440, Theo Silk. Narration ends at {e(m["narration_end"])}; quiet music to the end. '
            f'{e(m["note"]) + " " if m.get("note") else ""}The video file ({m["size_gb"]:.2f} GB) is on GitHub: <a href="{raw}">download it</a> (log in to GitHub first) or open the '
            f'<a href="https://github.com/giovcristiano/video-assets/tree/sleep-scifi-masters">sleep-scifi-masters branch</a>.</p>')

checks = ["Made for kids: No", "Altered or synthetic content: No", "Category: Education",
          "Language: English (United Kingdom)", "Captions: upload captions.srt", "Paid promotion: No",
          "Cards: none", "End screen: last 20 seconds, subscribe + best for viewer, on the right",
          "Thumbnail A set (test B in Studio's Test & Compare)", "Pinned comment posted"]
locked = [("Name", "Sleep Sci-Fi"), ("Look", "Painted 16-bit pixel-art stills (earnd style), animated in code"),
          ("Voice", "Theo Silk, British Deep Sleep & Calm (ElevenLabs UmQN7jS1Ee8B1czsUtQh, eleven_v4)"),
          ("Length", "2 to 3 hours per real video"), ("Profile picture", "Logo 28, the pixel sleepy planet"),
          ("Banner", "The matching pixel banner"), ("Music", "Original ambient pads made in code")]
costs = [("Painted still", "190 credits"), ("27 new stills for the Solar System video", "5,140"),
         ("Narration, Solar System video (113,226 characters, 23 parts)", "113,226"),
         ("25 new stills for the Black Holes video", "4,750"), ("Narration, Black Holes video (74,987 characters, 16 parts)", "75,111"),
         ("Total for a 3-hour video", "about 120,000 to 126,000"), ("Total for a 2-hour video", "about 80,000"), ("Animation, music, thumbnails", "0")]
steps = ["Pick the topic (vast, slow, wonderful) and research it", "Write the script: title card, intro, about 100 segments of about 200 words, outro",
         "Fact-check every number; list the sources", "Plan the scenes: reuse library stills, prompt the new ones (PROMPTS.md)",
         "Generate the stills (190 credits each), look at every one", "Generate Theo's narration in as few long parts as possible; tell Gio the cost",
         "Find every sentence end from a speech recogniser's word times (qc/asr_words.py), then lengthen the pauses to about 120 words a minute", "Build the pad and mix (about 16 dB under the voice)",
         "Render: scene loops (px/pxlong.py), then head, tails and the join (solar/build.py), 2560x1440", "QC: every word against the script (qc/content_check.py), every sentence start and end (qc/boundary_check.py), seams, black frames, levels (qc/video_qc.py); say what you could not check (by ear)",
         "Thumbnails A and B, upload kit folder, update this page and the kit zip"]

body = f"""
<section id="channel" class="tab">
  <div class="art"><figure><img src="img/profile.png" alt="Profile picture: logo 28, a pixel-art sleepy ringed planet" class="pfp"><figcaption>Profile picture (logo 28)</figcaption></figure>
  <figure class="wide"><img src="img/banner.png" alt="Pixel banner with the planet, SLEEP SCI-FI and the tagline"><figcaption>Banner, 2560x1440</figcaption></figure></div>
  {field("Channel name", "Sleep Sci-Fi")}
  {field("Handle", "@SleepSciFi", note="not checked for availability")}
  {field("Channel description", desc, note=f"{len(desc)} of 1,000 characters")}
  {field("Channel keywords", kw)}
  {field("Description footer (upload defaults)", footer)}
  {field("Playlists", chr(10).join(["Sleepy Space", "Sleepy Universe", "Sleepy Earth", "Short Sleep Stories"]))}
  <div class="field"><h4>Upload defaults</h4><p>Category Education · Language English (United Kingdom) · Standard YouTube licence · Comments on, holding potentially inappropriate ones for review.</p></div>
</section>

<section id="solar" class="tab">
  {status("solar", "Ready to upload: 3:00:00, 2560x1440, Theo Silk.")}
  <div class="art"><figure><img src="img/solar_thumb_A.jpg" alt="Thumbnail A: THE SOLAR SYSTEM over Saturn, 3 HOURS TO SLEEP"><figcaption>Thumbnail A</figcaption></figure>
  <figure><img src="img/solar_thumb_B.jpg" alt="Thumbnail B: EVERY PLANET, SLOWLY over Jupiter rising above Europa, 3 HOURS"><figcaption>Thumbnail B</figcaption></figure></div>
  {''.join(field("Solar title " + a.strip(), b.strip(), note=f"{len(b.strip())} characters") for a, b in s_titles)}
  {field("Solar description", rd(SS + "description.txt"), note=f"{len(rd(SS + 'description.txt').encode())} of 5,000 bytes")}
  {field("Solar tags", rd(SS + "tags.txt"), note=f"{len(rd(SS + 'tags.txt'))} of 500 characters")}
  {field("Solar chapters", rd(SS + "chapters.txt"))}
  {field("Solar pinned comment", rd(SS + "pinned_comment.txt"))}
  <details class="lazy"><summary>Captions (.srt, {n_cues:,} cues; upload the file captions.srt from the kit folder)</summary><div class="field"><div class="fhead"><h4>solar captions.srt</h4><button class="copy" data-t="solar-captions-srt">Copy</button></div><pre id="solar-captions-srt" data-src="data/solar_captions.json">Loading the captions…</pre></div></details>
  <div class="field"><h4>Studio checklist</h4><ul class="checks">{''.join(f'<li><label><input type="checkbox" data-k="s{i}"> {e(c)}</label></li>' for i, c in enumerate(checks))}</ul></div>
</section>

<section id="blackholes" class="tab">
  {status("blackholes", "Ready to upload: 2:00:00, 2560x1440, Theo Silk.")}
  <div class="art"><figure><img src="img/bh_thumb_A.jpg" alt="Thumbnail A: BLACK HOLES beside a glowing black hole, 2 HOURS TO FALL ASLEEP TO"><figcaption>Thumbnail A</figcaption></figure>
  <figure><img src="img/bh_thumb_B.jpg" alt="Thumbnail B: FALLING GENTLY beside a black hole's bright ring, 2 HOURS OF BLACK HOLES"><figcaption>Thumbnail B</figcaption></figure></div>
  {''.join(field("Black holes title " + a.strip(), b.strip(), note=f"{len(b.strip())} characters") for a, b in b_titles)}
  {field("Black holes description", rd(BH + "description.txt"), note=f"{len(rd(BH + 'description.txt').encode())} of 5,000 bytes")}
  {field("Black holes tags", rd(BH + "tags.txt"), note=f"{len(rd(BH + 'tags.txt'))} of 500 characters")}
  {field("Black holes chapters", rd(BH + "chapters.txt"))}
  {field("Black holes pinned comment", rd(BH + "pinned_comment.txt"))}
  <details class="lazy"><summary>Captions (.srt, {len(b_cues):,} cues; upload the file captions.srt from the kit folder)</summary><div class="field"><div class="fhead"><h4>black holes captions.srt</h4><button class="copy" data-t="bh-captions-srt">Copy</button></div><pre id="bh-captions-srt" data-src="data/blackholes_captions.json">Loading the captions…</pre></div></details>
  <div class="field"><h4>Studio checklist</h4><ul class="checks">{''.join(f'<li><label><input type="checkbox" data-k="b{i}"> {e(c)}</label></li>' for i, c in enumerate(checks))}</ul></div>
</section>

<section id="moon" class="tab">
  <p class="status">Worked example: the 3-minute test, made with the stand-in voice. Re-voice with Theo before uploading anything.</p>
  <div class="art"><figure><img src="img/thumb_A.jpg" alt="Thumbnail A: THE MOON IS LEAVING over a moonlit ocean"><figcaption>Thumbnail A</figcaption></figure>
  <figure><img src="img/thumb_B.jpg" alt="Thumbnail B: IT'S SLOWLY LEAVING US beside the full Moon"><figcaption>Thumbnail B</figcaption></figure></div>
  {''.join(field("Title " + a.strip(), b.strip(), note=f"{len(b.strip())} characters") for a, b in titles)}
  {field("Description", rd(M + "description.txt"))}
  {field("Tags", rd(M + "tags.txt"), note=f"{len(rd(M + 'tags.txt'))} of 500 characters")}
  {field("Chapters", rd(M + "chapters.txt"))}
  {field("Pinned comment", rd(M + "pinned_comment.txt"))}
  <details><summary>Captions (.srt)</summary>{field("captions.srt", rd(M + "captions.srt"))}</details>
  <div class="field"><h4>Studio checklist</h4><ul class="checks">{''.join(f'<li><label><input type="checkbox" data-k="{i}"> {e(c)}</label></li>' for i, c in enumerate(checks))}</ul></div>
</section>

<section id="template" class="tab">
  <p>Every video gets a folder like <code>upload_kit/the-moon-is-leaving/</code>: two thumbnails, titles (A main, B search, C curious, 2 spares), description, tags, chapters, captions and a pinned comment.</p>
  <div class="field"><h4>Title formulas</h4><ul>
   <li>&lt;N&gt; Hours of &lt;Topic&gt; Facts to Fall Asleep To</li><li>Fall Asleep to &lt;the Story of X&gt; | Calm Space Science for Sleep</li>
   <li>&lt;A curious fact, stated&gt; | Science to Fall Asleep To</li><li>The Most &lt;Calming / Mysterious&gt; &lt;Places / Facts&gt; in the Universe | Sleepy Science</li></ul>
   <p>Put the length in long titles: sleepers choose by length. Titles stay under 100 characters.</p></div>
  <div class="field"><h4>Thumbnails</h4><ul><li>One painted still, crisp, subject large and bright.</li><li>Two lines of pixel text, at most 4 words each, on the calm left side.</li><li>Mascot and SLEEP SCI-FI top left; nothing bottom right.</li><li>Optional small third line ("3 HOURS"). Every number must be in the script.</li></ul></div>
  <div class="field"><h4>Description, in order</h4><ol><li>Two-line hook in the narrator's calm voice</li><li>What the video covers</li><li>CHAPTERS (from 0:00, at least 10 seconds apart)</li><li>The footer (ABOUT + CREDITS AND DISCLAIMER)</li><li>SOURCES</li><li>#sleep #space #science</li></ol></div>
  {field("Tag base list", tags_base, note="add after the video's own tags; 500 characters in total")}
  <div class="field"><h4>End screen and cards</h4><p>End screen in the last 20 seconds: subscribe + best for viewer, on the right. No cards: nothing pops up while someone is falling asleep.</p></div>
</section>

<section id="production" class="tab">
  <table class="stack"><thead><tr><th>Locked</th><th>Decision</th></tr></thead><tbody>{''.join(f'<tr><td>{e(a)}</td><td>{e(b)}</td></tr>' for a, b in locked)}</tbody></table>
  <h3>Making a video</h3><ol class="steps">{''.join(f'<li>{e(s)}</li>' for s in steps)}</ol>
  <h3>ElevenLabs credits</h3><table class="costs"><tbody>{''.join(f'<tr><td>{e(a)}</td><td class="n">{e(b)}</td></tr>' for a, b in costs)}</tbody></table>
  <p class="small">Full detail lives in SKILL.md and PROMPTS.md inside Sleep_Sci-Fi_channel_kit.zip.</p>
</section>
"""

page = open(K + "page_template.html").read().replace("%%BODY%%", body)
open(K + "index.html", "w").write(page)
print("ok", len(page))
