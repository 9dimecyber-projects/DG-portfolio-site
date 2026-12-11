# CONSTRAINTS.md

What an AI agent (or anyone) must never do in this repo, and why. Owner: Dom. Loaded every
session by the root `CLAUDE.md`. The ones marked **enforced** are backed by
`.claude/settings.json`, a hook, or CI; the rest rely on review.

## Deploying
- **Never `git push`, `./deploy.sh` or `./rollback.sh`.** The site is live and a push to `main`
  is a deploy (Vercel builds on every push). Commit locally; Dom reviews through `./dev.sh` on
  desktop and phone, approves, and runs `./deploy.sh "what changed"` himself. **Enforced:** deny
  rules in `.claude/settings.json`.
- **Never rewrite published history.** Rollback is `./rollback.sh <tag>`, which makes a new commit.

## Files that are off-limits
- **`docs/CLIENT-BRIEF.md`: read, never edit.** It's a copy of the vault brief; changes go to the
  vault note first. **Enforced:** deny rules + `.claude/hooks/protect-paths.sh`.
- **`assets/resume.pdf`: never hand-edit.** Edit `resume.html`, run `./build-resume.sh`.
- **`vercel.json` CSP and headers: change deliberately or not at all.** The security posture is
  part of the pitch (CLIENT-BRIEF → Security and compliance).

## Dependencies
- **No dependencies, no `package.json`, no build step**, unless Dom explicitly agrees. Their
  absence is a feature. **Enforced:** `.claude/hooks/block-installs.sh` + CI rules check.
  See `DEPENDENCIES.md`.

## Code
- **No inline `<script>` or `style=`** in served HTML: the CSP blocks them, and CSP refusals log
  instead of throwing, so the breakage is silent. **Enforced:** CI rules check.
- **No new external origin** (scripts, fonts, images, APIs) without changing the CSP on purpose.
  Only `https://formspree.io` is allowed, for the form.
- **Never put a secret in this repo.** There's no server, so anything here is public.
  **Enforced:** CI secret scan (gitleaks).

## Serving
- **Every repo-only file must be in `.vercelignore`.** Scripts were publicly served for months
  because they weren't (BUGS.md, 2026-12-11). **Enforced:** CI rules check + `check-live.sh`.

## Content
- **Never fabricate:** testimonials, client logos, client names, pricing, or certifications not
  yet earned (CLIENT-BRIEF → Voice).
- **No consulting-services content** until the 9DimeCyber entity, insurance and contracts exist
  (CLIENT-BRIEF → Scope).
