"""Pump 04 offline release checks."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/drowned107.js').read_text()+'</script>', 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={'width':1280,'height':720})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.fulfill(body=html,content_type='text/html; charset=utf-8'))
    page.set_default_timeout(10000)
    page.goto('http://localhost/')
    key = page.keyboard.press
    key('e')
    page.locator('#skip').click()
    page.locator('#hotbar').wait_for()
    save = page.evaluate('drowned107.practice()')
    key('r')
    page.get_by_role('button',name='Start at Pump 04',exact=True).click()
    page.wait_for_timeout(650)
    def state():
        return page.evaluate('drowned107.state()')
    def click(x):
        page.mouse.click(*page.evaluate('drowned107.cell',x))
    assert state()==[384,False,None,1,12,2],state()
    key('1')
    click(-6)
    key('2')
    click(-7)
    click(-8)
    key('3')
    click(-9)
    key('Escape')
    click(-9)
    key('2')
    click(-10)
    page.wait_for_timeout(650)
    assert state()==[384,False,True,0,9,1],(state(),errors)
    page.reload()
    page.locator('#hotbar').wait_for()
    page.wait_for_timeout(500)
    assert state()==[384,False,True,0,9,1],state()
    key('Escape')
    click(-9)
    page.wait_for_function('drowned107.state()[1]',timeout=25000)
    assert state()[0]<=288 and not state()[2],state()
    print('Tank depths',page.evaluate('drowned107.verify()'))
    assert not errors,errors
    browser.close()
    Path(f'dist/Gidd-2-{version}-practice.json').write_text(save)
print('Pressure, buckets, cuts, bench gating, plumbing, valve and reload OK')
