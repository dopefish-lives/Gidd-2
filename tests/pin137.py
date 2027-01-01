"""Pin folding bench guides, keep reservations, and install a pinned fitting."""
from pathlib import Path
import shutil
from local_build import serve_game
from playwright.sync_api import sync_playwright, expect

version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/pin137.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720}, has_touch=True)
    page.set_default_navigation_timeout(90000)
    page.set_default_timeout(12000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    serve_game(page, html)
    page.goto("http://localhost/")
    assert page.evaluate("testPin137()")
    print("Independent motor tiers, import validation, and unpinned saves passed")

    def book(name):
        return page.locator(".benchGrid button").filter(has_text=name)

    def saved():
        return page.evaluate("testPin137.saved()")

    pin = page.locator(".patternPin")
    cards = page.locator(".pinnedPatterns strong")
    stock = page.locator(".patternStock")
    craft = page.locator(".benchActions .primary")
    key = page.keyboard.press
    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    key("r")
    page.get_by_role("button", name="Start at the 300 m ladder", exact=True).click()
    key("e")
    expect(pin).to_be_hidden()
    book("Ladder counterweight").click()
    expect(stock).to_contain_text("Paver 3/3")
    scrap = page.locator('.benchSources [data-item="Scrap"]').first
    scrap.click()
    page.locator('.pattern [data-cell="0"]').click(button="right")
    pin.focus()
    key("Enter")
    expect(pin).to_have_attribute("aria-pressed", "true")
    expect(page.locator('.pattern [data-cell="0"]')).to_have_text("×1")
    expect(stock).to_contain_text("Scrap 2/2")
    expect(book("Ladder counterweight")).to_have_count(1)
    book("Vibration sensor").click()
    expect(stock.locator(".short")).to_have_text("Silver contacts 0/1")
    pin.click()
    expect(craft).to_be_disabled()
    page.get_by_role("button", name="Free grid", exact=True).click()
    scrap.click()
    page.locator('.pattern [data-cell="5"]').click(button="right")
    expect(pin).to_have_accessible_name("Pin Salvaged ladder")
    pin.click()
    expect(craft).to_be_enabled()
    order = ["Ladder counterweight", "Vibration sensor", "Salvaged ladder"]
    expect(cards).to_have_text(order)
    assert saved() == [["counterweight", "sensor", "salvage"], 2, 3, False]
    page.reload()
    page.locator("#hotbar").wait_for()
    key("e")
    expect(cards).to_have_text(order)
    expect(page.locator(".pattern .filled")).to_have_count(0)
    print("Free grid, reservations, material counts, and pin order survived reload")

    book(order[0]).click()
    for item, cells in [("Scrap", [0, 2]), ("Paver", [1, 5, 9])]:
        page.locator(f'.benchSources [data-item="{item}"]').first.click()
        for cell in cells:
            page.locator(f'.pattern [data-cell="{cell}"]').click(button="right")
    craft.click()
    expect(cards).to_have_text(order[1:])
    expect(book(order[0])).to_have_count(0)
    expect(book(order[2])).to_contain_text("Missing parts")
    assert saved() == [["sensor", "salvage"], 0, 0, True]

    page.set_viewport_size({"width": 320, "height": 620})
    book(order[1]).tap()
    expect(pin).to_have_accessible_name("Unpin Vibration sensor")
    pin.tap()
    expect(cards).to_have_text(order[2:])
    expect(book(order[1])).to_have_count(1)
    assert saved() == [["salvage"], 0, 0, True]
    assert page.locator("#shelves").evaluate("el => el.scrollWidth <= el.clientWidth")
    assert not errors, errors
    browser.close()
    print("Installed fitting retired, remaining pins updated, and phone unpin passed")
