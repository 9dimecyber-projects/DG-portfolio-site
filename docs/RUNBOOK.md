# RUNBOOK.md

How to deploy, check, roll back and recover. **Only Dom runs `deploy.sh` and `rollback.sh`.**

## Review and deploy
```bash
./dev.sh                        # 1. local review server with the real headers (devserver.py)
                                # 2. look at it: desktop AND phone (same wifi URL is printed)
                                # 3. Dom approves
./deploy.sh "what changed"      # 4. tags the live version if untagged, pushes main, tags vN
./check-live.sh                 # 5. confirm headers, pages, and that internal files are 404
```
`deploy.sh` refuses to run with uncommitted changes and won't push over an untagged live version.
Vercel builds on every push to `main` and is usually live in under a minute.

## Roll back
```bash
./rollback.sh                   # list versions and what's live
./rollback.sh v6                # restore v6 as a NEW commit and push
```
History is never rewritten, so you can roll forward again. **Limitation:** it restores the
files the old version had but doesn't delete files added since (for example, `.vercelignore`
stays). Second safety net: Vercel's dashboard can promote any earlier deployment instantly.

## Résumé PDF
Edit `resume.html`, run `./build-resume.sh` (needs Google Chrome), commit both. Never hand-edit
the PDF.

## Checks
- **After every deploy:** `./check-live.sh`. CI also runs it daily.
- **Before deploying a design change:** re-run the live gate (Lighthouse ×4, securityheaders.com,
  SSL Labs) and record results in the vault Overview.

## Incidents
| Symptom | First move |
|---|---|
| Site down | Check vercel-status.com; if Vercel is fine, roll back to the last tag |
| Contact form failing | Browser console for a CSP refusal; Formspree dashboard for errors/quota |
| Internal file publicly served | Add it to `.vercelignore`, commit, deploy, `./check-live.sh` |
| Certificate problem | Vercel auto-renews (Let's Encrypt); check the domain's DNS still CNAMEs to Vercel |
| Secret committed | There shouldn't be any; if CI flags one, rotate it first, then remove it |

## Accounts (all Dom's)
GitHub `9dimecyber-projects` · Vercel (Hobby) · GoDaddy (`9dimemedia.com`, expires 2027-03-14)
· Formspree.

## Released versions
`git tag -n1` is the source of truth. Live at the time of writing: `v6`, plus the 2026-12-11
`.vercelignore` hotfix once deployed.
