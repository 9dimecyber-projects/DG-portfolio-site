# TASKS.md

The build plan, one task per prompt. **A task is done only when its Check was run and its
output shown.** Dom sets the order; the agent ticks tasks off. Seeded 2026-12-11 from the
Playbook retrofit (vault: `Playbook Retrofit Report`).

## Phase A · Get the live site right (do first)
- [x] **A1 · Deploy the scripts hotfix** · done 2026-12-11 as `v7`, `check-live.sh` all green. (`main` @ `ac73e5f`). **Dom:** `./deploy.sh "stop serving workflow scripts"`.
  Check: `./check-live.sh` shows the five scripts 404.
- [x] **A2 · Stop serving `resume.html`.** · done 2026-12-11 in `v7`. Fix committed on `main` (`04a33f4`), deploys with A1. It's the PDF's source, not linked anywhere, publicly
  served, and its inline `<style>` is blocked by the CSP. Fix: add `resume.html` to
  `.vercelignore` (it can ride with A1 if Dom agrees). Check: `./check-rules.sh` passes;
  `./check-live.sh` shows it 404.
- [ ] **A3 · Confirm the contact form works in production.** Dom sends a test message.
  Check: it arrives in Dom's inbox.
- [ ] **A4 · Turn on GitHub secret scanning + push protection** (repo Settings → Code security).
  Dom clicks; free on public repos. Check: Settings page shows both enabled.
  **Deferred by Dom 2026-12-11.** Claude can't do it from here (no `gh`, no token, no browser).
  Options: Dom clicks it, or a one-day fine-grained token (this repo, Administration: write).

## Phase B · Ship v8
- [ ] **B1 · Dom reviews v9** (branch `v9-refine`, which supersedes v8) through `./dev.sh` on desktop
  and phone. Includes approving the Experience lead lines (each promoted from that role's own
  bullets, no new wording). The v8 red-boundary decision is moot: v9 removed it.
- [ ] **B2 · Re-run the live gate on v8 locally:** Lighthouse ×4 (target 100), contrast spot
  checks. Check: scores recorded in the vault Overview.
- [ ] **B3 · Merge and deploy.** Merge `v9-refine` (contains v8 + retrofit + v9) into `main`; resolve
  the expected `.vercelignore` conflict by taking this branch's version (it's a superset).
  Dom deploys. Check: `./check-live.sh` all green; securityheaders.com A; SSL Labs A.

## Phase C · Website launch checklist (Playbook Phase 9)
- [ ] **C1 · Privacy policy page** (the form collects name, email, message). Wording needs
  Dom's approval; link it in the footer. Check: page live, linked, rules pass.
- [ ] **C2 · `robots.txt` + `sitemap.xml`.** Check: both 200 live; sitemap lists `/` and `/projects.html`.
- [ ] **C3 · Structured data** (`Person` JSON-LD as an external file or allowed by CSP: decide
  how without `unsafe-inline`). Check: Google Rich Results test passes.
- [ ] **C4 · Open Graph share image** (1200×630, from the brand kit). Check: a link preview shows it.
- [ ] **C5 · Uptime monitoring with alerts to Dom's phone** (free tier; verify current terms
  before choosing). Check: a test alert arrives.

## Phase D · Decisions (Dom's)
- [ ] **D1 · Hosting:** stay on Vercel Hobby or move to Cloudflare Pages. Forced if the site
  ever advertises consulting (Hobby forbids commercial use).
- [ ] **D2 · Client brief open questions** (danger colour, audience location, logo rules,
  reference sites). Answer in the vault note, then re-copy `CLIENT-BRIEF.md`.
- [ ] **D3 · Domain renewal:** `9dimemedia.com` expires 2027-03-14.

## Done
- [x] Playbook retrofit (2026-12-11): brief, docs set, CLAUDE.md + settings + hooks, CI. Commits `ea3d5a0`…
