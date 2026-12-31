"""Shape recognition and reservation checks in the offline build."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright,expect

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/shape100.js').read_text()+'</script>', 1)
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
    save = page.evaluate('shape100.practice()')
    key('Tab')
    with page.expect_file_chooser() as chooser:
        page.get_by_text('Import save',exact=True).click()
    chooser.value.set_files({'name':'test.json','mimeType':'application/json','buffer':save.encode()})
    page.get_by_text('Load this shift',exact=True).click()
    page.locator('#counter').wait_for(state='hidden')
    print('Unique layouts',page.evaluate('shape100.catalog()'))
    def totals():
        return page.evaluate('shape100.totals()')
    def item(name):
        return page.locator(f'.benchSources [data-item="{name}"]').first
    def cell(n):
        return page.locator(f'.pattern [data-cell="{n}"]')
    def put(name,n):
        if item(name).get_attribute('aria-pressed')!='true':
            item(name).click()
        cell(n).click(modifiers=["Shift"])
    def button(name):
        return page.get_by_role('button',name=name,exact=True)
    craft=page.locator(".benchActions .primary")
    hint=page.locator('.patternHint')
    key('e')
    expect(page.locator('.pattern button')).to_have_count(12)
    for n in [5,6,7]:
        put("Scrap",n)
    expect(craft).to_be_disabled()
    cell(6).click()
    put("Scrap",10)
    expect(hint).to_contain_text("Empty bucket")
    craft.click()
    assert totals()[:2]==[5,1],totals()
    put("Copper",6)
    page.keyboard.down("Shift")
    item("Glass").drag_to(cell(7))
    page.keyboard.up("Shift")
    expect(hint).to_contain_text("tube")
    craft.click()
    put("Copper",2)
    put("Glass",6)
    expect(hint).to_contain_text("lantern")
    craft.click()
    assert totals()[2:6]==[2,2,8,1],totals()
    put("Wood",4)
    expect(hint).to_contain_text("Planks")
    button("Reset").click()
    item('Wood').hover()
    key("r")
    put("Wood",3)
    expect(craft).to_be_disabled()
    button("Reset").click()
    for n in [5,6,7]:
        put("Planks",n)
    expect(hint).to_contain_text("shelf")
    button("Reset").click()
    put('Scrap',11)
    expect(hint).to_contain_text("Salvaged ladder")
    craft.click()
    key("Escape")
    assert totals()[6]==1
    key("Tab")
    button("Field crafting").click()
    button("Free grid").click()
    put("Scrap",7)
    put("Scrap",11)
    expect(hint).to_contain_text("Checkpoint")
    craft.click()
    key("Escape")
    assert totals()[7]==1 and totals()[0]==2,totals()
    page.evaluate('shape100.link()')
    before=page.evaluate('shape100.inventory()')
    for cancel in [True,False]:
        key("e")
        put("Scrap",0)
        button("Warehouse").click()
        put("Scrap",4)
        expect(hint).to_contain_text("Checkpoint")
        if cancel:
            key("Escape")
            assert page.evaluate('shape100.inventory()')==before
        else:
            craft.click()
            key("Escape")
            assert totals()[7]==2 and totals()[0]==0
            assert not page.evaluate('shape100.inventory()')[1]
    page.evaluate('shape100.lesson()')
    key('e')
    expect(page.locator('[data-pattern]')).to_have_count(1)
    item("Wood").click()
    cell(4).click()
    expect(page.locator('[data-pattern]')).to_contain_text("3/4")
    put("Wood",4)
    button("Craft ×12").click()
    for n in [1,2,5,6,9,10]:
        put("Planks",n)
    button("Craft ×6").click()
    assert page.evaluate('shape100.result()')==['fold',0,6,6]
    assert not errors,errors
    browser.close()

print('Bucket, tubes, lanterns, rotation, field recipes, mixed storage, cancellation and commit OK')
