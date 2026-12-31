"""Check the .113 geology-to-music routing in the offline game."""
from pathlib import Path
import shutil
from local_build import serve_game
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/biomes113.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    serve_game(page, html)
    page.set_default_navigation_timeout(90000)
    page.goto("http://localhost/")
    page.evaluate("biomes113()")
    assert not errors, errors
    browser.close()
    print("Rolling contacts, horizontal crossings, legacy dives and direct score changes passed")
