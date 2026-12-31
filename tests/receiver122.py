"""Walk the cable, read the 25 labels and salvage the bank in offline Chromium."""
from pathlib import Path
import json
import shutil
from playwright.sync_api import sync_playwright, expect

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/receiver122.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
names = (
    "Sundvik Berghem Haga Svanholm Tjärnö Solbacka Ängsby Ljusdal Västervik Bruket "
    "Granlid Norrhamn Mellanland Österdal Kallvik Myrheden Lövsta Åsby Skogås "
    "Sandudden Nyhamn Fårö Kopparvik Tallnäs Söderled"
).split()
bank = [[f"{i:02}{name}", i != 13] for i, name in enumerate(names, 1)]
story = [2, 45, "home", 720]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    page.set_default_navigation_timeout(90000)
    page.set_default_timeout(15000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(
        body=html, content_type="text/html; charset=utf-8"))
    page.goto("http://localhost/")
    page.evaluate("receiver122.inventory()")
    key = page.keyboard.press

    def state():
        return page.evaluate("receiver122.state()")

    def wait(test):
        return page.wait_for_function(
            "() => { const s = receiver122.state(); return (" + test + ") && s }"
        ).json_value()

    def walk(button, test):
        page.keyboard.down(button)
        try:
            wait(test)
        finally:
            page.keyboard.up(button)
        page.wait_for_function("() => receiver122.stopped()")

    def inspect():
        expect(page.locator(".relayDocket h3")).to_have_text("Line 13")
        expect(page.get_by_role("img", name="Leave the birds on.")).to_be_visible()
        assert page.evaluate("receiver122.bank()") == bank
        assert state()["story"] == story

    key("e")
    page.locator("#skip").click()
    key("r")
    start = page.get_by_role("button", name="Start at the broadcast station", exact=True)
    start.evaluate("b => b.addEventListener('click', receiver122.capture, {once:true})")
    start.click()
    save = page.evaluate("receiver122.save")
    assert not json.loads(save)["broadcast"]["inspected"]
    initial = wait("s.call")
    assert initial["depth"] == 89 and initial["junction"] == "Cable junction", initial
    assert initial["story"] == story and not initial["inspected"], initial
    walk("d", "s.east >= 8")
    assert state()["desk"]
    key("e")
    inspect()
    assert state()["inspected"]
    for width, height in [(780, 615), (390, 844), (320, 620)]:
        page.set_viewport_size({"width": width, "height": height})
        inspect()
    page.set_viewport_size({"width": 1280, "height": 720})
    key("Escape")

    # Reload before striking. A short right hold cancels, then Hand gets
    # one reward only after the fifteenth strike.
    page.reload()
    page.locator("#hotbar").wait_for()
    key("x")  # Unlock audio without pausing a shift that already has Hand.
    if not state()["hand"]:
        key("Escape")
    assert wait("s.call")["inspected"]
    point = page.evaluate("receiver122.point()")
    page.mouse.move(*point)
    page.mouse.down(button="right")
    wait("s.strikes >= 3")
    page.mouse.up(button="right")
    assert not state()["gone"] and state()["strikes"] == 0
    page.mouse.down()
    partial = wait("s.strikes >= 12")
    assert not partial["gone"] and partial["scrap"] == initial["scrap"]
    paid = wait("s.gone && !s.call")
    page.mouse.up()
    assert paid["scrap"] == initial["scrap"] + 10 and paid["story"] == story
    key("c")
    page.locator('#codexTabs [data-group="Expedition"]').click()
    page.locator('#codexIndex [data-entry="line-13"]').click()
    expect(page.locator("#codexPage")).to_contain_text("Leave the birds on.")
    key("Escape")
    walk("a", "s.junction")
    key("e")
    page.locator("#rideHome").click()
    assert wait("s.lift")["gone"]
    page.reload()
    page.locator("#hotbar").wait_for()
    key("e")
    page.get_by_role("button", name="Broadcast receiver · Line 13").click()
    inspect()
    assert state()["gone"] and state()["scrap"] == paid["scrap"] and not state()["call"]
    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Cable junction, 25 feeds, Line 13, Codex, salvage and lift copy passed")
