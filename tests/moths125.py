"""Test insect and flower art, hover, motion preferences and the portable meadow start."""
from datetime import datetime, timedelta, timezone
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/moths125.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
prefix = "gidd-2/restored/connected-45-"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720},
                            reduced_motion="no-preference")
    page.set_default_navigation_timeout(90000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(
        body=html, content_type="text/html; charset=utf-8"))
    start = datetime(2026, 1, 1, tzinfo=timezone.utc)
    page.clock.install(time=start)
    page.clock.pause_at(start + timedelta(seconds=3))
    page.goto("http://localhost/")
    old = page.evaluate("moths125.test()")
    print("Both sides of the reveal, four moth paths, three poses, petals and same-seed reload passed")

    def read(slot):
        return page.evaluate("key => localStorage.getItem(key)", prefix + slot)

    advance = page.clock.run_for

    def hover(insect, label):
        point = page.evaluate("v => moths125.point(v)", insect)
        page.mouse.move(*point)
        advance(35)
        tip = page.locator("#blockTip")
        assert tip.is_visible() and tip.text_content() == label, (point, tip.text_content(), label)

    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"ashfall", old])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-moths');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    migrated = json.loads(read("moths"))
    for field in ("scenery", "broadcast", "network", "ground", "credits", "beds"):
        assert migrated[field] == json.loads(old)[field], field
    page.keyboard.press("r")
    trial = page.get_by_role("button", name="Start by the butterflies", exact=True)
    trial.evaluate("b => b.addEventListener('click', moths125.capture, {once:true})")
    trial.click(force=True)
    save = page.evaluate("moths125.save")
    assert json.loads(save)["scenery"] == {"collapse": 0, "warning": 360}
    advance(300)
    hover(True, "Butterfly")
    hover(False, "Wildflower")
    advance(6200)
    hover(True, "Soot moth")
    hover(False, "Wilted flower")
    page.emulate_media(reduced_motion="reduce")
    page.set_viewport_size({"width": 390, "height": 844})
    advance(1100)
    hover(True, "Soot moth")
    advance(500)
    assert page.locator("#blockTip").inner_text() == "Soot moth"
    hover(False, "Wilted flower")
    page.reload()
    advance(200)
    hover(True, "Soot moth")
    assert read("ashfall") == old
    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Ashfall migration, desktop and narrow hover, reduced motion and practice export passed")
