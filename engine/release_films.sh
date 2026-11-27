#!/bin/bash
# Uploads the 12 NomicsTube masters to one private GitHub release on giovcristiano/video-assets.
# Films 1-6 come from Git LFS (economics-of-x-masters), films 7-12 from the iCloud project folder.
# Every file's sha256 is checked against docs/master_facts before upload. Re-runnable: assets already there are skipped.
R=giovcristiano/video-assets; TAG=nomicstube-films-1-12
PF="/Users/giovanni/Desktop/FINALLY/nomicstube FINAL"; TMP=$HOME/nt_work/tmp_release; FACTS=$HOME/nt_work/eco/docs/master_facts
mkdir -p $TMP; T=$(gh auth token)
have=$(gh release view $TAG -R $R --json assets -q '.assets[].name' 2>/dev/null)
sha_of() { python3 -c "import json,sys;print(json.load(open(sys.argv[1]))['sha256'])" "$1"; }
up() {   # <file to upload> <expected sha>
  local f=$1 want=$2 got
  got=$(shasum -a 256 "$f" | cut -c1-64)
  if [ "$got" != "$want" ]; then echo "$(date +%H:%M:%S) CHECKSUM MISMATCH $(basename "$f")"; return 1; fi
  for i in 1 2 3; do gh release upload $TAG "$f" -R $R --clobber && { echo "$(date +%H:%M:%S) uploaded $(basename "$f")"; return 0; }; echo "retry $i"; done
  echo "$(date +%H:%M:%S) UPLOAD FAILED $(basename "$f")"; return 1
}
# films 1-6 from LFS
while read name oid size; do
  echo "$have" | grep -qx "$name" && { echo "already there: $name"; continue; }
  url=$(curl -s -u "giovcristiano:$T" -H "Accept: application/vnd.git-lfs+json" -H "Content-Type: application/vnd.git-lfs+json" -X POST \
    https://github.com/$R.git/info/lfs/objects/batch -d "{\"operation\":\"download\",\"transfer\":[\"basic\"],\"objects\":[{\"oid\":\"$oid\",\"size\":$size}]}" \
    | python3 -c "import json,sys;print(json.load(sys.stdin)['objects'][0]['actions']['download']['href'])")
  curl -s -L --retry 3 -o "$TMP/$name" "$url"
  up "$TMP/$name" "$oid" && rm -f "$TMP/$name"
done <<'EOF'
The-Economics-of-Owning-a-McDonalds_1080p.mp4 b7a9dff514f8cb3f5aff372ff85c0230482098020ae87fb55a5894f9bd46a500 992754342
The-Economics-of-Owning-a-Chick-fil-A_1080p.mp4 d9f09d2b5c1227ec9d87095626332472cf1fb96de1ef8632ef263231123e6774 788189129
The-Economics-of-Owning-a-7-Eleven_1080p.mp4 e337a98b4a6a4b091913e4cb631bfb67807135b40f91eb865ed6f1ccb4127f49 931608213
The-Economics-of-Owning-a-Hampton-Inn_1080p.mp4 8da7a3bfb0fcee67ad5b3b6b24c4ecfd3d70e4436ee4a88b4eb78fac9e1469a6 691518339
The-Economics-of-Owning-a-Subway_1080p.mp4 80d473581ff7ba03bb6d9a5dc07359933233ab70b7e739b80cda6f9b011064e2 637363462
The-Economics-of-Owning-a-Gas-Station_1080p.mp4 981ebd7f7e3e303010f338cdaf1669e8328c0ce39d4af639a952eb38648f8e7e 820517854
EOF
# films 7-12 from the iCloud project folder (evicted again afterwards to free the Mac's disk; the file stays in iCloud)
for name in The-Economics-of-Owning-a-Movie-Theater_1080p.mp4 The-Economics-of-Owning-a-Casino_1080p.mp4 The-Economics-of-Owning-an-Airline_1080p.mp4 \
            The-Economics-of-Owning-an-NFL-Team_1080p.mp4 The-Economics-of-Owning-a-Planet-Fitness_1080p.mp4 The-Economics-of-Owning-a-Costco_1080p.mp4; do
  echo "$have" | grep -qx "$name" && { echo "already there: $name"; continue; }
  up "$PF/$name" "$(sha_of "$FACTS/$name.json")"
  brctl evict "$PF/$name" >/dev/null 2>&1
done
echo "$(date +%H:%M:%S) ALL DONE"
gh release view $TAG -R $R --json assets -q '.assets[] | "\(.name) \(.size)"'
