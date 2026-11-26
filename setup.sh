#!/usr/bin/env bash
# One-time setup on the render machine (Linux x64). Run from this folder:  bash setup.sh
# Needs: node 20+ (22 used), ffmpeg, python3, git-lfs. Everything is restored under /home/claude because the films' scripts use that path.
set -e; HERE=$(cd "$(dirname "$0")" && pwd)
for t in node npm ffmpeg ffprobe python3; do command -v $t >/dev/null || { echo "missing: $t (install it first)"; exit 1; }; done
[ -w /home/claude ] || { sudo mkdir -p /home/claude && sudo chown "$(id -u):$(id -g)" /home/claude; }
for f in redbull twitter; do [ -d /home/claude/$f ] && echo "$f already unpacked" || tar -C /home/claude -xf "$HERE/$f.tar"; done
mkdir -p /home/claude/anthropic_v2/rm && cp "$HERE/nm/package.json" "$HERE/nm/package-lock.json" /home/claude/anthropic_v2/rm/
(cd /home/claude/anthropic_v2/rm && npm ci --no-audit --no-fund && npx remotion browser ensure)
for f in redbull twitter; do ln -sfn /home/claude/anthropic_v2/rm/node_modules /home/claude/$f/rm/node_modules; cp "$HERE/fast_render.sh" /home/claude/$f/h1/fast_render.sh; done
echo "setup done. cores: $(nproc). next: bash /home/claude/twitter/h1/fast_render.sh  and  bash /home/claude/redbull/h1/fast_render.sh"
