"""Restore Clock In and export the reproducible seed 6 ice shelf practice shift."""
import json
from pathlib import Path
import shutil
from local_build import serve_game
from playwright.sync_api import sync_playwright, expect

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = "\n".join(Path(f"tests/{name}.js").read_text() for name in (
    "refrigeration138", "galleries139", "sump139", "timeclock139", "clockin139",
))
html = build.read_text().replace("</script>", hook + "</script>", 1)

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    page.set_default_navigation_timeout(90000)
    page.set_default_timeout(30000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    serve_game(page, html)
    page.goto("http://localhost/")
    key = page.keyboard.press
    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    assert page.evaluate("testGalleries139()")
    print("Galleries, migration, protected sites, and the timed descent passed")
    assert page.evaluate("testSump139()")
    print("Pressure, commissioning, the parcel, and the alternate ledge passed")
    assert page.evaluate("testTimeClock139()")
    print("Five cards, stereo answers, lift echo, three knocks, and scene reloads passed")
    assert page.evaluate("clockin139.invalid()")
    assert page.evaluate("clockin139.bench()") == 16

    key("e")
    for title, pieces in [
        ("Impact collar", [("Ceramic sleeve", [4, 6]), ("Rubber seal", [5])]),
        ("Ladder array", [("Ladder kit", [0, 0, 2, 2]), ("Copper coil", [5])]),
    ]:
        recipe = page.locator(".benchGrid button").filter(has_text=title)
        recipe.click()
        for name, cells in pieces:
            piece = page.locator(f'.benchSources [data-item="{name}"]').first
            piece.click()
            for cell in cells:
                page.locator(f'.pattern [data-cell="{cell}"]').click(button="right")
        page.get_by_text("Craft & install", exact=True).click()
        page.get_by_text(title + " installed", exact=True).wait_for()
        assert recipe.count() == 0
    key("Escape")
    assert page.evaluate("clockin139.installed()")
    page.reload()
    page.locator("#hotbar").wait_for()
    assert page.evaluate("clockin139.installed()")
    print("Save rejection, bench installation, impact damage, and ladder speeds passed")

    def start(site):
        key("r")
        page.get_by_role("button", name="Start at " + site, exact=True).click()

    start("DRAIN")
    expect(page.locator("#depth")).to_contain_text("2052 m")
    expect(page.locator("#route")).to_contain_text("DRAIN")
    for site, action, point, timer, flag, clue in [
        ("the personnel clock", "Punch in", "clock", "punch", "punched", "0471"),
        ("the end plate", "Listen", "plate", "listen", "listened", "Three knocks"),
    ]:
        start(site)
        expect(page.locator("#call")).to_contain_text(action)
        page.mouse.click(*page.evaluate("clockin139.point", point))
        page.wait_for_function(f"() => clockin139.log().{timer} >= 1")
        page.wait_for_function(f"() => clockin139.log().{flag}")
        page.reload()
        page.locator("#hotbar").wait_for()
        expect(page.locator("#call")).to_contain_text(action.split()[0] + " again")
        key("g")
        rows = page.locator(".surveyRows")
        marker = "punch" if point == "clock" else "plate"
        expect(rows.locator(f'[data-marker="{marker}"]')).to_contain_text(clue)
        if point == "plate":
            expect(rows.locator('[data-marker="survey"]')).to_contain_text("End of the line")
        key("Escape")
        key("e")
        page.wait_for_function(f"() => clockin139.log().{timer} >= 1")
        page.wait_for_function(f"() => clockin139.log().{timer} === -1")
    print("DRAIN, Hand, E, map records, replays, and reloads passed")

    key("r")
    trial = page.get_by_role("button", name="Start at the ice shelf", exact=True)
    trial.evaluate("b => b.addEventListener('click', refrigeration138.capture, {once:true})")
    trial.click()
    save = page.evaluate("refrigeration138.save")
    practice = json.loads(save)
    log = practice["network"]["frost"]
    assert practice["groveSeed"] == 6 and practice["wolframDrill"]
    assert practice["network"]["second"] == {"x": 381, "y": 2012}
    assert log["basin"] and all(log["galleries"].values())
    assert log["punch"] == log["listen"] == -1
    assert not any(log[k] for k in ("array", "collar", "listened", "punched", "released", "returned"))
    assert not errors, errors
    browser.close()

build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
print("Exported the clean ice shelf practice save")
