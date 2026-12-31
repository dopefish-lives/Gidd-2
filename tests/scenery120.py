"""Exercise story triggers, compare frames and migrate a .119 shift."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/scenery120.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(body=html, content_type="text/html; charset=utf-8"))
    page.goto("http://localhost/")
    assert page.evaluate("scenery120()") == 6
    print("Nia, music dip, six filing routes, legacy mines, migration, suspension and pixel checks passed")
    key = "gidd-2/restored/connected-45-"
    previous = page.evaluate("scenery120.legacy()")
    page.evaluate("([key,save]) => localStorage.setItem(key+'signal',save)", [key, previous])
    page.add_init_script("localStorage.removeItem('gidd-2/restored/connected-45-broadcast')")
    page.reload()
    assert page.evaluate("key => localStorage.getItem(key+'signal')", key) == previous
    assert page.evaluate("""key => {
        const shift = JSON.parse(localStorage.getItem(key+"broadcast"));
        const earlier = JSON.parse(localStorage.getItem(key+"signal"));
        return !("faultTicks" in shift.scenery) && shift.scenery.warning === 0 && shift.scenery.collapse === 0 &&
          ["clock","network","hotbar","ground","collected","levels","credits","hp"].every(
            field => JSON.stringify(shift[field]) === JSON.stringify(earlier[field]));
    }""", key)
    assert not errors, errors
    browser.close()
    print("Timed .119 shift retained, migrated .120 shift uses only survey records")
