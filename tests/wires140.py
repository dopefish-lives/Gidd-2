"""Check Live Wires, the original vent graphics, and the 577 m practice shift."""
import gzip
import hashlib
import json
from pathlib import Path
import shutil
from local_build import serve_game
from playwright.sync_api import sync_playwright, expect

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = "\n".join(Path(f"tests/{name}140.js").read_text() for name in (
    "alternatives", "hazards", "replay", "wires",
))

# Compare the live vent pass against the surviving renderer on identical terrain.
vent = """
window.ventFrames = () => {
  const x = 15, y = t + 437;
  const game = {cols: 30, rows: y + 8, tiles: Array.from({length: y + 8}, () => new Uint8Array(30))};
  game.tiles[y][x] = PV;
  const offset = (x * 0.387 + y * 0.173) % 1;
  const ctx = oq(80, 112);
  const left = (x - 2) * Y, top = (y - 5) * Y;
  ctx.translate(-left, -top);
  const result = [];
  for (const cover of [0, iV, mA]) {
    game.tiles[y - 3][x] = cover;
    for (const phase of [0.2, 0.7, 0.92]) {
      ctx.clearRect(left, top, 80, 112);
      game.clock = (1 + phase - offset) * 4.6;
      Sw(ctx, game, left, top, 80, 112);
      result.push(ctx.canvas.toDataURL());
    }
  }
  return result;
};
"""

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    errors = []

    def open_game(path, script):
        page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
        page.set_default_navigation_timeout(90000)
        page.set_default_timeout(30000)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        serve_game(page, path.read_text().replace("</script>", script + "</script>", 1), errors)
        page.goto("http://localhost/")
        return page

    original = open_game(Path("originals/Gidd-2-0.0.92.html"), vent)
    reference = original.evaluate("ventFrames()")
    assert len(set(reference)) >= 5 and reference[:3] == reference[3:6]
    original.context.close()
    page = open_game(build, vent + hook)
    assert page.evaluate("ventFrames()") == reference
    print("Nine vent renders match the original .92 pixels")
    key = page.keyboard.press
    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    for setting in ("reduce", "no-preference"):
        page.emulate_media(reduced_motion=setting)
        assert page.evaluate("wires140.checkArt", setting == "reduce")
    print("Arc warning cells, discharge, scrolling, removal, and reduced motion passed")
    assert page.evaluate("testHazards140()")
    for hp in (37, 36, 20):
        page.evaluate("hazardHud140", hp)
        page.wait_for_function("""n => document.getElementById('health').textContent === n+' HP' &&
            document.getElementById('lifebar').style.width === n+'%' &&
            document.getElementById('vitals').classList.contains('critical') === (n <= 36)""", arg=hp)
    print("Arc and vent timing, protection, health, Statistics, healing, and cargo recovery passed")
    assert page.evaluate("testAlternatives140()")
    print("Three copper routes, dispatch credit, freight, and the Bellstone seal passed")
    assert page.evaluate("testArcRoute140()")
    print("24-second run with platforms, cover, refunds, and one fluorite passed")
    assert page.evaluate("wires140.saves()")
    print("Practice rooms on wet seeds and repeated saves with solid cover passed")

    key("r")
    trial = page.get_by_role("button", name="Start at the arc nodes", exact=True)
    trial.evaluate("b => b.addEventListener('click', wires140.capture, {once:true})")
    trial.click()
    save = page.evaluate("wires140.save")
    practice = json.loads(save)
    assert practice["clock"] == 0 and practice["groveSeed"] == 6 and practice["hp"] == 100
    assert (practice["x"], practice["y"]) == (6408, 9424)
    expect(page.locator("#depth")).to_contain_text("577 m")
    expect(page.locator("#region")).to_contain_text("Norrsken Deep")
    assert page.evaluate("wires140.cell()") == [0, 6, 24, 37]

    for tool, button, after in [
        ("platform", "left", [9, 6, 23, 37]),
        ("platform", "right", [0, 6, 24, 37]),
        ("dirt", "left", [8, 3, 24, 36]),
    ]:
        page.locator(f"#hotbar [data-tool={tool}]").click()
        page.mouse.click(*page.evaluate("wires140.point()"), button=button)
        assert page.evaluate("wires140.cell()") == after, tool
        key("Escape")
    page.reload()
    page.locator("#hotbar").wait_for()
    assert page.evaluate("wires140.cell()") == [8, 3, 24, 36]
    assert not errors, errors
    page.context.close()

    # The .139 release export is preserved independently of the current generator.
    raw = gzip.decompress(Path("tests/fixtures/clockin139.json.gz").read_bytes())
    assert hashlib.sha256(raw).hexdigest() == "3ef1596ff25ea316d4765eec588bed3df251f3776703809b6c14404d1594116a"
    prefix = "gidd-2/restored/connected-45-"
    old = prefix + "clockin"
    current = prefix + "wires"
    migrated = browser.new_page(offline=True)
    migrated.on("pageerror", lambda e: errors.append(str(e)))
    migrated.set_default_navigation_timeout(90000)
    serve_game(migrated, build, errors)
    migrated.add_init_script(f"localStorage.setItem('{old}', {json.dumps(raw.decode())});")
    migrated.goto("http://localhost/")
    migrated.locator("#hotbar").wait_for()
    read = "name => localStorage.getItem(name)"
    assert migrated.evaluate(read, old) == raw.decode()
    before = json.loads(raw)
    after = json.loads(migrated.evaluate(read, current))
    for field in ("ground", "water", "network", "career", "collected", "levels", "credits",
                  "hp", "stumps", "x", "y", "heard", "groveSeed", "explored", "array", "collar"):
        assert before[field] == after[field], field
    assert not errors, errors
    print("Original .139 ice shelf export migrated and retained in its own slot")
    browser.close()

build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
print("Platform, Dirt, reload, and the clean 577 m export passed")
