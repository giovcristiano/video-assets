#!/bin/bash
# push_video.sh SRC_MASTER SRC_1080 DESTDIR BASENAME "commit message"
set -e; export GIT_SSH_COMMAND="ssh -i /root/.ssh/va_deploy -o IdentitiesOnly=yes -o ServerAliveInterval=20"
M=$1; P=$2; D=$3; B=$4; MSG=$5; cd /root/transurfer/repo; git sparse-checkout add $D >/dev/null 2>&1 || true; mkdir -p $D
sha256sum "$M" | sed "s#  .*#  ${B}_MASTER_1440p.mp4#" > $D/${B}_MASTER_1440p.sha256
sz=$(stat -c %s "$M"); if [ $sz -gt 2000000000 ]; then n=$(( (sz + 1899999999) / 1900000000 )); split -b 1900000000 -d -a 1 "$M" $D/${B}_MASTER_1440p.mp4.part; for i in $(seq 0 $((n-1))); do mv $D/${B}_MASTER_1440p.mp4.part$i $D/${B}_MASTER_1440p.mp4.part$((i+1))of$n; done
  cat $(ls $D/${B}_MASTER_1440p.mp4.part*of$n | sort -V) | sha256sum | cut -c1-64 > /tmp/joined.sha; [ "$(cat /tmp/joined.sha)" = "$(cut -c1-64 $D/${B}_MASTER_1440p.sha256)" ] && echo "parts join OK ($n parts)"
else cp "$M" $D/${B}_MASTER_1440p.mp4; fi
cp "$P" $D/${B}_1080p.mp4; sha256sum $D/${B}_1080p.mp4 | sed "s#  .*#  ${B}_1080p.mp4#" > $D/${B}_1080p.sha256
git add $D; git commit -q -m "$MSG"; for try in 1 2 3 4 5; do git push origin HEAD:reality-bending-masters 2>&1 | tail -2; [ "$(git ls-remote origin refs/heads/reality-bending-masters | cut -c1-40)" = "$(git rev-parse HEAD)" ] && break; sleep 20; done; git log --oneline -1; echo PUSH_DONE
