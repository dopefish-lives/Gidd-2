"""Bellstone, seismic charges and recycling in an offline browser."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright,expect

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/bell105.js').read_text()+'</script>', 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={'width':1280,'height':720})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.fulfill(body=html,content_type='text/html; charset=utf-8'))
    page.set_default_timeout(5000)
    page.set_default_navigation_timeout(30000)
    page.goto('http://localhost/')
    key = page.keyboard.press
    key('e')
    page.locator('#skip').click()
    page.locator('#hotbar').wait_for()
    print('Mixed wall, floor and ceiling replies',page.evaluate('bell105.verify()'),flush=True)
    page.evaluate('bell105.setup()')
    key('7')
    page.mouse.click(480,380)
    assert page.evaluate('bell105.count()')==[1,'sounding']
    page.mouse.click(480,380)
    assert page.evaluate('bell105.count()')==[1,'sounding']
    page.evaluate('bell105.next()')
    page.mouse.click(480,380)
    assert page.evaluate('bell105.count()')==[0,'hand']
    point=page.evaluate('bell105.room()')
    page.mouse.move(*point)
    page.mouse.down(button='right')
    page.wait_for_function('bell105.hits()>=4')
    page.mouse.up(button='right')
    assert not page.evaluate('bell105.recycled()')
    page.mouse.down()
    page.wait_for_function('bell105.hits()>=12',timeout=15000)
    assert not page.evaluate('bell105.recycled()')
    page.wait_for_function('bell105.recycled()')
    page.mouse.up()
    assert not errors,errors
    browser.close()
print('Bellstone protection, saved knocks, charges and held salvage OK')
