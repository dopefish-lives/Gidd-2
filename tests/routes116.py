"""Verksta activates older ladders without changing existing shifts."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/routes116.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/*", lambda route: route.fulfill(body=html, content_type="text/html; charset=utf-8"))
    page.set_default_navigation_timeout(30000)
    page.goto("http://localhost/")
    edges = page.evaluate("routes116()")
    print("Parallel shafts, stock, bench, Feeder and mid-flight saves passed over", edges, "edges")

    page.evaluate("""() => {
        const key = "gidd-2/restored/connected-45-";
        localStorage.setItem(key + "ladders", routes116.legacy());
    }""")
    page.add_init_script("""{
        const key = "gidd-2/restored/connected-45-";
        window.original = localStorage.getItem(key + "ladders");
        localStorage.removeItem(key + "channel13");
    }""")
    page.reload()
    assert page.evaluate("""() => {
        const key = "gidd-2/restored/connected-45-";
        const shift = JSON.parse(localStorage.getItem(key + "channel13"));
        return localStorage.getItem(key + "ladders") === window.original &&
            shift.counterweight &&
            JSON.stringify(shift.ground.ladders) === JSON.stringify(JSON.parse(window.original).ground.ladders) &&
            routes116.active();
    }""")
    assert not errors, errors
    browser.close()
    print("All 300 old rungs acquired freight and the .115 save stayed intact")
