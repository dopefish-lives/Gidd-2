"""Verify both early landing effects on the saved approach and after a skip."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/landing121.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(
        body=html, content_type="text/html; charset=utf-8"))
    page.goto("http://localhost/")
    patches = page.evaluate("landing121()")
    assert len(patches["bo"]) == len(patches["bea"]) == 3
    assert not errors, errors
    browser.close()
    print("Bo and Bea landing, skips, reloads and reduced motion passed at three aspect ratios")
