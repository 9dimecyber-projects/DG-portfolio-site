#!/usr/bin/env bash
# Deploy to GitHub -> Vercel -> live.
#
# SAFETY RULE: the version that is currently live gets a tag BEFORE the new
# one is pushed. If the live commit is untagged, this script stops rather
# than deploying over something with no name to roll back to.
#
# Usage:  ./deploy.sh "short description of this release"

set -euo pipefail
cd "$(dirname "$0")"

DESC="${1:-}"
if [ -z "$DESC" ]; then
  echo "✗ Give this release a description:  ./deploy.sh \"what changed\""
  exit 1
fi

# ---- 1. everything must be committed -------------------------------------
if [ -n "$(git status --porcelain)" ]; then
  echo "✗ Uncommitted changes. Commit them first:"
  git status --short
  exit 1
fi

git fetch -q origin --tags

# ---- 2. SAVE THE PREVIOUS VERSION ----------------------------------------
# Whatever is live right now must carry a tag before we push over it.
LIVE_COMMIT="$(git rev-parse origin/main 2>/dev/null || echo '')"
NEW_COMMIT="$(git rev-parse HEAD)"

if [ -z "$LIVE_COMMIT" ]; then
  echo "  (no remote main yet — first deploy)"
elif [ "$LIVE_COMMIT" = "$NEW_COMMIT" ]; then
  echo "✓ Nothing new to deploy — local matches live."
  exit 0
else
  EXISTING_TAG="$(git tag --points-at "$LIVE_COMMIT" | head -1)"
  if [ -n "$EXISTING_TAG" ]; then
    echo "✓ Previous version already saved as: $EXISTING_TAG  (${LIVE_COMMIT:0:7})"
  else
    # Untagged live version — name it before we replace it.
    N=1; while git rev-parse "v$N" >/dev/null 2>&1; do N=$((N+1)); done
    echo "⚠ Live version was untagged. Saving it as v$N before deploying."
    git tag -a "v$N" "$LIVE_COMMIT" -m "v$N — auto-saved before deploying: $DESC"
    git push -q origin "v$N"
    echo "✓ Previous version saved as: v$N  (${LIVE_COMMIT:0:7})"
  fi
fi

# ---- 3. push the new version ---------------------------------------------
echo ""
echo "→ Pushing to GitHub…"
git push -q origin main

# ---- 4. tag the new release ----------------------------------------------
N=1; while git rev-parse "v$N" >/dev/null 2>&1; do N=$((N+1)); done
git tag -a "v$N" -m "v$N — $DESC"
git push -q origin "v$N"

echo ""
echo "──────────────────────────────────────────────"
echo "  DEPLOYED as v$N  (${NEW_COMMIT:0:7})"
echo "  Vercel is building — usually live in under a minute."
echo "  https://portfolio.9dimemedia.com"
echo ""
echo "  Roll back with:   ./rollback.sh v$((N-1))"
echo "──────────────────────────────────────────────"
