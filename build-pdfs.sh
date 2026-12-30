#!/bin/bash
# Prints cv.html and portfolio.html to PDF with headless Chrome.
set -e
cd "$(dirname "$0")"; mkdir -p pdf
for x in "cv CV" "portfolio Portfolio"; do set -- $x
  "${CHROME:-google-chrome}" --headless=new --no-sandbox --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 \
    --print-to-pdf="pdf/Abdullah_Elgebaly_$2.pdf" "file://$PWD/$1.html"
done
