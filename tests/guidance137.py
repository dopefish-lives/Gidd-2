"""Nonblocking instruction playback, real input, and carry-over saves."""
from pathlib import Path
import shutil
from local_build import serve_game
from playwright.sync_api import sync_playwright, expect

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/guidance137.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    page.set_default_navigation_timeout(90000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    serve_game(page, html)
    page.goto("http://localhost/")
    assert page.evaluate("testGuidance137()")
    page.keyboard.press("e")
    page.evaluate("guidance137.start()")
    expect(page.locator("#radio.instruction")).to_be_visible()
    expect(page.locator("#talk")).to_be_hidden()
    expect(page.locator("#hotbar")).to_be_visible()
    start = page.evaluate("guidance137.state()[0]")
    page.keyboard.down("d")
    try:
        page.wait_for_function("start => {let [x,id,time,lock,speech] = guidance137.state();"
                               "return x>start+4 && id==='unpack' && time>0.15 && !lock && speech}",
                               arg=start, timeout=4000)
    finally:
        page.keyboard.up("d")
    assert not errors, errors
    print("Five voiced instructions, moving subtitles, queued saves, and overhead scrap passed")
    browser.close()
