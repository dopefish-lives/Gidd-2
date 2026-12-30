"""Room for Two and fractured ceilings in an offline browser."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright,expect

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/room104.js').read_text()+'</script>', 1)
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
    save = page.evaluate('room104.practice()')
    key('Tab')
    with page.expect_file_chooser() as chooser:
        page.get_by_text('Import save',exact=True).click()
    chooser.value.set_files({'name':'test.json','mimeType':'application/json','buffer':save.encode()})
    page.get_by_text('Load this shift',exact=True).click()
    page.locator('#counter').wait_for(state='hidden')
    print('Roof depths',page.evaluate('room104.verify()'),flush=True)
    key('q')
    expect(page.locator('#drillGuide')).to_be_hidden()
    key('e')
    expect(page.locator('#drillGuide')).to_be_visible()
    page.evaluate('room104.visit("bank")')
    page.keyboard.down('d')
    page.wait_for_function('document.querySelector("#guideStep").textContent.includes("Release")')
    page.keyboard.up('d')
    page.wait_for_function('document.querySelector("#guideStep").textContent.includes("Two knocks")')
    page.keyboard.down('d')
    page.wait_for_function('document.querySelector("#guideStep").textContent.includes("Stand clear")')
    page.keyboard.up('d')
    page.wait_for_function('room104.state()==="hungry"',timeout=20000)
    def visit(where):
        page.evaluate('room104.visit',where)
        key('e')
    visit('animal')
    assert page.evaluate('room104.state()')=='fed'
    visit('desk')
    page.get_by_text("Build nest · 2 planks + 2 biomass",exact=True).click()
    key("Escape")
    visit('animal')
    assert page.evaluate('room104.state()')=='home'
    visit('desk')
    page.get_by_text('Pet the burrower',exact=True).click()
    page.wait_for_timeout(600)
    # Copper armour must be visible inside the nest underneath the lamp.
    assert page.locator('canvas.desk').evaluate("""canvas=>{
        const pixels=canvas.getContext('2d').getImageData(23,56,39,20).data;
        return pixels.some((v,i)=>i%4===0&&v===236&&pixels[i+1]===145&&pixels[i+2]===81)
    }""")
    key('Escape')
    key('r')
    page.get_by_text('Start at the fractured ceiling',exact=True).click()
    expect(page.locator('#guideTitle')).to_have_text('FRACTURED CEILING')
    key('7')
    expect(page.locator('#hotbar [data-tool=brace]')).to_have_attribute('aria-pressed','true')
    page.mouse.click(*page.evaluate('room104.braceCell()'))
    expect(page.locator('#guideStep')).to_have_text('Span supported')
    page.keyboard.down('d')
    page.wait_for_function('room104.pillarCut()')
    page.keyboard.up('d')
    page.wait_for_timeout(1750)
    assert not page.evaluate('room104.roof().fallen')
    page.mouse.click(*page.evaluate('room104.braceCell()'),button='right')
    page.wait_for_function('room104.roof().fallen',timeout=9000)
    page.wait_for_timeout(250)
    assert not errors,errors
    browser.close()
    Path(f'dist/Gidd-2-{version}-practice.json').write_text(save)
print('Adoption, travel, falling, braces, cave-ins and recovery OK')
