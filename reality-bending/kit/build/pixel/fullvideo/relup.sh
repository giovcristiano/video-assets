#!/bin/bash
# relup.sh REL_ID REMOTE_FILE ASSET_BASENAME : streams a file from the render machine into a GitHub release (parts of 1.9 GB if bigger than 2 GB)
REL=$1; F=$2; NAME=$3; TOK=$(gh auth token); P=1900000000
R() { ssh -i $HOME/.ssh/vast_ed25519 -o ServerAliveInterval=20 -p 43008 root@37.191.108.170 "$@" 2>/dev/null; }
SZ=$(R "stat -c %s $F" | tail -1); n=$(( (SZ + P - 1) / P )); [ $SZ -le 2000000000 ] && n=1
up() { # name offset length
  for try in 1 2 3; do
    out=$(R "tail -c +$(( $2 + 1 )) $F | head -c $3" | curl -s -X POST -H "Authorization: token $TOK" -H "Content-Type: application/octet-stream" -H "Content-Length: $3" -T - "https://uploads.github.com/repos/giovcristiano/video-assets/releases/$REL/assets?name=$1")
    st=$(echo "$out" | python3 -c "import json,sys;d=json.load(sys.stdin);print(d.get('state'),d.get('size'),d.get('digest'))" 2>/dev/null); echo "$1: $st"
    case "$st" in uploaded*) return 0;; esac
    id=$(gh api repos/giovcristiano/video-assets/releases/$REL/assets --jq ".[] | select(.name==\"$1\") | .id"); [ -n "$id" ] && gh api -X DELETE repos/giovcristiano/video-assets/releases/assets/$id; sleep 10
  done; echo "UPLOAD FAILED $1"; return 1; }
if [ $n -eq 1 ]; then up $NAME 0 $SZ; else for i in $(seq 1 $n); do o=$(( (i - 1) * P )); l=$P; [ $(( o + l )) -gt $SZ ] && l=$(( SZ - o )); up "$NAME.part${i}of$n" $o $l; done; fi
echo "UPLOADS_DONE $NAME"
