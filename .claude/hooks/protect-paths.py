"""Block edits to protected files. Exit 2 = block; stderr is shown to Claude."""
import json, sys

PROTECTED = {
    "docs/CLIENT-BRIEF.md": "It's a read-only copy of the vault Client Brief. Ask Dom to change the vault note, then re-copy it.",
    "assets/resume.pdf": "Never hand-edit the PDF. Edit resume.html and run ./build-resume.sh.",
}

data = json.load(sys.stdin)
path = (data.get("tool_input") or {}).get("file_path") or (data.get("tool_input") or {}).get("notebook_path") or ""
path = path.replace("\\", "/")
for rel, why in PROTECTED.items():
    if path == rel or path.endswith("/" + rel):
        print(f"Blocked: {rel} is protected. {why}", file=sys.stderr)
        sys.exit(2)
sys.exit(0)
