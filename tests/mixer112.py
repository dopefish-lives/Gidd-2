"""Offline Web Audio rendering, region changes and pause mixer controls."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/mixer112.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/*", lambda route: route.fulfill(body=html, content_type="text/html; charset=utf-8"))
    page.set_default_timeout(12000)
    page.set_default_navigation_timeout(30000)
    page.goto("http://localhost/")
    key = page.keyboard.press
    def state():
        return page.evaluate("mixer112.state()")
    def wait(condition):
        page.wait_for_function("() => {const s=mixer112.state();return "+condition+"}")
    def frozen():
        before=state()
        assert not before["playing"] and before["count"]==0,before
        page.wait_for_timeout(250)
        assert before["position"]==state()["position"]
        return before["position"]
    def resumed(offset):
        wait("s.playing")
        assert 0 <= state()["position"]-offset < 1

    page.evaluate("mixer112.render()")
    key("e")
    page.locator("#skip").click()
    key("r")
    page.get_by_role("button", name="Start at the soundcheck ladder").click()
    wait('s.region==="meadow" && s.level>.54')
    assert state()["quiet"] and state()["voice"]==.85
    page.keyboard.down("s")
    try:
        wait("s.atStop")
    finally:
        page.keyboard.up("s")
    wait('s.region==="shale" && s.count===2')
    wait("s.count===1")
    page.evaluate("mixer112.reaction()")
    wait("s.speaking && Math.abs(s.level-.55*.22)<.005")
    key("m")
    offset=frozen()
    assert state()["muted"]
    key("m")
    resumed(offset)
    key("e")
    page.locator("#rideHome").click()
    wait('s.region==="meadow" && s.count===2')
    key("p")
    offset=frozen()
    page.evaluate("mixer112.pauseBonus()")
    wait("s.pauseLoop")
    for w,h in [(375,667),(667,320),(1280,720)]:
        page.set_viewport_size(dict(width=w,height=h))
        assert page.locator("#paused").evaluate(
            "el=>el.scrollHeight<=el.clientHeight&&el.scrollWidth<=el.clientWidth")
        assert page.locator("#pauseMixer").is_visible()
    page.locator("#musicVolume").press("Home")
    assert state()["volume"]==0 and not state()["muted"] and not state()["pauseLoop"]
    page.locator("#pausedVoiceVolume").press("ArrowLeft")
    assert page.locator("#voiceVolume").input_value()=="84"
    page.locator("#quietMusic").uncheck()
    page.locator("#resume").click()
    assert frozen()==offset
    page.evaluate("mixer112.reaction()")
    wait("s.speaking && !s.playing")
    page.reload()
    page.locator("#hotbar").wait_for()
    current=state()
    assert current["volume"]==0 and not current["quiet"] and current["voice"]==.84
    key("p")
    page.locator("#musicVolume").press("End")
    page.locator("#resume").click()
    wait("s.level>.98")
    page.evaluate("mixer112.reaction()")
    wait("s.speaking && s.level>.98")
    key("p")
    page.locator("#quietMusic").check()
    page.locator("#resume").click()
    page.evaluate("mixer112.script()")
    wait("s.script && Math.abs(s.level-.22)<.01")
    page.locator("#skip").click()
    wait("!s.script && s.level>.97")
    # Hiding with a pack open bypasses the normal automatic P menu.
    key("Tab")
    page.locator("#counter").wait_for()
    page.evaluate("mixer112.hide(true)")
    offset=frozen()
    page.evaluate("mixer112.hide(false)")
    resumed(offset)
    assert not errors,errors
    browser.close()
    print("Stereo PCM loop, phase, crossfade, dwell, rides, ducking, mute, pause, visibility and preferences passed")
