"""Walk west from Bea, leave Mos waiting, and check both Glass Hollow outcomes."""
from datetime import datetime, timedelta, timezone
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/boat129.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
prefix = "gidd-2/restored/connected-45-"
all_four = {"boatBea", "boatNia", "boatFinn", "boatMos"}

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
    assert page.evaluate("boat129.test()")
    assert page.evaluate("boat129.poses()")
    print("Story gates, manual progression, both endings, and save validation passed")
    key = page.keyboard.press
    advance = page.clock.run_for
    button = page.locator("#boatCall")
    radio = page.locator("#radio")
    speaker = page.locator("#speaker")
    line = page.locator("#line")

    def read(slot):
        return page.evaluate("key => localStorage.getItem(key)", prefix + slot)

    def state():
        return page.evaluate("boat129.state()")

    def markers():
        return set(page.evaluate("boat129.markers()"))

    def trial(suffix):
        key("r")
        action = page.get_by_role("button", name="Start by Bea · " + suffix, exact=True)
        action.evaluate("b => b.addEventListener('click', boat129.capture, {once:true})")
        action.click(force=True)
        return page.evaluate("boat129.save")

    def west(ms):
        page.keyboard.down("a")
        advance(ms)
        page.keyboard.up("a")
        advance(400)

    def approach(name, service):
        assert state()["near"] == "boat" + name, state()
        assert name in button.text_content() and button.is_visible()
        assert service in page.locator("#call").text_content()
        assert page.locator("#call").is_visible()
        assert page.evaluate("""() => {
            const [a,b] = ["call","boatCall"].map(id => document.getElementById(id).getBoundingClientRect());
            return [a,b].every(r => r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight)
                && (a.left >= b.right || a.top >= b.bottom);
        }""")

    def speaking(name):
        assert radio.is_visible() and speaker.text_content() == name, state()
        assert page.locator("#portrait").is_visible() and button.is_hidden()
        assert page.locator("#talk").is_visible() and not markers()
        assert page.evaluate("""() => ["radio","talk","line"].every(id => {
            const r = document.getElementById(id).getBoundingClientRect();
            return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight;
        })""")

    def finish():
        for _ in range(6):
            if radio.is_hidden():
                return
            key("e")
        raise AssertionError("Conversation failed to finish")

    old = page.evaluate("boat129.previous()")
    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"repeat", old])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-boat');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    before, migrated = json.loads(old), json.loads(read("boat"))
    for field in ("network", "scenery", "career", "credits", "ground", "x", "y", "heard"):
        assert migrated[field] == before[field], field
    assert not markers() and not state()["near"]

    save = trial("Finn home")
    checkpoint = json.loads(save)
    assert checkpoint["scenery"] == {"warning": 360, "collapse": 0}
    assert checkpoint["career"]["outcome"] == "home" and checkpoint["credits"] == 45
    advance(5600)
    assert 606 < state()["collapse"] < 720 and not markers()
    key("f")
    assert not state()["story"]
    advance(600)
    assert state()["collapse"] == 720 and not state()["story"]
    assert markers() == all_four
    approach("Bea", "Talk to Bea")
    key("p")
    key("f")
    assert state()["paused"] and not state()["story"]
    key("p")
    key("Tab")
    key("f")
    assert not state()["story"]
    key("Escape")
    advance(50)
    key("f")
    speaking("Bea")
    assert "little boat" in line.text_content()
    key("e")
    speaking("Bosse")
    second = line.text_content()
    advance(350)
    page.reload()
    assert state()["paused"] and state()["story"] == "boatBea"
    key("p")
    advance(250)
    speaking("Bosse")
    assert line.text_content() == second
    key("e")
    assert "same arm" in line.text_content() and "pause" in line.text_content()
    finish()
    key("f")
    assert not state()["story"] and markers() == all_four - {"boatBea"}
    print("Migration, six-second cutoff, pause, backpack, and mid-scene reload passed")

    west(550)
    approach("Finn", "Verksta")
    key("e")
    assert page.locator("#counter").get_attribute("data-screen") == "foundry"
    key("Escape")
    advance(100)
    button.click(force=True)
    speaking("Finn")
    assert "coffee" in line.text_content()
    page.keyboard.down("e")
    advance(920)
    page.keyboard.up("e")
    assert not state()["story"] and markers() == {"boatNia", "boatMos"}
    west(2700)
    approach("Nia", "Blueprints")
    key("f")
    speaking("Nia")
    assert "gearbox" in line.text_content()
    page.locator("#talk").click(force=True)
    speaking("Bosse")
    key("e")
    assert "mill" in line.text_content()
    finish()
    assert markers() == {"boatMos"}
    page.reload()
    assert markers() == {"boatMos"} and not state()["story"]
    west(1060)
    approach("Mos", "Sell cargo")
    page.set_viewport_size({"width": 320, "height": 620})
    advance(120)
    approach("Mos", "Sell cargo")
    key("f")
    speaking("Mos")
    key("e")
    key("e")
    speaking("Mos")
    assert "camera" in line.text_content() and "waving" in line.text_content()
    page.evaluate("boat129.ready()")
    advance(200)
    assert page.evaluate("boat129.mill()")
    finish()
    assert not markers() and state()["logs"] == 2 and state()["credits"] == 45
    assert all_four.issubset(state()["heard"])
    key("e")
    assert page.locator("#counter").get_attribute("data-screen") == "buyer"
    key("Escape")
    advance(100)
    print("Westward route, remote handset, narrow layout, unread Mos, and original E actions passed")

    page.emulate_media(reduced_motion="reduce")
    assert page.evaluate("boat129.poses()")
    recorder = json.loads(trial("Recorder only"))
    assert recorder["career"]["outcome"] == "assigned" and recorder["credits"] == 140
    advance(6100)
    assert markers() == all_four - {"boatFinn"}
    west(650)
    key("f")
    assert not state()["near"] and not state()["story"] and state()["site"] == "foundry"
    assert read("repeat") == old and not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Reduced motion, recorder-only route, and practice export passed")
