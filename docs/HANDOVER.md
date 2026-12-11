# HANDOVER.md

Where things stand. **Updated last, at the end of every session.** Imported by `CLAUDE.md`.

**Last session:** 2026-12-11 · Vibe Coder Playbook retrofit (option A).

## State
- **Live:** `v6` (2026-08-09). Internal scripts and `resume.html` are publicly served there.
- **`main`:** v6 + scripts hotfix `ac73e5f`, **ready for Dom to deploy** (task A1).
- **`v8-redesign`:** the unreviewed v7/v8 redesign + Starter docs (parked here 2026-12-11; was on `main`).
- **`playbook-retrofit`:** `v8-redesign` + the retrofit (brief, docs, CLAUDE.md, settings,
  hooks, CI). Not pushed.

## Branch merge note
`main` and this branch both add `.vercelignore` from a common base without it, so merging this
branch into `main` gives an add/add conflict on that one file. Take this branch's version: it
contains every line of `main`'s plus the newer ones.

## Next
1. Dom deploys the hotfix (A1), ideally with `resume.html` added (A2).
2. Dom reviews v8 (B1), then merge and deploy (B3).
3. Website checklist, phase C.

## Open questions
- Should `resume.html` join the hotfix? (A2)
- Client brief gaps (D2).

## Known limits
- CI reports; it doesn't block. Vercel deploys on any push to `main`.
- The gitleaks scan has not been run locally yet; its first run will be in GitHub Actions.
- `check-rules.sh` fails until A2 is done (on purpose).
