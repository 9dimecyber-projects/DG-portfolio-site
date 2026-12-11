# Portfolio Site — Dominique Gowens

Static personal site. No build step, no dependencies.
**Live:** https://portfolio.9dimemedia.com

## Run, review, deploy

```bash
./dev.sh                        # local review server (real headers) — desktop and phone
./check-rules.sh                # house rules: no inline script/style, no package.json, ignores in place
./deploy.sh "what changed"      # Dom only: tag previous, push, tag release
./check-live.sh                 # after deploy: headers, pages, internal files 404
```

Full deploy, rollback and incident steps: `docs/RUNBOOK.md`. Released versions: `git tag -n1`.

## Where everything lives

| Where | What |
|---|---|
| `docs/AGENTS.md` | Start here: what to read, how to work, when it's done |
| `docs/` | Client brief, requirements, architecture, design system, decisions, tasks, handover, runbook |
| `CLAUDE.md` · `.claude/` | Claude Code entry file, deny rules and hooks |
| `.github/workflows/` | CI: secret scan, house rules, daily live check |
| `PRODUCT.md` · `DESIGN.md` · `.impeccable/` | Impeccable design tooling (never served) |
| Vault: `70 - 9DimeCyber/Experimental Vibe Coding/Projects/Portfolio Site/` | Overview, Changelog, Client Brief (source of truth) |

## Files

| File | Purpose |
|---|---|
| `index.html` | Structure and content |
| `style.css` | Presentation — mobile-first, widened with media queries |
| `script.js` | Nav toggle, footer year, contact-form submit |
| `resume.html` | Print source for the resume PDF — **edit this, not the PDF** |
| `build-resume.sh` | Regenerates `assets/resume.pdf` via headless Chrome |
| `vercel.json` | Security headers (CSP, HSTS, etc.) |
| `assets/favicon-32.png` | Tab icon — 9D monogram on a black tile with a red border |
| `assets/apple-touch-icon.png` | iPhone home-screen icon (180×180), same design |
| `assets/logo.png` | Header logo — 9Dime Cyber horizontal lockup, trimmed, 429×60 (2× the 26–30px display height; 3× cost 0.2s of mobile LCP) |
| `assets/logo-original.png` | Previous 9Dime Media logo — kept for reference, not served |

## Brand

**9Dime Cyber** (switched from 9Dime Media in v7). Source kit lives in the vault:
`75 - Brand Foundry/Brands/9Dime Cyber/`. Both brands share the same two colours:

- **`#ffffff`** white
- **`#ff0000`** red

⚠️ **White text on a red background is 4.00:1 and fails WCAG AA.** Black on red
is 5.25:1 and passes. Red buttons use black labels.

## Notes and change record

`70 - 9DimeCyber/Experimental Vibe Coding/Projects/Portfolio Site/` in the vault.
