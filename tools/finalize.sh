#!/usr/bin/env bash
# check a <Master>.fixed.mp4 made by swap_parts.sh, put it in place and push it to hd-master:  finalize.sh <film dir name> <Master.mp4> "<note for the README row>"
set -e; R=/home/claude/$1; M=$2; NOTE=$3; F=$R/$M.fixed.mp4; [ -f $F ] || { echo "no $F"; exit 1; }
E=$(ffmpeg -v error -i $F -f null - 2>&1 | wc -l); [ "$E" = "0" ] || { echo "decode errors $E: STOP"; exit 1; }
(cd $R && python3 h1/synccheck.py $M.fixed.mp4 2>&1 | grep "lines checked\|weak")
mv $F $R/$M; S=$(sha256sum $R/$M | cut -d' ' -f1); B=$(stat -c %s $R/$M)
cd /home/claude/hd_wt && ln -f $R/$M $M && mkdir -p /home/claude/video-assets/.git/lfs/objects/${S:0:2}/${S:2:2} && ln -f $R/$M /home/claude/video-assets/.git/lfs/objects/${S:0:2}/${S:2:2}/$S
python3 - "$M" "$NOTE" <<'PY'
import sys,re
m,note=sys.argv[1],sys.argv[2]; s=open('README.md').read(); i=s.index('| `'+m+'`'); j=s.index('\n',i); cells=s[i:j].split(' | ')
cells[1]=re.sub(r' \*\*Photos (added|and logos).*$','',cells[1])+' '+note
open('README.md','w').write(s[:i]+' | '.join(cells)+s[j:])
PY
git add README.md $M && git commit -q -m "$1: real photos and official logos in place of initials and icons (sound untouched)

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017skJ2AHc5ifX2ucxBSMdDh" && git push origin HEAD:hd-master 2>&1 | tail -1
T=$(gh auth token 2>/dev/null); curl -s -X POST -H "Authorization: Bearer $T" -H "Accept: application/vnd.git-lfs+json" -H "Content-Type: application/vnd.git-lfs+json" https://github.com/giovcristiano/video-assets.git/info/lfs/objects/batch -d "{\"operation\":\"download\",\"transfers\":[\"basic\"],\"objects\":[{\"oid\":\"$S\",\"size\":$B}]}" | python3 -c "import sys,json;o=json.load(sys.stdin)['objects'][0];print('GitHub holds', o.get('size'), 'bytes' if 'actions' in o else o.get('error'))"
