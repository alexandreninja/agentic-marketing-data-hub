"""Audit the staged public candidate and generated distribution without logging matches."""
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
ALLOWED_BINARY = {
    "frontend/assets/AlegreyaSans-Regular.ttf",
    "frontend/assets/Figtree-Regular.ttf",
    "frontend/assets/Figtree-Bold.ttf",
    "frontend/assets/Campuni-Bold.otf",
}
ALLOWED_HOST = {
    "127.0.0.1", "localhost", "www.w3.org", "openfontlicense.org", "scripts.sil.org",
    "www.sil.org", "github.com", "docs.github.com", "alexandreninja.github.io",
}
SIGNALS = {
    "private_key": r"-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----",
    "opaque_token": r"\b(?:gh[pousr]_[A-Za-z0-9_]{20,}|github_pat_[A-Za-z0-9_]{30,}|AIza[A-Za-z0-9_-]{30,})\b",
    "private_service": r"(?:[\w-]+\.)+(?:run\.app|salesforce\.com|exacttarget\.com)",
    "local_identity_path": r"[A-Z]:[\\/]Users[\\/][^\s]+",
    "institutional_remote": r"github\.com/[^/\s]+/sebrae-rio-(?:data-hub|dashboard-frontend)",
}
FIND_URL = re.compile(r"https?://([A-Za-z0-9.-]+)")


def scan(name, content):
    text = content.decode("utf-8", errors="strict")
    results = [label for label, expression in SIGNALS.items() if re.search(expression, text, re.I)]
    if any(m.group(1) not in ALLOWED_HOST for m in FIND_URL.finditer(text)):
        results.append("undeclared_url_host")
    return [f"{name}: {label}" for label in results]


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT)


failures = []
paths = list(filter(None, git("ls-files", "-z").decode().split("\0")))
for file in paths:
    path = ROOT / file
    if path.is_symlink() or not path.is_file():
        failures.append(file + ": link_or_missing")
    elif file in ALLOWED_BINARY:
        family = "Figtree" if "Figtree" in file else "Alegreya"
        if file.endswith(".otf"):
            if sha256(path.read_bytes()).hexdigest() != "b8773cca2d43ab78db4478a85165ae364077a8c9f788e08973054afc8f742820":
                failures.append(file + ": unrecognized_font")
        elif "frontend/assets/" + family + "-OFL.txt" not in paths:
            failures.append(file + ": missing_license")
    elif re.fullmatch(r"review/screenshots/[a-z-]+\.png", file):
        if b"eXIf" in path.read_bytes() or b"iTXt" in path.read_bytes():
            failures.append(file + ": unexpected_metadata")
    elif path.suffix in {".md", ".js", ".mjs", ".css", ".html", ".sql", ".py", ".json", ".yaml", ".yml", ".txt", ".svg"} or path.name in {
        ".gitignore", ".dockerignore", ".gitattributes", "Dockerfile",
    }:
        failures.extend(scan(file, path.read_bytes()))
    else:
        failures.append(file + ": unexpected_file_type")

manifest = json.loads((DIST / "manifest.json").read_text(encoding="utf-8"))
for name, entry in manifest["artifacts"].items():
    data = (DIST / name).read_bytes()
    if len(data) != entry["bytes"] or sha256(data).hexdigest() != entry["sha256"]:
        failures.append(name + ": digest_mismatch")
    failures.extend(scan("dist/" + name, data))
    if name.endswith(".html"):
        html = data.decode()
        if re.search(r'(?:src|href)=["\']https?://', html, re.I) or "connect-src 'none'" not in html:
            failures.append(name + ": external_resource")
        embedded = re.search(r'<script id="synthetic-data" type="application/json">(.*?)</script>', html)
        dataset = json.loads((DIST / "synthetic.json").read_text(encoding="utf-8"))
        if not embedded or json.loads(embedded.group(1)) != dataset:
            failures.append(name + ": snapshot_mismatch")
        if "Demonstração de portfólio · Dados fictícios*" not in html or 'type="password"' in html:
            failures.append(name + ": demo_notice_or_access")

# Check every text version in the release lineage, including versions removed later.
history = subprocess.run(["git", "rev-list", "HEAD"], cwd=ROOT, capture_output=True)
objects = {}
for revision in history.stdout.decode().splitlines():
    for entry in filter(None, git("ls-tree", "-r", "-z", revision).decode().split("\0")):
        header, file = entry.split("\t", 1)
        mode, kind, object_id = header.split()
        if mode == "120000" or kind != "blob":
            failures.append(revision[:7] + "/" + file + ": unexpected_git_mode")
            continue
        if file not in ALLOWED_BINARY and not file.endswith(".png"):
            objects.setdefault(object_id, revision[:7] + "/" + file)
if objects:
    batch = subprocess.check_output(["git", "cat-file", "--batch"], cwd=ROOT,
                                    input=("\n".join(objects) + "\n").encode())
    cursor = 0
    for object_id, file in objects.items():
        stop = batch.index(b"\n", cursor)
        identifier, kind, size = batch[cursor:stop].split()
        assert identifier.decode() == object_id and kind == b"blob"
        size = int(size)
        content = batch[stop + 1:stop + 1 + size]
        cursor = stop + size + 2
        try:
            failures.extend(scan(file, content))
        except UnicodeDecodeError:
            failures.append(file + ": unexpected_binary")
summary = {
    "stagedPaths": len(paths),
    "historyCommits": len(history.stdout.splitlines()),
    "generatedArtifacts": manifest,
    "failures": failures,
}
print(json.dumps(summary, ensure_ascii=False, indent=2))
sys.exit(bool(failures))
