"""Old coal run, original shift migration, four fuels and manual charcoal recipe."""
from pathlib import Path
import re, shutil
from playwright.sync_api import sync_playwright, expect

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/coal97.js').read_text()+'</script>', 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, viewport={'width':1280,'height':720})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.fulfill(body=html,content_type='text/html; charset=utf-8'))
    page.set_default_timeout(6000)
    page.goto('http://localhost/')
    key = page.keyboard.press
    key('e')
    page.locator('#skip').click()
    page.locator('#hotbar').wait_for()
    save = page.evaluate('coalTest.practice()')
    key('Tab')
    with page.expect_file_chooser() as chooser:
        page.get_by_text('Import save',exact=True).click()
    chooser.value.set_files({'name':'test.json','mimeType':'application/json','buffer':save.encode()})
    page.get_by_text('Load this shift',exact=True).click()
    page.locator('#counter').wait_for(state='hidden')
    state=lambda: page.evaluate('coalTest.state()')
    key('e')
    assert state()==[1,2,0,0,1],state()
    page.evaluate('coalTest.right()')
    key('e')
    assert state()==[1,3,3,0,3],state()
    key('g')
    expect(page.locator('[data-marker=shaft]')).to_contain_text('Carts searched')
    key('Escape')
    print('Shaft counts',page.evaluate('coalTest.verify()'))
    page.evaluate('coalTest.bench()')
    key('e')
    page.locator('.benchBook strong').filter(has_text='Charcoal').click()
    wood=page.locator('.benchSources [data-item="Wood"]').first
    if '1 by 3' in wood.get_attribute('aria-label'):
        wood.hover()
        key('r')
    expect(wood).to_have_attribute('aria-description',re.compile('3 × 1'))
    for i in range(2):
        if wood.get_attribute("aria-pressed")!="true": wood.click()
        page.locator(f'[data-pattern="{i}"]').click()
    page.get_by_text('Make 2 charcoal',exact=True).click()
    assert state()==[1,3,3,2,3],state()
    key('Escape')
    old_size=page.evaluate('coalTest.legacy()')
    page.goto('http://localhost/new')
    assert page.evaluate("localStorage['gidd-2/restored/connected-45'].length")==old_size
    assert page.evaluate("JSON.parse(localStorage['gidd-2/restored/connected-45-coal']).network.shafts.length")==4
    assert not errors,errors
    browser.close()
    Path(f'dist/Gidd-2-{version}-practice.json').write_text(save)
print('Mine carts, ore, roots, fuel, charcoal, save isolation and migration OK')
