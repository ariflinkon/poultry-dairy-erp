#!/bin/sh
# Turns the calculations and words of the phone app into resources/js/core/core.js for the web, so neither is written twice.
# With --check it only says whether the committed file is still the right one.
set -e
cd "$(dirname "$0")/.."
out=resources/js/core/core.js
new=$(mktemp -d)
trap 'rm -r "$new"' EXIT
(cd clients/web && dart analyze && dart compile js -O2 --no-source-maps -o "$new/core.js" bin/core.dart)
if [ "$1" = --check ]; then
    cmp "$new/core.js" "$out" || { echo "Run sh tools/web_core.sh and commit $out"; exit 1; }
else
    mv "$new/core.js" "$out"
fi
