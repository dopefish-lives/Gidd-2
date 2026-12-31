"""Kilometre survey, migration and wolfram tip."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/km110.js').read_text()+'</script>', 1)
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
    for deep, label in [(False,"996 m"),(True,"the wolfram seam")]:
        key("r")
        page.get_by_role("button", name="Start at "+label, exact=True).click()
        if not deep:
            assert not page.evaluate('km110.crossed()')
            page.keyboard.down("d")
            page.wait_for_function('km110.crossed()')
            page.keyboard.up("d")
            page.evaluate("km110.survey()")
    page.evaluate("km110.smelt()")
    key("e")
    for name,n in [("Wolfram plate",0),("Wolfram plate",8),("Scrap",4),("Silver contacts",5)]:
        piece=page.locator(f'.benchSources [data-item="{name}"]').first
        if '1 by 2' in piece.get_attribute('aria-label'):
            piece.hover()
            key('r')
        if piece.get_attribute('aria-pressed')!='true':
            piece.click()
        page.locator(f'.pattern [data-cell="{n}"]').click(button='right')
    page.get_by_text("Craft & install",exact=True).click()
    key("Escape")
    page.evaluate("km110.installed()")
    page.evaluate("km110.geology()")
    assert not errors,errors
    for deep,suffix in [(False,"practice"),(True,"seam")]:
        save=page.evaluate("deep=>km110.practice(deep)",deep)
        build.with_name(f"Gidd-2-{version}-{suffix}.json").write_text(save)
    browser.close()
    print("Kilometre survey, deep geology, save migration and wolfram tip passed")
