"""Check the receiver recording, distance mix and live Web Audio controls."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/bird122.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    page.set_default_timeout(12000)
    page.set_default_navigation_timeout(90000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(
        body=html, content_type="text/html; charset=utf-8"))
    page.goto("http://localhost/")
    key = page.keyboard.press

    def wait(condition, value=None):
        return page.wait_for_function(
            "value => { const s = bird122.state(); return (" + condition + ") && s }",
            arg=value,
        ).json_value()

    def frozen():
        before = wait("!s.playing")
        after = wait("s.now > value", before["now"] + 0.2)
        assert not after["playing"] and before["offset"] == after["offset"], (before, after)
        return before["offset"]

    def resumed(offset):
        state = wait("s.playing")
        assert state["start"]["offset"] == offset, state
        return state

    page.evaluate("bird122.render()")
    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    key("r")
    page.get_by_role("button", name="Start at the broadcast station", exact=True).click()
    # The junction lies west of the station. A real call should be pointing east.
    initial = wait("s.playing && s.music && s.pan > .6 && s.gain > 0")
    assert initial["start"]["offset"] == 0, initial
    key("p")
    offset = frozen()
    page.locator("#musicVolume").press("Home")
    page.locator("#quietMusic").uncheck()
    page.locator("#resume").click()
    assert not resumed(offset)["music"]
    steady = wait("s.playing && !s.speaking && !s.warning && s.now - s.start.time > .5")
    level = steady["gain"]
    assert level > 0, steady

    # Quiet music is disabled and the music itself is silent. Voices and
    # warning tones still take priority over the independent station loop.
    for action, flag in [("speak", "speaking"), ("warn", "warning")]:
        page.evaluate("bird122." + action + "()")
        wait("s." + flag + " && Math.abs(s.gain / value - .25) < .01", level)
        normal = wait("!s." + flag + " && Math.abs(s.gain / value - 1) < .01", level)
        assert normal["start"] == steady["start"], normal

    key("m")
    offset = frozen()
    key("m")
    resumed(offset)
    key("Tab")
    page.locator("#counter").wait_for()
    page.evaluate("bird122.hide(true)")
    offset = frozen()
    page.evaluate("bird122.hide(false)")
    resumed(offset)
    key("Escape")
    key("r")
    page.get_by_role("button", name="Start at the soundcheck ladder", exact=True).click()
    assert frozen() == 0
    assert not errors, errors
    browser.close()
    print("Station tape, bearing, muffling, ducking, salvage and mixer controls passed")
