# Portfolio Site — Dominique Gowens

Static personal site. No build step, no dependencies.
**Live:** https://portfolio.9dimemedia.com

## Workflow — dev → approve → deploy

Nothing reaches the live site without being reviewed locally first.

```bash
./dev.sh                        # 1. start the local review server
                                # 2. look at it — desktop AND phone
                                # 3. approve
./deploy.sh "what changed"      # 4. tag previous version, push, tag new release
```

**`deploy.sh` will not push until the currently-live version carries a tag.**
If it finds the live commit untagged it names it first, so there is always a
labelled point to return to. It also refuses to run with uncommitted changes.

```bash
./rollback.sh                   # list every deployed version
./rollback.sh v2                # put v2 back live
```

Rollback creates a *new* commit restoring the old content — it never deletes
history, so you can always roll forward again.

## Released versions

| Tag | What |
|---|---|
| `v1` | First live version — clean professional light theme, navy accent |
| `v2` | Rebrand — black background, 9Dime red, logo in header |
| `v3` | Workflow scripts — dev/deploy/rollback. **Currently live** |

`git tag -n1` for the current list.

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
`70 - 9DimeCyber/9Dime Cyber Brand/`. Both brands share the same two colours:

- **`#ffffff`** white
- **`#ff0000`** red

⚠️ **White text on a red background is 4.00:1 and fails WCAG AA.** Black on red
is 5.25:1 and passes. Red buttons use black labels.

## Notes and change record

`70 - 9DimeCyber/Experimental Vibe Coding/Projects/Portfolio Site/` in the vault.
