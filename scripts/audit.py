"""Audit the staged public candidate and generated distribution without logging matches."""
from hashlib import sha256
from html.parser import HTMLParser
from io import BytesIO
import json
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import urlsplit
from zipfile import ZipFile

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
    "ui.shadcn.com", "registry.npmjs.org", "tailwindcss.com", "www.linkedin.com",
}
SIGNALS = {
    "private_key": r"-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----",
    "opaque_token": r"\b(?:gh[pousr]_[A-Za-z0-9_]{20,}|github_pat_[A-Za-z0-9_]{30,}|AIza[A-Za-z0-9_-]{30,})\b",
    "private_service": r"(?:[\w-]+\.)+(?:run\.app|salesforce\.com|exacttarget\.com)",
    "local_identity_path": r"[A-Z]:[\\/]Users[\\/][^\s]+",
    "institutional_remote": r"github\.com/[^/\s]+/sebrae-rio-(?:data-hub|dashboard-frontend)",
}
FIND_URL = re.compile(r"https?://([A-Za-z0-9.-]+)")


def scan(name, content, hosts=True):
    text = content.decode("utf-8", errors="strict")
    results = [label for label, expression in SIGNALS.items() if re.search(expression, text, re.I)]
    if name.endswith("/package-lock.json") or name == "package-lock.json":
        # Funding and homepage links are metadata. Installable tarballs must use the npm registry.
        for package in json.loads(text)["packages"].values():
            if "resolved" in package:
                url = urlsplit(package["resolved"])
                if url.scheme != "https" or url.netloc != "registry.npmjs.org":
                    results.append("unexpected_package_origin")
    elif hosts and any(m.group(1) not in ALLOWED_HOST for m in FIND_URL.finditer(text)):
        results.append("undeclared_url_host")
    return [f"{name}: {label}" for label in results]


class Assets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.remote = []

    def handle_starttag(self, tag, attrs):
        if tag == "iframe" and dict(attrs).get("src") in {"./agentic-marketing-data-hub.html", "./dashboard.en.html"} and not dict(attrs).get("srcdoc"):
            return
        if tag == "link":
            link = dict(attrs)
            if link.get("rel") in {"canonical", "alternate"} and link.get("href") in {
                "https://alexandreninja.github.io/agentic-marketing-data-hub/",
                "https://alexandreninja.github.io/agentic-marketing-data-hub/developer/",
                "https://alexandreninja.github.io/agentic-marketing-data-hub/developer/?lang=en",
                "https://alexandreninja.github.io/agentic-marketing-data-hub/index.en.html",
                "https://alexandreninja.github.io/agentic-marketing-data-hub/case.html",
                "https://alexandreninja.github.io/agentic-marketing-data-hub/case.en.html",
            }:
                return
            if link.get("rel") == "apple-touch-icon" and link.get("href") in {
                "./apple-touch-icon.png", "../apple-touch-icon.png"
            }:
                return
        for key, value in attrs:
            if value and (key in {"src","srcset","poster"} or tag == "link" and key == "href"):
                if not value.startswith("data:"):
                    self.remote.append(tag + ":" + key)


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT)


failures = []
paths = list(filter(None, git("ls-files", "-z").decode().split("\0")))
for file in paths:
    path = ROOT / file
    if path.is_symlink() or not path.is_file():
        failures.append(file + ": link_or_missing")
    elif file == "review/timeline.webm":
        expected = json.loads((ROOT / "review/timeline-capture.json").read_text(encoding="utf-8"))["video"]
        data = path.read_bytes()
        if not data.startswith(bytes.fromhex("1a45dfa3")) or sha256(data).hexdigest() != expected["sha256"]:
            failures.append(file + ": unexpected_recording")
    elif file == "portal/perfil-2026.png.webp":
        if sha256(path.read_bytes()).hexdigest() != "2c74e58dafa06be8aecea2bd4a9183c748eac7da8b6233272366f47c929abc4a":
            failures.append(file + ": portrait_changed")
    elif file in ALLOWED_BINARY:
        family = "Figtree" if "Figtree" in file else "Alegreya"
        if file.endswith(".otf"):
            if sha256(path.read_bytes()).hexdigest() != "b8773cca2d43ab78db4478a85165ae364077a8c9f788e08973054afc8f742820":
                failures.append(file + ": unrecognized_font")
        elif "frontend/assets/" + family + "-OFL.txt" not in paths:
            failures.append(file + ": missing_license")
    elif re.fullmatch(r"docs/visual/tour[.](pt|en)[.]gif", file):
        data = path.read_bytes()
        info = json.loads((ROOT / "docs/visual/tour.json").read_text(encoding="utf-8"))[path.name]
        if not data.startswith(b"GIF89a") or data[-1:] != b";" or sha256(data).hexdigest() != info["sha256"]:
            failures.append(file + ": invalid_animation")
    elif re.fullmatch(r"review/screenshots/((before|previous)/)?[a-z-]+\.png|docs/visual/([a-z-]+\.(pt|en)|icon-(16|32|48|180|192|512))\.png", file):
        if not path.read_bytes().startswith(b"\x89PNG\r\n\x1a\n"):
            failures.append(file + ": invalid_png")
        if b"eXIf" in path.read_bytes() or b"iTXt" in path.read_bytes():
            failures.append(file + ": unexpected_metadata")
    elif path.suffix in {".md", ".js", ".mjs", ".jsx", ".ts", ".tsx", ".css", ".html", ".sql", ".py", ".json", ".yaml", ".yml", ".txt", ".svg"} or path.name in {
        ".gitignore", ".dockerignore", ".gitattributes", "Dockerfile",
    }:
        failures.extend(scan(file, path.read_bytes()))
    else:
        failures.append(file + ": unexpected_file_type")

manifest = json.loads((DIST / "manifest.json").read_text(encoding="utf-8"))
dataset = json.loads((DIST / "synthetic.json").read_text(encoding="utf-8"))
institutional = re.compile(r"sebrae|campuni|figtree|alegreyasans|cloudpages", re.I)
forbidden_files = re.compile(r"^(frontend|review)/|portfolio\.html|\.(otf|ttf|woff2|jpe?g|webp|webm|png|zip)$", re.I)
declared = set(manifest["artifacts"]) | {"manifest.json", ".nojekyll"}
for path in DIST.rglob("*"):
    if path.is_file() and path.relative_to(DIST).as_posix() not in declared:
        failures.append("unlisted_distribution_file")
for name, entry in manifest["artifacts"].items():
    data = (DIST / name).read_bytes()
    if len(data) != entry["bytes"] or sha256(data).hexdigest() != entry["sha256"]:
        failures.append(name + ": digest_mismatch")
    if name.endswith(".png"):
        if not data.startswith(b"\x89PNG\r\n\x1a\n") or b"eXIf" in data or b"iTXt" in data:
            failures.append(name + ": invalid_png_or_metadata")
        continue
    if name.endswith(".zip"):
        with ZipFile(BytesIO(data)) as archive:
            for path in archive.namelist():
                if forbidden_files.search(path) or ".." in path.split("/") or path.startswith("/"):
                    failures.append(path + ": unexpected_archive_path")
                    continue
                content = archive.read(path)
                failures.extend(scan("zip/" + path, content, hosts=path != "THIRD-PARTY.txt"))
                if institutional.search(content.decode("utf-8")):
                    failures.append(path + ": institutional_marker_in_source_zip")
        continue
    runtime = name in {"developer/index.html", "databuilder.html", "hub.en.html", "DEVELOPER-NOTICES.txt"}
    failures.extend(scan("dist/" + name, data, hosts=not runtime))
    if runtime and institutional.search(data.decode("utf-8")):
        failures.append(name + ": institutional_marker_in_developer_artifact")
    if name.endswith(".html"):
        html = data.decode()
        assets = Assets()
        assets.feed(html)
        if assets.remote or "connect-src 'none'" not in html:
            failures.append(name + ": external_resource")
        if name in {"case.html","case.en.html"}:
            target = "./dashboard.en.html" if name == "case.en.html" else "./agentic-marketing-data-hub.html"
            if f'src="{target}"' not in html or "frame-src 'self'" not in html:
                failures.append(name + ": invalid_frame")
            continue
        if name not in {"index.html","index.en.html"}:
            embedded = re.search(r'<script id="synthetic-data" type="application/json">(.*?)</script>', html)
            if not embedded or json.loads(embedded.group(1)) != dataset:
                failures.append(name + ": snapshot_mismatch")
        if not runtime and name not in {"index.html","index.en.html"}:
            if "Não oficial e não comercial" not in html or "Demonstração de portfólio · Dados fictícios*" not in html or 'type="password"' in html:
                failures.append(name + ": demo_notice_or_access")

if sha256((DIST / "synthetic.json").read_bytes()).hexdigest() != "76c1a60a4bdea865ad523e33163d6e738d25d30fa3e3900bc691427e4b7e83a9":
    failures.append("synthetic.json: approved_snapshot_changed")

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
        if file in {"portal/perfil-2026.png.webp", "review/timeline.webm"}:
            if object_id != git("hash-object", file).decode().strip():
                failures.append(file + ": unexpected_historical_asset")
            continue
        if file not in ALLOWED_BINARY and not file.endswith(".png") and not re.fullmatch(r"docs/visual/tour[.](pt|en)[.]gif", file):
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
