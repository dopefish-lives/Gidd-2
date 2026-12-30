"""Backpack cycle, continuation, supplies and the greenhouse floor."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright,expect

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/supplies101.js').read_text()+'</script>', 1)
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
    save = page.evaluate('supplies101.practice()')
    key('Tab')
    with page.expect_file_chooser() as chooser:
        page.get_by_text('Import save',exact=True).click()
    chooser.value.set_files({'name':'test.json','mimeType':'application/json','buffer':save.encode()})
    page.get_by_text('Load this shift',exact=True).click()
    page.locator('#counter').wait_for(state='hidden')
    page.evaluate('supplies101.check()')
    totals = lambda: page.evaluate('supplies101.totals()')
    assert totals()==[400,80,20,4,0]
    counter=page.locator('#counter')
    key('Tab')
    expect(page.locator('.questLog')).to_be_visible()
    page.keyboard.down('Tab')
    page.keyboard.down('Tab')
    page.keyboard.up('Tab')
    expect(page.locator('[data-recipe=rungs]')).to_be_visible()
    key('Tab')
    expect(counter).to_be_hidden()
    key('Tab')
    key('Tab')
    page.get_by_text("Free grid",exact=True).click()
    key('Escape')
    expect(counter).to_be_hidden()
    key('e')
    def plank(x):
        return page.locator(f'.benchSources [data-item="Planks"][aria-label*="column {x}"]')
    def cell(x):
        return page.locator(f'.pattern [data-cell="{x}"]')
    plank(1).click()
    for x in range(3):
        cell(x).click(button="right")
        expect(plank(x+2)).to_have_attribute("aria-pressed","true")
    expect(page.locator(".patternHint")).to_contain_text("Wooden shelf × 4")
    page.get_by_text("Reset",exact=True).click()
    def move_to(locator):
        b=locator.bounding_box()
        page.mouse.move(b['x']+b['width']/2,b['y']+b['height']/2,steps=4)
    move_to(plank(1))
    page.mouse.down()
    for x in [9,10,11]:
        move_to(cell(x))
        page.mouse.down(button='right')
        page.mouse.up(button='right')
    page.mouse.up()
    expect(page.locator(".patternHint")).to_contain_text("Wooden shelf × 4")
    page.get_by_role('button',name='Craft',exact=True).click()
    key('Escape')
    assert totals()==[400,80,20,1,4],totals()
    page.evaluate('supplies101.lesson()')
    key('Tab')
    expect(counter).to_be_visible()
    key('Tab')
    expect(counter).to_be_hidden()
    assert not errors,errors
    browser.close()
    Path(f'dist/Gidd-2-{version}-practice.json').write_text(save)
print('Tab cycle, caps, supply continuation, shelf recipe, checkpoint hints and greenhouse floor OK')
