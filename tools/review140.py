"""Build the portable retrospective from the Markdown, checklist, and game assets."""
import base64
from collections import Counter
import csv
from html import escape
import io
from pathlib import Path
import re
import subprocess
from urllib.parse import urljoin
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
DOC = ROOT / "docs/GameDesign"
OUTPUT = ROOT / "dist/Gidd-2-0.0.140-Review.html"
REPO = "https://github.com/dopefish-lives/Gidd-2/blob/review/0.0.140/"
STATUSES = ("Covered", "Partial", "Mismatch", "Proposal", "Decision")
COLS = ["Review", "Evidence in restored .140", "Remaining action"]


def checklist():
    rows = list(csv.reader((DOC / "REVIEW_140.csv").read_text(encoding="utf-8-sig").splitlines()))
    with ZipFile(ROOT / "originals/Gidd-2-Design-Handoff.zip") as archive:
        source, = [name for name in archive.namelist() if name.endswith("/REBUILD_CHECKS.csv")]
        original = list(csv.reader(io.StringIO(archive.read(source).decode("utf-8-sig"))))
    assert [row[:4] for row in rows] == [row[:4] for row in original]
    assert rows[0][4:] == COLS
    assert len(rows) == 71 and len({row[0] for row in rows}) == 71
    assert all(len(row) == 7 and all(row) and row[4] in STATUSES for row in rows[1:])
    counts = Counter(row[4] for row in rows[1:])
    assert [counts[key] for key in STATUSES] == [53, 12, 1, 3, 1]
    return rows[1:]


def evidence(text):
    def link(match):
        path = match[0]
        assert (ROOT / path).is_file()
        return f'<a href="{REPO}{path}">{path}</a>'
    return re.sub(r'(?:src|tests|docs)/[\w/.-]+\.(?:mjs|js|py|md)\b', link, escape(text))


def row_markup(row):
    ref, chapter, section, goal, status, found, todo = row
    next_step = "" if todo == "—" else f'<h4>Still open</h4><p>{evidence(todo)}</p>'
    return f"""<details class="item" data-status="{status}" id="{ref}">
<summary><span class="code">{ref}</span><span class="tag">{status}</span>
<span class="topic"><b>{escape(section)}</b><small>{escape(chapter)}</small></span></summary>
<div class="data"><h4>Original check</h4><p>{escape(goal)}</p>
<h4>Evidence in .140</h4><p>{evidence(found)}</p>{next_step}</div></details>"""


def url(path, mime="image/png"):
    return f'data:{mime};base64,' + base64.b64encode(path.read_bytes()).decode()


def markdown(name):
    report = subprocess.check_output([
        "pandoc", "-f", "gfm", "-t", "html", "--no-highlight", "--wrap=none",
        DOC / name,
    ], text=True)
    report = report.replace('href="REVIEW_140.csv"', 'href="#checks"')
    report = re.sub(r'href="([^#"][^"]*)"',
                    lambda m: 'href="' + urljoin(REPO + 'docs/GameDesign/', m[1]) + '"', report)
    return report.replace('href="' + REPO + 'docs/GameDesign/CATALOG_140.md"', 'href="#catalogue"')


def markup():
    report = markdown("RETROSPECTIVE_140.md")
    lead, body = report.split('<h2 ', 1)
    lead = lead.split('</h1>', 1)[1]
    body = '<h2 ' + body
    body = body.replace('<h3 id="3--', '''<figure>
<img src="''' + url(DOC / "captures-139/Knock3.png") + '''" alt="Bosse at the listening plate in the refrigeration line.">
<figcaption>.139 · The third knock at the end of the pipe</figcaption></figure>
<h3 id="3--''')
    assert body.count("The third knock") == 1
    return lead, body


def build():
    rows = checklist()
    counts = Counter(row[4] for row in rows)
    filters = ''.join(f'<button data-status="{s}" aria-pressed="{str(s == "All").lower()}">{s} '
                      f'<b>{counts[s] or len(rows)}</b></button>' for s in ("All", *STATUSES))
    lead, body = markup()
    page = Path(__file__).with_suffix(".html").read_text()
    content = {
        "heading": url(ROOT / "src/assets/fonts/BarlowCondensed-600.woff2", "font/woff2"),
        "title": url(ROOT / "src/assets/fonts/BarlowCondensed-800italic.woff2", "font/woff2"),
        "mono": url(ROOT / "src/assets/fonts/IBMPlexMono-500.woff2", "font/woff2"),
        "still": url(DOC / "captures-140/Warning.png"),
        "lead": lead,
        "body": body,
        "catalogue": markdown("CATALOG_140.md").split("</h1>", 1)[1],
        "filters": filters,
        "rows": "\n".join(map(row_markup, rows)),
        "download": url(DOC / "REVIEW_140.csv", "text/csv"),
        "license": escape((DOC / "FONT_LICENSE.txt").read_text()),
    }
    for key, value in content.items():
        marker = "{{" + key + "}}"
        assert marker in page
        page = page.replace(marker, value)
    assert "{{" not in page
    OUTPUT.parent.mkdir(exist_ok=True)
    OUTPUT.write_text(page)
    print("Verified 70 original checks. Wrote", OUTPUT)


if __name__ == "__main__":
    build()
