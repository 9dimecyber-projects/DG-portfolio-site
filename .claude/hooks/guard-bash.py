"""Block pushes, deploys and package installs, even inside compound commands.
Exit 2 = block; stderr is shown to Claude."""
import json, re, sys

RULES = [
    (r"\bgit\b[^;&|\n]*\spush\b", "git push is a deploy here (Vercel builds on every push to main). Commit locally; Dom runs ./deploy.sh."),
    (r"(^|[\s;&|/])(deploy|rollback)\.sh\b", "deploy.sh and rollback.sh push to production. Only Dom runs them."),
    (r"\b(npm|pnpm|yarn|bun)\s+(install|i|add|ci|init|create)\b", "No dependencies and no package.json (docs/CONSTRAINTS.md). Ask Dom first; record approval in docs/DEPENDENCIES.md."),
    (r"\b(pip3?|python3?\s+-m\s+pip)\s+install\b", "No dependencies (docs/CONSTRAINTS.md). Ask Dom first."),
    (r"\b(brew|gem|cargo)\s+(install|add)\b", "Installing tools needs Dom's yes (docs/CONSTRAINTS.md)."),
]

cmd = (json.load(sys.stdin).get("tool_input") or {}).get("command") or ""
for pattern, why in RULES:
    if re.search(pattern, cmd):
        print(f"Blocked: {why}", file=sys.stderr)
        sys.exit(2)
sys.exit(0)
