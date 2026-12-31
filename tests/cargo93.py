"""Real pointer and key events. A test-only closure supplies compact inventory fixtures."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path('VERSION').read_text().strip()
html = Path(f'dist/Gidd-2-{version}.html').read_text()
hooks = """
window.cargoTest = {
  totals() {
    return [k.amount(RA), k.drops.filter(d => d.id===RA).reduce((n,d)=>n+d.count,0)];
  },
  setup(mode) {
    EA.close();
    k.collected.restore([]);
    k.drops = [];
    k.tomatoes=0;
    k.growing=-1;
    k.tool="hand";
    k.stage = mode === "lesson" ? "saw" : "done";
    k.collected.add(RA,mode === "lesson" ? 4 : 3);
    if (mode === "blocked") k.collected.add(mA,21 * $(mA).stack);
    else if (mode !== "lesson") k.collected.move(0,0,3,false);
    if (mode === "lost") {
      k.tomatoes=3;
      k.drops.push({id:VA,count:1,cache:true,x:220,y:30});
    }
    bA("pack");
  },
  recoveredDrop() {
    const shift = NA.restore(k.serialize());
    shift.settleDrops();
    const before = shift.amount(RA);
    const home = shift.x;
    shift.x += 3*Y;
    shift.settleDrops();
    shift.x = home;
    shift.settleDrops();
    return [before,shift.amount(RA)];
  },
  open(screen) {
    EA.close();
    if (screen==="foundry") k.works.built = true;
    bA(screen);
  },
  slot: () => k.hotbar[7],
  tool: () => k.tool
};
"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    p = browser.new_page(offline=True, viewport={'width':1280,'height':800},has_touch=True)
    p.set_default_timeout(5000)
    p.set_default_navigation_timeout(30000)
    errors = []
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.route("**/*",lambda r:r.fulfill(body=html.replace('</script>',hooks+'</script>',1),
                                     content_type="text/html; charset=utf-8"))
    p.goto("http://localhost/")
    p.evaluate("localStorage.setItem('gidd-2/connected-45','untouched')")
    p.keyboard.press("e")
    p.locator('#skip').click()
    p.locator('#hotbar').wait_for()
    p.keyboard.press('Tab')
    p.locator('.questLog').wait_for()
    p.evaluate('document.fonts.ready')
    def item(name):
        return p.locator(f'.cargoPiece[data-item="{name}"]')
    def center(locator):
        box=locator.bounding_box()
        return box['x']+box['width']/2,box['y']+box['height']/2
    def drag(name,point):
        item(name).first.hover()
        p.mouse.down()
        p.mouse.move(*point,steps=4)
        p.locator('.heldCargo:popover-open').wait_for()
    def setup(mode):
        p.evaluate('mode => cargoTest.setup(mode)',mode)
        p.locator('.questLog').wait_for()
    def totals():
        return p.evaluate('cargoTest.totals()')
    world=(110,390)
    board=p.locator('.cargoBoard')
    initial=board.bounding_box()
    assert not p.locator('.cargoInfo,.turnCargo').count()
    assert 'Gather 3 scrap' in p.locator('.questLog').inner_text()
    assert not p.locator('#shelves').get_by_text('Field codex · C').count()
    for name in ['Dirt','Gold','Checkpoint kit']:
        item(name).click()
        assert board.bounding_box()==initial
    p.locator('.equipCargo').click()
    assert p.evaluate('cargoTest.tool()')=='checkpoint'
    p.keyboard.press('Tab')
    drag('Dirt',center(p.locator('[data-hotkey="7"]').last))
    p.mouse.up()
    assert p.evaluate('cargoTest.slot()')=='dirt'
    assert '× 37' in item('Dirt').get_attribute('aria-label')
    item('Dirt').click(button="right")
    assert p.locator('.splitStack:popover-open b').inner_text()=='×19'
    p.keyboard.press('Escape')
    assert not p.locator('.splitStack').count()
    p.get_by_role('button',name='Field crafting',exact=True).click()
    assert p.get_by_role('button',name='Back to pack').is_visible()
    p.get_by_role('button',name='Back to pack').click()
    setup("lost")
    assert p.locator('.questLog li').count()==3
    assert 'Recover lost cargo' in p.locator('.questLog li').first.inner_text()
    wood=item('Wood')
    wood.hover()
    p.keyboard.press('r')
    assert '1 by 3' in wood.get_attribute('aria-label')
    assert '1 × 3' in p.locator('.cargoFeedback').inner_text()
    setup("blocked")
    wood.hover()
    p.keyboard.press('r')
    assert 'Clear a' in p.locator('.cargoFeedback').inner_text()
    assert '3 by 1' in wood.get_attribute('aria-label')
    setup("normal")
    drag('Wood',world)
    ghost=p.locator('.heldCargo')
    assert ghost.bounding_box()['width']>ghost.bounding_box()['height']*2
    assert ghost.locator('b').inner_text()=='×3'
    p.keyboard.press("r")
    assert ghost.bounding_box()['height']>ghost.bounding_box()['width']*2
    p.keyboard.press("Escape")
    p.mouse.up()
    assert totals()==[3,0] and not ghost.count()
    assert '3 by 1' in wood.get_attribute('aria-label')
    drag('Wood',world)
    p.keyboard.press("Tab")
    p.mouse.up()
    assert totals()==[3,0] and not p.locator('#counter').is_visible()
    p.keyboard.press("Tab")
    for target in ['.questLog','#bag','#leave']:
        drag('Wood',center(p.locator(target)))
        p.mouse.up()
        assert totals()==[3,0],target
    drag('Wood',world)
    p.mouse.up()
    assert totals()==[0,3]
    assert p.evaluate('cargoTest.recoveredDrop()')==[0,3]
    setup("lesson")
    assert 'Saw the logs' in p.locator('.questLog').inner_text()
    drag('Wood',world)
    p.mouse.up()
    assert totals()==[4,0]
    setup("normal")
    p.set_viewport_size(dict(width=375,height=700))
    wood.tap()
    wood.tap()
    assert '1 by 3' in wood.get_attribute('aria-label')
    assert p.locator('#shelves').evaluate('e=>e.scrollWidth<=e.clientWidth')
    assert p.evaluate("localStorage.getItem('gidd-2/connected-45')")=='untouched'
    p.set_viewport_size(dict(width=1280,height=800))
    p.evaluate('cargoTest.open("buyer")')
    drag("Wood",center(p.locator(".chute")))
    p.mouse.up()
    assert "Wood" in p.locator(".chute").inner_text()
    assert totals()==[3,0]  # Staged freight remains in the pack until sale.
    p.evaluate('cargoTest.open("foundry")')
    wood.hover()
    p.wait_for_function("document.querySelector('#stackName').textContent.includes('Wood')")
    assert not errors,errors
    browser.close()
    print("Cargo, controls, quest priority, lesson guard, drop recovery and touch checks passed.")
