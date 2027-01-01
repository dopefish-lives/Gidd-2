"""Verify the drilling cadence, both impact sounds, factory output, and practice shift."""
import json
from pathlib import Path
import shutil
from local_build import serve_game
from playwright.sync_api import sync_playwright, expect

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = "\n".join(Path(f"tests/{name}137.js").read_text() for name in ("seam", "factory"))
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
    assert page.evaluate("testFactory137()")
    print("Both pinned protection plans, fuel, stalled batches, and finished stock passed")
    assert page.evaluate("seam137.timing()")
    assert page.evaluate("seam137.faces()")
    page.emulate_media(reduced_motion="reduce")
    assert page.evaluate("seam137.sparks()") == [4, 4, 4, 4]
    page.emulate_media(reduced_motion="no-preference")
    assert page.evaluate("seam137.sparks()") == [4, 6, 8, 10]
    assert page.evaluate("seam137.pickups()")
    print("1,121 ticks, 40 strikes, seven copper, motor tiers, resets, and gates passed")
    assert page.evaluate("seam137.audio()")
    print("Both impact palettes and playback rates passed")
    key("r")
    trial = page.get_by_role("button", name="Start at the hanging gravel", exact=True)
    trial.evaluate("b => b.addEventListener('click', seam137.capture, {once:true})")
    trial.click()
    save = page.evaluate("seam137.save")
    practice = json.loads(save)
    assert practice["groveSeed"] == 7 and practice["levels"]["drill"] == 0
    assert not practice["copperDrill"] and page.evaluate("seam137.copper()") == 0
    expect(page.locator("#depth")).to_contain_text("37 m")
    # Simulate .136 data without pins or queued speech. Read its slot once,
    # write progress into the new one, and leave the old shift untouched.
    prefix = "gidd-2/restored/connected-45-"
    assert "pinnedPatterns" not in practice and not practice.get("story")
    page.evaluate("([key,data]) => localStorage.setItem(key,data)", [prefix+"lines", save])
    page.add_init_script("""if (!sessionStorage.migrated) {
        localStorage.removeItem('gidd-2/restored/connected-45-seam');
        sessionStorage.migrated = 'yes';
    }""")
    page.reload()
    migrated = json.loads(page.evaluate("key => localStorage.getItem(key)", prefix+"seam"))
    for field in ("ground", "network", "x", "y", "collected", "career", "levels", "heard"):
        assert migrated[field] == practice[field], field
    expect(page.locator("#depth")).to_contain_text("37 m")
    page.keyboard.down("d")
    try:
        page.wait_for_function("() => seam137.copper() === 7")
    finally:
        page.keyboard.up("d")
    assert page.evaluate("seam137.tally()") == [7, 9, 3, True]
    page.reload()
    assert page.evaluate("seam137.copper()") == 7
    assert page.evaluate("key => localStorage.getItem(key)", prefix+"lines") == save
    assert not errors, errors
    print("Practice start, keyboard run, tally, and reload passed")
    browser.close()

build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
