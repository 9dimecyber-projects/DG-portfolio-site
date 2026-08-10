#!/usr/bin/env bash
# Roll the live site back to a previously deployed version.
#
# Usage:  ./rollback.sh v2
#         ./rollback.sh          (lists what's available)
#
# This does NOT erase history. It creates a NEW commit whose content matches
# the old version — so the thing you rolled back from is still there, and you
# can roll forward again. Deleting history on a deployed site is how you lose
# the ability to undo the undo.

set -euo pipefail
cd "$(dirname "$0")"

if [ $# -eq 0 ]; then
  echo "Available versions:"
  git tag -n1 | sed 's/^/  /'
  echo ""
  echo "Currently live: $(git tag --points-at origin/main | head -1 || echo 'untagged')"
  echo ""
  echo "Usage: ./rollback.sh <version>"
  exit 0
fi

TARGET="$1"
if ! git rev-parse "$TARGET" >/dev/null 2>&1; then
  echo "✗ No such version: $TARGET"
  git tag -n1 | sed 's/^/  /'
  exit 1
fi

if [ -n "$(git status --porcelain)" ]; then
  echo "✗ Uncommitted changes — commit or stash them first."
  exit 1
fi

echo "Rolling the live site back to $TARGET …"

# Restore the file contents of the target version, then commit that as new work.
git checkout "$TARGET" -- .
git commit -qm "Roll back live site to $TARGET

Restores the file contents of $TARGET. History is preserved — the version
being rolled back from remains in the log and can be restored again."
git push -q origin main

echo ""
echo "✓ Rolled back to $TARGET. Vercel is rebuilding."
echo "  Nothing was deleted — 'git log' still shows everything."
