#!/usr/bin/env bash
# Start the local development server.
#
# This is the review environment. Nothing goes to GitHub (and therefore
# nothing goes live) until it has been seen and approved here first.
#
# Ctrl+C to stop.
set -euo pipefail
cd "$(dirname "$0")"

PORT="${1:-3000}"

# LAN address so the site can be opened on a phone on the same wifi
IP="$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || echo '')"

echo "──────────────────────────────────────────────"
echo "  DEV SERVER — review before deploying"
echo "──────────────────────────────────────────────"
echo "  Desktop : http://localhost:$PORT"
[ -n "$IP" ] && echo "  Phone   : http://$IP:$PORT   (same wifi)"
echo ""
echo "  Live site (unchanged): https://portfolio.9dimemedia.com"
echo "  Deploy only after approval:  ./deploy.sh \"what changed\""
echo "──────────────────────────────────────────────"
echo ""

# 0.0.0.0 so other devices on the network can reach it
python3 "$(dirname "$0")/devserver.py" "$PORT"
