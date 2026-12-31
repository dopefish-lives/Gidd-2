"""Compare the ladder with platforms and install the original Verksta fitting."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/fitting115.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/*", lambda route: route.fulfill(body=html, content_type="text/html; charset=utf-8"))
    page.set_default_timeout(12000)
    page.set_default_navigation_timeout(30000)
    page.goto("http://localhost/")
    platforms = page.evaluate("fitting115.platforms()")
    assert platforms == {"jumps": 75, "ticks": 5100}, platforms
    print("300 m on platforms", platforms)
    key = page.keyboard.press

    def stats(speed):
        key("p")
        page.locator("#showStatistics").click()
        row = page.locator("#statistics dt").filter(has_text="Climbing speed")
        assert row.evaluate("dt => dt.nextElementSibling.textContent") == f"{speed} blocks/s"
        page.locator("#statistics button").click()
        page.locator("#resume").click()

    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    key("r")
    page.get_by_role("button", name="Start at the 300 m ladder", exact=True).click()
    assert page.evaluate("fitting115.state()") == [False, 3, 2, True]
    stats(16)
    key("e")
    recipe = page.locator(".benchGrid button").filter(has_text="Ladder counterweight")
    recipe.click()
    assert page.locator(".upgradeDelta").text_content() == "Ladder speed 16 → 24 blocks/s"
    for name, cells in [("Scrap", [0, 2]), ("Paver", [1, 5, 9])]:
        piece = page.locator(f'.benchSources [data-item="{name}"]').first
        piece.click()
        for cell in cells:
            page.locator(f'.pattern [data-cell="{cell}"]').click(button="right")
    page.get_by_text("Craft & install", exact=True).click()
    page.get_by_text("Ladder counterweight installed", exact=True).wait_for()
    assert recipe.count() == 0
    assert "Ladder counterweight" in page.locator("#counter details").text_content()
    key("Escape")
    assert page.evaluate("fitting115.state()") == [True, 0, 0, False]
    assert page.evaluate("fitting115.duplicate()")
    stats(24)

    # .114 already saved installed counterweights. Keep the old shift intact.
    page.add_init_script("""{
        const key = "gidd-2/restored/connected-45-";
        window.oldTown = localStorage.getItem(key + "channel13");
        localStorage.setItem(key + "town", window.oldTown);
        localStorage.removeItem(key + "channel13");
    }""")
    page.reload()
    page.locator("#hotbar").wait_for()
    assert page.evaluate("""() => {
        const key = "gidd-2/restored/connected-45-";
        return localStorage.getItem(key + "town") === window.oldTown &&
            JSON.parse(localStorage.getItem(key + "channel13")).counterweight;
    }""")
    assert page.evaluate("fitting115.state()") == [True, 0, 0, False]
    stats(24)
    assert not errors, errors
    browser.close()
    print("Verksta installation, material costs, statistics and .114 slot migration passed")
