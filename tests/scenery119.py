"""Simulate the complete signal clock, compare frames and migrate a .118 shift."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/scenery119.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(body=html, content_type="text/html; charset=utf-8"))
    page.goto("http://localhost/")
    assert page.evaluate("scenery119()")
    print("Both thresholds, accumulated exposure, suspension, save validation and pixel checks passed")
    key = "gidd-2/restored/connected-45-"
    previous = page.evaluate("scenery119.legacy()")
    page.evaluate("([key,save]) => localStorage.setItem(key+'reclaim',save)", [key, previous])
    page.add_init_script("localStorage.removeItem('gidd-2/restored/connected-45-signal')")
    page.reload()
    assert page.evaluate("key => localStorage.getItem(key+'reclaim')", key) == previous
    assert page.evaluate("""key => {
        const shift = JSON.parse(localStorage.getItem(key+"signal"));
        const earlier = JSON.parse(localStorage.getItem(key+"reclaim"));
        return shift.scenery.faultTicks === 0 && shift.scenery.collapse === 0 &&
          ["clock","network","hotbar","ground","collected","levels","credits","hp"].every(
            field => JSON.stringify(shift[field]) === JSON.stringify(earlier[field]));
    }""", key)
    assert not errors, errors
    browser.close()
    print("A shift older than 50 minutes migrated from .118 without assuming prior exposure")
