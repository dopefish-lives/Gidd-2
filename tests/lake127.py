"""Listen above and below the lake, then file both surveys at the town lift."""
from datetime import datetime, timedelta, timezone
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/lake127.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
prefix = "gidd-2/restored/connected-45-"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    page.set_default_navigation_timeout(90000)
    page.set_default_timeout(12000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(
        body=html, content_type="text/html; charset=utf-8"))
    start = datetime(2026, 1, 1, tzinfo=timezone.utc)
    page.clock.install(time=start)
    page.clock.pause_at(start + timedelta(seconds=3))
    page.goto("http://localhost/")
    assert page.evaluate("lake127.test()")
    print("Five calls, 80 seeds, stereo replies at 44.1/48 kHz, pause offsets, and scene changes passed")
    key = page.keyboard.press
    advance = page.clock.run_for

    def state():
        return page.evaluate("lake127.state()")

    def read(slot):
        return page.evaluate("key => localStorage.getItem(key)", prefix + slot)

    def hold(button, ms, settle=400):
        page.keyboard.down(button)
        advance(ms)
        page.keyboard.up(button)
        advance(settle)

    old = page.evaluate("lake127.previous()")
    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"mill", old])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-lake');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    before, migrated = json.loads(old), json.loads(read("lake"))
    for field in ("groveSeed", "scenery", "network", "ground", "collected", "credits", "beds", "x", "y"):
        assert migrated[field] == before[field], field
    assert state()["x"] == 249.5 and state()["shift"] == before["groveSeed"]

    key("r")
    trial = page.get_by_role("button", name="Start by the lake", exact=True)
    trial.evaluate("b => b.addEventListener('click', lake127.capture, {once:true})")
    trial.click(force=True)
    save = page.evaluate("lake127.save")
    practice = json.loads(save)
    assert practice["scenery"] == {"collapse": 0, "warning": 0}
    assert practice["escort"] and set(practice["network"]["carried"]) == {"ridge", "glass"}
    assert not practice["network"]["surveyed"] and practice["logs"] == 0
    advance(300)
    key("p")
    page.locator("#musicVolume").press("Home")
    key("p")
    page.evaluate("lake127.ready()")
    advance(200)
    meadow = state()
    assert meadow["x"] == 236.5 and meadow["shift"] == practice["groveSeed"], meadow
    assert meadow["music"] == 0 and not meadow["muted"] and not meadow["mill"], meadow
    assert meadow["active"] and meadow["level"] > 0, meadow

    # A pending call can have a negative offset. Resuming can also move on
    # to the next call, so only compare positions while playback is stopped.
    for toggle in ("m", "p"):
        key(toggle)
        paused = state()
        assert paused["muted"] == (toggle == "m"), paused
        assert not paused["active"] and not paused["level"], paused
        advance(400)
        assert state()["position"] == paused["position"]
        key(toggle)
        advance(150)
        resumed = state()
        assert resumed["active"] and resumed["level"] > 0 and not resumed["muted"], resumed
    # An open backpack prevents auto-pause. Isolate the hidden-tab gate.
    key("Tab")
    page.evaluate("lake127.hide(true)")
    hidden = state()
    assert not hidden["active"] and not hidden["level"], hidden
    advance(300)
    assert hidden["position"] == state()["position"]
    page.evaluate("lake127.hide(false)")
    key("Escape")
    advance(100)
    assert state()["active"] and state()["level"] > 0, state()
    print("Mill Noise migration, meadow calls, music at zero, mute, pause, and visibility passed")

    hold("d", 400, 500)
    hold("s", 1550, 100)
    deep = state()
    assert deep["depth"] == 14 and not deep["level"] and not deep["logs"], deep
    hold("w", 1600, 200)
    top = state()
    assert top["depth"] == 0 and top["active"] and top["level"] > 0, top
    assert not top["warning"] and not top["logs"], top
    hold("d", 500)
    filed = state()
    assert filed["lift"] and filed["logs"] == 2 and filed["warning"] > 0, filed
    assert not filed["collapse"] and not filed["mill"], filed
    advance(5500)
    failing = state()
    assert 138 < failing["collapse"] < 606 and failing["active"], failing
    assert 0 < failing["level"] < meadow["level"], failing
    page.evaluate("lake127.ready()")
    advance(3750)
    final = state()
    assert final["collapse"] == 720 and final["broadcast"] and final["mill"] == 2, final
    assert not final["active"] and not final["level"] and final["music"] == 0, final
    assert read("mill") == old
    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Depth, surface return, both filings, the mill, and lake practice export passed")
