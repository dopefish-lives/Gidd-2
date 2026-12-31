"""Use the lift receiver to restore the lake, reload it, and cut back to the mill."""
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/air132.js").read_text()
hook += "\n" + Path("tests/feed132.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
prefix = "gidd-2/restored/connected-45-"
everyone = {"boatBea", "boatFinn", "boatNia", "boatMos"}

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, has_touch=True, viewport={"width": 1280, "height": 720})
    page.set_default_navigation_timeout(90000)
    page.set_default_timeout(15000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.route("http://localhost/", lambda route: route.fulfill(
        body=html, content_type="text/html; charset=utf-8"))
    page.goto("http://localhost/")
    assert page.evaluate("window.testFeed132()")
    print("Receiver, story, and sound checks passed")
    key = page.keyboard.press
    panel = page.locator('#counter[open][data-screen="receiver"]')
    tuner = panel.locator(".relayTuner")
    lake = tuner.get_by_role("button", name="13 · Lake", exact=True)
    mill = tuner.get_by_role("button", name="Mill", exact=True)
    monitor = panel.locator("button.relaySelect")

    def read(slot):
        return page.evaluate("key => localStorage.getItem(key)", prefix + slot)

    def state():
        return page.evaluate("air132.state()")

    def history(s):
        assert s["lift"] and s["revealed"] and s["collapse"] == 720, s
        assert s["logs"] == 2 and s["outcome"] == "home" and s["credits"] == 45, s
        assert not s["scene"] and not s["fault"] and set(s["unread"]) == unread, s

    def inspect(channel):
        assert panel.is_visible() and lake.is_visible() and mill.is_visible() and monitor.is_visible()
        assert lake.get_attribute("aria-pressed") == ("true" if channel == 13 else "false")
        assert monitor.get_attribute("aria-pressed") == lake.get_attribute("aria-pressed")
        assert mill.get_attribute("aria-pressed") == ("false" if channel == 13 else "true")
        status = {None: "Signal failed", 13: "On air", 0: "Feed cut"}
        assert panel.locator(".relayFault").text_content() == status[channel]
        assert page.evaluate("air132.bank()") == ([] if channel == 13 else [13])
        current = state()
        assert current["channel"] == channel, current
        history(current)

    def open_receiver(channel):
        key("e")
        page.get_by_role("button", name="Broadcast receiver · Line 13", exact=True).click()
        panel.wait_for()
        inspect(channel)

    def changed(channel):
        # Check the immediate save while the receiver still holds the shift.
        saved = json.loads(read("air"))
        assert saved["broadcast"]["channel"] == channel
        assert saved["scenery"] == {"warning": 360, "collapse": 720}
        inspect(channel)

    def listen(channel, music=True):
        # Wait on the real decoder and audio clock, including the residence delay.
        current = page.wait_for_function("""([channel,music]) => {
            const s = air132.state(), lake = channel === 13;
            return s.channel === channel && s.birds === lake && !s.muted &&
                s.mill === 2 && s.level === (lake ? 0.2 : 1) &&
                s.score === (music ? (lake ? "meadow" : "worksite") : null) && s;
        }""", arg=[channel, music], timeout=30000).json_value()
        assert bool(current["music"]) == music, current
        assert current["kind"] == ("lake" if channel == 13 else "mill"), current
        assert current["visible"] == (channel != 13), current
        if music:
            tracks = {"meadow", "orchard", "jetty"} if channel == 13 else {"piece", "pond"}
            assert current["track"] in tracks, current
        history(current)

    def leave():
        key("Escape")
        panel.wait_for(state="hidden")

    old = page.evaluate("air132.previous()")
    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"system", old])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-air');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    before, migrated = json.loads(old), json.loads(read("air"))
    for field in ("network", "scenery", "broadcast", "career", "credits", "ground", "x", "y", "heard"):
        assert migrated[field] == before[field], field
    assert "channel" not in migrated["broadcast"] and "boatFinn" in migrated["heard"]
    unread = everyone - {"boatFinn"}
    open_receiver(None)
    lake.press("Enter")
    changed(13)
    leave()
    listen(13)
    print("System Sounds migration, keyboard tuning, and Finn’s read status passed")

    key("r")
    trial = page.get_by_role("button", name="Start back on the air", exact=True)
    trial.evaluate("b => b.addEventListener('click', air132.capture, {once:true})")
    trial.click()
    save = page.evaluate("air132.save")
    practice = json.loads(save)
    assert practice["groveSeed"] == 6 and practice["logs"] == 2
    assert set(practice["network"]["surveyed"]) == {"ridge", "glass"}
    assert practice["career"]["outcome"] == "home" and practice["credits"] == 45
    assert practice["scenery"] == {"warning": 360, "collapse": 720}
    room = practice["broadcast"]
    assert room["inspected"] and not room["scrapped"] and "channel" not in room
    unread = everyone
    listen(None)
    open_receiver(None)
    lake.click()
    changed(13)
    leave()
    listen(13)
    page.reload()
    key("x")  # Unlock audio without moving from the lift.
    listen(13)
    open_receiver(13)
    mill.click()
    changed(0)
    leave()
    listen(0)
    print("Practice start, lake reload, both scores, and the quieter mill passed")

    key("p")
    page.locator("#musicVolume").press("Home")
    key("p")
    listen(0, False)
    page.emulate_media(reduced_motion="reduce")
    page.set_viewport_size({"width": 320, "height": 620})
    open_receiver(0)
    monitor.tap()
    changed(13)
    mill.tap()
    changed(0)
    lake.tap()
    changed(13)
    leave()
    listen(13, False)
    key("m")
    silent = state()
    assert silent["muted"] and not silent["mill"] and not silent["birds"] and not silent["score"], silent
    key("m")
    listen(13, False)
    assert read("system") == old and not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Phone taps, all 25 screens, zero music, mute, and practice export passed")
