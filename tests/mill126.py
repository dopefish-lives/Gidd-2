"""Render both loops, then walk and ride the live route with music turned down."""
from datetime import datetime, timedelta, timezone
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/mill126.js").read_text()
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
    assert page.evaluate("mill126.test()")
    print("Both loops, seams, 44.1/48 kHz, offsets, depth, speech and late decode passed")
    key = page.keyboard.press
    advance = page.clock.run_for

    def state():
        return page.evaluate("mill126.state()")

    def read(slot):
        return page.evaluate("key => localStorage.getItem(key)", prefix + slot)

    def hold(button, ms, settle=400):
        page.keyboard.down(button)
        advance(ms)
        page.keyboard.up(button)
        advance(settle)

    def click(name):
        page.get_by_role("button", name=name, exact=True).click(force=True)

    old = page.evaluate("mill126.previous()")
    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"moths", old])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-mill');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    migrated = json.loads(read("mill"))
    for field in ("scenery", "network", "ground", "credits", "beds"):
        assert migrated[field] == json.loads(old)[field], field

    key("r")
    trial = page.get_by_role("button", name="Start by the mill", exact=True)
    trial.evaluate("b => b.addEventListener('click', mill126.capture, {once:true})")
    trial.click(force=True)
    save = page.evaluate("mill126.save")
    assert json.loads(save)["scenery"] == {"collapse": 0, "warning": 0}
    advance(300)
    key("p")
    page.locator("#musicVolume").press("Home")
    key("p")
    assert state()["music"] == 0 and not state()["muted"]
    hold("Space", 70, 1050)
    hold("a", 585)
    filed = state()
    assert filed["lift"] and filed["logs"] == 2 and filed["scrap"] == 1, filed
    assert not filed["count"] and not filed["hits"]
    page.evaluate("mill126.ready()")
    advance(3300)
    assert 0 < state()["collapse"] < 606 and state()["count"] == 2, state()
    advance(5900)
    assert state()["collapse"] == 720 and state()["gain"] > 0
    hold("Space", 70, 1050)
    assert state()["hits"] == ["land"], state()
    for toggle in ["m", "p", "hidden"]:
        if toggle == "hidden":
            key("Tab")
            page.evaluate("mill126.hide(true)")
        else:
            key(toggle)
        paused = state()
        assert paused["count"] == 0 and not paused["gain"], paused
        advance(400)
        assert state()["position"] == paused["position"]
        if toggle == "hidden":
            page.evaluate("mill126.hide(false)")
            key("Tab")
            if page.locator("#counter").is_visible():
                key("Escape")
        else:
            key(toggle)
        advance(100)
        assert state()["count"] == 2 and state()["position"] >= paused["position"], state()
    print("Soot Moths migration, filings, landing, music at zero, mute, pause and visibility passed")
    hold("a", 585)
    assert state()["shaft"] and state()["scrap"] == 2 and state()["hits"] == ["land", "reward"], state()
    hold("s", 1550, 100)
    assert state()["depth"] == 14 and not state()["count"], state()
    hold("w", 1600, 200)
    assert state()["depth"] == 0 and state()["count"] == 2, state()
    hold("d", 485)
    assert state()["lift"], state()
    key("e")
    click("Ride down")
    advance(500)
    assert state()["depth"] == 67 and not state()["count"], state()
    page.mouse.click(*page.evaluate("mill126.locker()"))
    assert "locker" not in state()["hits"]
    click("Take all")
    assert state()["hits"].count("locker") == 1, state()
    key("Escape")
    hold("d", 250)
    assert 296 <= state()["x"] < 297, state()
    before = state()
    hold("s", 2200)
    mined = state()
    assert mined["copper"] > before["copper"] and not mined["count"], mined
    hits = mined["hits"][len(before["hits"]):]
    assert hits.count("chip") == 7 and "cut" in hits and hits.count("reward") == 1, hits
    page.evaluate("mill126.actions()")
    key("m")
    assert page.evaluate("!mill126.effectsPlaying()")
    key("r")
    click("Start by the mill")
    key("m")
    advance(150)
    assert not state()["count"] and not state()["position"]
    assert read("moths") == old
    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Ladder, deep locker, drill, cut, pickup, shift reset and practice export passed")
