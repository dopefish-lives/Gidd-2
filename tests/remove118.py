"""Exercise the three .118 dismantling controls in offline Chromium."""
from pathlib import Path
import shutil
from playwright.sync_api import expect, sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/remove118.js").read_text()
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
    page.get_by_role("button", name="Start at the dismantling site", exact=True).click()
    save = page.evaluate("remove118.practice()")
    page.wait_for_function("remove118.ready()")

    def state():
        return page.evaluate("remove118.state()")

    def point(dx, dy):
        return page.evaluate("remove118.point", [dx, dy])

    def counts(expected):
        for tool, amount in zip(("brick", "shelf", "platform"), expected):
            expect(page.locator(f"#hotbar [data-tool={tool}] span")).to_have_text(str(amount))

    def preview(before, tool, count):
        page.locator("#blockTip").filter(has_text="Remove").filter(has_text=count).wait_for()
        assert state() == {**before, "removing": tool}, state()

    def drag(start, end, tool, count, button="right"):
        before = state()
        page.mouse.move(*point(*start))
        page.mouse.down(button=button)
        page.mouse.move(*point(*end), steps=8)
        preview(before, tool, count)

    new = list(range(-3, 3))
    old = list(range(3, 7))
    initial = state()
    assert initial["roof"] == new + old and initial["tracked"] == new, initial
    assert initial["shelves"] == [1, 2, 3, 4, 5] and initial["bridge"] == [-4, -3, -2, -1], initial
    assert initial["pack"] == [0, 0, 0] and initial["bank"] and not initial["drops"], initial
    assert initial["stored"] == [[4, -1, "copper", 3]], initial
    counts(initial["pack"])

    # Right-drag across identical Brick of different origins. Esc cancels
    # without opening a panel or committing the following pointerup.
    drag((-3, -4), (6, -4), "brick", "6 blocks")
    key("Escape")
    page.mouse.up(button="right")
    assert state() == initial, state()
    drag((-3, -4), (-1, -4), "brick", "3 blocks")
    page.mouse.up(button="right")
    half = state()
    assert half == {**initial, "roof": [0, 1, 2] + old, "tracked": [0, 1, 2], "pack": [3, 0, 0]}, half

    # Shift + left must not open the first shelf. Copper initially protects
    # the last two. Fill the second after preview and before releasing.
    page.keyboard.down("Shift")
    drag((1, -1), (5, -1), "shelf", "3 pieces", button="left")
    page.evaluate("remove118.occupyShelf()")
    page.mouse.up()
    page.keyboard.up("Shift")
    shelves = state()
    assert shelves == {
        **half,
        "shelves": [2, 3, 4, 5],
        "stored": [[2, -1, "scrap", 1]] + initial["stored"],
        "pack": [3, 1, 0],
    }, shelves

    # Touch the actual Remove button. Native pointer cancellation and a new
    # gesture should recover the four planks just once, leaving the bank.
    page.locator("#hotbar [data-tool=remove]").tap()
    selected = state()
    assert selected == {**shelves, "tool": "remove"}, selected
    touch = page.context.new_cdp_session(page)
    for ending in ("touchCancel", "touchEnd"):
        for action, dx in [("touchStart", -1), ("touchMove", -5)]:
            x, y = point(dx, 0)
            touch.send("Input.dispatchTouchEvent", {"type": action, "touchPoints": [{"x": x, "y": y}]})
        preview(selected, "platform", "4 planks")
        touch.send("Input.dispatchTouchEvent", {"type": ending, "touchPoints": []})
        if ending == "touchCancel":
            assert state() == selected, state()
    touch.detach()
    complete = state()
    assert complete == {**selected, "pack": [3, 1, 4], "bridge": []}, complete
    counts(complete["pack"])

    # Remaining player-placed Brick can still be recovered after reloading.
    # Neither a run nor a direct click may take the older adjacent roof.
    page.reload()
    page.wait_for_function("remove118.ready()")
    assert state() == complete, state()
    drag((0, -4), (6, -4), "brick", "3 blocks")
    page.mouse.up(button="right")
    finished = state()
    assert finished == {**complete, "pack": [6, 1, 4], "roof": old, "tracked": []}, finished
    counts(finished["pack"])
    page.mouse.click(*point(3, -4), button="right")
    assert state() == finished, state()
    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Right, Shift and touch removal, cancellations, shelf protection, refunds and tracked Brick reload passed")
