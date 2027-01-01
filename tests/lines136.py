"""Verify the streambed, broken freight crossings, and independent case rewards."""
import json
from pathlib import Path
import shutil
from local_build import serve_game
from playwright.sync_api import sync_playwright, expect

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = "\n".join(Path(f"tests/{name}136.js").read_text() for name in ("streambed", "lines"))
html = build.read_text().replace("</script>", hook + "</script>", 1)

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    page.set_default_navigation_timeout(90000)
    page.set_default_timeout(15000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    serve_game(page, html)
    page.goto("http://localhost/")
    key = page.keyboard.press
    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    key("r")
    page.get_by_role("button", name="Start at the hanging gravel", exact=True).click()
    expect(page.locator("#depth")).to_contain_text("37 m")
    assert page.evaluate("testStreambed136()")
    print("Stock copper timing, fossil, gravel release, gold, and old saves passed")
    key("r")
    trial = page.get_by_role("button", name="Start at D-01 · Time office", exact=True)
    trial.evaluate("b => b.addEventListener('click', lines136.capture, {once:true})")
    trial.click()
    save = page.evaluate("lines136.save")
    practice = json.loads(save)
    assert practice["wolframDrill"] and practice["groveSeed"] == 6
    assert practice["network"]["crossings"] == [dict(id=i, opened=False) for i in range(3)]
    assert page.evaluate("lines136.routes()")
    print("Eastbound and westbound jumps, high bridges, and lower approaches passed")
    assert page.evaluate("lines136.recovery()")
    print("Case payouts, recycling, overflow, and .135 migration passed")
    page.evaluate("lines136.ledge()")
    key("g")
    marker = page.locator('.surveyRows [data-marker="freight"]')
    expect(marker).to_contain_text("12 ladder kits")
    key("Escape")
    page.keyboard.down("d")
    try:
        expect(page.locator("#note")).to_contain_text("12 ladder kits recovered")
    finally:
        page.keyboard.up("d")
    key("g")
    expect(marker).to_contain_text("Case opened")
    key("Escape")
    page.reload()
    key("g")
    expect(marker).to_contain_text("Case opened")
    assert not errors, errors
    print("Keyboard drilling, survey state, D-01 practice export, and reload passed")
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
