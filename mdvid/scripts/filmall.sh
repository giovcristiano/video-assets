cd /home/claude/mdvid
for p in s1 c1 c2 c3 c4 c5 c6 c7 c8 c9; do echo "== $p $(date +%T)"; python3 scripts/chunks.py $p 3 || echo "FAIL $p"; done
echo "ALLDONE $(date +%T)"
