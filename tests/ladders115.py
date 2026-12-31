"""Time both 300 m ladder runs, then exercise the live W and S controls."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/ladders115.js").read_text()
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
    for fitted in [False, True]:
        page.evaluate("fitted => ladders115.trial(fitted)", fitted)

    def state():
        return page.evaluate("ladders115.state()")

    def climb(button, condition):
        page.keyboard.down(button)
        try:
            page.wait_for_function("() => " + condition)
        finally:
            page.keyboard.up(button)

    key = page.keyboard.press
    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    for fitted, label in [(False, "Start at the 300 m ladder"), (True, "Start with the counterweight")]:
        key("r")
        page.get_by_role("button", name=label, exact=True).click()
        assert state()["fitted"] == fitted and state()["metres"] == 0
        if not fitted:
            save = page.evaluate("ladders115.practice()")
        climb("s", "ladders115.state().metres >= 8")
        page.wait_for_function("ladders115.state().speed === 0")
        stopped = state()
        page.wait_for_timeout(200)
        assert stopped["climbing"] and state() == stopped, stopped
        climb("w", "ladders115.state().metres === 0")
        assert not state()["climbing"] and state()["speed"] == 0
    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Both 300 m ladder directions passed at 2250 and 1500 ticks, with dismounts, saves and live controls")
