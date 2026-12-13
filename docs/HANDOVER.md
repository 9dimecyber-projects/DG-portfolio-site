# HANDOVER.md

Where things stand. **Updated last, at the end of every session.** Imported by `CLAUDE.md`.

**Last session:** 2026-12-13 · v9 hero: live network map (canvas), photo moved to About. Branch `v9-refine` (worktree `~/Dev/portfolio-v9`).

## State
- **Live:** `v7` (2026-12-11) = v6 + `.vercelignore` hotfix. `check-live.sh`: all green.
- **`main`:** = `v7`, in sync with GitHub.
- **`v8-redesign`:** the unreviewed v7/v8 redesign + Starter docs (parked here 2026-12-11; was on `main`).
- **`playbook-retrofit`:** `v8-redesign` + the retrofit (brief, docs, CLAUDE.md, settings,
  hooks, CI). Not pushed.
- **`v9-refine`:** `playbook-retrofit` + v9 "Refined": v8 with the topology furniture removed,
  larger/brighter text, proof row, a lead line per role, network-map hero. Not pushed. **This replaces v8 for review (B1).**

## Branch merge note
`main` and this branch both add `.vercelignore` from a common base without it, so merging this
branch into `main` gives an add/add conflict on that one file. Take this branch's version: it
contains every line of `main`'s plus the newer ones.

## Next
1. Dom: confirm the contact form in production (A3). Secret scanning (A4) is deferred by Dom.
2. Dom reviews **v9** (B1) via `./dev.sh` on `v9-refine`, approves the Experience lead lines, then B2 Lighthouse, then merge `v9-refine` and deploy (B3).
3. Website checklist, phase C.

## Open questions
- Client brief gaps (D2).

## Known limits
- v9 not yet Lighthouse-scored (the hero canvas makes this more important: watch Performance/TBT): Lighthouse isn't installed on this Mac (B2). Contrast computed: all text ≥ 8.9:1, UI borders ≥ 3.5:1.
- CI reports; it doesn't block. Vercel deploys on any push to `main`.
- The gitleaks scan has not been run locally yet; its first run will be in GitHub Actions.
