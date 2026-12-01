#!/bin/bash
# Build earnd_channel_kit.zip from this folder: engine (only the modules the builders import), stills, fonts, prompts, skill, upload kit.
cd "$(dirname "$0")"
MODS=$(python3 - <<'P'
import modulefinder, os
seen = set()
for top in ('hourly.py', 'session.py', 'branding.py', 'courses3h.py', 'courses.py', 'thumbs.py', 'cleanthumbs.py', 'layers.py', 'softcb.py', 'grid.py', 'earnd_music.py', 'eatframes.py', 'eatbreak.py', 'finalize.py', 'upload_kit/source/content.py'):
    mf = modulefinder.ModuleFinder(path=['.']); mf.run_script(top)
    for m in mf.modules.values():
        f = getattr(m, '__file__', None)
        if f and os.path.dirname(os.path.abspath(f)) == os.getcwd(): seen.add(os.path.basename(f))
print(' '.join(sorted(seen)))
P
)
echo "modules: $MODS"
rm -rf /tmp/earnd_channel_kit /tmp/earnd_channel_kit.zip; mkdir -p /tmp/earnd_channel_kit
cp $MODS README.md PROMPTS.md BRAND.md make_hour.sh make_session.sh push_master.sh make_dinner.sh split_for_chat.sh pack.sh masters_readme.py sample.py stems.py rain_samples.py hpcheck.py checkframes.sh run_batch3.sh run_static_fix.sh run_soft.sh eatframes.py eatbreak.py finalize.py eat_sources.json /tmp/earnd_channel_kit/
cp -r ai fonts skill /tmp/earnd_channel_kit/
mkdir -p /tmp/earnd_channel_kit/upload_kit; cp -r upload_kit/source upload_kit/site upload_kit/text upload_kit/thumbnails upload_kit/data.json /tmp/earnd_channel_kit/upload_kit/
[ -f upload_kit/file_notes.json ] && cp upload_kit/file_notes.json /tmp/earnd_channel_kit/upload_kit/; cp upload_kit/README.md /tmp/earnd_channel_kit/upload_kit/
find /tmp/earnd_channel_kit -name __pycache__ -exec rm -rf {} +
(cd /tmp && zip -qr earnd_channel_kit.zip earnd_channel_kit) && ls -la /tmp/earnd_channel_kit.zip && du -sh /tmp/earnd_channel_kit
