# write_packs.py : writes uploads/V<n>_upload_pack.md for every video from content.py (run after content.py)
import json, os
D = json.load(open('/home/claude/uploadkit/data.json'))
OUT = '/home/claude/video-assets/reality-bending/uploads'
for v in D['videos']:
    n = v['id'][1:]
    tl = "\n".join(f"- **{k}** ({len(t)}/100): {t}. {why}" for k, t, why in v['titles'])
    picks = ", ".join(f"#{p} {v['thumb_names'][p - 1]}" for p in v['picks'])
    card = v['card']
    md = f"""# Upload pack: {v['name']}

Length {v['length']} · publish {v['slot']} · file `{v['file']}`

{v['file_note']}

## Titles (A goes in the Title box; B and C are for the title A/B test)

{tl}

Spares: {' · '.join(v['spares'])}

## Thumbnail test (Thumbnail only, keep title A)

{picks}

## Description ({len(v['description'])}/5000)

```
{v['description']}
```

## Tags ({len(v['tags'])}/500)

```
{v['tags']}
```

## Studio settings

- Playlist: Reality, Explained (No, Seriously)
- Made for kids: No · Age restriction: No · Paid promotion: No
- Altered content: No (drawn animation; stock AI voice that doesn't imitate a real person; the description says it's an AI voice)
- Language: English · Caption certification: never aired on US television · Category: Education · Standard licence · embedding on
- Subtitles: English, upload `{v['srt']}` with timing
- End screen: {v['endscreen']}
- Card at {card[0]} to {card[1]}, teaser "{card[2]}". {card[3]}

## Pinned comment

```
{v['pinned']}
```
"""
    open(f'{OUT}/V{n}_upload_pack.md', 'w').write(md); print('wrote', f'V{n}_upload_pack.md', v['slot'])
