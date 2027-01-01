"""Check the self-contained review without network access or personal storage."""
from pathlib import Path
import shutil
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright


def exercise(page, width):
    assert page.evaluate("document.documentElement.scrollWidth") <= width
    assert page.evaluate("document.images.length === 2 && Array.from(document.images).every(i => i.naturalWidth === 1280)")
    for href in page.locator("a").evaluate_all('links => links.map(a => a.getAttribute("href"))'):
        if href.startswith("data:"):
            continue
        if href.startswith("#"):
            assert page.evaluate("id => !!document.getElementById(id)", href[1:]), href
        elif "/blob/review/0.0.140/" in href:
            name = urlparse(href).path.split("/blob/review/0.0.140/")[1]
            assert Path(name).is_file(), name
        else:
            assert href.startswith("https://github.com/dopefish-lives/Gidd-2/tree/"), href

    page.locator('nav a[href="#catalogue"]').click()
    assert page.locator("#catalogue tbody tr:visible").count() == 69
    assert page.evaluate("document.documentElement.scrollWidth") <= width
    page.locator("#catalogue summary").click()
    for review, count in (("Covered", 53), ("Partial", 12), ("Mismatch", 1),
                          ("Proposal", 3), ("Decision", 1), ("All", 70)):
        page.locator(f'button[data-status="{review}"]').click()
        assert page.locator(".item:visible").count() == count
    field = page.get_by_role("searchbox")
    field.fill("12B-1")
    assert page.locator(".item:visible").count() == 1
    page.locator(".item:visible summary").click()
    assert "continuity.js" in page.locator(".data:visible").inner_text()
    assert page.evaluate("document.documentElement.scrollWidth") <= width
    field.fill("unmatched-search-term")
    assert page.locator(".item:visible").count() == 0
    page.locator("#clear").click()
    assert page.locator(".item:visible").count() == 70
    page.locator('button[data-status="Partial"]').click()
    field.fill("slots 1")
    assert page.locator(".item:visible").count() == 1
    with page.expect_download() as save:
        page.locator("a[download]").click()
    assert save.value.path().read_bytes() == Path("docs/GameDesign/REVIEW_140.csv").read_bytes()
    print(width, "px. Links, tables, filters, search, details, and full CSV passed.")


with sync_playwright() as pw:
    document = Path("dist/Gidd-2-0.0.140-Review.html").read_text()
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    errors = []
    for width, height in ((1280, 850), (390, 844)):
        page = browser.new_page(viewport=dict(width=width, height=height), offline=True)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.set_content(document)
        page.evaluate("document.fonts.ready")
        exercise(page, width)
        page.context.close()
    browser.close()
    assert not errors, errors
