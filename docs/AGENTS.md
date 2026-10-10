# AGENTS.md

Entry point for any developer or AI coding agent working in this repository.
**Read this before making any change.**

**Docs tier:** Starter (static site, no data, no logins). Moves to Core if a backend,
database or API is ever added.

## Before you write code

| If you are changing... | Read first |
|---|---|
| Anything at all | `docs/ARCHITECTURE.md` + `/README.md` (workflow) |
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

- **The site is LIVE. A push is a deploy.** Never `git push`. Commit locally; the owner
  reviews via `./dev.sh` on desktop and phone, approves, then runs `./deploy.sh "what changed"`.
- Never rewrite history. Rollback is `./rollback.sh <tag>`, which makes a new commit.
- Never add an inline script or inline style that the CSP in `vercel.json` would block.
  Change the policy deliberately or not at all.
- Never put a secret in this repo. There is no server, so anything here is public.

## Before you call it done

- [ ] Viewed through `./dev.sh` at 390px and 1440px
- [ ] No console errors, including CSP refusals (which log, not throw)
- [ ] No debug logging or dead code left behind
- [ ] Two-minute attacker's review of what changed, with findings reported ("none found" counts)
- [ ] `README.md` updated if the workflow or file layout changed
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
