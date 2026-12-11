# AGENTS.md

Entry point for any developer or AI coding agent working in this repository.
**Read this before making any change.**

**Docs:** Starter tier of the vault Docs Contract, plus the Vibe Coder Playbook files with no
equivalent (option A, 2026-12-11; see `DECISIONS.md`). Moves to Core if a backend, database or
API is ever added.

## Before you write code

| If you are changing... | Read first |
|---|---|
| Anything at all | `docs/HANDOVER.md` (where things stand) + `docs/CONSTRAINTS.md` + `docs/ARCHITECTURE.md` |
| What to build next | `docs/TASKS.md` |
| Anything brand, scope or audience | `docs/CLIENT-BRIEF.md` (**read-only**) |
| Why something is the way it is | `docs/DECISIONS.md` |
| Deploy, rollback, incidents | `docs/RUNBOOK.md` |
| Adding a package, font or service | `docs/DEPENDENCIES.md` (default answer: no) |
| Copy, sections, features, scope | `docs/PRD.md` + `/PRODUCT.md` |
| UI, layout, styling | `/DESIGN.md` + `docs/DESIGN_SYSTEM.md` |
| Headers, CSP, anything external | `docs/ARCHITECTURE.md` §3 + `vercel.json` |


## Project

Dominique Gowens' personal portfolio site: a **static site** (HTML, CSS, vanilla JS, no build
step, no dependencies), live at https://portfolio.9dimemedia.com and deployed by Vercel on
every push to `main`. There's no backend and no database, so there's nothing stored at rest.
Vault notes: `70 - 9DimeCyber/Experimental Vibe Coding/Projects/Portfolio Site/`.

## Working agreement

1. **Context → plan → code.** For anything beyond a trivial fix, state the approach and get
   agreement first.
2. **Smallest correct change.** No drive-by redesigns. **No dependencies and no build step**
   unless the owner explicitly agrees. Their absence is a feature.
3. **Say what, why, and what could go wrong — before each meaningful step.** Afterwards, say
   what was actually done and anything the owner must do themselves.
4. **Honest over confident.** Never claim something works that wasn't run and looked at.
   Never hide an error, a skipped step, or a shortcut.
5. **Bring a fix with every problem**, plus alternatives where there are real tradeoffs.
6. **Don't silently expand scope.** Suggest the improvement, then ask before building it.
7. **Explain your choices** and name the alternatives. The owner is learning, so define
   jargon the first time it appears.

## Hard rules

They live in `docs/CONSTRAINTS.md` (loaded every session by the root `CLAUDE.md`). The short
version: **never push or deploy** (Dom runs `./deploy.sh`), never edit `docs/CLIENT-BRIEF.md`,
no dependencies, no inline script or style, no secrets, and every repo-only file goes in
`.vercelignore`.

## Session loop (Vibe Coder Playbook, Phase 8)

1. **Start:** read `docs/HANDOVER.md`, pick the next unblocked task in `docs/TASKS.md`.
2. **Plan:** say the approach, the files you'll touch and how you'll prove it works. Dom approves.
3. **Build one slice:** one task, end to end. No rewrites of working code outside the plan.
4. **Prove it:** show the actual output (check scripts, dev server, screenshots). A claim
   without output is not done.
5. **Commit:** one commit per working slice, conventional-commit message.
6. **Record:** `DECISIONS.md` for choices, `BUGS.md` if anything broke (with root cause and a
   proposed rule), `MENTAL-MODEL.md` if the system changed, and `HANDOVER.md` last.

## Before you call it done

- [ ] Viewed through `./dev.sh` at 390px and 1440px
- [ ] No console errors, including CSP refusals (which log, not throw)
- [ ] No debug logging or dead code left behind
- [ ] Two-minute attacker's review of what changed, with findings reported ("none found" counts)
- [ ] `./check-rules.sh` passes
- [ ] `README.md` / `RUNBOOK.md` updated if the workflow or file layout changed
- [ ] Any doc the change made untrue updated in the same commit (vault Docs Contract table)
- [ ] The diff contains only intended changes

## Progress reporting

End each build session with:

```
📊 STATUS
Project: Portfolio Site
Overall completion: <X>%  (confidence: high / medium / low)
Current phase: <phase> — <Y>% of this phase done
Just completed: <1–2 lines>
Next step: <1–2 lines>
Blockers / needs from the owner: <list, or "none">
Risks noticed: <list, or "none">
```

On other substantive replies, one line: `📊 <X>% · <phase> · next: <step>`.
