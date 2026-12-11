# DECISIONS.md

Why each choice was made, citing the client brief (`docs/CLIENT-BRIEF.md`). Newest on top.
Backfilled 2026-12-11 from the vault Overview and Changelog during the Playbook retrofit.
A decision that changes gets a new entry that supersedes the old one; old entries stay.

| Date | Decision | Why | Brief section | Alternatives rejected |
|---|---|---|---|---|
| 2026-12-11 | Adopt the Vibe Coder Playbook docs set as **option A**: keep the Docs Contract names, add only the files with no equivalent | A three-page static site doesn't need 19 docs; Playbook's `DESIGN.md` would collide with Impeccable's root `DESIGN.md` | — | Full Playbook set (option B) |
| 2026-12-11 | Ship the `.vercelignore` fix as a hotfix on v6, ahead of v8 | Internal scripts were public; the fix had waited 2.5 months behind an unreviewed redesign | Security and compliance | Wait for the v8 review |
| 2026-09-25 | Rebrand to 9Dime Cyber; v8 "Network Topology" design (not yet live) | Matches the venture; the page drawn as a network diagram fits a security engineer | Logo · Colors · Typography | Stay on 9Dime Media |
| 2026-08-09 | **Pattern:** website, marketing/brochure (Playbook Phase 2). Hard problem: speed and SEO basics | Static content for recruiters | Client and app | — |
| 2026-08-09 | **Security tier 1** (Playbook Phase 4); strict CSP, 8 headers, everything self-hosted | Nothing stored; the security posture is itself evidence | Security and compliance | — |
| 2026-08-09 | Contact via Formspree; no email or phone on the page, email only on the résumé PDF | Static site can't send mail; a backend for one form is a bad trade | Scope · Security | Serverless function; `mailto:` |
| 2026-08-09 | Vercel Hobby + GoDaddy DNS, `portfolio.9dimemedia.com` | Free, HTTPS, deploys on push; allowed while personal and non-commercial | Budget and hosting | Cloudflare Pages (still open) |
| 2026-08-09 | dev → approve → deploy, with tagged releases and new-commit rollbacks | A push is a deploy; always a named version to return to | Approvals | Push straight to main |
| 2026-08-09 | Self-built plain HTML/CSS/JS, no dependencies | Almost no state; teaches fundamentals; nothing to lock in | Scope | React/Next.js; Lovable/Bolt; Framer |
