#!/usr/bin/env python3
"""Turn downloaded Catholic Bible Online daily-readings pages into per-month JSON.

Usage: python3 scripts/mass-readings/extract-cbo-readings.py <dir-with-html-pages>

Keeps the facts (citations, liturgical day, color, Douay-Rheims text, chapter links) and
drops CBO's own reflection and FAQ wording: Guide Catholic writes its own.
"""
import glob, html, json, os, re, sys
from collections import defaultdict
from datetime import datetime

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), "../../src/data/massReadings")
CBO = "https://catholicbibleonline.com"


def text(s):
    s = re.sub(r"<!-- -->", "", s)
    s = re.sub(r"<[^>]+>", "", s)
    return html.unescape(s).strip()


def parse(path):
    h = open(path, encoding="utf8").read()
    m = h[h.find("<main"):h.find("</main>")]
    slug = os.path.basename(path)[:-5]
    date = datetime.strptime(slug, "%B-%d-%Y").date()
    tag = text(re.search(r'tracking-wide text-blue-700">(.*?)</p><h1', m).group(1))
    season, _, rank = tag.partition(" · ")
    title = text(re.search(r'<h1[^>]*>.*?</h1><p class="mt-2 text-xl text-gray-800">(.*?)</p>', m).group(1))
    box = re.search(r'<div class="mt-6 rounded-xl border[^"]*">(.*?)</div><nav', m).group(1)
    lit = re.search(r"Liturgical day:</span>(.*?)</p>", box)
    color = re.search(r"Color:</span>.*?</span>(.*?)</p>", box)
    saint = re.search(r'About the saint.*?href="([^"]+)">(.*?)</a>', box)
    cycle = re.search(r"Sunday cycle: (Year [ABC])", box)

    readings = []
    sec = m[m.find('aria-label="Readings"'):m.find("Citations follow")]
    for art in re.findall(r'<article id="([^"]+)"[^>]*>(.*?)</article>', sec):
        key, body = art
        label = text(re.search(r'tracking-wide text-blue-700">(.*?)</p>', body).group(1))
        citation = text(re.search(r"<h3[^>]*>(.*?)</h3>", body).group(1))
        note = re.search(r'<p class="mt-1 text-sm text-gray-500">(.*?)</p>', body)
        resp = re.search(r'<p class="mt-3 rounded-lg bg-blue-50[^"]*">.*?<em>(.*?)</em></p>', body)
        verses_html = re.search(r'<div class="mt-4"><div[^>]*>(.*?)</div></div>', body).group(1)
        segments = []
        for chunk in re.split(r'<span class="block text-center[^"]*"[^>]*>…</span>', verses_html):
            seg = [
                {"v": v, "t": text(t)}
                for v, t in re.findall(r"<p><sup[^>]*>([^<]+)</sup>(.*?)</p>", chunk)
            ]
            if seg:
                segments.append(seg)
        links = [
            {"label": text(t).replace("Read ", "").replace(" in full →", ""), "url": CBO + u}
            for u, t in re.findall(r'<a [^>]*href="(/bible/[^"]+)">(Read .*?in full →)</a>', body)
        ]
        readings.append({
            "key": key,
            "label": label,
            "citation": citation,
            **({"note": text(note.group(1))} if note else {}),
            **({"response": text(resp.group(1))} if resp else {}),
            "segments": segments,
            "chapters": links,
        })

    alternatives = []
    altblock = re.search(r"also allows these in place of the readings above:</p><ul[^>]*>(.*?)</ul>", m, re.S)
    if altblock:
        alternatives = [text(li) for li in re.findall(r"<li[^>]*>(.*?)</li>", altblock.group(1))]

    return {
        "slug": slug,
        "date": date.isoformat(),
        "season": season.title(),
        "rank": rank.title(),
        "title": title,
        "liturgicalDay": text(lit.group(1)) if lit else title,
        "color": text(color.group(1)) if color else "",
        **({"cycle": cycle.group(1)} if cycle else {}),
        **({"saint": {"name": text(saint.group(2)), "url": CBO + saint.group(1)}} if saint else {}),
        "readings": readings,
        **({"alternatives": alternatives} if alternatives else {}),
    }


days = sorted((parse(p) for p in glob.glob(os.path.join(SRC, "*.html"))), key=lambda d: d["date"])
by_month = defaultdict(list)
for d in days:
    by_month[d["date"][:7]].append(d)
for month, items in by_month.items():
    with open(os.path.join(OUT, "readings", f"{month}.json"), "w", encoding="utf8") as f:
        json.dump(items, f, ensure_ascii=False, separators=(",", ":"))

index = [
    {
        "slug": d["slug"], "date": d["date"], "title": d["title"], "season": d["season"],
        "rank": d["rank"], "color": d["color"],
        "refs": [r["citation"] for r in d["readings"]],
    }
    for d in days
]
with open(os.path.join(OUT, "index.json"), "w", encoding="utf8") as f:
    json.dump(index, f, ensure_ascii=False, separators=(",", ":"))
print(len(days), "days,", len(by_month), "months")
