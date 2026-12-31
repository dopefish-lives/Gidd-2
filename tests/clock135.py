"""Travel through the return works, read the slips, and export a playable approach."""
import json
from pathlib import Path
import shutil
from local_build import serve_game
from playwright.sync_api import sync_playwright, expect

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = "\n".join(Path(f"tests/{name}135.js").read_text() for name in ("terrain", "works", "clock"))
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
    trial = page.get_by_role("button", name="Start at D-01 · Time office", exact=True)
    trial.evaluate("b => b.addEventListener('click', clock135.capture, {once:true})")
    trial.click()
    save = page.evaluate("clock135.save")
    practice = json.loads(save)
    assert practice["wolframDrill"] and practice["groveSeed"] == 6
    assert len(practice["ground"]["tiles"]) == 2118
    for i in range(2):
        page.evaluate("i => clock135.atLocker(i)", i)
        key("e")
        expect(page.locator(".lockerPlate span")).to_have_text(f"D-01 / 0{i+1}")
        page.get_by_role("button", name="Take all", exact=True).click()
        text = "D-02 Compressor hall · 1611 m" if i else "Empty both lockers"
        expect(page.locator(".lockerPlate small")).to_contain_text(text)
        key("Escape")
    key("g")
    expect(page.locator('.surveyRows [data-marker="works"]')).to_contain_text("D-01")
    key("Escape")
    print("Time office practice, real locker transfers, and survey marker passed")
    assert page.evaluate("testTerrain135()")
    print("Old seals, compressed survey data, lower contact, and guarded seams passed")
    assert page.evaluate("testWorks135()")
    print("Punch, ventilation, compressor, valve timing, and mixing passed")
    assert page.evaluate("clock135.check()")
    print("Three consecutive ladder descents and independent crossing credit passed")
    assert page.evaluate("clock135.salvage()")
    print("Station salvage, bearings, archived slips, and blocked ladder passed")
    assert not errors, errors
    browser.close()
    Path(f"dist/Gidd-2-{version}-practice.json").write_text(save)
