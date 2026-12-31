"""Cross the final signal strip in play, keep the old shift and export the clearing."""
from datetime import datetime, timedelta, timezone
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/ashfall124.js").read_text()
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
    page.evaluate("ashfall124.test()")
    print("Grove, turf, tree masks, regrowth, surviving flowers and butterflies, ash and reduced motion passed")
    key = page.keyboard.press
    advance = page.clock.run_for

    def state():
        return page.evaluate("ashfall124.state()")

    def read(slot):
        return page.evaluate("key => localStorage.getItem(key)", prefix + slot)

    # A shift in the .123 slot may already have the mill and an axe fall.
    # Advancing it must leave the previous version's copy alone.
    old = page.evaluate("ashfall124.previous()")
    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"deadwood", old])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-ashfall');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    assert state()["dry"] and state()["station"]
    assert json.loads(read("ashfall"))["fallingTree"] == json.loads(old)["fallingTree"]
    advance(650)
    assert state()["trees"] == 1 and state()["wood"] == 5

    key("r")
    trial = page.get_by_role("button", name="Start at ashfall", exact=True)
    trial.evaluate("b => b.addEventListener('click', ashfall124.capture, {once:true})")
    trial.click(force=True)
    save = page.evaluate("ashfall124.save")
    assert json.loads(save)["scenery"] == {"collapse": 0, "warning": 360}
    advance(3000)
    midway = state()
    assert 345 <= midway["collapse"] <= 365 and not midway["dry"], midway
    key("p")
    advance(1200)
    assert state() == {**midway, "paused": True}
    key("p")
    advance(2450)
    assert state()["dry"] and not state()["station"], state()
    page.reload()
    assert state()["dry"] and not state()["station"]
    advance(900)
    assert state()["station"] and state()["collapse"] == 720
    page.mouse.move(*page.evaluate("ashfall124.point()"))
    advance(80)
    assert "5 wood" in page.locator("#blockTip").inner_text()
    page.mouse.down()
    advance(1100)
    page.mouse.up()
    assert state()["wood"] == 0
    advance(850)
    assert state()["wood"] == 5 and state()["trees"] == 1
    assert read("deadwood") == old
    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Old worksite migration, practice, pause, reload, station and bare tree harvest passed")
