#!/usr/bin/env bash
# House rules that markdown alone can't enforce (docs/CONSTRAINTS.md). Runs locally and in CI.
# Exit 0 = all pass. Never served (.vercelignore: *.sh).
set -uo pipefail
cd "$(dirname "$0")"
exec python3 -I - <<'PY'
import fnmatch, re, subprocess, sys

fails = []
files = subprocess.run(["git", "ls-files"], capture_output=True, text=True, check=True).stdout.split()

# 1. No dependencies or build step
for f in files:
    if f.split("/")[-1] in ("package.json", "package-lock.json", "yarn.lock", "pnpm-lock.yaml") or f.startswith("node_modules/"):
        fails.append(f"dependency file tracked: {f} (no dependencies, see docs/DEPENDENCIES.md)")

# 2. Only site files may be served: everything else must be matched by .vercelignore
patterns = [l.strip() for l in open(".vercelignore") if l.strip() and not l.startswith("#")]
def ignored(path):
    parts = path.split("/")
    for p in patterns:
        if p.endswith("/"):
            if p.rstrip("/") in parts[:-1] or path.startswith(p):
                return True
        elif "/" in p:
            if fnmatch.fnmatch(path, p):
                return True
        elif any(fnmatch.fnmatch(x, p) for x in parts):
            return True
    return False
SITE = re.compile(r"^([^/]+\.(html|css|js)|favicon\.svg|assets/.+)$")
VERCEL_HIDES = {"vercel.json", ".gitignore", ".vercelignore"}  # Vercel never serves these
for f in files:
    if f in VERCEL_HIDES or ignored(f):
        continue
    if not SITE.match(f):
        fails.append(f"would be publicly served: {f} (add it to .vercelignore, or it's a site file?)")

# 3. CSP: no inline script or style in served HTML
for f in files:
    if not f.endswith(".html") or ignored(f):
        continue
    html = open(f, encoding="utf-8").read()
    for m in re.finditer(r"<script\b([^>]*)>", html, re.I):
        if "src=" not in m.group(1):
            fails.append(f"{f}: inline <script> (CSP blocks it)")
    if re.search(r"<style\b", html, re.I):
        fails.append(f"{f}: inline <style> block (CSP blocks it)")
    if re.search(r"\sstyle\s*=", html, re.I):
        fails.append(f"{f}: style= attribute (CSP blocks it)")

# 4. The client brief is the read-only copy, with its marker intact
if "docs/CLIENT-BRIEF.md" in files and "READ-ONLY for AI agents" not in open("docs/CLIENT-BRIEF.md", encoding="utf-8").read():
    fails.append("docs/CLIENT-BRIEF.md lost its read-only header (was it edited in the repo?)")

if fails:
    print(f"✗ {len(fails)} rule failure(s):")
    for x in fails:
        print("  -", x)
    sys.exit(1)
print(f"✓ house rules pass ({len(files)} tracked files checked)")
PY
