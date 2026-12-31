"""Place a freight ladder in Chromium and follow a real Output stack to its shelf."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/freight116.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, has_touch=True, viewport={"width": 1280, "height": 720})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/*", lambda route: route.fulfill(body=html, content_type="text/html; charset=utf-8"))
    page.set_default_timeout(12000)
    page.set_default_navigation_timeout(30000)
    page.goto("http://localhost/")
    page.evaluate("freight116.limits()")
    key = page.keyboard.press
    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    key("r")
    page.get_by_role("button", name="Start at the freight ladder", exact=True).click()
    save = page.evaluate("freight116.practice()")
    page.wait_for_function("freight116.ready()")

    def state():
        return page.evaluate("freight116.state()")

    def point(depth, dx=0):
        return page.evaluate("freight116.point", [depth, dx])

    def drag(dx=0):
        page.mouse.move(*point(-3))
        page.mouse.down()
        page.mouse.move(*point(3, dx), steps=7)
        assert state()["dragging"], state()

    initial = state()
    assert initial["rungs"] == [-3] and initial["kits"] == 12, initial
    assert initial["queued"] == 3 and not initial["shipped"] and not initial["stored"], initial
    drag()
    page.locator("#blockTip").filter(has_text="6 kits").wait_for()
    key("Escape")
    page.mouse.up()
    assert state() == initial, state()

    # Cancelling a native touch gesture must release capture without placing.
    touch = page.context.new_cdp_session(page)
    for action, depth in [("touchStart", -3), ("touchMove", 3)]:
        x, y = point(depth)
        touch.send("Input.dispatchTouchEvent", {"type": action, "touchPoints": [{"x": x, "y": y}]})
    assert state() == {**initial, "dragging": True}, state()
    touch.send("Input.dispatchTouchEvent", {"type": "touchCancel", "touchPoints": []})
    touch.detach()
    assert state() == initial, state()

    # A click consumes one kit. A following run crosses that rung for free.
    page.mouse.click(*point(-2))
    clicked = state()
    assert clicked["rungs"] == [-3, -2] and clicked["kits"] == 11, clicked
    page.touchscreen.tap(*point(-2))
    assert state() == clicked, state()
    drag()
    assert state() == {**clicked, "dragging": True}, state()
    page.evaluate("freight116.obstruct(true)")
    page.mouse.up()
    blocked = state()
    assert blocked["rungs"] == [-3, -2, -1] and blocked["kits"] == 10, blocked
    assert blocked["queued"] == 3 and not blocked["dragging"], blocked
    page.evaluate("freight116.obstruct(false)")

    # End two columns to the right. Only the original vertical shaft is built.
    drag(2)
    page.locator("#blockTip").filter(has_text="4 kits").wait_for()
    assert state() == {**blocked, "dragging": True}, state()
    page.mouse.up()
    flight = page.wait_for_function(
        "() => {const s = freight116.state(); return s.shipped && s}"
    ).json_value()
    line = list(range(-3, 4))
    assert flight["route"] == flight["rungs"] == line, flight
    assert flight["kits"] == 6 and flight["built"] == initial["built"] + 6, flight
    assert flight["shipped"] == 3 and not flight["queued"] and not flight["stored"], flight
    page.wait_for_function("freight116.state().stored === 3")
    complete = state()
    assert not complete["dragging"] and not complete["queued"] and not complete["shipped"], complete
    page.reload()
    restored = state()
    for field in ("rungs", "kits", "built", "queued", "shipped", "stored"):
        assert restored[field] == complete[field], (field, restored, complete)
    assert not errors, errors
    browser.close()
    build.with_name(f"Gidd-2-{version}-practice.json").write_text(save)
    print("Ladder previews, limits, cancellation, release validation, freight delivery and reload passed")
