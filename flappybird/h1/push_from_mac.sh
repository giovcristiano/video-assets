#!/bin/sh
# copy the kit into the clone's flappybird/ folder, commit, pull --rebase, push, and check on GitHub that it landed.   sh push.sh "message"
cd "$(dirname "$0")" && rsync -a --delete --exclude node_modules --exclude 'rm/out' --exclude '.DS_Store' kit/ va/flappybird/ && cd va && git add flappybird && (git commit -q -m "$1" || true)
for i in 1 2 3 4; do git pull -q --rebase origin main; git push -q origin main 2>/dev/null; L=$(git rev-parse HEAD); R=$(gh api repos/giovcristiano/video-assets/commits/main --jq .sha); [ "$L" = "$R" ] && { echo "ON GITHUB $L"; exit 0; }; sleep 4; done; echo "NOT PUSHED"; exit 1
