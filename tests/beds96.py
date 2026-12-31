"""Grow-bed practice shift, manual bench pattern and independent crops."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright, expect

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
hooks = """
window.test96 = {
  practice(){
    const s=NA.connected(6);
    s.skipIntro();
    s.arrive((Fi+1)*Y,t);
    for(const id of [dq,dq,VA,VA,RV,RV]) if(!s.collected.add(id))throw Error("No space");
    return [s.serialize(),Fi,t];
  },
  advance(seconds){k.advanceField(seconds);gV();},
  stand(x,y){k.arrive((x+.5)*Y,y);gV();},
  verify(){
    const snapshot=k.serialize();
    const s=NA.restore(snapshot);
    function check(ok,hint){if(!ok)throw Error(hint)}
    check(s.growing===-1 && s.tomatoes===0,"lesson beds untouched");
    check(JSON.stringify(s.growBeds)===JSON.stringify(k.growBeds),"bed save");
    check(s.amount(mV)===2 && !s.amount(RV),"water once per bed");
    const [first,second]=s.growBeds;
    check(!s.water.at(first.x,first.y-1),"dry floor");
    check(!s.canBuild(first.x,first.y-2),"occupied");
    s.tiles[first.y][first.x+1]=0;
    s.cutFinished(first.x+1,first.y);
    check(s.amount(fq)===1 && s.growBeds.length===1 && s.growBeds[0]===second,"support recovery");
    s.cutFinished(first.x+1,first.y);
    check(s.amount(fq)===1&&!s.amount(dq),"no duplicated seed");
    const reloaded=NA.restore(snapshot);
    reloaded.advanceField(30);
    reloaded.tool="hand";
    check(reloaded.harvest({x:first.x+1,y:first.y-2}).count===1 &&
      reloaded.growing===-1 && reloaded.tomatoes===0 &&
      reloaded.growBeds[1].growing>0,"mid-growth reload and targeted harvest");
    const full=NA.restore(snapshot);
    full.advanceField(45);
    const ripe=NA.restore(full.serialize());
    const crop=ripe.growBeds[0];
    check(crop.growing===0,"ripe save");
    ripe.arrive((crop.x+.5)*Y,crop.y);
    ripe.collected.clear();
    ripe.collected.add(RV,ripe.capacity);
    ripe.tool="hand";
    check(ripe.harvest({x:crop.x,y:crop.y-1}).error.includes("pack space"),"full pack");
    check(crop.growing===0 && !ripe.amount(Aq),"failed harvest preserves fruit");
    const drops=ripe.drops.length;
    ripe.dismantle({x:crop.x,y:crop.y-1});
    check(ripe.drops.length===drops+2 && ripe.drops[drops].id===fq &&
      ripe.drops[drops+1].id===Aq,"overflow kit and fruit");
    const raw=JSON.parse(snapshot);
    for(const beds of [[first,first],[{...second,growing:46}],[{...second,x:-1}]]){
      let rejected=false;
      try{NA.restore(JSON.stringify({...raw,growBeds:beds}))}catch{rejected=true}
      check(rejected,"malformed bed save");
    }
    delete raw.growBeds;
    check(!NA.restore(JSON.stringify(raw)).growBeds.length,"older shift");
  },
  state:()=>[k.tool,k.amount(fq),k.amount(dq),k.amount(VA),k.amount(jV),k.amount(Aq),k.growBeds],
  target(x,y){
    const c=MA.canvas,r=c.getBoundingClientRect();
    return [r.left+((x+.5)*Y-Math.round(MA.camX))*r.width/c.width,
      r.top+((y+.5)*Y-Math.round(MA.camY))*r.height/c.height];
  },
};
"""
html = build.read_text().replace('</script>', hooks+'</script>', 1)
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
    save, x, y = page.evaluate('test96.practice()')

    key('Tab')
    with page.expect_file_chooser() as chooser:
        page.get_by_text('Import save',exact=True).click()
    chooser.value.set_files({'name':'test.json','mimeType':'application/json','buffer':save.encode()})
    page.get_by_text('Load this shift',exact=True).click()
    page.locator('#counter').wait_for(state='hidden')
    key('e')
    page.locator('.benchBook strong').filter(has_text='Grow bed').click()
    state = lambda: page.evaluate('test96.state()')
    assert state()[1:5] == [0,2,2,24]
    craft = page.locator('.benchActions .primary')
    for count in (1,2):
        for i,name in enumerate(['Tomato seeds','Planks','Scrap','Planks']):
            expect(craft).to_be_disabled()
            source = page.locator(f'.benchSources [data-item="{name}"]').first
            if source.get_attribute("aria-pressed")!="true": source.click()
            page.locator(f'[data-pattern="{i}"]').click(modifiers=["Shift"])
        craft.click()
        assert state()[1:5] == [count,2-count,2-count,24-2*count]
    key('Escape')
    key('Tab')
    page.locator('.packLayout [data-item="Grow bed"]').hover()
    key('7')
    key('Escape')
    def click(col,row,button='left'):
        pos = page.evaluate('([x,y])=>test96.target(x,y)',[col,row])
        page.mouse.click(*pos,button=button)
    key('7')
    assert state()[0]=='bed',state()
    click(x,y)
    assert state()[1]==2 and not state()[-1],state()
    click(x+2,y)
    assert state()[0:2]==['hand',1],state()
    key('7')
    click(x+4,y-1)
    assert state()[0:2]==['hand',0],state()
    assert state()[-1]==[dict(x=x+i,y=y,growing=-1) for i in (2,4)]
    key('5')
    click(x+3,y-2)
    a,b=state()[-1]
    assert 44<a['growing']<=45 and b['growing']==-1,state()
    page.evaluate('test96.advance(15)')
    click(x+2,y-1)
    click(x+4,y-1)
    a,b=state()[-1]
    assert 28<a['growing']<=30 and 44<b['growing']<=45,state()
    page.evaluate('test96.verify()')
    page.evaluate('test96.advance(30)')
    page.evaluate('([x,y])=>test96.stand(x,y)',[x+2,y])
    key('e')
    assert state()[5]==0 and state()[-1][0]['growing']==0
    page.locator('#hotbar [data-tool="hand"]').click()
    page.wait_for_timeout(350)
    click(x+3,y-2)
    assert state()[5]==1 and state()[-1][0]['growing']==-1 and state()[-1][1]['growing']>0,state()
    page.evaluate('test96.advance(15)')
    page.wait_for_timeout(500)
    click(x+4,y-2,'right')
    assert state()[1:3]==[1,0] and state()[5]==2 and len(state()[-1])==1,state()
    assert not errors, errors
    browser.close()

print('Bench pattern, hotbar, independent beds, persistence, support loss, harvest and recovery OK')
