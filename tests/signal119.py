"""Play both timed signal starts in offline Chromium and export the crash shift."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/signal119.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, reduced_motion="no-preference",
                            viewport={"width": 1280, "height": 720})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(body=html, content_type="text/html; charset=utf-8"))
    page.goto("http://localhost/")
    key = page.keyboard.press

    def state():
        return page.evaluate("signal119.state()")

    def wait(condition, value=None):
        return page.wait_for_function(
            "value => { const s = signal119.state(); return (" + condition + ") && s }",
            arg=value,
        ).json_value()

    def start(event):
        key("r")
        button = page.get_by_role("button", name="Start at the signal " + event, exact=True)
        button.evaluate("b => b.addEventListener('click', signal119.capture, {once: true})")
        button.click()
        return page.evaluate("signal119.start")

    def freeze(button, selector):
        key(button)
        page.locator(selector).wait_for()
        before = state()
        assert 0 < before["collapse"] < 720, before
        page.evaluate("signal119.frames()")
        assert state() == before, (before, state())
        key(button)
        page.locator(selector).wait_for(state="hidden")

    def move(button, condition, value=None):
        page.keyboard.down(button)
        try:
            return wait(condition, value)
        finally:
            page.keyboard.up(button)

    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    early = start("fault")
    assert early["clock"] == 1797 and early["kind"] == "lake" and not early["faultTicks"], early
    fault = page.wait_for_function("() => signal119.firstFault").json_value()
    assert 1800 - 1e-6 <= fault["clock"] < 1801 and not fault["collapse"], fault
    assert 0 < fault["faultTicks"] == fault["exposure"] and not fault["reduced"], fault
    clear = wait('s.kind === "lake" && s.faultTicks > value', fault["faultTicks"])
    assert not clear["collapse"], clear

    late = start("crash")
    assert late["clock"] == 2997 and late["faultTicks"] == late["exposure"] == 59 * 120, late
    assert not late["collapse"] and not late["depth"], late
    save = page.evaluate("signal119.save")
    crash = wait('s.kind === "collapse" && s.collapse >= 24')
    assert crash["clock"] >= 3000 and crash["exposure"] == 7200 and not crash["reduced"], crash
    freeze("p", "#paused")
    freeze("i", '#counter[open][data-screen="pack"]')

    # S and W stay live. Below the surface the shift keeps running while the
    # partial failure waits, then resumes when Bosse climbs back up.
    move("s", "s.depth >= 3")
    below = state()
    later = wait("s.clock >= value", below["clock"] + 0.3)
    assert later["depth"] >= 3 and later["collapse"] == below["collapse"], (below, later)
    assert later["faultTicks"] == below["faultTicks"], (below, later)
    move("w", "s.depth === 0")
    wait("s.collapse > value", later["collapse"])
    key("p")
    partial = state()
    assert partial["paused"] and 0 < partial["collapse"] < 720, partial

    # Reload under a new system motion preference. The first frame should
    # still be at the exact point where the normal-motion game was paused.
    page.emulate_media(reduced_motion="reduce")
    page.reload()
    restored = page.evaluate("signal119.loaded")
    for field in ("clock", "faultTicks", "collapse", "depth", "kind"):
        assert restored[field] == partial[field], (field, partial, restored)
    assert restored["reduced"] and restored["kind"] == "collapse", restored
    key("m")
    walking = move("d", "s.x > value", restored["x"] + 0.5)
    assert walking["muted"] and restored["collapse"] < walking["collapse"] < 720, walking
    mill = wait('s.kind === "mill"')
    assert mill["collapse"] == 720 and mill["muted"], mill
    page.reload()
    final = page.evaluate("signal119.loaded")
    assert final["kind"] == "mill" and final["collapse"] == 720, final
    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Signal fault, crash, pause, backpack, ladder, movement, reduced motion, mute and reload passed")
