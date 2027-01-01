import base64, csv, hashlib, sys, tempfile, zipfile
from pathlib import Path
sys.path.insert(0,str(Path('tools').resolve()))
import game

def sha(data):
    return hashlib.sha256(data).hexdigest()

for line in Path('SHA256SUMS').read_text().splitlines():
    digest,path=line.split()
    assert sha(Path(path).read_bytes())==digest,path
with zipfile.ZipFile('originals/Gidd-2-Design-Handoff.zip') as archive:
    root='Gidd-2-Design-Handoff/'
    for line in archive.read(root+'SHA256SUMS.txt').decode().splitlines():
        digest,path=line.split(maxsplit=1)
        assert sha(archive.read(root+path))==digest
    for name,count,fields in [('RELEASES',49,5),('REBUILD_CHECKS',70,4)]:
        path='docs/GameDesign/'+name+'.csv'
        original=list(csv.reader(archive.read(root+path).decode('utf-8-sig').splitlines()))
        current=list(csv.reader(Path(path).read_text(encoding='utf-8-sig').splitlines()))
        assert len(original)==len(current)==count+1
        for a,b in zip(original[1:],current[1:]):
            assert a[:fields]==b[:fields] and b[-2] in {'Present','Partial','Absent','Unknown'} and b[-1]
with tempfile.TemporaryDirectory() as temp:
    raw=Path(temp)/'raw'
    game.extract(raw)
    assert (raw/'assets.csv').read_bytes()==Path('src/assets.csv').read_bytes()
    assets=list(csv.DictReader(Path('src/assets.csv').read_text().splitlines()))
    assert len(assets)==299
    for row in assets:
        assert sha((Path('src/assets')/row['path']).read_bytes())==row['sha256']
built=game.output.read_bytes()
assert game.assemble(Path('src'))==built
assert f'<small>v{game.version}</small>'.encode() in built
assert b'{{asset:' not in built and b'window.cargoTest' not in built and b'window.readClock' not in built
assert b'window.test95' not in built and b'window.test96' not in built
assert b'window.coalTest' not in built
assert b'window.harvest98' not in built
assert b'window.iron99' not in built
assert b'window.shape100' not in built
assert b'window.supplies101' not in built
assert b'window.stacks102' not in built
assert b'window.gallery103' not in built
assert b'window.room104' not in built
assert b'window.bell105' not in built
assert b'window.rations106' not in built
assert b'window.drowned107' not in built
assert b'window.silver108' not in built
assert b'window.dispatch109' not in built
assert b"window.km110" not in built
assert b"window.first111" not in built
assert b"window.soundcheck112" not in built and b"window.mixer112" not in built
assert b"window.biomes113" not in built and b"window.tour113" not in built
assert b"window.town114" not in built and b"window.rotation114" not in built
assert b"window.ladders115" not in built and b"window.fitting115" not in built
assert b"window.freight116" not in built and b"window.routes116" not in built
assert b"window.build117" not in built and b"window.runs117" not in built
assert b"window.remove118" not in built and b"window.reclaim118" not in built
assert b"window.signal119" not in built and b"window.scenery119" not in built
assert b"window.signal120" not in built and b"window.scenery120" not in built
assert b"window.landing121" not in built and b"window.worksite121" not in built and b"window.piece121" not in built
assert b"window.placement122" not in built and b"window.bird122" not in built and b"window.receiver122" not in built
assert b"window.deadwood123" not in built
assert b"window.ashfall124" not in built
assert b"window.moths125" not in built
assert b"window.mill126" not in built
assert b"window.lake127" not in built
assert b"window.repeat128" not in built
assert b"window.boat129" not in built
assert b"window.channel130" not in built
assert b"window.system131" not in built
assert b"window.air132" not in built
assert b"window.surf133" not in built and b"testViews133" not in built
assert b"window.sleeper134" not in built and b"testTrain134" not in built
assert all(name not in built for name in (b"window.clock135", b"testWorks135", b"testTerrain135"))
assert b"window.lines136" not in built and b"testStreambed136" not in built
assert all(name not in built for name in (
    b"window.seam137", b"window.guidance137", b"testGuidance137", b"testPin137", b"testFactory137",
    b"window.wires140", b"testHazards140", b"hazardHud140", b"testAlternatives140", b"testArcRoute140",
    b"window.clockin139", b"testTimeClock139", b"testSump139", b"testGalleries139",
    b"window.refrigeration138", b"testFrost138", b"testTerrain138",
))
assert b"testFeed132" not in built
assert b"testEffects131" not in built
lake_files = set(Path('src/assets/lake').glob('*.wav'))
assert {p.stem for p in lake_files} == {"hollow", "pips", "trill", "warble"}
lake_hashes = Path('sound/lake/SHA256SUMS').read_text().splitlines()
assert {Path(line.split()[1]) for line in lake_hashes} == lake_files | {Path('sound/lake/lakeside.flac')}
relay_names = {'gulls', 'grass', 'grove', 'wind', 'chains', 'city', 'express'}
relay_masters = set(Path('sound/relay').glob('*.flac'))
relay_clips = set(Path('src/assets/relay').glob('*.wav'))
assert {f.stem for f in relay_clips} == relay_names
assert {f.stem for f in relay_masters} == relay_names | {'bogies'}
relay_hashes = Path('sound/relay/SHA256SUMS').read_text().splitlines()
assert {Path(line.split()[1]) for line in relay_hashes} == relay_masters | relay_clips
assert built.count(base64.b64encode(Path("src/assets/audio/arrival/bird.mp3").read_bytes())) == 1
for line in lake_hashes + relay_hashes + Path('sound/mill/SHA256SUMS').read_text().splitlines():
    digest, path = line.split()
    data = Path(path).read_bytes()
    assert sha(data) == digest, path
    if path.endswith(".wav"):
        assert built.count(base64.b64encode(data)) == 1, path
tape = Path("src/assets/audio/receiver.wav").read_bytes()
assert sha(tape) == "02b36b2a987aa6caec4abd08a2ea981f687f52c7b75d6eb9b03099ef108ffd5c"
assert built.count(base64.b64encode(tape)) == 1
score_files = set()
for line in Path('music/SHA256SUMS').read_text().splitlines():
    digest,path=line.split()
    assert sha(Path(path).read_bytes())==digest,path
    score_files.add(Path(path))
    if path.endswith('.mp3'):
        assert built.count(base64.b64encode(Path(path).read_bytes()))==1,path
masters = set(Path('music/masters').glob('*.flac'))
loops = set(Path('src/assets/score').glob('*.mp3'))
stems = set(Path('music/stems').glob('*.flac'))
assert stems == {Path('music/stems/stamp.flac')}
assert score_files == masters | stems | loops
tracks = {
    'meadow', 'orchard', 'jetty', 'shale', 'shale2', 'shale3', 'stone',
    'rift', 'aurora', 'fault', 'core', 'piece', 'pond',
    'skerry', 'pasture', 'timber', 'meridian', 'quay', 'sleeper',
}
assert {f.stem for f in masters} == {f.stem for f in loops} == tracks
print('Originals, exact reassembly, assets, ledgers and development build OK')
