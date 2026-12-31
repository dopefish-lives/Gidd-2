"""Dispatch Yard freight, archive and salvage."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright,expect

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/dispatch109.js').read_text()+'</script>', 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={'width':1280,'height':720})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.fulfill(body=html,content_type='text/html; charset=utf-8'))
    page.set_default_timeout(12000)
    page.set_default_navigation_timeout(30000)
    page.goto('http://localhost/')
    key = page.keyboard.press
    key('e')
    page.locator('#skip').click()
    page.locator('#hotbar').wait_for()
    save=page.evaluate('dispatch109.practice()')
    key('r')
    page.get_by_role('button',name='Start at Dispatch Yard',exact=True).click()
    key('e')
    wait=page.wait_for_function
    wait('dispatch109.room().ride==="riding"')
    page.reload()
    page.locator('#hotbar').wait_for()
    wait('dispatch109.room().board && dispatch109.room().ride==="none"',timeout=25000)
    key('e')
    wait('dispatch109.room().park')
    page.keyboard.down('d')
    wait('dispatch109.local()>=32.2')
    page.keyboard.up('d')
    key('e')
    wait('dispatch109.room().archive')
    page.keyboard.down('a')
    wait('dispatch109.local()<=30')
    page.keyboard.up('a')
    # The isolator requests a stop. A moving loader finishes its trip
    # before the track can accept the first salvage strike.
    wait('dispatch109.parked()')
    page.wait_for_timeout(500)
    point=page.evaluate('dispatch109.track()')
    page.mouse.move(*point)
    page.mouse.down(button='right')
    wait('dispatch109.hits()>3')
    page.mouse.up(button='right')
    assert not page.evaluate('dispatch109.room().scrapped')
    page.mouse.down()
    wait('dispatch109.hits()>=12')
    assert not page.evaluate('dispatch109.room().scrapped')
    wait('dispatch109.room().scrapped')
    page.mouse.up()
    assert page.evaluate('dispatch109.scrap()')==10
    print('Yard depths',page.evaluate('dispatch109.verify()'))
    assert not errors,errors
    browser.close()
print('Loader, ride timing, jumping, push, archive, isolator, Codex and salvage OK')
