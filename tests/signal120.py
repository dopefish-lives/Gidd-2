"""File both survey starts in offline Chromium and export the signal fault shift."""
from pathlib import Path
import shutil
from playwright.sync_api import expect, sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/signal120.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(
        offline=True, reduced_motion="no-preference", viewport={"width": 1280, "height": 720}
    )
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(body=html, content_type="text/html; charset=utf-8"))
    page.goto("http://localhost/")
    key = page.keyboard.press

    def state():
        return page.evaluate("signal120.state()")

    def wait(condition, value=None):
        return page.wait_for_function(
            "value => { const s = signal120.state(); return (" + condition + ") && s }",
            arg=value,
        ).json_value()

    def start(event):
        key("r")
        button = page.get_by_role("button", name="Start at " + event, exact=True)
        button.evaluate("b => b.addEventListener('click', signal120.capture, {once: true})")
        button.click()
        initial = page.evaluate("signal120.start")
        assert not errors, errors
        assert initial["escort"] and initial["finn"] == "missing" and not initial["lift"], initial
        assert initial["ladder"] and initial["kind"] == "lake" and not initial["collapse"], initial
        # Carried records and Finn's escort cannot start either effect.
        idle = wait("s.clock >= value", initial["clock"] + 0.2)
        assert idle == {**initial, "clock": idle["clock"]}, idle
        return initial

    def freeze(button, selector):
        key(button)
        page.locator(selector).wait_for()
        before = state()
        assert 0 < before["collapse"] < 720, before
        page.evaluate("signal120.frames()")
        assert state() == before, (before, state())
        key(button)
        page.locator(selector).wait_for(state="hidden")

    def move(button, condition, value=None):
        page.keyboard.down(button)
        try:
            return wait(condition, value)
        finally:
            page.keyboard.up(button)

    def file_at_lift(started):
        filed = move("d", "s.logs === 2")
        assert filed["lift"] and filed["x"] > started["x"], filed
        assert filed["filed"] == ["glass", "ridge"] and not filed["carried"], filed
        assert not filed["escort"] and filed["finn"] == "home", filed
        # Rootwild pays 45. Bringing Finn home waives the Glass Hollow fee.
        assert not filed["pending"] and filed["credits"] == started["credits"] + started["pending"] == 45, filed
        expect(page.locator("#balance")).to_have_text("45 ¤")

    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()

    both = start("both surveys")
    assert not both["logs"] and not both["filed"] and not both["warning"], both
    assert both["carried"] == ["glass", "ridge"] and both["pending"] == 45, both
    file_at_lift(both)
    warning = wait('s.kind === "warning"')
    assert 0 < warning["warning"] < 360 and not warning["collapse"], warning
    queued = wait('s.kind === "collapse"')
    assert queued["warning"] == 360 and queued["collapse"] > 0, queued

    # The single-record practice start has already played its first warning.
    fault = start("the signal fault")
    assert fault["logs"] == 1 and fault["filed"] == ["ridge"] and fault["warning"] == 360, fault
    assert fault["carried"] == ["glass"] and not fault["pending"], fault
    save = page.evaluate("signal120.save")
    file_at_lift(fault)
    crash = wait('s.kind === "collapse" && s.collapse >= 24')
    assert crash["warning"] == 360 and not crash["reduced"], crash
    freeze("p", "#paused")
    freeze("i", '#counter[open][data-screen="pack"]')

    # Return to the shaft. With S held, releasing A over a rung grips the
    # ladder and stops horizontal momentum. Only the shift clock advances below.
    page.keyboard.down("a")
    page.keyboard.down("s")
    try:
        page.wait_for_function("() => signal120.state().ladder")
        page.keyboard.up("a")
        wait("s.depth >= 3")
    finally:
        page.keyboard.up("s")
    below = state()
    later = wait("s.clock >= value", below["clock"] + 0.3)
    assert later["depth"] >= 3 and later["collapse"] == below["collapse"], (below, later)
    move("w", "s.depth === 0")
    wait("s.collapse > value", later["collapse"])
    key("p")
    partial = state()
    assert partial["paused"] and 0 < partial["collapse"] < 720, partial

    # A new motion preference changes how the next frame is drawn, while
    # the survey credit and the exact point of failure survive reloading.
    page.emulate_media(reduced_motion="reduce")
    page.reload()
    restored = page.evaluate("signal120.loaded")
    for field in ("clock", "warning", "collapse", "depth", "kind", "filed", "credits", "finn"):
        assert restored[field] == partial[field], (field, partial, restored)
    assert restored["reduced"] and restored["kind"] == "collapse", restored
    key("m")
    walking = move("d", "s.x > value", restored["x"] + 0.5)
    assert walking["muted"] and restored["collapse"] < walking["collapse"] < 720, walking
    mill = wait('s.kind === "mill"')
    assert mill["collapse"] == 720 and mill["muted"], mill
    page.reload()
    final = page.evaluate("signal120.loaded")
    assert final["kind"] == "mill" and final["collapse"] == 720, final
    assert final["logs"] == 2 and final["credits"] == 45 and final["finn"] == "home", final
    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Both filings, warning order, signal crash, pause, backpack, ladder, reduced motion, mute and reload passed")
