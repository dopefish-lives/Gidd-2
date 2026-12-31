"""Offline survey navigation and exact bucket transactions in the standalone build."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright, expect

version = Path('VERSION').read_text().strip()
build = Path(f'dist/Gidd-2-{version}.html')
hooks = """
window.test95 = {
  check() {
    const s = NA.connected(6);
    s.skipIntro();
    const pond = {x:DA+11,y:t+9};
    s.arrive((pond.x+.5)*Y,pond.y);
    s.collected.add(mV);
    s.tool="bucket";
    check(s.water.at(pond.x,pond.y)===8 && s.useBucket(pond).action==="scoop","pond");
    const reloaded = NA.restore(s.serialize());
    check(reloaded.bucket==="full" && !reloaded.water.at(pond.x,pond.y),"pond reload");
    check(s.useBucket(pond).action==="pour","refill pond");
    s.network.stops.push({x:201,y:t+18,name:"Canteen junction"});
    s.drops.push(...Array(2).fill({cache:true,x:207,y:t+10}));
    const places=surveyLocations(s);
    function check(ok, hint) { if(!ok) throw Error(hint); }
    check(places.some(p=>p.title==="Canteen junction"), "named stop");
    check(places.filter(p=>p.kind==="cargo").length===1, "cache grouped");
    const glass=s.network.sites.glass.relay;
    s.explored.add((glass.y-1)*s.cols+glass.x);
    check(surveyLocations(s).some(p=>p.title==="Glass Hollow relay"), "signal revealed");
    const x=220, y=t-2, i=y*s.cols+x, cells=s.water.cells;
    for(let col=x-6;col<=x+6;col++) s.tiles[y][col]=0;
    s.tiles[t+1][x]=1;
    s.x=(x+.5)*Y;
    s.y=(y+.5)*Y+uq/2;
    const mass=()=>cells.reduce((a,b)=>a+b,0)+8*s.amount(RV);
    cells[i]=3;
    cells[i+1]=4;
    cells[i+2+s.cols]=8;
    const before=mass();
    check(s.useBucket({x,y}).error && cells[i]===3 && cells[i+1]===4 &&
      s.bucket==="empty" && mass()===before,"disconnected short scoop");
    cells[i+1]=6;
    check(s.bucketPlan({x,y}).action==="scoop" && cells[i]===3,"preview leaves water intact");
    check(s.useBucket({x,y}).action==="scoop" && !cells[i] && cells[i+1]===1 &&
      s.bucket==="full" && mass()===before+2,"shallow scoop");
    for(const target of [{x:x+6,y},{x:x+1,y},{x,y:t+1}])
      check(s.useBucket(target).error && s.bucket==="full" && mass()===before+2,"invalid pour");
    check(s.useBucket({x:x-5,y}).action==="pour" && cells[i-5]===8 &&
      s.bucket==="empty" && mass()===before+2,"five block pour");
    check(s.useBucket({x:x-5,y}).action==="scoop" && !cells[i-5] &&
      s.bucket==="full" && mass()===before+2,"full scoop");
  },
  prepare() {
    k.collected.add(RV);
    k.arrive((uV[1]+.5)*Y,ZA);
    MA.reset();
    gV();
  },
  bed() {
    const c=MA.canvas, r=c.getBoundingClientRect();
    return [r.left+((uV[1]+1.5)*Y-Math.round(MA.camX))*r.width/c.width,
      r.top+((ZA-1.5)*Y-Math.round(MA.camY))*r.height/c.height];
  },
  state:()=>[k.tool,k.bucket,k.growing,k.tomatoes,k.amount(Aq),k.water.at(uV[1]+1,ZA-2)],
  ripen:()=>k.advanceField(45)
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
    page.evaluate('test95.check()')
    bar = page.locator('#hotbar button')
    assert bar.evaluate_all('bs=>bs.map(b=>b.dataset.hotkey??b.dataset.tool)') == [
        *map(str,range(8)), 'hand', 'remove']
    key('g')
    chart = page.locator('canvas.chart')
    expect(chart).to_be_visible()
    rows = page.locator('.surveyRows')
    expect(rows).to_contain_text('Weak signal')
    expect(rows).not_to_contain_text('Glass Hollow relay')
    status = page.locator('.surveyReadout')
    rows.locator('[data-marker=wreck]').first.click()
    expect(status).to_contain_text('Rootwild wreck')
    chart.press('ArrowDown')
    expect(status).to_contain_text('Depth')
    page.get_by_role('button',name='Show all').click()
    expect(status).to_contain_text('Grid · 200 m')
    chart.hover()
    page.mouse.wheel(0,-200)
    expect(status).not_to_contain_text('Grid · 200 m')
    page.get_by_role('button',name='Center',exact=True).click()
    for w,h in [(375,667),(667,320),(1280,720)]:
        page.set_viewport_size(dict(width=w,height=h))
        page.wait_for_function("""() => {
          const c=document.querySelector('canvas.chart');
          if(c.width!==c.clientWidth || c.height!==c.clientHeight)return false;
          const pixels=c.getContext('2d').getImageData(48,0,c.width-48,c.height).data;
          return pixels.some((v,i)=>i%4===0 && v===255 && pixels[i+1]===203 && pixels[i+2]===104);
        }""")
    key('Escape')
    page.evaluate('test95.prepare()')
    key('5')
    key('e')
    state = lambda: page.evaluate('test95.state()')
    initial = state()
    assert initial[:4] == ['bucket','full',-1,0], initial
    page.wait_for_timeout(350)
    page.mouse.click(*page.evaluate('test95.bed()'))
    watered = state()
    assert watered[1]=='empty' and 44<=watered[2]<=45 and watered[5]==0, watered
    page.evaluate('test95.ripen()')
    assert state()[3]==3
    key('e')
    assert state()[3]==3
    key('Escape')
    page.mouse.click(*page.evaluate('test95.bed()'))
    assert state()[2:5]==[-1,0,initial[4]+3], state()
    assert not errors, errors
    browser.close()
print('Survey navigation, resize, discovery, hotbar, conserved water and shared harvest OK')
