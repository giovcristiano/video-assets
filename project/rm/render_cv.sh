#!/usr/bin/env bash
# voice audition: render the retimed cold open for each narrator (1280x720, 30 fps, silent) into out/cv/<voice>/   bash render_cv.sh [voices…]
cd "$(dirname "$0")"; V=${@:-v01 v03 v04 v05 v06 v07 v08 v09 v10}
for v in $V; do node render_full.mjs CV$v 1 out/cv/$v 900 2>&1 | grep -E "chunk|skip|ALLDONE|rror" | sed "s/^/$v /"; done; echo CV_RENDER_DONE
