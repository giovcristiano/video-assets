#!/usr/bin/env bash
# one still per scene (late in the scene) for the given parts, as contact sheets rm/out/sheet_p<N>_*.jpg
R=$(cd "$(dirname "$0")/.." && pwd); cd "$R"; . /workspace/tg/venv/bin/activate
for p in "$@"; do T=$(python -c "
import json;d=json.load(open('rm/src/rs_p$p.json'));print(' '.join(str(round(s['start']+max(s['dur']*.5, s['dur']-1.3),1)) for s in d['scenes']))"); bash h1/sheet.sh $p p$p $T; done
