"""The Second Drill in an offline browser."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright,expect

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
html = build.read_text().replace('</script>', Path('tests/gallery103.js').read_text()+'</script>', 1)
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
    save = page.evaluate('gallery103.practice()')
    key('Tab')
    with page.expect_file_chooser() as chooser:
        page.get_by_text('Import save',exact=True).click()
    chooser.value.set_files({'name':'test.json','mimeType':'application/json','buffer':save.encode()})
    page.get_by_text('Load this shift',exact=True).click()
    page.locator('#counter').wait_for(state='hidden')
    print('Reply ticks',page.evaluate('gallery103.verify()'),flush=True)
    print('Depths',page.evaluate('gallery103.worlds()'),flush=True)
    page.evaluate('gallery103.migrate()')
    key('m')
    page.keyboard.down('d')
    page.wait_for_function('gallery103.state().phase==="listen"')
    page.keyboard.up('d')
    page.wait_for_function('gallery103.state().ticks>=70')
    page.keyboard.down('d')
    page.wait_for_function('gallery103.state().phase==="warning"')
    page.keyboard.up('d')
    page.wait_for_function('gallery103.state().opened',timeout=15000)
    page.wait_for_function('gallery103.state().phase==="idle"',timeout=15000)
    key('r')
    page.get_by_text("Start at The Second Drill",exact=True).click()
    assert not page.evaluate('gallery103.state().opened')
    assert not errors,errors
    browser.close()
    Path(f'dist/Gidd-2-{version}-practice.json').write_text(save)
print('Two bursts, bypass, timing, iron drops, property, migration and playtest start OK')
