"""First 100 m, ration locker and freight."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/first111.js').read_text()+'</script>', 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={'width':1280,'height':720})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.fulfill(body=html,content_type='text/html; charset=utf-8'))
    page.set_default_timeout(12000)
    page.goto('http://localhost/')
    key = page.keyboard.press
    key('e')
    page.locator('#skip').click()
    page.locator('#hotbar').wait_for()
    def start(name):
        key("r")
        page.get_by_role("button",name="Start at the "+name,exact=True).click()
    def state():
        return page.evaluate("first111.state()")
    def move(button,condition):
        page.keyboard.down(button)
        try:
            page.wait_for_function("()=>"+condition)
        finally:
            page.keyboard.up(button)
    start("ration hatch")
    assert state()["hatch"]
    def story(name):
        page.wait_for_function(f'first111.state().story==="{name}"')
        if name=="lunch": page.wait_for_function("first111.state().ready",timeout=22000)
        else: page.locator("#skip").click()
    story("shaft")
    key("e")
    page.wait_for_function('first111.state().ready&&first111.state().pantry==="open"')
    move("s","first111.state().depth===14")
    page.wait_for_timeout(250)
    page.evaluate("first111.salvage()")
    move("d","first111.state().locker")
    story("expiry")
    key("e")
    story("lunch")
    assert state()["seed"]==1 and state()["pantry"]=="seeds"
    page.reload()
    page.wait_for_function('first111.state().pantry==="seeds"')
    page.evaluate("first111.alignLadder()")
    move("w","first111.state().depth===0")
    start("copper fork")
    assert state()["depth"]==47
    move("a","first111.state().copper>0")
    page.evaluate("first111.freight()")
    before=state()
    key("e")
    dirt=page.locator('.trade .cargoPiece[data-item=Dirt]').first
    dirt.click(button="right")
    assert "7 Dirt stays" in page.locator(".chute").inner_text()
    assert state()["dirt"]==27
    page.locator(".clearLoad").click()
    dirt.click(button="right")
    page.get_by_text("Sell cargo · 2 ¤",exact=True).click()
    assert state()["credits"]==before["credits"]+2 and state()["dirt"]==7
    dirt.click(button="right")
    assert page.locator(".dispatch").is_disabled()
    page.locator(".chute button").click()
    assert state()["dirt"]==7
    key("Escape")
    page.evaluate("first111.prices()")
    page.evaluate("first111.terrain()")
    assert not errors,errors
    for hatch,suffix in [(False,"practice"),(True,"hatch")]:
        save=page.evaluate("value=>first111.practice(value)",hatch)
        build.with_name(f"Gidd-2-{version}-{suffix}.json").write_text(save)
    browser.close()
    print("Ration hatch, shallow outcrops, migration and whole-lot freight passed")
