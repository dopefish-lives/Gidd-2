"""Follow the live score from the lake to the mill, down the shaft and back."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/worksite121.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    page.set_default_navigation_timeout(90000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(body=html, content_type="text/html; charset=utf-8"))
    page.goto("http://localhost/")
    key = page.keyboard.press

    def state():
        return page.evaluate("worksite121.state()")

    def wait(condition, value=None):
        return page.wait_for_function(
            "value => { const s = worksite121.state(); return (" + condition + ") && s }",
            arg=value,
        ).json_value()

    def start(label):
        key("r")
        page.get_by_role("button", name=label, exact=True).click()
        return wait('s.source && s.region === "meadow" && s.seconds > 0.25')

    def file_surveys():
        page.keyboard.down("d")
        try:
            wait("s.logs === 2")
        finally:
            page.keyboard.up("d")

    def same_phase(actual, expected):
        assert abs((actual - expected + 60) % 120 - 60) < 1 / 48000, (actual, expected)

    def interrupt(button):
        before = state()
        key(button)
        frozen = state()
        assert frozen["paused" if button == "p" else "muted"], frozen
        assert frozen["source"] is None and not frozen["sources"], frozen
        elapsed = wait("s.now > value", frozen["now"] + 0.2)
        assert elapsed["seconds"] == frozen["seconds"], (frozen, elapsed)
        key(button)
        resumed = wait("s.source")
        assert resumed["track"] == before["track"] and resumed["sources"] == 1, resumed
        same_phase(resumed["source"]["offset"], frozen["seconds"])

    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()

    # Filing both records starts the warning. Keep the very same meadow
    # source through the warning, then play the queued collapse once.
    early = start("Start at both surveys")
    assert early["logs"] == 0 and early["kind"] == "lake", early
    file_surveys()
    warning = wait('s.kind === "warning" && s.warning >= 240')
    assert not warning["collapse"] and warning["region"] == "meadow", warning
    assert warning["source"] == early["source"], (early, warning)
    queued = wait('s.source && s.region === "worksite"')
    assert queued["track"] == "piece" and queued["warning"] == 360, queued
    assert queued["source"]["offset"] == 0 and 0 < queued["source"]["collapse"] < 720, queued

    # Let the lake music play past its first bar. The collapse must start
    # Piece Rate from zero, even though a normal crossing would join in phase.
    fault = start("Start at the signal fault")
    assert fault["logs"] == 1 and fault["warning"] == 360, fault
    lake = wait("s.seconds > 3.2")
    file_surveys()
    first = wait("s.collapse > 0")
    # An outstanding decode is allowed, but never a new residence delay.
    assert first["track"] == "piece" or first["due"] == "piece", first
    piece = wait('s.source && s.region === "worksite" && s.seconds > 0.4')
    assert piece["track"] == "piece" and piece["kind"] == "collapse", piece
    assert piece["source"]["id"] != lake["source"]["id"], piece
    assert piece["source"]["offset"] == 0 and 0 < piece["source"]["collapse"] < 720, piece
    same_phase(piece["seconds"], piece["now"] - piece["source"]["when"])
    energy = page.evaluate("worksite121.energy()")
    interrupt("p")
    interrupt("m")
    wait('s.kind === "mill"')

    page.reload()
    key("x")  # Unlock the audio context without moving the player.
    restored = wait('s.source && s.region === "worksite"')
    assert restored["kind"] == "mill" and restored["track"] == "piece", restored
    origin = restored["source"]
    assert origin["offset"] == 0 and origin["collapse"] == 720, origin
    assert page.evaluate("worksite121.energy()") == energy

    # Return to the ladder west of the lift. The two ordinary crossings
    # now share Piece Rate's clock and retain the normal residence delay.
    page.keyboard.down("a")
    page.keyboard.down("s")
    try:
        page.wait_for_function("() => worksite121.state().ladder")
        page.keyboard.up("a")
        wait("s.depth === 14")
    finally:
        page.keyboard.up("s")
    shale = wait('s.source && s.region === "shale"')
    assert shale["source"]["depth"] >= 9, shale
    assert shale["source"]["when"] - restored["now"] >= 1.25, shale
    same_phase(shale["source"]["offset"], shale["source"]["when"] - origin["when"])
    page.keyboard.down("w")
    try:
        wait("s.depth === 0")
    finally:
        page.keyboard.up("w")
    pond = wait('s.source && s.region === "worksite"')
    assert pond["track"] == "pond" and pond["source"]["depth"] <= 5, pond
    assert pond["source"]["when"] - shale["now"] >= 1.25, pond
    same_phase(pond["source"]["offset"], pond["source"]["when"] - origin["when"])
    assert page.evaluate("worksite121.energy()") != energy
    assert not errors, errors
    browser.close()
    print("Meadow warning, Piece Rate bar one, pause, mute, reload, Topsoil and The Settling Pond passed")
