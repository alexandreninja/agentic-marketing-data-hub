"""Load the generated snapshot and independently replay the SQLite model."""
import json
import re
from pathlib import Path
import sqlite3
import sys

ROOT = Path(__file__).resolve().parents[1]


def replay(snapshot, start, end, platform=None, objective=None):
    with sqlite3.connect(":memory:") as db:
        db.row_factory = sqlite3.Row
        db.executescript((ROOT / "data/schema.sql").read_text(encoding="utf-8"))
        db.executemany("INSERT INTO campaign VALUES (?, ?, ?, ?, ?, ?, ?)", [
            (c["id"], c["initiativeId"], c["platform"], c["objectiveKey"],
             c["utm"]["source"], c["utm"]["medium"], c["utm"]["campaign"])
            for c in snapshot["campaigns"]
        ])
        db.executemany("INSERT INTO ad VALUES (?, ?)", [
            (a["id"], a["campaignId"]) for a in snapshot["ads"]
        ])
        db.executemany("INSERT INTO observation VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)", [
            tuple(f[k] for k in ("factId", "id", "adId", "date", "spend", "imp", "native", "clicks", "result"))
            for f in snapshot["facts"]
        ])
        db.executemany("INSERT INTO conversion_event VALUES (?, ?, ?, ?, ?, ?, ?)", [
            (e["factId"], e["person"], e["initiativeId"], e["campaignRef"],
             e["utm"]["source"], e["utm"]["medium"], e["utm"]["campaign"])
            for e in snapshot["conversions"]
        ])
        sql = (ROOT / "data/metrics.sql").read_text(encoding="utf-8")
        return dict(db.execute(sql, dict(start=start, end=end, platform=platform, objective=objective)).fetchone())


if __name__ == "__main__":
    params = sys.argv[1:] or ["2026-01-01", "2026-12-31"]
    source = ROOT / "dist/synthetic.json"
    if source.is_file():
        snapshot = json.loads(source.read_text(encoding="utf-8"))
    else:
        # The standalone source archive embeds the snapshot in its single-file build.
        page = (ROOT / "dist/developer/index.html").read_text(encoding="utf-8")
        payload = re.search(r'<script id="synthetic-data" type="application/json">(.*?)</script>', page, re.S)
        if not payload:
            sys.exit("Run npm run build to generate the synthetic snapshot.")
        snapshot = json.loads(payload.group(1))
    print(json.dumps(replay(snapshot, *params)))
