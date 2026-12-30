"""Hotbar food and returned containers in an offline browser."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright,expect

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/rations106.js').read_text()+'</script>', 1)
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
    save = page.evaluate('rations106.practice()')
    key('Tab')
    with page.expect_file_chooser() as chooser:
        page.get_by_text('Import save',exact=True).click()
    chooser.value.set_files({'name':'test.json','mimeType':'application/json','buffer':save.encode()})
    page.get_by_text('Load this shift',exact=True).click()
    page.locator('#counter').wait_for(state='hidden')
    page.evaluate('rations106.verify()')
    def state():
        return page.evaluate('rations106.state()')
    def eat():
        page.mouse.click(520,370)
    def button(label):
        return page.get_by_role('button',name=label,exact=True)
    def pattern():
        for name,n in [('Sand',1),('Sand',2),('Gravel',5),('Water bucket',6)]:
            source=page.locator(f'.benchSources [data-item="{name}"]').first
            if source.get_attribute('aria-pressed')!='true':
                source.click()
            page.locator(f'.pattern [data-cell="{n}"]').click(button='right')
    assert state()==[45,'hand',2,2,1,0,0,0],state()
    page.evaluate('rations106.unbind()')
    for item in ['Tomato','Drinking water']:
        key('Tab')
        assert not page.get_by_text('Filter & drink').count()
        assert not page.get_by_text('Eat tomato',exact=False).count()
        page.locator(f'.cargoBoard [data-item="{item}"]').first.click()
        page.locator('.equipCargo').first.click()
        page.locator('#counter').wait_for(state='hidden')
    key('7')
    eat()
    assert state()==[75,'tomato',1,2,1,0,1,0],state()
    key('8')
    eat()
    assert state()==[80,'drink',1,1,1,0,1,1],state()
    eat()
    assert state()==[85,'hand',1,0,1,0,1,2],state()
    key('7')
    eat()
    assert state()==[100,'hand',0,0,1,0,2,2],state()
    key('Tab')
    key('Tab')
    button('Drinking water pattern').click()
    pattern()
    button('Craft ×8').click()
    expect(page.locator('.cargoPiece.crafted')).to_have_count(2)
    key('Escape')
    key('8')
    eat()
    assert state()==[100,'drink',0,8,0,1,2,2],state()
    key('Escape')
    page.evaluate('rations106.fill()')
    before=page.evaluate('rations106.inventory()')
    key('e')
    page.locator('.benchBook strong').filter(has_text='Drinking water').click()
    pattern()
    expect(button('Craft ×8')).to_be_disabled()
    expect(page.locator('.patternHint')).to_contain_text('empty bucket')
    button('Reset').click()
    key('Escape')
    assert before==page.evaluate('rations106.inventory()')
    key('r')
    button('Start with short rations').click()
    assert state()==[45,'hand',2,2,1,0,0,0]
    assert not errors,errors
    browser.close()
    Path(f'dist/Gidd-2-{version}-practice.json').write_text(save)
print('Hotbar, health caps, statistics, legacy stock, water crafting and full-pack rollback OK')
