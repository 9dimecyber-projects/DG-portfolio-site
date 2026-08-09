#!/usr/bin/env bash
# Regenerates assets/resume.pdf from resume.html using headless Chrome.
# Edit resume.html, run this, commit both. Never hand-edit the PDF.
set -euo pipefail
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[ -x "$CHROME" ] || { echo "Chrome not found at $CHROME"; exit 1; }
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/assets/resume.pdf" "file://$PWD/resume.html" 2>/dev/null
echo "✓ assets/resume.pdf regenerated ($(( $(stat -f%z assets/resume.pdf) / 1024 )) KB)"
