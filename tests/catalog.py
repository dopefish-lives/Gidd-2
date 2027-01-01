import json,shutil,sys
from pathlib import Path
from local_build import serve_game
from playwright.sync_api import sync_playwright

def probe(browser,path):
    html=path.read_text().replace('</script>', '\n'+Path('tests/probe.js').read_text()+'\n</script>',1)
    p=browser.new_page(offline=True)
    serve_game(p, html)
    p.set_default_navigation_timeout(90000)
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
    fuel=current['supplies'].pop('charcoal')
    assert fuel['parts']==[[11,2]] and fuel['result']==56 and fuel['output']==2
    for name,uid,stack,price in [('Coal',55,12,4),('Charcoal',56,6,3)]:
        current['items'].remove(dict(name=name,id=uid,w=1,h=1,stack=stack,price=price))
    steel=current['plans'].pop('steel')
    assert len(steel)==1 and 'price' not in steel[0] and steel[0]['parts']==[[58,2],[55,1],[13,1]]
    current['items'].remove(dict(name='Iron',id=57,w=1,h=1,price=9,stack=4,tag='ore',product=58,count=2))
    current['items'].remove(dict(name='Iron ingot',id=58,w=2,h=1,price=26,stack=3))
    assert current['supplies']['bucket']['desc']=='3 scrap · Reusable'
    current['supplies']['bucket']['desc']='1 scrap · Reusable'
    for uid,old,new in [(8,99,400),(11,3,80),(13,8,20)]:
        item=next(i for i in current['items'] if i['id']==uid)
        assert item['stack']==new
        item['stack']=old
    current['items'].remove(dict(name='Iron brace',id=60,w=1,h=2,price=0,stack=12))
    assert current['terrain'].pop('61')['hp']==2
    assert current['construction'].pop('brace')['parts']==[[45,1],[58,1]]
    assert current['terrain'].pop('62')['name']=='Bellstone'
    for uid,name,count in [(63,"Pump",1),(64,"Pipe",6),(65,"Valve",2)]:
        current["items"].remove(dict(name=name,id=uid,w=1,h=1,price=0,stack=12))
        assert current["construction"].pop(name.lower())["output"]==count
    assert current["terrain"].pop("66")["name"]=="Pressure hatch"
    current["items"].remove(dict(name="Silver",id=67,w=1,h=1,price=23,stack=3,tag="ore",product=68,count=2))
    current["items"].remove(dict(name="Silver contacts",id=68,w=1,h=1,price=56,stack=4))
    current["items"].remove(dict(name="Vibration sensor",id=69,w=1,h=1,price=0,stack=1))
    sensor=current["supplies"].pop("sensor")
    assert sensor["parts"]==[[13,2],[68,1]] and (sensor["result"],sensor["output"])==(69,1)
    charge=current['supplies']['sounding']
    assert charge['effect']=='Equip and left-click underground to map tunnels and reveal deposits within 12 m. Leaves blocks intact.'
    charge['effect']=baseline['supplies']['sounding']['effect']
    drink=current['supplies'].pop('drink')
    assert drink['parts']==[[29,2],[28,1],[50,1]] and (drink['result'],drink['output'],drink['returns'])==(52,8,49)
    current['supplies']['filter']=baseline['supplies']['filter']
    water=next(i for i in current['items'] if i['id']==52)
    assert water['name']=='Drinking water'
    water['name']='Water filter'
    shelf=current['construction']['shelf']
    assert shelf['parts']==[[45,3]] and shelf['output']==4
    shelf['parts']=[[11,1]]
    for uid,hits in [('72',6),('73',3)]:
        tile=current['terrain'].pop(uid)
        assert tile['hp']==hits and tile['minPenetration']==30 and tile['drop']==13
    for uid,name in [('74','Ladder case'),('75','Seismic case'),('76','Checkpoint case')]:
        tile=current['terrain'].pop(uid)
        assert tile['name']==name and tile['hp']==4 and tile['minPenetration']==20
        assert 'drop' not in tile
    casing=current["terrain"].pop("79")
    assert casing["hp"]==6 and casing["minPenetration"]==30 and casing["drop"]==13
    for name in ("collar","array"):
        assert current["fittings"].pop(name)["drawing"] is True
    ice=current["terrain"].pop("77")
    assert ice["hp"]==3 and ice['name']=="Ice" and "drop" not in ice
    case=current["terrain"].pop("78")
    assert case["hp"]==4 and case["minPenetration"]==20 and "drop" not in case
    assert current["seed6"]["rooms"][-3:]==[['time',232,1395],['air',289,1623],['cold',342,1849]]
    del current["seed6"]["rooms"][-3:]
    assert current["seed6"]["rows"]==2566
    current["seed6"]["rows"]=baseline["seed6"]["rows"]
    assert current["layers"]["surface"]==dict(rock=300,rift=404,deep=544,fault=704,lower=1000,cold=2000,bottom=2552)
    current["layers"]["surface"]=baseline["layers"]["surface"]
    assert current["plans"].pop("tip")[0]["parts"]==[[21,2],[13,1],[68,1]]
    assert next(item for item in current["items"] if item["name"]=="Dirt").pop("lot")==10
    assert current["simulation"]["ladder"]==256 and baseline["simulation"]["ladder"]==65
    current["simulation"]["ladder"]=baseline["simulation"]["ladder"]
    assert current==baseline
    browser.close()
    snapshot=Path('docs/catalog-92.json')
    if '--record' in sys.argv:
        snapshot.write_text(json.dumps(baseline,ensure_ascii=False,indent=2)+'\n')
    assert baseline==json.loads(snapshot.read_text())
    print(baseline['checks'],baseline['seed6'],baseline['simulation'],baseline['archive'])
