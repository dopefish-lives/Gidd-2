"""Reproduce the .140 storage limit and prove the manual export recovery route.

Run on the review commit with headless Chromium and default storage settings.
This is a historical comparison. It deliberately detects the .140 failure.
"""
import gzip
import json
from pathlib import Path
import shutil

from playwright.sync_api import sync_playwright, expect
from local_build import serve_game

build = Path("dist/Gidd-2-0.0.140.html")
prefix = "gidd-2/restored/connected-45-"
slots = {name: gzip.decompress(Path(f"tests/fixtures/{fixture}.json.gz").read_bytes()).decode()
         for name, fixture in [("frost", "frost138"), ("clockin", "clockin139")]}


def open_game(browser, names):
    # A new isolated context per trial. Never read or edit a user's browser.
    page = browser.new_page(offline=True)
    page.set_default_navigation_timeout(90000)
    page.on("pageerror", lambda error: errors.append(str(error)))
    serve_game(page, build, errors)
    for name in names:
        key = json.dumps(prefix + name)
        page.add_init_script(f"if (!localStorage.getItem({key})) "
                             f"localStorage.setItem({key}, {json.dumps(slots[name])});")
    page.goto("http://localhost/")
    return page


def slot(page, name):
    return page.evaluate("key => localStorage.getItem(key)", prefix + name)


def depth(page, metres):
    expect(page.locator("#depth")).to_contain_text(f"{metres} m")


def trial(browser, names):
    page = open_game(browser, names)
    page.locator("#hotbar").wait_for()
    depth(page, 2000)
    page.keyboard.press("r")
    page.get_by_role("button", name="Start at the arc nodes", exact=True).click()
    depth(page, 577)
    page.keyboard.press("i")
    export = page.get_by_role("button", name="Export save", exact=True)
    export.wait_for()
    persisted = slot(page, "wires") is not None
    status = "Autosave on this device" if persisted else "Browser storage unavailable · Session only"
    expect(page.locator("#counter")).to_contain_text(status)
    with page.expect_download() as save:
        export.click()
    raw = save.value.path().read_bytes()
    assert json.loads(raw)["y"] == 9424
    if not persisted:
        # Distinguish a full origin from an invalid save or a failed import.
        result = page.evaluate("""raw => {
            try {
                localStorage.setItem("quota-test", raw);
                localStorage.removeItem("quota-test");
                return "Saved";
            } catch (error) { return error.name; }
        }""", raw.decode())
        assert result == "QuotaExceededError", result
    for name in names:
        assert slot(page, name) == slots[name]
    page.reload()
    page.locator("#hotbar").wait_for()
    depth(page, 577 if persisted else 2000)
    page.context.close()
    print(f"Prior slots {names}. {status}. Reload at {577 if persisted else 2000} m.")
    return persisted, raw


with sync_playwright() as pw:
    errors = []
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    print("Chromium", browser.version)
    control, _ = trial(browser, ["clockin"])
    crowded, recovery = trial(browser, ["frost", "clockin"])
    page = open_game(browser, [])
    page.keyboard.press("e")
    page.locator("#skip").click()
    page.locator("#hotbar").wait_for()
    page.keyboard.press("i")
    with page.expect_file_chooser() as picker:
        page.get_by_role("button", name="Import save", exact=True).click()
    picker.value.set_files({"name": "recovered.json", "mimeType": "application/json", "buffer": recovery})
    page.get_by_role("button", name="Load this shift", exact=True).click()
    depth(page, 577)
    page.reload()
    page.locator("#hotbar").wait_for()
    depth(page, 577)
    assert json.loads(slot(page, "wires"))["y"] == 9424
    print("Manual export, import into a fresh profile, and reload at 577 m passed.")
    browser.close()
    assert not errors, errors
    assert control and not crowded, "This browser did not reproduce the historical quota boundary."
