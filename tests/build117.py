"""Check .117 gestures on the live building site in offline Chromium."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/build117.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, has_touch=True, viewport={"width": 1280, "height": 720})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("http://localhost/", lambda route: route.fulfill(body=html, content_type="text/html; charset=utf-8"))
    page.set_default_timeout(12000)
    page.set_default_navigation_timeout(30000)
    page.goto("http://localhost/")
    key = page.keyboard.press
    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    key("r")
    page.get_by_role("button", name="Start at the building site", exact=True).click()
    save = page.evaluate("build117.practice()")
    page.wait_for_function("build117.ready()")

    def state():
        return page.evaluate("build117.state()")

    def point(dx, dy):
        return page.evaluate("build117.point", [dx, dy])

    def drag(start, end, price):
        before = state()
        page.mouse.move(*point(*start))
        page.mouse.down()
        page.mouse.move(*point(*end), steps=7)
        page.locator("#blockTip").filter(has_text=price).wait_for()
        assert state() == {**before, "dragging": before["tool"]}, state()

    def open_shelf(click):
        before = state()
        click(*point(2, -1))
        warehouse = page.locator('#counter[open][data-screen="warehouse"]')
        warehouse.wait_for()
        assert state() == {**before, "panel": "warehouse"}, state()
        page.locator("#leave").click()
        warehouse.wait_for(state="hidden")
        assert state() == before, state()

    initial = state()
    assert initial["shelves"] == [[2, -1]] and not initial["stored"], initial
    assert initial["stock"] == {"shelf": 12, "tube": 12, "planks": 12, "dirt": 12}, initial
    open_shelf(page.mouse.click)
    drag((2, -1), (4, -2), "2 pieces")
    key("Escape")
    page.mouse.up()
    assert state() == initial, state()

    # Start on the existing shelf with the shelf tool. The diagonal gesture
    # should add two horizontal cells for two kits and never open a dialog.
    touch = page.context.new_cdp_session(page)
    for action, cell in [("touchStart", (2, -1)), ("touchMove", (4, -2))]:
        x, y = point(*cell)
        touch.send("Input.dispatchTouchEvent", {"type": action, "touchPoints": [{"x": x, "y": y}]})
    page.locator("#blockTip").filter(has_text="2 pieces").wait_for()
    assert state() == {**initial, "dragging": "shelf"}, state()
    touch.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    touch.detach()
    extended = state()
    assert extended["shelves"] == [[2, -1], [3, -1], [4, -1]], extended
    assert extended["stock"]["shelf"] == 10 and not extended["panel"] and not extended["dragging"], extended
    open_shelf(page.touchscreen.tap)

    # This shelf is outside storage reach, but is a legal building anchor.
    # Extend upward until the awning. Nothing may be placed on its far side.
    page.mouse.click(*point(4, -1))
    assert state() == extended, state()
    drag((4, -1), (4, -5), "2 pieces")
    page.mouse.up()
    tall = state()
    assert tall["shelves"] == [[4, -3], [4, -2]] + extended["shelves"], tall
    assert tall["stock"]["shelf"] == 8 and not tall["panel"], tall

    # Level even with a steep gesture. Change stock after the four-plank quote.
    key("3")
    drag((-1, 0), (-4, -4), "4 planks")
    page.evaluate("build117.usePlanks()")
    page.mouse.up()
    short = state()
    assert short["platforms"] == [[-2, 0], [-1, 0]] and not short["stock"]["planks"], short
    key("5")
    page.mouse.click(*point(-2, -1))
    single = state()
    assert single["blocks"] == [[-2, -1]] and single["stock"]["dirt"] == 11, single

    # One elbow. The longer horizontal leg comes first. The terminal must
    # actually receive the stack through the placed glass tubes.
    key("2")
    drag((-3, -3), (1, -2), "6 pieces")
    page.mouse.up()
    connected = state()
    path = [[x, -3] for x in range(-3, 2)] + [[1, -2]]
    assert connected["tubes"] == initial["tubes"] + path, connected
    assert connected["stock"]["tube"] == 6 and not connected["dragging"], connected
    page.wait_for_function("build117.state().stored === 3")
    complete = state()
    page.reload()
    restored = state()
    for field in ("shelves", "tubes", "platforms", "blocks", "stock", "stored", "dragging"):
        assert restored[field] == complete[field], (field, restored, complete)
    # A click underfoot still raises Bosse. A drag from the same
    # cell cannot use that exception to place a line through him.
    page.wait_for_function("build117.ready()")
    key("5")
    page.mouse.move(*point(0, -1))
    page.mouse.down()
    page.locator("#blockTip").filter(has_text="Release to step up").wait_for()
    page.mouse.move(*point(-3, -1), steps=5)
    page.locator("#blockTip").filter(has_text="overlap you").wait_for()
    page.mouse.up()
    assert state()["blocks"] == single["blocks"], state()
    page.mouse.click(*point(0, -1))
    assert state()["blocks"] == [[-2, -1], [0, -1]] and state()["stock"]["dirt"] == 10, state()
    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Shelf clicks, mouse and touch runs, cancellation, release validation, tube freight and reload passed")
