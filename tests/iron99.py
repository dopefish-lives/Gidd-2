"""Iron run, furnace, steel installation and field-crafting capacity."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright,expect

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/iron99.js').read_text()+'</script>', 1)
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
    save = page.evaluate('iron99.practice()')
    key('Tab')
    with page.expect_file_chooser() as chooser:
        page.get_by_text('Import save',exact=True).click()
    chooser.value.set_files({'name':'test.json','mimeType':'application/json','buffer':save.encode()})
    page.get_by_text('Load this shift',exact=True).click()
    page.locator('#counter').wait_for(state='hidden')
    page.evaluate('iron99.legacy()')
    page.evaluate('iron99.smelt()')
    key('e')
    page.locator('.benchBook strong').filter(has_text='Steel drill bit').click()
    for i,name in enumerate(['Iron ingot','Coal','Scrap','Iron ingot']):
        piece=page.locator(f'.benchSources [data-item="{name}"]').first
        if '1 by 2' in piece.get_attribute('aria-label'):
            piece.hover()
            key('r')
        if piece.get_attribute('aria-pressed')!='true':
            piece.click()
        page.locator(f'[data-pattern="{i}"]').click()
    page.get_by_text('Craft & install',exact=True).click()
    key('Escape')
    page.evaluate('iron99.installed()')
    for mode,expected in [('blocked',[24,4,0]),('free',[24,3,3]),('merge',[24,3,24])]:
        page.evaluate('mode=>iron99.fill(mode)',mode)
        key('Tab')
        page.get_by_text('Field crafting',exact=True).click()
        page.locator('[data-recipe=rungs]').click()
        page.locator('.benchSources [data-item=Copper]').first.click()
        page.locator('[data-pattern="0"]').click(modifiers=["Shift"])
        craft=page.get_by_role('button',name='Craft ×3',exact=True)
        if mode=='blocked':
            expect(craft).to_be_disabled()
            expect(page.locator('.patternHint')).to_contain_text('1 × 2')
            page.get_by_text('Reset',exact=True).click()
        else:
            craft.click()
        key('Escape')
        assert page.evaluate('iron99.totals()')==expected,mode
    assert not errors,errors
    browser.close()
print('Migration, copper and steel gates, iron smelting, installation, dense yield and copper rungs OK')
