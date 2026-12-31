"""Tune all 25 sets at the lift, reload Åsby, and return to the lake and mill."""
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/surf133.js").read_text()
hook += "\n" + Path("tests/views133.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
prefix = "gidd-2/restored/connected-45-"
names = (
    "Sundvik Berghem Haga Svanholm Tjärnö Solbacka Ängsby Ljusdal Västervik Bruket "
    "Granlid Norrhamn Mellanland Österdal Kallvik Myrheden Lövsta Åsby Skogås "
    "Sandudden Nyhamn Fårö Kopparvik Tallnäs Söderled"
).split()
labels = [f"Tune to {i:02} · {name}" for i, name in enumerate(names, 1)]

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
    assert page.evaluate("window.testViews133()")
    print("Remote scenery, station, and sound checks passed")
    key = page.keyboard.press
    panel = page.locator('#counter[open][data-screen="receiver"]')
    bank = panel.locator(".relayBank")
    tuner = panel.locator(".relayTuner")

    def read(slot):
        return page.evaluate("key => localStorage.getItem(key)", prefix + slot)

    def check_feed(s, channel):
        assert s["channel"] == channel and s["lift"], s
        assert s["kind"] == {0: "mill", 13: "lake"}.get(channel, "remote"), s
        assert s["onAir"] == bool(channel) and s["lake"] == (channel == 13), s
        assert s["revealed"] and s["visible"] == (channel == 0), s
        assert s["story"] == [2, 45, "home", 720] and not s["replay"], s
        assert set(s["unread"]) == {"boatBea", "boatFinn", "boatMos", "boatNia"}, s

    def listen(channel):
        # Wait for the real decoder. Only the local lake has outdoor birds.
        current = page.wait_for_function("""channel => {
            const s = surf133.state();
            return s.channel === channel && s.birds === (channel === 13) &&
                s.mill === 2 && s.level === (channel ? 0.2 : 1) &&
                s.score === (channel ? "meadow" : "worksite") && s;
        }""", arg=channel, timeout=30000).json_value()
        check_feed(current, channel)
        return current

    def inspect(channel, keyboard=False):
        s = page.evaluate("surf133.panel()")
        check_feed(s, channel)
        assert s["saved"] == channel, s
        assert s["buttons"] == [
            [i, label, "true" if channel == i else "false"]
            for i, label in enumerate(labels, 1)
        ], s
        if keyboard:
            assert s["focused"] == channel, s
        line = channel or 13
        assert s["line"] in (f"Line {line}", f"Line {line:02}"), s
        assert s["destination"] == names[line-1].upper(), s
        assert s["status"] == ("On air" if channel else "Feed cut"), s
        assert s["failed"] == ([] if channel else [13]), s

    def open_receiver(channel):
        key("e")
        page.get_by_role("button", name="Broadcast receiver · Line 13", exact=True).click()
        panel.wait_for()
        inspect(channel)

    def leave():
        key("Escape")
        panel.wait_for(state="hidden")

    old = page.evaluate("surf133.previous()")
    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"air", old])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-surf');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    before, migrated = json.loads(old), json.loads(read("surf"))
    for field in ("network", "scenery", "broadcast", "career", "credits", "ground", "x", "y", "heard"):
        assert migrated[field] == before[field], field
    assert migrated["broadcast"]["channel"] == 0
    open_receiver(0)
    leave()
    listen(0)
    print("Back on the Air migration and explicit feed cut passed")

    key("r")
    trial = page.get_by_role("button", name="Start channel surfing", exact=True)
    trial.evaluate("b => b.addEventListener('click', surf133.capture, {once:true})")
    trial.click()
    save = page.evaluate("surf133.save")
    practice = json.loads(save)
    assert practice["groveSeed"] == 6 and practice["logs"] == 2
    assert set(practice["network"]["surveyed"]) == {"ridge", "glass"}
    assert practice["career"]["outcome"] == "home" and practice["credits"] == 45
    assert practice["scenery"] == {"warning": 360, "collapse": 720}
    room = practice["broadcast"]
    assert room["inspected"] and not room["scrapped"] and room["channel"] == 13
    assert not listen(13)["reduced"]
    open_receiver(13)
    for channel, label in enumerate(labels, 1):
        bank.get_by_role("button", name=label, exact=True).click()
        inspect(channel)
    for direction, channel in [
        ("Right", 1), ("Left", 25), ("Up", 20), ("Down", 25),
        ("Up", 20), ("Left", 19), ("Left", 18),
    ]:
        key("Arrow" + direction)
        inspect(channel, keyboard=True)
    leave()
    listen(18)
    print("All 25 monitor buttons, saved choices, arrow keys, and Åsby passed")

    page.emulate_media(reduced_motion="reduce")
    page.set_viewport_size({"width": 320, "height": 620})
    page.reload()
    key("x")  # Unlock audio without moving from the lift.
    assert listen(18)["reduced"]
    open_receiver(18)
    for channel in (1, 25, 13, 18):
        bank.get_by_role("button", name=labels[channel-1], exact=True).tap()
        inspect(channel)
    tuner.get_by_role("button", name="13 · Lake", exact=True).tap()
    inspect(13)
    leave()
    listen(13)
    open_receiver(13)
    tuner.get_by_role("button", name="Mill", exact=True).tap()
    inspect(0)
    leave()
    listen(0)
    assert read("air") == old and not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Phone taps, reduced motion, reload, both local choices, and practice export passed")
