import json,shutil,sys
from pathlib import Path
from playwright.sync_api import sync_playwright

def probe(browser,path):
    html=path.read_text().replace('</script>', '\n'+Path('tests/probe.js').read_text()+'\n</script>',1)
    p=browser.new_page(offline=True)
    p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
    p.goto('http://localhost/')
    data=p.evaluate('recoveryProbe()')
    if path.parent.name=='dist':
        assert p.evaluate('decodeAll()')==291
    p.context.close()
    return data

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    baseline=probe(browser,Path('originals/Gidd-2-0.0.92.html'))
    current=probe(browser,Path('dist')/f'Gidd-2-{Path("VERSION").read_text().strip()}.html')
    bed=current['supplies'].pop('bed')
    assert bed['result']==51 and bed['output']==1 and bed['name']=='Grow bed'
    assert current==baseline
    browser.close()
    snapshot=Path('docs/catalog-92.json')
    if '--record' in sys.argv:
        snapshot.write_text(json.dumps(baseline,ensure_ascii=False,indent=2)+'\n')
    assert baseline==json.loads(snapshot.read_text())
    print(baseline['checks'],baseline['seed6'],baseline['simulation'],baseline['archive'])
