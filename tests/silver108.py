"""Silver seam, factory, sensor and target checks."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright,expect

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/silver108.js').read_text()+'</script>', 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={'width':1280,'height':720})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.fulfill(body=html,content_type='text/html; charset=utf-8'))
    page.set_default_timeout(5000)
    page.goto('http://localhost/')
    key = page.keyboard.press
    key('e')
    page.locator('#skip').click()
    page.locator('#hotbar').wait_for()
    save = page.evaluate('silver108.practice()')
    key('r')
    page.get_by_role('button',name='Start at the silver seam',exact=True).click()
    key('7')
    for _ in range(2):
        page.mouse.click(520,370)
        expect(page.locator('#note')).to_have_text('↙ SW · ▮▮▯ · Pump 04')
        assert page.evaluate('silver108.state()')==['sensor',1,2,0]
    page.reload()
    page.locator('#hotbar').wait_for()
    assert page.evaluate('silver108.state()')==['sensor',1,2,0]
    print('Silver seam depths',page.evaluate('silver108.verify()'),flush=True)
    page.evaluate('silver108.process()')
    key('e')
    page.locator('.benchBook strong').filter(has_text='Vibration sensor').click()
    for i,name in enumerate(['Scrap','Silver contacts','Scrap']):
        piece=page.locator(f'.benchSources [data-item="{name}"]').first
        if piece.get_attribute('aria-pressed')!='true':
            piece.click()
        page.locator(f'[data-pattern="{i}"]').click(button='right')
    page.get_by_role('button',name='Craft ×1',exact=True).click()
    key('Escape')
    assert page.evaluate('silver108.state()')[1:]==[2,0,0]
    key('Tab')
    page.locator('.cargoBoard [data-item="Vibration sensor"]').first.click()
    page.locator('.equipCargo').first.click()
    page.locator('#counter').wait_for(state='hidden')
    assert page.evaluate('silver108.state()')==['sensor',2,0,0]
    page.mouse.click(520,370)
    expect(page.locator('#note')).to_have_text('Use underground')
    assert not errors,errors
    browser.close()
    Path(f'dist/Gidd-2-{version}-practice.json').write_text(save)
print('Silver mining, migration, contacts, bench, sensor ranges and retirement OK')
