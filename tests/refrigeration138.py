"""Verify the refrigeration line, the ice shelf practice shift, and the original survey rules."""
import json
from pathlib import Path
import shutil
from local_build import serve_game
from playwright.sync_api import sync_playwright, expect

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = "\n".join(Path(f"tests/{name}138.js").read_text() for name in ("refrigeration", "terrain", "frost"))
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
    assert page.evaluate("refrigeration138.cases()")
    print("Three steel cases, overflow, service ladders, and blocked construction passed")
    assert page.evaluate("refrigeration138.survey()")
    print("Off-route credit, four records, map, and save validation passed")
    assert page.evaluate("refrigeration138.sound()")
    print("Seven ice effects, three motor speeds, and music ducking passed")
    assert page.evaluate("testFrost138()")
    print("Heat, reversal, safe stops, ice load, water balance, and obstruction checks passed")
    runs = page.evaluate("testTerrain138()")
    assert [(r["route"], r["opened"]) for r in runs] == [
        ("straight", [0]), ("restore", []), ("jump", [1]), ("tunnel", []),
    ]
    print("Twelve seeds, both room orientations, and four descents passed", runs)

    key("r")
    trial = page.get_by_role("button", name="Start at the ice shelf", exact=True)
    trial.evaluate("b => b.addEventListener('click', refrigeration138.capture, {once:true})")
    trial.click()
    save = page.evaluate("refrigeration138.save")
    practice = json.loads(save)
    assert practice["groveSeed"] == 6 and practice["wolframDrill"]
    assert practice["network"]["second"] == {"x": 381, "y": 2012}
    assert len(practice["ground"]["tiles"]) == 2566
    expect(page.locator("#depth")).to_contain_text("2000 m")
    expect(page.locator("#route")).to_contain_text("10 m east")
    # Construct the previous two-row seal at 2,104 m, before the new sump,
    # pressure timers, and first-crossing marker existed.
    old = json.loads(save)
    floor = 12 + 2104
    del old["network"]["frost"]
    del old["ground"]["tiles"][floor:-2]
    old["water"]["wet"] = [cell for cell in old["water"]["wet"] if cell[0] < floor * 480]
    raw = json.dumps(old, separators=(",", ":"), ensure_ascii=False)
    prefix = "gidd-2/restored/connected-45-"
    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"seam", raw])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-frost');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    def saved():
        return json.loads(page.evaluate("key => localStorage.getItem(key)", prefix+"frost"))
    migrated = saved()
    for field in ("ground", "network", "water", "explored", "levels", "x", "y"):
        assert migrated[field] == practice[field], field
    page.evaluate("refrigeration138.offRoute()")
    page.wait_for_function("() => refrigeration138.chimes === 1")
    assert saved()["network"]["frost"]["survey"] == {"x": 50, "y": 2512}
    key("g")
    expect(page.locator('.surveyRows [data-marker="survey"]')).to_contain_text("End of the line")
    key("Escape")
    assert page.evaluate("refrigeration138.chimes") == 1
    print("Migrated .137 seal, crossing chime, automatic save, and first survey marker passed")
    key("r")
    page.get_by_role("button", name="Start at Defrost bay", exact=True).click()
    page.evaluate("refrigeration138.atWheel()")
    expect(page.locator("#call")).to_contain_text("Heat")
    key("e")
    page.wait_for_function("() => refrigeration138.current().ticks >= 90")
    assert page.evaluate("refrigeration138.current().mode") == "heat"
    page.mouse.click(*page.evaluate("refrigeration138.point()"))
    page.wait_for_function("() => refrigeration138.current().mode === 'cold'")
    page.wait_for_function("() => refrigeration138.current().restored")
    key("g")
    expect(page.locator('.surveyRows [data-marker="plant"]')).to_contain_text("Defrost bay")
    page.reload()
    room = page.evaluate("refrigeration138.current()")
    assert room["restored"] and room["mode"] is None and room["next"] == "heat"
    assert page.evaluate("key => localStorage.getItem(key)", prefix+"seam") == raw
    assert not errors, errors
    print("Ice shelf, E, Hand reversal, commissioning, survey marker, and reload passed")
    browser.close()

build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
