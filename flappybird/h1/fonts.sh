#!/usr/bin/env bash
# the two pixel faces (SIL OFL) from @fontsource into rm/public/fonts.   bash h1/fonts.sh
cd "$(dirname "$0")/../rm/public/fonts" && for f in press-start-2p@5.2.5/files/press-start-2p-latin-400-normal.woff2 pixelify-sans@5.2.5/files/pixelify-sans-latin-400-normal.woff2 pixelify-sans@5.2.5/files/pixelify-sans-latin-700-normal.woff2; do curl -s -L -o $(basename $f) https://cdn.jsdelivr.net/npm/@fontsource/$f; done; ls -la *.woff2
