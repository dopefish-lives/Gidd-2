"""Lossless .92 extraction and standalone assembler. Run from repository root."""
import base64, csv, hashlib, re, sys
from pathlib import Path

original = Path('originals/Gidd-2-0.0.92.html')
version = Path('VERSION').read_text().strip()
output = Path(f'dist/Gidd-2-{version}.html')
uri = re.compile(r'data:([\w/]+);base64,([A-Za-z0-9+/=]+)')
fonts = iter(['VT323-400','BarlowCondensed-600','BarlowCondensed-800italic','IBMPlexMono-500'])

def extract(dest):
    dest.mkdir()
    html = original.read_bytes().decode()
    names = {symbol:path for path,symbol in re.findall(r'"\./([^"]+\.mp3)":([\w$]+)', html)}
    rows = []
    def asset(match):
        mime, encoded = match.groups()
        data = base64.b64decode(encoded,validate=True)
        if mime.startswith('font'):
            ext = mime.split('/')[1]
            if ext == 'woff2':
                asset.family = next(fonts)
            name = 'fonts/'+asset.family+'.'+ext
        else:
            symbol = re.search(r'([\w$]+)="$',html[match.start()-16:match.start()])[1]
            name = names[symbol] if mime=='audio/mpeg' else 'audio/pause.wav'
        path = dest/'assets'/name
        assert path.resolve().is_relative_to(dest.resolve()) and not path.exists()
        path.parent.mkdir(parents=True,exist_ok=True)
        path.write_bytes(data)
        rows.append([name,mime,len(data),hashlib.sha256(data).hexdigest()])
        return '{{asset:'+name+'}}'
    html = uri.sub(asset,html)
    with (dest/'assets.csv').open('w',newline='') as f:
        csv.writer(f,lineterminator='\n').writerows([['path','mime','bytes','sha256'],*rows])
    for tag,name in [('script','game.js'),('style','style.css')]:
        start = html.index('>',html.index('<'+tag))+1
        end = html.index('</'+tag+'>',start)
        (dest/name).write_bytes(html[start:end].encode())
        html = html[:start]+'{{'+tag+'}}'+html[end:]
    (dest/'index.html').write_bytes(html.encode())
    assert assemble(dest)==original.read_bytes()

def assemble(root):
    html = (root/'index.html').read_bytes().decode().replace('{{version}}', version)
    for tag,pattern in [('script','*.js'),('style','*.css')]:
        code = '\n'.join(p.read_bytes().decode() for p in sorted(root.glob(pattern)))
        assert code and html.count('{{'+tag+'}}')==1
        html = html.replace('{{'+tag+'}}',code)
    with (root/'assets.csv').open() as f:
        assets = {r['path']:r['mime'] for r in csv.DictReader(f)}
    # Keep the original .92 manifest byte-exact and the new score separate.
    for path in (root/'assets/score').glob('*.mp3'):
        assets['score/'+path.name]='audio/mpeg'
    for folder in ('mill', 'lake', 'relay'):
        for path in (root/'assets'/folder).glob('*.wav'):
            assets[folder+'/'+path.name]='audio/wav'
    if (root/'assets/audio/receiver.wav').is_file():
        assets['audio/receiver.wav']='audio/wav'
    def inline(m):
        key = m[1]
        data = (root/'assets'/key).read_bytes()
        return 'data:'+assets[key]+';base64,'+base64.b64encode(data).decode()
    return re.sub(r'\{\{asset:([^}]+)}}',inline,html).encode()

if __name__=='__main__':
    if sys.argv[1:]==['extract']:
        extract(Path('raw'))
    elif sys.argv[1:]==['build']:
        Path('dist').mkdir(exist_ok=True)
        output.write_bytes(assemble(Path('src')))
    else:
        sys.exit('Use extract or build')
