"""Listen for all three diagnostics from the lift, interrupt playback, and resume."""
from datetime import datetime, timedelta, timezone
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/system131.js").read_text()
hook += "\n" + Path("tests/effects131.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
prefix = "gidd-2/restored/connected-45-"

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    page.set_default_navigation_timeout(90000)
    page.set_default_timeout(12000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.route("http://localhost/", lambda route: route.fulfill(
        body=html, content_type="text/html; charset=utf-8"))
    start = datetime(2026, 1, 1, tzinfo=timezone.utc)
    page.clock.install(time=start)
    page.clock.pause_at(start + timedelta(seconds=3))
    page.goto("http://localhost/")
    assert page.evaluate("testEffects131()")
    print("System sound and foliage checks passed")
    key = page.keyboard.press
    advance = page.clock.run_for

    def read(slot):
        return page.evaluate("key => localStorage.getItem(key)", prefix + slot)

    def state():
        return page.evaluate("system131.state()")

    def at(tick, panel, playing=True):
        # Allow one display frame of rounding between 120 Hz ticks and Chromium.
        advance(round((tick - state()["tick"]) * 1000 / 120))
        current = state()
        assert abs(current["tick"] - tick) <= 3 and not current["paused"], current
        assert bool(current["voice"]) == playing and current["music"] == 0, current
        assert page.evaluate("system131.visible()") == panel, current
        return current

    old = page.evaluate("system131.previous()")
    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"channel13", old])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-system');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    before, migrated = json.loads(old), json.loads(read("system"))
    for field in ("network", "scenery", "career", "credits", "ground", "x", "y", "heard"):
        assert migrated[field] == before[field], field
    assert state()["tick"] == 308 and page.evaluate("system131.visible()") == 1
    print("Channel 13 migration and the saved backup error passed")

    key("r")
    trial = page.get_by_role("button", name="Start at System Sounds", exact=True)
    trial.evaluate("b => b.addEventListener('click', system131.capture, {once:true})")
    trial.click(force=True)
    save = page.evaluate("system131.save")
    practice = json.loads(save)
    assert practice["scenery"] == {"warning": 360, "collapse": 0}
    assert practice["career"]["outcome"] == "home" and practice["credits"] == 45
    assert practice["groveSeed"] == 6 and practice["logs"] == 2
    initial = state()
    assert initial["lift"] and initial["x"] == 243 and not initial["voice"], initial
    key("p")
    page.locator("#musicVolume").press("Home")
    key("p")
    assert not at(16, -1)["muted"]
    first = at(45, 0)
    key("p")
    paused = state()
    assert paused["paused"] and not paused["voice"] and paused["stopped"], paused
    advance(600)
    assert state()["tick"] == first["tick"] and not state()["voice"]
    key("p")
    resumed = at(57, 0)
    assert resumed["voice"] != first["voice"] and resumed["offset"] > 0.3, resumed
    page.locator("#audio").click(force=True)
    muted = at(110, 0, False)
    assert muted["muted"] and muted["stopped"] and not muted["mill"], muted
    key("m")
    gap = at(145, 0)
    assert not gap["muted"] and gap["offset"] > 0.8, gap
    backup = at(264, 1)
    print("Practice start, zero music, pause, master mute, and the first two cues passed")

    key("p")
    page.emulate_media(reduced_motion="reduce")
    page.reload()
    restored = state()
    assert restored["tick"] == backup["tick"] and restored["music"] == 0, restored
    if not restored["paused"]:
        key("p")
    key("p")
    assert at(290, 1)["offset"] > 2
    page.evaluate("system131.ready()")
    at(385, 1)
    at(437, 2)
    at(514, 2)
    quiet = at(600, 2, False)
    assert not quiet["revealed"] and not quiet["muted"] and quiet["stopped"], quiet
    assert at(625, -1, False)["revealed"]
    advance(1100)
    final = state()
    assert final["tick"] == 720 and final["station"] and not final["voice"], final
    key("m")
    key("m")
    key("p")
    key("p")
    advance(500)
    settled = state()
    assert not settled["voice"] and not settled["muted"] and settled["mill"] == 2, settled
    assert settled["starts"] == quiet["starts"] > 0, settled
    assert read("channel13") == old and not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Resume offset, fatal message, quiet ending, and practice export passed")
