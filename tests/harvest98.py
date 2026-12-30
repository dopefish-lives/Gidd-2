"""Hand-only harvesting in the exported game, with mouse and touch."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
hooks = """
window.harvest98 = {
  practice(){
    const s=NA.connected(6);
    s.skipIntro();
    s.arrive((Fi+3)*Y,t);
    s.collected.add(fq,2);
    s.collected.add(RV,5);
    for(const x of [Fi+2,Fi+4]){
      s.tool="bed";
      if(s.plantGrowBed({x,y:t}))throw Error("placement");
      s.tool="bucket";
      if(s.useBucket({x:x+1,y:t-1}).error)throw Error("watering");
    }
    if(s.useBucket({x:uV[1],y:ZA-1}).error)throw Error("plot");
    s.advanceField(45);
    s.tool="hand";
    return s.serialize();
  },
  verify(){
    const s=NA.restore(this.practice());
    const check=(ok,hint)=>{if(!ok)throw Error(hint)};
    const bed=s.growBeds[1],cell={x:bed.x+1,y:bed.y-2};
    s.y=(cell.y+.5)*Y+uq/2;
    s.x=(cell.x+.5-5)*Y-1;
    check(s.harvest(cell).error && bed.growing===0,"outside reach");
    s.x++;
    check(s.harvest(cell).count===1 && s.growBeds[0].growing===0,"exact reach");
    check(s.harvest(cell).error && s.amount(Aq)===1,"no duplicate");
    s.tool="bucket";
    check(s.useBucket(cell).action==="irrigate","rewater");
    s.advanceField(20);
    const loaded=NA.restore(s.serialize());
    loaded.tool="hand";
    check(loaded.harvest(cell).error && loaded.growBeds[1].growing===25,"still growing");
    loaded.advanceField(25);
    check(loaded.harvest(cell).count===1 && loaded.tomatoes===3,"reloaded independent bed");
    loaded.arrive((uV[1]+.5)*Y,ZA);
    loaded.collected.clear();
    loaded.collected.add(Aq,5);
    loaded.collected.add(RV,loaded.capacity-1);
    const plot={x:uV[1],y:ZA-2};
    check(loaded.harvest(plot).count===1 && loaded.tomatoes===2,"partial plot");
    check(loaded.harvest(plot).error && loaded.tomatoes===2,"full pack");
    loaded.collected.delete(RV);
    check(loaded.harvest(plot).count===2 && loaded.growing===-1,"remaining fruit");
    check(loaded.amount(dq)===0,"no later seed rebate");
  },
  state:()=>[k.tool,k.amount(Aq),k.amount(RV),k.tomatoes,...k.growBeds.map(b=>b.growing)],
  target(){
    const b=k.growBeds[1], c=MA.canvas,r=c.getBoundingClientRect();
    return [r.left+((b.x+1.5)*Y-Math.round(MA.camX))*r.width/c.width,
      r.top+((b.y-1.5)*Y-Math.round(MA.camY))*r.height/c.height];
  }
};
"""
html = build.read_text().replace('</script>', hooks+'</script>', 1)
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(offline=True, has_touch=True, viewport={'width':1280,'height':720})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', lambda r: r.fulfill(body=html,content_type='text/html; charset=utf-8'))
    page.set_default_timeout(6000)
    page.goto('http://localhost/')
    key = page.keyboard.press
    key('e')
    page.locator('#skip').click()
    page.locator('#hotbar').wait_for()
    page.evaluate('harvest98.verify()')
    save = page.evaluate('harvest98.practice()')
    key('Tab')
    with page.expect_file_chooser() as chooser:
        page.get_by_text('Import save',exact=True).click()
    chooser.value.set_files({'name':'test.json','mimeType':'application/json','buffer':save.encode()})
    page.get_by_text('Load this shift',exact=True).click()
    page.locator('#counter').wait_for(state='hidden')
    state = lambda: page.evaluate('harvest98.state()')
    key('e')
    assert state()==['hand',0,2,3,0,0],state()
    key('5')
    page.wait_for_timeout(400)
    page.mouse.click(*page.evaluate('harvest98.target()'))
    assert state()==['bucket',0,2,3,0,0],state()
    page.locator('#hotbar [data-tool=hand]').tap()
    page.touchscreen.tap(*page.evaluate('harvest98.target()'))
    assert state()==['hand',1,2,3,0,-1],state()
    page.reload()
    page.locator('#hotbar').wait_for()
    assert state()==['hand',1,2,3,0,-1],state()
    assert not errors,errors
    browser.close()
    Path(f'dist/Gidd-2-{version}-practice.json').write_text(save)
print('Hand, touch, reach, partial harvest, independent growth and reload OK')
