"""Stack crafting, leftover reservations, capacity and output highlighting."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright,expect

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/stacks102.js').read_text()+'</script>', 1)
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
    save = page.evaluate('stacks102.practice()')
    key('Tab')
    with page.expect_file_chooser() as chooser:
        page.get_by_text('Import save',exact=True).click()
    chooser.value.set_files({'name':'test.json','mimeType':'application/json','buffer':save.encode()})
    page.get_by_text('Load this shift',exact=True).click()
    page.locator('#counter').wait_for(state='hidden')
    def cell(n):
        return page.locator(f'.pattern [data-cell="{n}"]')
    def item(name):
        return page.locator(f'.benchSources [data-item="{name}"]').first
    def select(name):
        if item(name).get_attribute('aria-pressed')!='true':
            item(name).click()
    def button(name):
        return page.get_by_role('button',name=name,exact=True)
    def totals():
        return page.evaluate('stacks102.totals()')
    def shelves():
        for n in [4,5,6]:
            select("Planks")
            cell(n).click()
    key("e")
    page.locator('.benchBook strong').filter(has_text='Wooden shelf').click()
    assert not page.locator('.benchCount').count()
    shelves()
    for n,count in enumerate([4,2,3],4):
        expect(cell(n)).to_have_text(f"×{count}")
    button("Craft ×8").click()
    assert totals()[:2]==[6,10]
    expect(cell(4)).to_have_text("×2")
    expect(cell(5)).to_have_text("0/1")
    expect(cell(6)).to_have_text("×1")
    expect(page.locator('.cargoPiece.crafted')).to_have_attribute('data-item','Wooden shelf')
    select('Planks')
    for n in [5,5,6]:
        cell(n).click(button="right")
    for n in [4,5,6]:
        expect(cell(n)).to_have_text("×2")
    expect(button('Craft ×8')).to_be_enabled()
    cell(6).click()
    expect(page.locator(".benchActions .primary")).to_be_disabled()
    select("Planks")
    cell(6).click()
    # Undo returns the original plank and the refill to separate stacks.
    expect(cell(6)).to_have_text("×1")
    cell(6).click()
    button("Craft ×8").click()
    key('Escape')
    assert totals()[:2]==[0,18]
    key('Tab')
    key('Tab')
    button("Free grid").click()
    item("Copper").drag_to(cell(11))
    button("Craft ×9").click()
    assert totals()[2:4]==[0,9]
    expect(page.locator('.cargoPiece.crafted')).to_have_attribute('data-item','Ladder kit')
    key("Escape")
    key('e')
    select("Scrap")
    for n in [0,2,5,0,2,5]:
        cell(n).click(button="right")
    button("Craft ×2").click()
    key("Escape")
    assert totals()[-2:]==[0,2]
    # Splitting an unheld stack reserves half, and cancellation returns it.
    key("e")
    item("Wood").click(button="right")
    expect(page.locator(".splitStack b")).to_have_text("×2")
    cell(0).click()
    expect(cell(0)).to_have_text("×2")
    expect(button("Craft ×6")).to_be_enabled()
    key("Escape")
    assert page.evaluate('stacks102.wood()')==4
    page.evaluate("stacks102.full()")
    key("e")
    shelves()
    expect(button("Craft ×16")).to_be_disabled()
    expect(page.locator(".patternHint")).to_contain_text("No room")
    key('Escape')
    assert totals()[:2]==[14,0]
    page.evaluate('stacks102.mixed()')
    key("e")
    for n in [4,5]:
        select("Planks")
        cell(n).click()
    button("Warehouse").click()
    select("Planks")
    cell(6).click()
    button("Craft ×8").click()
    expect(cell(4)).to_have_text("×2")
    expect(cell(6)).to_have_text("×1")
    button("Reset").click()
    key('Escape')
    assert page.evaluate('stacks102.wall()')==[1]
    assert totals()[:2]==[2,8]
    assert not errors,errors
    browser.close()
    Path(f'dist/Gidd-2-{version}-practice.json').write_text(save)
print('4/2/3 shelf run, refill, undo, capacity, field batches, buckets and mixed storage OK')
