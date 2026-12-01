#!/usr/bin/env python3
"""Fetch public-domain paintings with dates from the Harvard Art Museums API.

Run on your own computer, from the repository root:
    HARVARD_API_KEY=your_key python3 tools/fetch_harvard.py

Writes web/data/works.json and web/images/<id>.jpg. Keep your key out of the repository.
Check each record's copyright line before publishing the images.
"""
import json
import os
import pathlib
import sys
import time
import urllib.parse
import urllib.request

KEY = os.environ.get("HARVARD_API_KEY")
if not KEY:
    sys.exit("Set HARVARD_API_KEY first.")

ROOT = pathlib.Path(__file__).resolve().parent.parent / "web"
FIELDS = "id,title,dated,datebegin,technique,culture,dimensions,primaryimageurl,copyright"
UA = {"User-Agent": "cs85-evidence-of-time/0.1"}
PER_BUCKET = 2          # works per century band
MAX_WORKS = 12
BUCKETS = [(1250, 1399), (1400, 1499), (1500, 1599), (1600, 1700)]


def api(params):
    url = "https://api.harvardartmuseums.org/object?" + urllib.parse.urlencode(dict(params, apikey=KEY))
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return json.load(r)


def candidates():
    out = []
    for page in range(1, 11):
        recs = api({"classification": "Paintings", "hasimage": 1, "size": 100,
                    "page": page, "fields": FIELDS}).get("records", [])
        if not recs:
            break
        out.extend(recs)
        time.sleep(0.5)
    return out


def public(rec):
    c = (rec.get("copyright") or "").lower()
    return c == "" or "public" in c   # empty or public-domain wording; check the line yourself


def main():
    (ROOT / "images").mkdir(parents=True, exist_ok=True)
    (ROOT / "data").mkdir(parents=True, exist_ok=True)
    recs = [r for r in candidates()
            if r.get("primaryimageurl") and isinstance(r.get("datebegin"), int) and public(r)]
    chosen = []
    for lo, hi in BUCKETS:
        chosen.extend([r for r in recs if lo <= r["datebegin"] <= hi][:PER_BUCKET])
    chosen = chosen[:MAX_WORKS]

    works = []
    for r in chosen:
        name = f"{r['id']}.jpg"
        with urllib.request.urlopen(urllib.request.Request(r["primaryimageurl"], headers=UA), timeout=60) as resp:
            if not resp.headers.get_content_type().startswith("image/"):
                continue
            (ROOT / "images" / name).write_bytes(resp.read())
        works.append({
            "id": str(r["id"]), "title": r.get("title") or "Untitled", "dated": r.get("dated"),
            "datebegin": r["datebegin"], "technique": r.get("technique"), "culture": r.get("culture"),
            "dimensions": r.get("dimensions"), "image": f"images/{name}", "copyright": r.get("copyright"),
        })
    (ROOT / "data" / "works.json").write_text(json.dumps(works, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {len(works)} works to {ROOT / 'data' / 'works.json'}")


if __name__ == "__main__":
    main()
