"""Check relative Markdown links, fragments and images; emit unique web URLs for HTTP review."""
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import json

root = Path(__file__).resolve().parents[1]
files = [*root.glob("*.md"), *root.glob("docs/**/*.md"), *root.glob("review/*.md"),
         root / "infra/README.md", root / "connectors/README.md", root / "developer/REUSE.md"]
remote = set()
errors = []
count = 0
for file in files:
    content = file.read_text(encoding="utf-8")
    for image, label, href in re.findall(r"(!?)\[([^\]]*)\]\(([^)]+)\)", content):
        if image and not label.strip():
            errors.append(f"{file.name}: missing alt text")
        parts = urlsplit(href)
        if parts.scheme:
            if parts.hostname != "127.0.0.1":
                remote.add(href)
            continue
        # REUSE becomes README at the root of the extracted archive.
        parent = root if file.name == "REUSE.md" else file.parent
        target = (parent / unquote(parts.path)).resolve() if parts.path else file
        count += 1
        if not target.is_relative_to(root) or not target.exists():
            errors.append(f"{file.name}: {href}")
        elif parts.fragment:
            titles = re.findall(r"^#+ (.*)$", target.read_text(encoding="utf-8"), re.M)
            ids = {re.sub(r"[^\w -]", "", title.lower()).replace(" ", "-") for title in titles}
            if unquote(parts.fragment) not in ids:
                errors.append(f"{file.name}: {href}")
for url in re.findall(r'href="(https://[^"]+)"', (root / "developer/portal.html").read_text(encoding="utf-8")):
    remote.add(url)
print(json.dumps({"local":count, "failures":errors, "external":sorted(remote)},ensure_ascii=False,indent=2))
raise SystemExit(bool(errors))
