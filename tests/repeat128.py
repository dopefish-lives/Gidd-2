"""Walk Finn to the lift, interrupt the survey stutters, and hear the mill take over."""
from datetime import datetime, timedelta, timezone
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/repeat128.js").read_text()
hook += "\n" + Path("tests/impact128.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
prefix = "gidd-2/restored/connected-45-"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720},
                            reduced_motion="reduce")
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
    assert page.evaluate("repeat128.test()")
    assert page.evaluate("impact128()")
    print("Both sample rates, all three landings, live pitch, pan, and Bea’s impact filter passed")
    key = page.keyboard.press
    advance = page.clock.run_for

    def state():
        return page.evaluate("repeat128.state()")

    def read(slot):
        return page.evaluate("key => localStorage.getItem(key)", prefix + slot)

    def at_warning(tick):
        # Target simulation time with the keyboard released. Allow a frame
        # of rounding between the browser clock and the 120 Hz game clock.
        advance(round((tick - state()["warning"]) * 1000 / 120))
        current = state()
        assert abs(current["warning"] - tick) <= 3, current
        return current

    old = page.evaluate("repeat128.previous()")
    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"lake", old])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-repeat');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    before, migrated = json.loads(old), json.loads(read("repeat"))
    for field in ("groveSeed", "scenery", "network", "ground", "collected", "credits", "beds", "x", "y"):
        assert migrated[field] == before[field], field
    assert state()["x"] == 236.5 and state()["shift"] == before["groveSeed"]
    assert page.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches")

    key("r")
    trial = page.get_by_role("button", name="Start by the lift path", exact=True)
    trial.evaluate("b => b.addEventListener('click', repeat128.capture, {once:true})")
    trial.click(force=True)
    save = page.evaluate("repeat128.save")
    practice = json.loads(save)
    assert practice["scenery"] == {"collapse": 0, "warning": 0}
    assert practice["escort"] and set(practice["network"]["carried"]) == {"ridge", "glass"}
    assert not practice["network"]["surveyed"] and practice["logs"] == 0
    advance(300)
    key("p")
    page.locator("#musicVolume").press("Home")
    key("p")
    page.evaluate("repeat128.ready()")
    advance(200)
    meadow = state()
    assert meadow["x"] == 233.5 and meadow["shift"] == practice["groveSeed"], meadow
    assert meadow["music"] == 0 and not meadow["muted"] and meadow["birds"], meadow
    assert not meadow["active"] and not meadow["repeat"] and not meadow["mill"], meadow

    page.keyboard.down("d")
    advance(1100)
    page.keyboard.up("d")
    advance(150)
    filed = state()
    assert filed["lift"] and filed["logs"] == 2 and 20 <= filed["warning"] <= 35, filed
    assert filed["active"] and filed["repeat"] and filed["kind"] == "warning", filed
    key("p")
    paused = state()
    assert not paused["active"] and paused["repeat"] and not paused["muted"], paused
    advance(400)
    assert state()["warning"] == paused["warning"] == filed["warning"]
    key("p")
    resumed = at_warning(45)
    assert resumed["active"] and resumed["repeat"], resumed
    key("m")
    muted = at_warning(58)
    assert muted["muted"] and not muted["active"] and muted["repeat"], muted
    key("m")

    # Check the second burst, the gap, and the final four repeats. The
    # retained audio must end at 1.52 s, before the three-second warning.
    for tick in (80, 120, 157, 178):
        pulse = at_warning(tick)
        assert pulse["active"] and pulse["repeat"] and pulse["kind"] == "warning", pulse
        assert not pulse["muted"] and not pulse["mill"] and pulse["music"] == 0, pulse
    tail = at_warning(191)
    assert not tail["active"] and not tail["collapse"], tail
    print("Across the Lake migration, reduced motion, zero music, pause, mute, and stutters passed")

    at_warning(350)
    advance(240)
    page.evaluate("repeat128.ready()")
    advance(100)
    failing = state()
    assert 0 < failing["collapse"] < 60 and failing["mill"] == 2, failing
    assert not failing["birds"] and not failing["active"] and not failing["repeat"], failing
    advance(6100)
    final = state()
    assert final["collapse"] == 720 and final["broadcast"] and final["mill"] == 2, final
    assert not final["birds"] and not final["active"] and final["music"] == 0, final
    assert read("lake") == old
    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Immediate bird cutoff, both mill loops, the broadcast station, and practice export passed")
