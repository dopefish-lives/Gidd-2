"""Chop with a real pointer, interrupt the cut, reload in flight and export practice."""
from datetime import datetime, timedelta, timezone
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/deadwood123.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
prefix = "gidd-2/restored/connected-45-"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    page.set_default_navigation_timeout(90000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(
        body=html, content_type="text/html; charset=utf-8"))
    start = datetime(2026, 1, 1, tzinfo=timezone.utc)
    page.clock.install(time=start)
    page.clock.pause_at(start + timedelta(seconds=3))
    page.goto("http://localhost/")
    page.evaluate("deadwood123.test()")
    print("Cloud edge, original grove, 90-tick fall, yields, overflow and regrowth passed")
    key = page.keyboard.press
    advance = page.clock.run_for

    def state():
        return page.evaluate("deadwood123.state()")

    def read(slot):
        return page.evaluate("key => localStorage.getItem(key)", prefix + slot)

    # A shift without a pending cut uses the .122 schema. Start a new browser
    # save from that slot, preserving its broadcast room and the original JSON.
    previous = page.evaluate("deadwood123.previous()")
    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"broadcast", previous])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-deadwood');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    assert json.loads(read("deadwood"))["broadcast"] == json.loads(previous)["broadcast"]
    assert read("broadcast") == previous

    key("r")
    trial = page.get_by_role("button", name="Start at the tree", exact=True)
    trial.evaluate("b => b.addEventListener('click', deadwood123.capture, {once:true})")
    trial.click(force=True)
    save = page.evaluate("deadwood123.save")
    assert not json.loads(save)["stumps"] and state()["sky"] == "lake"
    advance(300)
    page.mouse.move(*page.evaluate("deadwood123.point()"))
    advance(50)
    assert "5 wood" in page.locator("#blockTip").inner_text()
    page.mouse.down()
    advance(800)
    assert state()["chopping"] and not state().get("fall")
    page.mouse.up()
    advance(350)
    assert not state()["chopping"] and not state().get("fall") and state()["wood"] == 0
    page.mouse.down()
    advance(1250)
    page.mouse.up()
    falling = state()
    assert 20 <= falling["fall"]["ticks"] <= 40 and not falling["wood"]
    assert json.loads(read("deadwood"))["fallingTree"]["column"] == falling["fall"]["column"]
    key("p")
    advance(1200)
    assert state() == {**falling, "paused": True}
    key("p")
    page.reload()
    assert state() == falling, (state(), falling)
    advance(250)
    assert not state()["wood"] and state()["fall"]["ticks"] > falling["fall"]["ticks"]
    advance(450)
    paid = state()
    assert not paid.get("fall") and paid["wood"] == 5 and paid["trees"] == 1
    assert "fallingTree" not in json.loads(read("deadwood"))
    advance(1000)
    assert state() == paid and read("broadcast") == previous
    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Broadcast migration, interrupted axe, pause, reload in flight and single payout passed")
