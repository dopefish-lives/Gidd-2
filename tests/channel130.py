"""Observe all three diagnostics and ask Finn what he heard in Glass Hollow."""
from datetime import datetime, timedelta, timezone
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/channel130.js").read_text()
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
    key = page.keyboard.press
    advance = page.clock.run_for

    def state():
        return page.evaluate("channel130.state()")

    def read(slot):
        return page.evaluate("key => localStorage.getItem(key)", prefix + slot)

    def speaking(name, words):
        assert page.locator("#radio").is_visible()
        assert page.locator("#speaker").text_content() == name
        assert words in page.locator("#line").text_content().lower()

    assert not state()["reduced"]
    pictures = page.evaluate("channel130.test()")
    page.emulate_media(reduced_motion="reduce")
    assert state()["reduced"] and page.evaluate("channel130.test()") == pictures
    page.emulate_media(reduced_motion="no-preference")
    print("All 721 ticks, depth gate, narrow canvases, and reduced motion passed")

    # A .129 save stores the line number, so its third line must still exist.
    old = page.evaluate("channel130.previous()")
    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"boat", old])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-channel13');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    before, migrated = json.loads(old), json.loads(read("channel13"))
    for field in ("network", "scenery", "career", "credits", "ground", "x", "y", "heard", "story"):
        assert migrated[field] == before[field], field
    assert state()["story"] == {"id": "boatFinn", "time": 2} and state()["paused"]
    key("p")
    advance(100)
    speaking("Finn", "come to get me")
    key("e")
    assert not state()["story"] and not state()["near"]
    print("Migration, Finn’s saved third line, and one-shot status passed")

    page.evaluate("channel130.watch()")
    key("r")
    action = page.get_by_role("button", name="Start at Channel 13", exact=True)
    action.evaluate("b => b.addEventListener('click', channel130.capture, {once:true})")
    action.click(force=True)
    save = page.evaluate("channel130.save")
    checkpoint = json.loads(save)
    assert checkpoint["scenery"] == {"warning": 360, "collapse": 0}
    assert checkpoint["career"]["outcome"] == "home" and checkpoint["credits"] == 45
    assert "boatFinn" not in checkpoint["heard"] and not state()["near"]
    advance(150)
    assert 0 < state()["tick"] < 30 and not state()["seen"]
    advance(2500)
    key("p")
    paused = state()
    assert paused["paused"] and 246 < paused["tick"] < 420, paused
    first, backup = paused["seen"]
    assert first["index"] == 0 and 30 <= first["first"] <= 32 and 243 <= first["last"] < 246
    assert backup["index"] == 1 and 246 <= backup["first"] <= 248 and backup["last"] == paused["tick"]
    advance(1300)
    assert state() == paused
    page.emulate_media(reduced_motion="reduce")
    page.reload()
    assert state()["tick"] == paused["tick"] and state()["reduced"]
    page.evaluate("channel130.watch()")
    if state()["paused"]:
        key("p")
    advance(2600)
    tail = state()
    assert 606 <= tail["tick"] < 720 and not tail["near"], tail
    resumed, fatal = tail["seen"]
    assert resumed["index"] == 1 and paused["tick"] <= resumed["first"] < 420
    assert fatal["index"] == 2 and 420 <= fatal["first"] <= 422 and 603 <= fatal["last"] < 606
    key("f")
    assert not state()["story"]
    advance(1200)
    assert state()["tick"] == 720 and state()["seen"] == tail["seen"]
    assert state()["near"] == "boatFinn"
    print("Native draws, pause, backup reload, and the final cutoff passed")

    key("f")
    speaking("Finn", "pounding")
    key("e")
    speaking("Bosse", "mill")
    key("e")
    speaking("Finn", "come to get me")
    key("e")
    key("f")
    assert not state()["near"] and not state()["story"] and page.locator("#radio").is_hidden()

    # File both surveys on foot. A green crown sits between Bosse and the error.
    page.emulate_media(reduced_motion="no-preference")
    key("r")
    page.get_by_role("button", name="Start by the lift path", exact=True).click(force=True)
    advance(500)
    page.keyboard.down("d")
    advance(1100)
    page.keyboard.up("d")
    advance(6800)
    pixels = page.evaluate("channel130.lift()")
    # Allow for the occasional single airborne pixel across the lettering.
    assert pixels["covered"] <= 4 and pixels["leaves"] > 10, pixels
    print("Lift approach, readable message, and foreground leaves passed")
    assert read("boat") == old and not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Finn’s revised conversation, preserved .129 save, and practice export passed")
