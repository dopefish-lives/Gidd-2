"""Tour all six natural ledges via the lift and check the music after each ride."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

stops = [
    ("Topsoil", 44, "shale"),
    ("Grey rock", 333, "stone"),
    ("Svavel Rift", 432, "rift"),
    ("Norrsken Deep", 650, "aurora"),
    ("Faulted rock", 793, "fault"),
    ("Lower Svavel Rift", 1115, "core"),
]
version = Path("VERSION").read_text().strip()
build = Path(f"dist/Gidd-2-{version}.html")
hook = Path("tests/tour113.js").read_text()
html = build.read_text().replace("</script>", hook + "</script>", 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={"width": 1280, "height": 720})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/*", lambda route: route.fulfill(body=html, content_type="text/html; charset=utf-8"))
    page.set_default_timeout(15000)
    page.set_default_navigation_timeout(30000)
    page.goto("http://localhost/")
    key = page.keyboard.press

    def listen(region):
        page.wait_for_function(
            "region => {const s=tour113.state(); return s.playing && s.region===region}",
            arg=region,
        )
        state = page.evaluate("tour113.state()")
        assert state["safe"], state
        state["clock"] = page.evaluate("tour113.checkLoop()")
        return state

    key("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    key("r")
    page.get_by_role("button", name="Start the biome tour", exact=True).click()
    start = listen("meadow")
    assert start["town"]
    origin = start["clock"]
    page.evaluate("tour113.practice()")
    for index, (name, depth, track) in enumerate(stops):
        key("e")
        page.locator("#counter").get_by_text(name, exact=True).wait_for()
        page.get_by_role("button", name="Ride down", exact=True).nth(index).click()
        current = listen(track)
        assert current["clock"] == origin
        assert current["name"] == current["biome"] == name, current
        assert current["depth"] == depth, current
        if index == len(stops) - 1:
            # Resume the same build 45 tour from .113 and leave that slot intact.
            page.add_init_script("""{
                const key = "gidd-2/restored/connected-45-";
                window.oldTour = localStorage.getItem(key + "channel13");
                localStorage.setItem(key + "biomes", window.oldTour);
                localStorage.removeItem(key + "channel13");
            }""")
            page.reload()
            page.locator("#hotbar").wait_for()
            assert page.evaluate("""() => {
                const key = "gidd-2/restored/connected-45-";
                return localStorage.getItem(key + "biomes") === window.oldTour &&
                    JSON.parse(localStorage.getItem(key + "channel13")).network.stops.length === 6;
            }""")
            # Unlock audio in browsers that require a gesture after reload.
            key("e")
            resumed = listen(track)
            assert resumed["name"] == name
            origin = resumed["clock"]
        else:
            key("e")
        page.locator("#rideHome").click()
        returned = listen("meadow")
        assert returned["town"] and returned["clock"] == origin
    assert not errors, errors
    browser.close()
    print("Biome tour, six checkpoint rides, regional music and reload passed")
