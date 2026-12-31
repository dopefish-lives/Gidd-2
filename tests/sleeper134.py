"""Ride the Åsby train, tune all remote scores, and interrupt real Web Audio."""
from pathlib import Path
import json
import shutil
from local_build import serve_game
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/sleeper134.js").read_text()
hook += "\n" + Path("tests/train134.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
prefix = "gidd-2/restored/connected-45-"
groups = {
    "sleeper": [18, 3, 9, 25],
    "skerry": [1, 5, 15, 20],
    "pasture": [6, 7, 14, 22],
    "timber": [4, 11, 16, 17],
    "meridian": [2, 8, 19, 24],
    "quay": [10, 12, 21, 23],
}

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    page.set_default_navigation_timeout(90000)
    page.set_default_timeout(15000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    serve_game(page, html)
    page.goto("http://localhost/")
    assert page.evaluate("window.testTrain134()")
    print("Train, local sounds, and playback timing passed")
    key = page.keyboard.press
    panel = page.locator('#counter[open][data-screen="receiver"]')

    def read(slot):
        return page.evaluate("key => localStorage.getItem(key)", prefix + slot)

    def wait(condition, value=None):
        return page.wait_for_function(
            "value => { const s = sleeper134.state(); return (" + condition + ") && s }",
            arg=value, timeout=45000,
        ).json_value()

    def playing(channel, track, express=False):
        s = wait("""
            s.channel === value.channel && s.remote === s.channel && s.ambience &&
            s.level === 1 && s.express === value.express && !s.birds &&
            s.mill === 2 && s.machinery === 0.2 && !s.paused && !s.muted &&
            (value.track ? s.source && s.region === value.track && s.track === value.track
                         : !s.music && !s.sources)
        """, dict(channel=channel, track=track, express=express))
        assert s["history"] == [2, 45, "home", 720], s
        if express:
            assert s["channel"] == 18 and 0 <= s["clock"] - s["departure"] < 10, s
        return s

    def interrupted(flag):
        s = wait("s[value] && !s.ambience && !s.express && !s.level && !s.sources && !s.mill", flag)
        assert s["channel"] == 18 and not s["birds"], s

    def open_receiver():
        key("e")
        page.get_by_role("button", name="Broadcast receiver · Line 13", exact=True).click()
        panel.wait_for()

    def tune(channel):
        panel.locator(f'.relayBank button[data-channel="{channel}"]').click()

    def leave():
        key("Escape")
        panel.wait_for(state="hidden")

    old = page.evaluate("sleeper134.previous()")
    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"surf", old])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-sleeper');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    before, migrated = json.loads(old), json.loads(read("sleeper"))
    for field in ("network", "scenery", "career", "credits", "ground", "x", "y", "heard"):
        assert migrated[field] == before[field], field
    assert before["broadcast"]["channel"] == 18 and "departure" not in before["broadcast"]
    assert migrated["broadcast"] == {**before["broadcast"], "departure": before["clock"]}
    page.evaluate("sleeper134.watch()")
    key("x")
    playing(18, "sleeper", True)
    print("Channel Surfing migration, saved shift clock, and first passing train passed")

    key("r")
    trial = page.get_by_role("button", name="Start Sleeper to Åsby", exact=True)
    trial.evaluate("b => b.addEventListener('click', sleeper134.capture, {once:true})")
    trial.click()
    save = page.evaluate("sleeper134.save")
    practice = json.loads(save)
    assert practice["groveSeed"] == 6 and practice["logs"] == 2
    assert set(practice["network"]["surveyed"]) == {"ridge", "glass"}
    assert practice["career"]["outcome"] == "home" and practice["credits"] == 45
    assert practice["scenery"] == {"warning": 360, "collapse": 720}
    room = practice["broadcast"]
    assert room["inspected"] and not room["scrapped"] and room["channel"] == 18
    assert room["departure"] == practice["clock"]
    playing(18, "sleeper", True)
    key("p")
    interrupted("paused")
    key("p")
    playing(18, "sleeper", True)

    # Keep the receiver open. The train stops, and the local bed continues.
    # Within each group, retuning must leave the same music source running.
    open_receiver()
    recordings = set()
    for track, channels in groups.items():
        if track != "sleeper":
            page.evaluate("sleeper134.mark()")
            tune(channels[0])
        first = playing(channels[0], track)
        if track != "sleeper":
            assert page.evaluate("sleeper134.crossed()")
        recordings.add(tuple(page.evaluate("sleeper134.energy()")))
        for channel in channels[1:]:
            tune(channel)
            current = playing(channel, track)
            assert current["source"] == first["source"], current
    assert len(recordings) == 6
    page.evaluate("sleeper134.mark()")
    tune(18)
    selected = playing(18, "sleeper")
    assert page.evaluate("sleeper134.crossed()")
    leave()
    playing(18, "sleeper", True)
    print("All 24 feeds, six stereo loops, residence delay, phase, and crossfades passed")

    key("m")
    interrupted("muted")
    key("m")
    playing(18, "sleeper", True)
    key("p")
    page.locator("#musicVolume").press("Home")
    key("p")
    playing(18, None, True)
    page.reload()
    page.evaluate("sleeper134.watch()")
    key("x")
    restored = playing(18, None, True)
    assert restored["departure"] == selected["departure"]
    open_receiver()
    tune(13)
    leave()
    wait("s.channel === 13 && s.birds && !s.remote && !s.ambience && !s.express && !s.level")
    open_receiver()
    panel.locator(".relayTuner").get_by_role("button", name="Mill", exact=True).click()
    leave()
    wait("s.channel === 0 && !s.birds && !s.remote && !s.ambience && !s.express && s.machinery === 1")
    assert read("surf") == old and not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Pause, mute, zero music, reload, local return, and practice export passed")
