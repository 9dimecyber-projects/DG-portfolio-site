#!/usr/bin/env bash
# Check the LIVE site: pages up, security headers present, internal files NOT served,
# certificate not close to expiry. Run after every deploy; CI runs it daily.
# Usage: ./check-live.sh [base-url]     Never served (.vercelignore: *.sh).
set -uo pipefail
BASE="${1:-https://portfolio.9dimemedia.com}"
HOST="${BASE#https://}"; HOST="${HOST%%/*}"
FAIL=0
ok(){ echo "  ✓ $*"; }
bad(){ echo "  ✗ $*"; FAIL=$((FAIL+1)); }

echo "Pages (expect 200)"
for p in / /projects.html /assets/resume.pdf; do
  c=$(curl -s -o /dev/null -w '%{http_code}' "$BASE$p"); [ "$c" = 200 ] && ok "$c $p" || bad "$c $p"
done

echo "Security headers"
H=$(curl -sI "$BASE/" | tr -d '\r' | tr 'A-Z' 'a-z')
for h in content-security-policy strict-transport-security x-content-type-options x-frame-options \
         referrer-policy permissions-policy cross-origin-opener-policy x-dns-prefetch-control; do
  grep -q "^$h:" <<<"$H" && ok "$h" || bad "missing $h"
done
grep -q "^content-security-policy:.*unsafe-inline" <<<"$H" && bad "CSP allows unsafe-inline"

echo "Internal files (expect 404)"
for p in resume.html deploy.sh dev.sh rollback.sh build-resume.sh devserver.py check-rules.sh check-live.sh \
         README.md PRODUCT.md DESIGN.md CLAUDE.md docs/AGENTS.md docs/CLIENT-BRIEF.md \
         .claude/settings.json .github/workflows/checks.yml .impeccable/config.json; do
  c=$(curl -s -o /dev/null -w '%{http_code}' "$BASE/$p"); [ "$c" = 404 ] && ok "$c $p" || bad "$c $p (should not be served)"
done

echo "Certificate"
END=$(echo | openssl s_client -connect "$HOST:443" -servername "$HOST" 2>/dev/null | openssl x509 -noout -enddate | cut -d= -f2)
if [ -n "$END" ]; then
  DAYS=$(( ( $(date -d "$END" +%s 2>/dev/null || date -j -f "%b %e %T %Y %Z" "$END" +%s) - $(date +%s) ) / 86400 ))
  [ "$DAYS" -ge 14 ] && ok "expires in $DAYS days ($END)" || bad "expires in $DAYS days ($END)"
else
  bad "could not read certificate"
fi

echo; [ "$FAIL" -eq 0 ] && echo "✓ live site OK" || { echo "✗ $FAIL problem(s)"; exit 1; }
