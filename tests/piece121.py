"""Check the collapse cue, alternation, loop joins and a mid-collapse .120 save."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/piece121.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True)
    page.set_default_navigation_timeout(60000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(
        body=html, content_type="text/html; charset=utf-8"))
    page.goto("http://localhost/")
    old = page.evaluate("piece121()")
    print("Worksite cue, rotation, cancellations and stereo joins passed at 44.1 and 48 kHz")
    key = "gidd-2/restored/connected-45-"
    page.evaluate("([key,old]) => localStorage.setItem(key+'surface',old)", [key, old])
    page.add_init_script("localStorage.removeItem('gidd-2/restored/connected-45-channel13')")
    page.clock.install()
    page.clock.pause_at(page.evaluate("new Date(Date.now() + 1000).toISOString()"))
    page.reload()
    assert page.evaluate("key => localStorage.getItem(key+'surface')", key) == old
    assert page.evaluate("""key => {
        const shift = JSON.parse(localStorage.getItem(key+'channel13'));
        const previous = JSON.parse(localStorage.getItem(key+'surface'));
        return shift.scenery.collapse === 217 && shift.logs === 2 && shift.credits === 45 &&
          ['clock', 'scenery', 'career', 'network', 'ground', 'hotbar', 'collected', 'levels'].every(
            field => JSON.stringify(shift[field]) === JSON.stringify(previous[field]));
    }""", key)
    assert not errors, errors
    browser.close()
    print(".120-format shift preserved at tick 217 with both records filed")
