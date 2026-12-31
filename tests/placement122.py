"""Verify station generation and migration against complete playable mines."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/placement122.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(
        body=html, content_type="text/html; charset=utf-8"))
    page.set_default_navigation_timeout(90000)
    page.goto("http://localhost/")
    seeds = page.evaluate("placement122()")
    key = "gidd-2/restored/connected-45-"
    old = page.evaluate("""key => {
        localStorage.setItem(key+'piece', previousPiece);
        return previousPiece;
    }""", key)
    page.add_init_script("localStorage.removeItem('gidd-2/restored/connected-45-channel13')")
    page.reload()
    assert page.evaluate("key => localStorage.getItem(key+'piece')", key) == old
    assert page.evaluate("""key => {
        const shift = JSON.parse(localStorage.getItem(key+'channel13'));
        const before = JSON.parse(localStorage.getItem(key+'piece'));
        return !before.broadcast && shift.broadcast?.x === 87 &&
          !shift.broadcast.inspected && shift.scenery.collapse === 720 &&
          shift.credits === before.credits && shift.logs === before.logs;
    }""", key)
    assert not errors, errors
    browser.close()
    print("Station placement passed on", seeds, "seeds, including migration and the old lift")
