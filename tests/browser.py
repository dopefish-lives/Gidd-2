"""Use only loopback responses and temporary Chromium profiles."""
import json, shutil
from pathlib import Path
from local_build import serve_game
from playwright.sync_api import sync_playwright

def run(browser, path, save=None):
    ctx = browser.new_context(offline=True, viewport={'width':1280,'height':720})
    p = ctx.new_page()
    p.set_default_timeout(10000)
    p.set_default_navigation_timeout(90000)
    errors = []
    p.on('pageerror',lambda e: errors.append(str(e)))
    url = 'http://localhost/index.html'
    serve_game(p, path, errors)
    p.goto(url)
    p.locator('#saga').wait_for()
    p.evaluate('document.fonts.ready')
    css = p.evaluate('Array.from(document.styleSheets[0].cssRules,r=>r.cssText)')
    assert p.locator('main>canvas').evaluate('e=>[e.width,e.height]') == [672,378]
    p.keyboard.press('e')
    p.locator('#skip').wait_for()
    assert 'v'+path.stem.removeprefix('Gidd-2-') in p.locator('body').inner_text()
    p.keyboard.press('e')
    p.get_by_text('Notice of promotion',exact=False).first.wait_for()
    p.locator('#skip').click()
    p.locator('#hotbar').wait_for()
    p.keyboard.press('Tab')
    button = lambda name:p.get_by_role('button',name=name,exact=True)
    if save:
        with p.expect_file_chooser() as chooser:
            button('Import save').click()
        chooser.value.set_files({'name':'test.json','mimeType':'application/json','buffer':save})
        button('Load this shift').click()
        p.locator('#counter').wait_for(state='hidden')
        p.keyboard.press('Tab')
    with p.expect_download() as dl:
        button('Export save').click()
    data = dl.value.path().read_bytes()
    obj = json.loads(data)
    assert (obj['version'],obj['build'],obj['inventoryVersion']) == (1,45,2)
    if save:
        for key in ('groveSeed','hotbar','collected','stage','credits','levels','hp','beds'):
            assert obj[key]==json.loads(save)[key],key
    assert not errors,errors
    print(path, 'export',len(data),'bytes, seed',obj['groveSeed'])
    ctx.close()
    return data,css

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    original=Path('originals/Gidd-2-0.0.92.html')
    built=Path('dist')/f'Gidd-2-{Path("VERSION").read_text().strip()}.html'
    save,css=run(browser,original)
    result,styles=run(browser,built,save)
    # Both aurora layers use the original Norrsken HUD colour.
    upper = '#vitals[data-layer="4"] strong'
    aurora = upper + ', #vitals[data-layer="7"] strong'
    assert any(rule.startswith(aurora) for rule in styles)
    styles = [rule.replace(aurora, upper) for rule in styles]
    # The original rack style now applies to the split input and output groups.
    bins = '#bins, #inputBins, #outputBins'
    assert any(rule.startswith(bins) and 'min-width: 0px;' in rule for rule in styles)
    styles = [rule.replace(bins, '#bins').replace(' min-width: 0px;', '')
              if rule.startswith(bins) else rule for rule in styles]
    # Guard the baseline CSS outside the restored inventory rules.
    for rule in set(css).difference(styles):
        assert any(token in rule for token in ('cargoInfo', 'cargoPiece', 'turnCargo', 'movingParcel', '.benchCount')), rule[:150]
    assert any('.questLog' in rule for rule in styles)
    assert not any('.benchCount' in rule for rule in styles)
    # Coal tiles are unknown to the evidence build. Verify both native round trips.
    run(browser,original,save)
    run(browser,built,result)
    browser.close()
