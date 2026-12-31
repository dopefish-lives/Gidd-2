"""Check the full placement matrix and the previous shift slot in offline Chromium."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/runs117.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(body=html, content_type="text/html; charset=utf-8"))
    page.set_default_navigation_timeout(30000)
    page.goto("http://localhost/")
    count = page.evaluate("runs117()")
    print(count, "tools passed geometry, click, cost, revalidation, placement and reload checks")
    page.evaluate("""() => {
        const key = "gidd-2/restored/connected-45-";
        localStorage.setItem(key + "freight", runs117.legacy());
    }""")
    page.add_init_script("""{
        const key = "gidd-2/restored/connected-45-";
        window.original = localStorage.getItem(key + "freight");
        localStorage.removeItem(key + "channel13");
    }""")
    page.reload()
    assert page.evaluate("""() => {
        const key = "gidd-2/restored/connected-45-";
        const shift = JSON.parse(localStorage.getItem(key + "channel13"));
        const earlier = JSON.parse(window.original);
        return localStorage.getItem(key + "freight") === window.original &&
            shift.tool === "ladder" &&
            ["ground", "network", "hotbar", "collected", "levels", "credits", "hp"].every(
              field => JSON.stringify(shift[field]) === JSON.stringify(earlier[field]));
    }""")
    assert not errors, errors
    browser.close()
    print("The freight shift migrated and the .116 slot stayed intact")
