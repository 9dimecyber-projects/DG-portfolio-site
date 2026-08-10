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
| `favicon.svg` | Tab icon |
| `assets/logo.png` | Header logo, cropped from the original |
| `assets/logo-original.png` | Source logo — 938×938, mostly transparent padding |

## Brand

Both colours come from the logo file, which contains exactly two:

- **`#ffffff`** white
- **`#ff0000`** red

⚠️ **White text on a red background is 4.00:1 and fails WCAG AA.** Black on red
is 5.25:1 and passes. Red buttons use black labels.

## Notes and change record

`70 - 9DimeCyber/Experimental Vibe Coding/Projects/Portfolio Site/` in the vault.
