# CLAUDE.md: Portfolio Site

Dominique Gowens' professional site, live at https://portfolio.9dimemedia.com. Static HTML,
CSS and vanilla JS: no build step, no dependencies, no backend. Built under the 9DimeCyber
**Vibe Coder Playbook** (vault: `70 - 9DimeCyber/Vibe Coder Playbook/`).

## Start every session
1. Read `docs/HANDOVER.md` (imported below), then `docs/AGENTS.md` for the working agreement
   and the session loop.
2. Pick the next unblocked task in `docs/TASKS.md`. Plan first; Dom approves before you build.

## Commands
| Command | Does | Who |
|---|---|---|
| `./dev.sh` | Local review server with the real security headers | Anyone |
| `./check-rules.sh` | House rules: no inline script/style, no package.json, ignores in place | Anyone; CI too |
| `./check-live.sh` | Live site: headers, pages 200, internal files 404, certificate | Anyone; CI daily |
| `./build-resume.sh` | `resume.html` → `assets/resume.pdf` | Anyone |
| `./deploy.sh` · `./rollback.sh` | Push to production | **Dom only** (denied to Claude) |

## Rules
- Explain in plain English; Dom is learning web development. Name alternatives when you choose.
- Done means proven: show the command output, never just say it works.
- After any correction, failed claim or invented API, log it in `docs/BUGS.md` with the root
  cause and propose a rule for `docs/CONSTRAINTS.md`.
- Update `docs/HANDOVER.md` last, at the end of every session.

@docs/CONSTRAINTS.md
@docs/HANDOVER.md
