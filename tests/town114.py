"""Hear both early regions through the ladder, checkpoint and town lift."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

pools = {"meadow": {"meadow", "orchard", "jetty"}, "shale": {"shale", "shale2", "shale3"}}
version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/rotation114.js").read_text() + "\n" + Path("tests/town114.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/*", lambda route: route.fulfill(body=html, content_type="text/html; charset=utf-8"))
    page.set_default_timeout(15000)
    page.set_default_navigation_timeout(30000)
    page.goto("http://localhost/")
    page.evaluate("rotation114()")
    key = page.keyboard.press
    history = {region: [] for region in pools}
    audio = {}

    def state():
        return page.evaluate("town114.state()")

    def listen(region):
        page.wait_for_function(
            "region => {const s=town114.state(); return s.playing && s.region===region}",
            arg=region,
        )
        current = state()
        track = current["track"]
        assert track in pools[region], current
        samples = page.evaluate("town114.checkLoop()")
        if track in audio:
            assert audio[track] == samples, track
        else:
            assert samples not in audio.values(), track
            audio[track] = samples
        return current

    def visit(region):
        current = listen(region)
        # Compare visits to the same region, even after several other cues.
        recent = history[region]
        assert not recent or current["track"] != recent[-1], (history, current)
        recent.append(current["track"])
        return current

    def interrupt(button):
        before = state()
        key(button)
        frozen = state()
        assert frozen["muted" if button == "m" else "paused"], frozen
        assert not frozen["playing"] and frozen["sources"] == 0, frozen
        page.wait_for_timeout(250)
        assert state()["seconds"] == frozen["seconds"]
        key(button)
        resumed = listen(before["region"])
        assert resumed["track"] == before["track"], (before, resumed)
        assert (resumed["seconds"] - frozen["seconds"]) % 120 < 1

    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    key("r")
    page.get_by_role("button", name="Start at the soundcheck ladder").click()
    visit("meadow")
    save = page.evaluate("town114.practice()")
    page.keyboard.down("s")
    try:
        page.wait_for_function("() => town114.state().checkpoint")
    finally:
        page.keyboard.up("s")

    # Four underground visits yield three chances to repeat a Topsoil track.
    for trip in range(4):
        if trip:
            key("e")
            page.get_by_role("button", name="Ride down", exact=True).click()
        assert visit("shale")["checkpoint"]
        if trip == 1:
            interrupt("m")
        key("e")
        page.locator("#rideHome").click()
        assert visit("meadow")["town"]
        if trip == 2:
            interrupt("p")

    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Early music selections, stereo buffers, mute and pause passed", history)
