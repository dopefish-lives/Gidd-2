"""A short, repeatable descent and an instant ride in either direction."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/soundcheck112.js").read_text()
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
    key = page.keyboard.press
    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    key("r")
    page.get_by_role("button", name="Start at the soundcheck ladder").click()
    assert page.evaluate("soundcheck112.state()") == [0, False, False]
    page.evaluate("soundcheck112.practice()")

    def climb(button, condition):
        page.keyboard.down(button)
        try:
            page.wait_for_function("() => " + condition)
        finally:
            page.keyboard.up(button)

    climb("s", "soundcheck112.state()[1]")
    page.wait_for_timeout(150)
    assert page.evaluate("soundcheck112.state()") == [14, True, False]
    key("e")
    page.locator("#rideHome").click()
    assert page.evaluate("soundcheck112.state()") == [0, False, True]
    key("e")
    page.get_by_role("button", name="Ride down", exact=True).click()
    page.wait_for_timeout(150)
    assert page.evaluate("soundcheck112.state()") == [14, True, False]
    # Ride down leaves the miner one column east of the ladder.
    # Move the saved shift into the .112 slot before the next page starts.
    page.add_init_script("""{
        const key = "gidd-2/restored/connected-45-";
        const saved = localStorage.getItem(key + "channel13");
        localStorage.setItem(key + "descent", saved);
        localStorage.removeItem(key + "channel13");
        window.beforeMigration = saved;
    }""")
    page.reload()
    page.locator("#hotbar").wait_for()
    page.wait_for_timeout(150)
    assert page.evaluate("soundcheck112.state()") == [14, True, False]
    assert page.evaluate("""() => {
        const key = "gidd-2/restored/connected-45-";
        return localStorage.getItem(key + "descent") === window.beforeMigration &&
            JSON.parse(localStorage.getItem(key + "channel13")).network.stops[0].name === "Soundcheck";
    }""")
    key("r")
    page.get_by_role("button", name="Start at the soundcheck ladder").click()
    climb("s", "soundcheck112.state()[1]")
    climb("w", "soundcheck112.state()[0]===0")
    assert not errors, errors
    browser.close()
    print("Soundcheck ladder, checkpoint rides and reload passed")
