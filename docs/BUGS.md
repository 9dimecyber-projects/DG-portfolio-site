# BUGS.md

Hallucinations, regressions and incidents, with their root cause and the rule that came out of
them. Newest on top. After any correction, failed claim or invented API, add an entry here and
propose a rule (CONSTRAINTS.md) to Dom.

## 2026-12-11 · `resume.html` publicly served and unstyled
- **What happened:** the PDF's source page returns 200 on the live site. It isn't linked, and
  its inline `<style>` is blocked by the CSP, so anyone who finds it sees an unstyled page.
- **Root cause:** same class as the scripts: a build input never added to `.vercelignore`.
  Found by the new `check-rules.sh` on its first run.
- **Fix:** `.vercelignore` on `main` (`04a33f4`), deployed with the scripts hotfix.
- **Rule:** already covered by the "every repo-only file in `.vercelignore`" rule, now enforced in CI.

## 2026-12-11 · Internal scripts publicly served on the live site
- **What happened:** `deploy.sh`, `dev.sh`, `rollback.sh`, `build-resume.sh` and `devserver.py`
  returned 200 at portfolio.9dimemedia.com (first found 2026-09-26, still live 2026-12-11).
  No secrets in them.
- **Root cause:** no `.vercelignore` existed at v6. The fix (`5b69666`) was committed on
  2026-09-26 but sat behind the unreviewed v8 redesign, so it never shipped.
- **Fix:** hotfix `ac73e5f` on top of v6 (`.vercelignore`).
- **Rule:** every repo-only file goes in `.vercelignore` in the same commit that adds it; CI
  checks it, and `check-live.sh` confirms 404s after each deploy. Ship security fixes as their
  own slice, never queued behind design work.

## 2026-08-09 · Two live-gate findings (fixed, `aac3cbd`)
- Contrast 4.43:1 on `.timeline__badge--soft` (under 4.5:1): darkened to a measured 5.91:1.
- Console 404 from a missing favicon: added and declared one.
